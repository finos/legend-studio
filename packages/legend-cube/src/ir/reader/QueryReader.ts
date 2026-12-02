/**
 * Copyright (c) 2026-present, Goldman Sachs
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Connection } from '../../graph/Connection.js';
import { Query } from '../../graph/Query.js';
import type { QueryNode } from '../../graph/QueryNode.js';
import { computeRowOrders } from '../../inference/RowOrder.js';
import {
  buildSchemasAndValidity,
  isTypingError,
} from '../../inference/SchemaInference.js';
import {
  createNodeRegistry,
  type NodeRegistry,
} from '../../nodes/NodeRegistry.js';
import {
  AggregationFunction,
  type ColumnAggregation,
} from '../../nodes/transforms/Aggregation.js';
import { Concat } from '../../nodes/transforms/Concat.js';
import { Difference } from '../../nodes/transforms/Difference.js';
import { Distinct } from '../../nodes/transforms/Distinct.js';
import { Drop } from '../../nodes/transforms/Drop.js';
import { Explode } from '../../nodes/transforms/Explode.js';
import {
  ExpressionFilter,
  getExpressionFilterSignature,
} from '../../nodes/transforms/ExpressionFilter.js';
import {
  Extend,
  getExtendSignature,
  type ExtendColumn,
} from '../../nodes/transforms/Extend.js';
import { Filter } from '../../nodes/transforms/Filter.js';
import { Join } from '../../nodes/transforms/Join.js';
import { Group } from '../../nodes/transforms/Group.js';
import { Limit } from '../../nodes/transforms/Limit.js';
import { Partition } from '../../nodes/transforms/Partition.js';
import { Pivot } from '../../nodes/transforms/Pivot.js';
import { Rename, type RenameMapping } from '../../nodes/transforms/Rename.js';
import { Restrict } from '../../nodes/transforms/Restrict.js';
import { findCubeRelationFunction } from '../../nodes/transforms/RelationFunctions.js';
import { Slice } from '../../nodes/transforms/Slice.js';
import {
  type ColumnDirection,
  Sort,
  SortDirection,
} from '../../nodes/transforms/Sort.js';
import { foldColumnName } from '../../schema/ColumnName.js';
import type { Schema } from '../../schema/Schema.js';
import { PRIMITIVE_TYPE_PATH } from '../../types/PrimitiveTypeRegistry.js';
import type { LiteralValue } from '../../values/LiteralValue.js';
import type { JsonObject } from '../../utils/Json.js';
import type { IR } from '../CubeIR.js';
import { PIVOT_AGGREGATION_NAME } from '../emitters/PivotEmitter.js';
import { printIRLambdaText } from '../IRPrinter.js';
import { getCubeFunctionName, isSameCubeIR } from './CubeIRComparison.js';
import type { CubeLambdaParts } from './CubeLambdaParts.js';
import {
  CubeLambdaReadError,
  CubeLambdaReadErrorKind,
  type CubeLambdaRefusal,
} from './CubeLambdaReadError.js';
import { readFilterCondition } from './FilterReader.js';
import {
  isWindowExtend,
  peelConcatConversion,
  readDifferenceSelect,
  readJoinCall,
  readWindowExtends,
  withoutJoinMerge,
  type JoinReading,
  type PartitionReading,
} from './StepPatterns.js';

// A lambda's relation read into steps (Import Pure, PLAN §11.18), from its
// sources up. Each step is read from the functions Cube writes for it, then,
// when its columns are known, written again by Cube's own emitter and kept
// only when it gives the same Pure, so a lambda Cube wrote reads back to the
// steps that wrote it. A condition Cube's Filter doesn't write the same
// becomes a Filter by Expression, which keeps it as it is. A lambda read to
// be drawn may take parameters, which its steps read where they keep the
// Pure as it is: a Filter by Expression's condition, an Extend's expressions.

export const CUBE_QUERY_READER_MESSAGE = {
  NO_STEP: (name: string): string =>
    `Cube has no step for ->${name}(), so it can't read this query.`,
  NOT_YET: (name: string): string =>
    `Cube can't read ->${name}() into a step yet.`,
  NOT_A_RELATION: 'Cube reads a query of rows, from a source through steps.',
  UNREADABLE: (name: string, why: string): string =>
    `Cube can't read ->${name}(): ${why}`,
  UNBOUND_LET: (name: string): string =>
    `The query reads $${name}, which nothing binds.`,
  UNREAD_LET: (name: string): string =>
    `Cube reads lets that bind steps of the query, and $${name} isn't one.`,
  COLUMNS: 'it names its columns as ~[…].',
  SIZE: 'its size must be a whole number of at least 1.',
  RANGE: 'its rows must be from one whole number to a larger one.',
  SORT_KEYS: 'each key is ~column->ascending() or ~column->descending().',
  AGGREGATION: (name: string): string =>
    `its column ~${name} isn't one Cube's Group writes (~name: x | $x.column : y | $y->sum(), …).`,
  RENAME: 'it renames ~a to ~b.',
  EXTEND: 'each new column is ~name: x | <expression of the row x>.',
  PIVOT:
    'Cube reads a pivot as it writes one: a select of its columns, the pivot, a cast of its columns, then a rename of each.',
  CAST: 'Cube reads a cast only after a pivot.',
  JOIN: 'its condition is the keys of each side, equal: {l, r | $l.a == $r.b && …}.',
  WINDOW:
    "Cube reads a window as its Partition writes one: over() one window, the aggregates, ranks and other rows' values in up to three extends.",
  RESTRICT: 'its columns must be some of its input, in order.',
  EXPLODE:
    "Cube reads a lateral as its Explode Array writes one: x | $x.column->get('key')…->toMany(@Variant)->flatten(~name).",
  CONCAT: 'both inputs need the same columns, in the same order.',
  SAME_NAME: (name: string): string =>
    `its column ~${name} is named like a column of its input, which Cube's Group doesn't allow.`,
  PARAMETER: (name: string, parameters: readonly string[]): string =>
    `Cube shows a parameter only in a filter's condition or a new column's expression, but ->${name}() reads ${parameters.map((parameter) => `$${parameter}`).join(', ')}.`,
  PARAMETER_ROWS: (parameter: string): string =>
    `Cube reads a query's rows from a source, but this one reads them from the parameter $${parameter}.`,
};

/** The step a source of the lambda reads as, which the host binds before reading */
export interface CubeSourceStep {
  /** The step's type, which its id is made from */
  readonly type: string;
  /**
   * The step, with this id. A source reads no step, but for an SQL island
   * that reads the rows of lets of the lambda (`var('name')`): its step
   * has one port per let, `inputCount` of them, read before it. The reader
   * always gives the count: none for any other source.
   */
  create(id: string, inputCount?: number): QueryNode;
}

/**
 * A source the host reads as steps of its own, e.g. an SQL island whose SQL
 * the host has parsed: the relation the reader reads in its place, made of
 * what the host binds (`bindSource`, `bindCall`) and of the lambda's lets,
 * read by name. The steps after the source read its last step.
 */
export interface CubeSourceRelation {
  readonly relation: IR;
}

/**
 * A call the host reads as one step whose inputs are some of its parameters,
 * e.g. a user-defined function a definition's flow can't open, drawn as one
 * box: the relations it takes, read before it, as its inputs in order
 */
export interface CubeCallStep {
  /** The step's type, which its id is made from */
  readonly type: string;
  /** The indexes of the call's parameters that are relations: its inputs, in order */
  readonly inputs: readonly number[];
  /** The step, with this id, with one port per input */
  create(id: string): QueryNode;
}

/** How a step stores an expression's lambda: protocol JSON with no source information */
export interface CubeExpressionCodec {
  /** The JSON of a lambda, as a Filter by Expression or an Extend stores it */
  readonly write: (lambda: IR) => JsonObject;
  /** The IR of a stored lambda's JSON */
  readonly read: (json: JsonObject) => IR;
}

export interface CubeQueryReadOptions {
  /**
   * The step of each source the lambda reads: an accessor, or a function's
   * call; or the relation the host reads it as, in steps of its own. Throws
   * a `CubeLambdaReadError` for a source the host can't bind.
   */
  readonly bindSource: (source: IR) => CubeSourceStep | CubeSourceRelation;
  readonly expressions: CubeExpressionCodec;
  /**
   * The step of a call the host reads as one, with the relations it takes as
   * its inputs, e.g. a user-defined function a flow can't open; `undefined`
   * for any other call, read as Cube reads it. It may be asked more than once
   * for a call. `findCubeLambdaSources` doesn't look inside such a call: a
   * host that reads one finds the sources it takes itself.
   */
  readonly bindCall?:
    | ((call: Extract<IR, { readonly k: 'func' }>) => CubeCallStep | undefined)
    | undefined;
  /**
   * The schemas the host typed relations of the lambda to before reading,
   * by their IR (`findCubeLambdaExtends`): an Extend's new columns are typed
   * by the engine, and the steps after one can only be checked with them
   */
  readonly relationSchemas?: ReadonlyMap<IR, Schema> | undefined;
  readonly registry?: NodeRegistry | undefined;
  /**
   * Whether the steps are read to be drawn, not edited, e.g. an access
   * point's definition in a viewer: they may then be what only Cube's editor
   * refuses, such as a group's aggregation named like a column of its input
   * (`Group.allowsInputNames`). As no engine gives a drawn step's text or
   * checks it, a Filter by Expression shows its condition as Cube prints it,
   * checked as the reader assumed (`CubeQueryReading.query`).
   */
  readonly forDrawing?: boolean | undefined;
}

export interface CubeQueryReading {
  /**
   * The steps read, the last one selected; read to be drawn, as inference
   * reads them, a Filter by Expression checked as the reader assumed
   */
  readonly query: Query;
  /** The steps read without being written again, as the columns before them weren't known */
  readonly unchecked: readonly string[];
  /** The steps Cube writes another way, reading the same rows */
  readonly rewritten: readonly string[];
  /**
   * The relation each step was read from, by its id: the Pure up to it and
   * with it, reading the lambda's lets by name (`CubeLambdaParts.lets`)
   */
  readonly stepIRs: ReadonlyMap<string, IR>;
  /**
   * The lambda's parameters each step reads, by the step's id, in the order
   * the lambda takes them: a Filter by Expression's condition, an Extend's
   * expressions (`CubeLambdaParts.parameters`); no entry for a step that
   * reads none
   */
  readonly parameterReads: ReadonlyMap<string, readonly string[]>;
}

/** A step read, and the IR it was read from: what the steps after it read */
interface ReadStep {
  readonly id: string;
  readonly ir: IR;
  /**
   * A Sort's input's IR, below the sort it was read from: a Limit, Drop or
   * Slice after it writes the sort itself, by its input's order
   */
  readonly belowSort?: IR | undefined;
}

/**
 * A candidate step written again: the Pure it was read from; other Pure,
 * valid; not valid on the columns before it, or not written at all; or not
 * known, as those columns aren't
 */
type CheckResult = 'same' | 'different' | 'invalid' | 'unknown';

/** A way to read a step, and when it may be taken other than written back the same */
interface Candidate {
  readonly node: QueryNode;
  /** When the columns before it aren't known */
  readonly takenUnchecked: boolean;
  /**
   * When Cube writes it another way: a step read only one way, which reads
   * the same rows however it is written, e.g. a Limit whose sort Cube writes
   * just before it
   */
  readonly takenWhenDifferent?: boolean;
  /** What inference reads in its place, given its input schemas, e.g. an Extend typed by the engine */
  readonly assume?:
    | ((inputSchemas: readonly Schema[]) => QueryNode)
    | undefined;
}

/** The functions whose first parameters are relations, how many, so a source is anything else */
const RELATION_INPUTS: ReadonlyMap<string, number> = new Map([
  ['filter', 1],
  ['select', 1],
  ['groupBy', 1],
  ['aggregate', 1],
  ['limit', 1],
  ['drop', 1],
  ['slice', 1],
  ['sort', 1],
  ['distinct', 1],
  ['rename', 1],
  ['extend', 1],
  ['pivot', 1],
  ['cast', 1],
  ['lateral', 1],
  ['join', 2],
  ['concatenate', 2],
]);

/**
 * How many relations a function Cube reads as a step takes first, e.g. 2 for
 * a join: one of Cube's own steps, or a function of Cube's list of relation
 * functions (`CUBE_RELATION_FUNCTIONS`), which a definition's flow draws as a
 * step; `undefined` for any other (PLAN §11.33: a flow opens user-defined
 * functions through these)
 */
export const getCubeRelationInputCount = (name: string): number | undefined =>
  RELATION_INPUTS.get(getCubeFunctionName(name)) ??
  findCubeRelationFunction(name)?.relationInputs;

/** Whether Cube has a step of its own for the function, e.g. `filter`, `join` */
export const hasCubeStep = (name: string): boolean =>
  RELATION_INPUTS.has(getCubeFunctionName(name));

/**
 * Whether the IR is a source: an accessor, an SQL island, or the call of a
 * function of the model, not one of Cube's list of relation functions
 */
export const isCubeLambdaSource = (ir: IR): boolean =>
  ir.k === 'storeAccessor' ||
  ir.k === 'dataProductAccessor' ||
  ir.k === 'ingestAccessor' ||
  ir.k === 'sqlAccessor' ||
  (ir.k === 'func' &&
    ir.name.includes('::') &&
    getCubeRelationInputCount(ir.name) === undefined);

/**
 * Whether what a let binds is rows, a relation, not a value such as a date:
 * what an SQL island that names the let, `var('name')`, reads as an input
 */
export const isCubeRowsLet = (bound: IR | undefined): boolean =>
  bound !== undefined &&
  (bound.k === 'func' || bound.k === 'var' || isCubeLambdaSource(bound));

/**
 * The sources a lambda's relation reads, in the order they are read: what the
 * host binds before the steps are read
 */
export const findCubeLambdaSources = (parts: CubeLambdaParts): IR[] => {
  const sources: IR[] = [];
  const visit = (ir: IR, lets: ReadonlySet<string>): void => {
    if (isCubeLambdaSource(ir)) {
      sources.push(ir);
      // an SQL island reads the lets it names, `var('name')`: their sources too
      if (ir.k === 'sqlAccessor') {
        ir.variables.forEach((name) => visit({ k: 'var', name }, lets));
      }
    } else if (ir.k === 'var') {
      const bound = parts.lets.get(ir.name);
      if (bound && !lets.has(ir.name)) {
        visit(bound, new Set(lets).add(ir.name));
      }
    } else if (ir.k === 'func') {
      // a function Cube has no step for reads its first parameter, as the
      // relation functions do, so its error names the function, not a source
      const inputs = getCubeRelationInputCount(ir.name) ?? 1;
      ir.params.slice(0, inputs).forEach((input) => visit(input, lets));
    }
  };
  visit(parts.relation, new Set());
  return sources;
};

/** Whether the IR is an `extend` that isn't a window: `<rows>->extend(~[…])` */
const isPlainExtend = (ir: IR): boolean =>
  ir.k === 'func' &&
  getCubeFunctionName(ir.name) === 'extend' &&
  ir.params.length === 2;

/**
 * The variables the IR reads that nothing in it binds, in the order it first
 * reads them: a lambda binds its parameters, and a let the name the
 * statements after it read
 */
export const findCubeFreeVariables = (
  ir: IR,
  readExpression: (json: JsonObject) => IR,
): string[] => {
  const found: string[] = [];
  const visit = (node: IR, bound: ReadonlySet<string>): void => {
    switch (node.k) {
      case 'var':
        if (!bound.has(node.name) && !found.includes(node.name)) {
          found.push(node.name);
        }
        return;
      case 'lambda': {
        let inner: ReadonlySet<string> = new Set([...bound, ...node.params]);
        node.body.forEach((statement) => {
          visit(statement, inner);
          if (statement.k === 'let') {
            inner = new Set(inner).add(statement.name);
          }
        });
        return;
      }
      case 'func':
        node.params.forEach((param) => visit(param, bound));
        return;
      case 'property':
        visit(node.receiver, bound);
        return;
      case 'collection':
        node.values.forEach((value) => visit(value, bound));
        return;
      case 'colSpec':
        [node.fn1, node.fn2].forEach((fn) => fn && visit(fn, bound));
        return;
      case 'colSpecArray':
        node.specs.forEach((spec) => visit(spec, bound));
        return;
      case 'let':
        visit(node.value, bound);
        return;
      case 'lambdaJson':
        visit(readExpression(node.json), bound);
        return;
      case 'sqlAccessor':
        // its SQL reads them by name: `var('name')`
        node.variables.forEach((name) => visit({ k: 'var', name }, bound));
        return;
      default:
        // values, accessors, elements and types read no variable; nor does
        // a source's relation passed through as JSON
        return;
    }
  };
  visit(ir, new Set());
  return found;
};

/**
 * The relations of a lambda's chains of `extend`s that aren't windows, each
 * the chain's last, with its lets put back: what the host types before the
 * steps are read, as an Extend's new columns are typed by the engine
 * (`CubeQueryReadOptions.relationSchemas`)
 */
export const findCubeLambdaExtends = (
  parts: CubeLambdaParts,
): { readonly read: IR; readonly typed: IR }[] => {
  const found: { read: IR; typed: IR }[] = [];
  /** The IR with each let it reads put back, to be typed alone */
  const inlined = (ir: IR, seen: ReadonlySet<string>): IR => {
    if (ir.k === 'var') {
      const bound = parts.lets.get(ir.name);
      return bound && !seen.has(ir.name)
        ? inlined(bound, new Set(seen).add(ir.name))
        : ir;
    }
    if (ir.k === 'func') {
      const inputs = RELATION_INPUTS.get(getCubeFunctionName(ir.name)) ?? 0;
      return {
        ...ir,
        params: ir.params.map((param, index) =>
          index < inputs ? inlined(param, seen) : param,
        ),
      };
    }
    return ir;
  };
  const visit = (ir: IR, seen: ReadonlySet<string>): void => {
    if (ir.k === 'var') {
      const bound = parts.lets.get(ir.name);
      if (bound && !seen.has(ir.name)) {
        visit(bound, new Set(seen).add(ir.name));
      }
      return;
    }
    if (ir.k !== 'func') {
      return;
    }
    let below: IR = ir;
    if (isPlainExtend(ir)) {
      found.push({ read: ir, typed: inlined(ir, seen) });
      while (isPlainExtend(below)) {
        below = (below as Extract<IR, { readonly k: 'func' }>).params[0] as IR;
      }
      visit(below, seen);
      return;
    }
    const inputs = RELATION_INPUTS.get(getCubeFunctionName(ir.name)) ?? 0;
    ir.params.slice(0, inputs).forEach((input) => visit(input, seen));
  };
  visit(parts.relation, new Set());
  return found;
};

const integerOf = (ir: IR | undefined): number | undefined => {
  if (ir?.k !== 'literal' || ir.value.kind !== 'integer') {
    return undefined;
  }
  const value = Number(ir.value.value);
  return Number.isSafeInteger(value) ? value : undefined;
};

/** `~[a, b]`, or `~a` */
const columnNamesOf = (ir: IR | undefined): string[] | undefined => {
  if (ir?.k === 'colSpec' && !ir.fn1) {
    return [ir.name];
  }
  if (ir?.k !== 'colSpecArray') {
    return undefined;
  }
  const names = ir.specs.map((spec) =>
    spec.k === 'colSpec' && !spec.fn1 ? spec.name : undefined,
  );
  return names.every((name) => name !== undefined) ? names : undefined;
};

/** `~c->ascending()`, `~c->descending()`, alone or in a list */
const sortKeysOf = (ir: IR | undefined): ColumnDirection[] | undefined => {
  const keys = ir?.k === 'collection' ? ir.values : ir ? [ir] : [];
  const read = keys.map((key): ColumnDirection | undefined => {
    if (key.k !== 'func' || key.params.length !== 1) {
      return undefined;
    }
    const name = getCubeFunctionName(key.name);
    const [column] = key.params;
    if (
      column?.k !== 'colSpec' ||
      column.fn1 ||
      (name !== 'ascending' && name !== 'descending')
    ) {
      return undefined;
    }
    return {
      column: column.name,
      direction: name === 'ascending' ? SortDirection.ASC : SortDirection.DESC,
    };
  });
  return read.length && read.every((key) => key !== undefined)
    ? read
    : undefined;
};

/**
 * `x | $x.<column>->get('<key>')…->toMany(@Variant)->flatten(~<name>)`, a
 * lateral's function as Explode Array writes it (PLAN §11.20)
 */
const readExplodeFunction = (
  ir: IR | undefined,
): { column: string; path: string[]; name: string } | undefined => {
  if (ir?.k !== 'lambda' || ir.params.length !== 1 || ir.body.length !== 1) {
    return undefined;
  }
  const [row] = ir.params as [string];
  const [flatten] = ir.body as [IR];
  if (
    flatten.k !== 'func' ||
    getCubeFunctionName(flatten.name) !== 'flatten' ||
    flatten.params.length !== 2
  ) {
    return undefined;
  }
  const [many, spec] = flatten.params as [IR, IR];
  if (
    spec.k !== 'colSpec' ||
    spec.fn1 ||
    many.k !== 'func' ||
    getCubeFunctionName(many.name) !== 'toMany' ||
    many.params.length !== 2
  ) {
    return undefined;
  }
  const [array, type] = many.params as [IR, IR];
  if (
    type.k !== 'genericType' ||
    (type.path !== PRIMITIVE_TYPE_PATH.VARIANT && type.path !== 'Variant')
  ) {
    return undefined;
  }
  const path: string[] = [];
  let at = array;
  while (
    at.k === 'func' &&
    getCubeFunctionName(at.name) === 'get' &&
    at.params.length === 2
  ) {
    const [receiver, key] = at.params as [IR, IR];
    if (key.k !== 'literal' || key.value.kind !== 'string') {
      return undefined;
    }
    path.unshift(key.value.value);
    at = receiver;
  }
  return at.k === 'property' &&
    at.receiver.k === 'var' &&
    at.receiver.name === row
    ? { column: at.name, path, name: spec.name }
    : undefined;
};

/** How a group reduces `$y`, by the function Cube writes for it */
const REDUCES: ReadonlyMap<string, AggregationFunction> = new Map([
  ['count', AggregationFunction.COUNT],
  ['uniqueValueOnly', AggregationFunction.DISTINCT_VALUE],
  ['sum', AggregationFunction.SUM],
  ['average', AggregationFunction.AVERAGE],
  ['min', AggregationFunction.MIN],
  ['max', AggregationFunction.MAX],
  ['median', AggregationFunction.MEDIAN],
  ['stdDevSample', AggregationFunction.STD_DEV],
  ['varianceSample', AggregationFunction.VARIANCE],
]);

/**
 * A reduce with a setting, as Cube writes one (PLAN §11.28): Percentile's
 * `percentile($y, <Float>)` and Join Text's `joinStrings($y, <String>)`, the
 * setting a literal, kept for validation to judge
 */
const readSettingReduce = (
  name: string,
  setting: IR,
):
  | Pick<ColumnAggregation, 'function' | 'percentile' | 'separator'>
  | undefined => {
  if (setting.k !== 'literal') {
    return undefined;
  }
  const { value } = setting;
  return name === 'percentile' && value.kind === 'float'
    ? {
        function: AggregationFunction.PERCENTILE,
        percentile: Number(value.value),
      }
    : name === 'joinStrings' && value.kind === 'string'
      ? { function: AggregationFunction.JOIN_TEXT, separator: value.value }
      : undefined;
};

/**
 * `~name: x | $x.column : y | $y->sum()`, `~name: x | $x.column : y |
 * $y->percentile(0.9)`, or `~name: x | 1 : y | $y->count()` (Count rows), as
 * `emitAggregation` writes them
 */
const readAggregation = (spec: IR): ColumnAggregation | undefined => {
  if (spec.k !== 'colSpec' || !spec.fn1 || !spec.fn2) {
    return undefined;
  }
  const { fn1: map, fn2: reduce, name } = spec;
  if (
    map.k !== 'lambda' ||
    map.params.length !== 1 ||
    map.body.length !== 1 ||
    reduce.k !== 'lambda' ||
    reduce.params.length !== 1 ||
    reduce.body.length !== 1
  ) {
    return undefined;
  }
  const [row] = map.params as [string];
  const [values] = reduce.params as [string];
  const [value] = map.body as [IR];
  const [reduced] = reduce.body as [IR];
  const readsValues = (ir: IR | undefined): boolean =>
    ir?.k === 'var' && ir.name === values;
  // the column of the row the map reads, if it reads one
  const column =
    value.k === 'property' &&
    value.receiver.k === 'var' &&
    value.receiver.name === row
      ? value.name
      : undefined;
  if (
    reduced.k !== 'func' ||
    reduced.params.length < 1 ||
    reduced.params.length > 2
  ) {
    return undefined;
  }
  const reduceName = getCubeFunctionName(reduced.name);
  const [argument, setting] = reduced.params as [IR, IR | undefined];
  if (setting !== undefined) {
    const read = readsValues(argument)
      ? readSettingReduce(reduceName, setting)
      : undefined;
    return read && column !== undefined ? { name, column, ...read } : undefined;
  }
  let fn: AggregationFunction | undefined;
  if (
    reduceName === 'count' &&
    argument.k === 'func' &&
    getCubeFunctionName(argument.name) === 'distinct' &&
    argument.params.length === 1 &&
    readsValues(argument.params[0])
  ) {
    fn = AggregationFunction.DISTINCT_COUNT;
  } else if (readsValues(argument)) {
    fn = REDUCES.get(reduceName);
  }
  if (fn === undefined) {
    return undefined;
  }
  // Count rows counts `1` for every row
  if (
    value.k === 'literal' &&
    value.value.kind === 'integer' &&
    value.value.value === '1' &&
    fn === AggregationFunction.COUNT
  ) {
    return {
      name,
      column: undefined,
      function: AggregationFunction.COUNT_ROWS,
    };
  }
  return column === undefined ? undefined : { name, column, function: fn };
};

/** A step's function Cube can't read in this form, and why */
const unreadable = (name: string, why: string): CubeLambdaRefusal => ({
  kind: CubeLambdaReadErrorKind.FORM,
  message: CUBE_QUERY_READER_MESSAGE.UNREADABLE(name, why),
  functionName: name,
});

const refusalError = (refusal: CubeLambdaRefusal): CubeLambdaReadError =>
  new CubeLambdaReadError(refusal.kind, refusal.message, refusal.functionName);

class CubeQueryReader {
  private readonly registry: NodeRegistry;
  private readonly nodes: QueryNode[] = [];
  /**
   * What inference reads in place of a step: a Filter by Expression whose
   * condition is assumed to check, which the editor checks on import, so the
   * steps after it can be checked
   */
  private readonly assumed = new Map<string, QueryNode>();
  private readonly connections: Connection[] = [];
  private readonly unchecked: string[] = [];
  private readonly rewritten: string[] = [];
  private readonly stepIRs = new Map<string, IR>();
  private readonly readLets = new Set<string>();
  private readonly parameterReads = new Map<string, readonly string[]>();

  constructor(
    private readonly parts: CubeLambdaParts,
    private readonly options: CubeQueryReadOptions,
  ) {
    this.registry = options.registry ?? createNodeRegistry();
  }

  read(): CubeQueryReading {
    this.refuseParameterReads();
    const last = this.readRelation(this.parts.relation, new Set());
    const unread = [...this.parts.lets.keys()].find(
      (name) => !this.readLets.has(name),
    );
    if (unread !== undefined) {
      throw new CubeLambdaReadError(
        CubeLambdaReadErrorKind.SHAPE,
        CUBE_QUERY_READER_MESSAGE.UNREAD_LET(unread),
      );
    }
    return {
      // drawn, nothing checks a Filter by Expression later, so it is held
      // checked, as the steps after it were read
      query: new Query(
        this.options.forDrawing ? this.inferenceNodes : this.nodes,
        this.connections,
        last.id,
      ),
      unchecked: this.unchecked,
      rewritten: this.rewritten,
      stepIRs: this.stepIRs,
      parameterReads: this.parameterReads,
    };
  }

  /** The lambda's parameters the IR reads, in the order the lambda takes them */
  private readParameters(irs: readonly IR[]): string[] {
    const { parameters = [] } = this.parts;
    if (!parameters.length) {
      return [];
    }
    const read = irs.flatMap((ir) =>
      findCubeFreeVariables(ir, this.options.expressions.read),
    );
    return parameters.filter((parameter) => read.includes(parameter));
  }

  /**
   * Refuses a parameter of the lambda read where Cube can't show it, before
   * any step is read: Cube shows one only where a step keeps the Pure as it
   * is, a Filter by Expression's condition and an Extend's expressions. A
   * source's own values, and a function Cube has no step for, are refused as
   * such when read.
   */
  private refuseParameterReads(): void {
    const { parameters = [] } = this.parts;
    if (!parameters.length) {
      return;
    }
    const visitedLets = new Set<string>();
    const visit = (ir: IR): void => {
      if (ir.k === 'var') {
        const bound = this.parts.lets.get(ir.name);
        if (bound && !visitedLets.has(ir.name)) {
          visitedLets.add(ir.name);
          visit(bound);
        } else if (!bound && parameters.includes(ir.name)) {
          throw new CubeLambdaReadError(
            CubeLambdaReadErrorKind.PARAMETERS,
            CUBE_QUERY_READER_MESSAGE.PARAMETER_ROWS(ir.name),
          );
        }
        return;
      }
      // a call the host reads as one step: its rows are its relations'
      const call = ir.k === 'func' ? this.options.bindCall?.(ir) : undefined;
      if (call) {
        this.callInputsOf(ir, call).forEach(visit);
        return;
      }
      if (ir.k === 'sqlAccessor') {
        this.sqlInputsOf(ir).forEach(visit);
        return;
      }
      if (ir.k !== 'func' || isCubeLambdaSource(ir)) {
        return;
      }
      const name = getCubeFunctionName(ir.name);
      const inputCount = RELATION_INPUTS.get(name);
      if (inputCount === undefined) {
        ir.params.slice(0, 1).forEach(visit);
        return;
      }
      if (name !== 'filter' && !isPlainExtend(ir)) {
        const read = this.readParameters(ir.params.slice(inputCount));
        if (read.length) {
          throw new CubeLambdaReadError(
            CubeLambdaReadErrorKind.PARAMETERS,
            CUBE_QUERY_READER_MESSAGE.PARAMETER(name, read),
            name,
          );
        }
      }
      ir.params.slice(0, inputCount).forEach(visit);
    };
    visit(this.parts.relation);
  }

  /**
   * The lets whose rows an SQL island reads, as variables, in the order it
   * reads them: its step's inputs. A let that binds a value, e.g. a date, is
   * no input; nor is a parameter of the lambda.
   */
  private sqlInputsOf(ir: IR): IR[] {
    return ir.k === 'sqlAccessor'
      ? ir.variables.flatMap((name) => {
          return isCubeRowsLet(this.parts.lets.get(name))
            ? [{ k: 'var', name } as IR]
            : [];
        })
      : [];
  }

  /** The relations a call the host reads as one step takes, its inputs in order */
  private callInputsOf(ir: IR, call: CubeCallStep): IR[] {
    return call.inputs.map((index) => {
      const input = ir.k === 'func' ? ir.params[index] : undefined;
      if (input === undefined) {
        throw new CubeLambdaReadError(
          CubeLambdaReadErrorKind.SHAPE,
          CUBE_QUERY_READER_MESSAGE.NOT_A_RELATION,
        );
      }
      return input;
    });
  }

  /** Notes the parameters the step reads, if it reads any */
  private noteParameterReads(step: ReadStep, irs: readonly IR[]): ReadStep {
    const read = this.readParameters(irs);
    if (read.length) {
      this.parameterReads.set(step.id, read);
    }
    return step;
  }

  private nextId(type: string): string {
    return new Query(
      this.nodes,
      this.connections,
      this.nodes.at(-1)?.id,
    ).generateId(type);
  }

  /** The steps read so far, as inference reads them */
  private get inferenceNodes(): QueryNode[] {
    return this.nodes.map((node) => this.assumed.get(node.id) ?? node);
  }

  /** The step as inference reads it, given its input schemas */
  private assume(node: QueryNode, inputSchemas: readonly Schema[]): QueryNode {
    const [input] = inputSchemas;
    return node instanceof ExpressionFilter && node.lambda && input
      ? node.withCheck({
          kind: 'checked',
          signature: getExpressionFilterSignature(input, node.lambda),
        })
      : node;
  }

  private connectionsInto(
    node: QueryNode,
    inputs: readonly ReadStep[],
  ): Connection[] {
    return inputs.map(
      (input, index) =>
        new Connection(input.id, node.id, node.ports[index] as string),
    );
  }

  private add(
    node: QueryNode,
    inputs: readonly ReadStep[],
    ir: IR,
    assumed?: QueryNode,
  ): ReadStep {
    this.nodes.push(node);
    this.stepIRs.set(node.id, ir);
    if (assumed && assumed !== node) {
      this.assumed.set(node.id, assumed);
    }
    this.connections.push(...this.connectionsInto(node, inputs));
    return { id: node.id, ir };
  }

  /** Whether the step's rows are already in this order, as Cube infers it */
  private isInOrder(id: string, sorts: readonly ColumnDirection[]): boolean {
    const order = computeRowOrders(
      new Query(this.inferenceNodes, this.connections, id),
    ).get(id);
    return (
      order?.length === sorts.length &&
      order.every(
        (key, index) =>
          key.column === sorts[index]?.column &&
          key.direction === sorts[index]?.direction,
      )
    );
  }

  /**
   * The candidate step written again by its emitter, on the schemas Cube
   * infers for it after the steps read so far, as a run writes it (with its
   * rows' order): whether it gives the Pure it was read from
   */
  private check(
    node: QueryNode,
    inputs: readonly ReadStep[],
    read: IR,
    assume?: (inputSchemas: readonly Schema[]) => QueryNode,
  ): { readonly result: CheckResult; readonly assumed: QueryNode } {
    const before = buildSchemasAndValidity(
      new Query(this.inferenceNodes, this.connections, this.nodes.at(-1)?.id),
      this.registry.queryRules,
    );
    const inputSchemas = inputs.map((input) => before.schemas.get(input.id));
    if (inputSchemas.some((schema) => schema === undefined)) {
      return { result: 'unknown', assumed: node };
    }
    const assumed =
      assume?.(inputSchemas as Schema[]) ??
      this.assume(node, inputSchemas as Schema[]);
    const query = new Query(
      [...this.inferenceNodes, assumed],
      [...this.connections, ...this.connectionsInto(assumed, inputs)],
      assumed.id,
    );
    const { schemas, validity } = buildSchemasAndValidity(
      query,
      this.registry.queryRules,
    );
    const schema = schemas.get(assumed.id);
    const definition = this.registry.get(assumed.type);
    const errors = validity.get(assumed.id) ?? [];
    // an expression the engine hasn't typed yet: its columns aren't known
    if (errors.length && errors.every(isTypingError)) {
      return { result: 'unknown', assumed };
    }
    if (!schema || errors.length || !definition) {
      return { result: 'invalid', assumed };
    }
    const [input] = inputs;
    const inputOrder =
      assumed.consumesInputOrder && input
        ? computeRowOrders(query).get(input.id)
        : undefined;
    try {
      const written = definition.emit(
        assumed as never,
        inputs.map((each) =>
          assumed.consumesInputOrder && each.belowSort !== undefined
            ? each.belowSort
            : each.ir,
        ),
        {
          inputSchemas: inputSchemas as Schema[],
          schema,
          ...(inputOrder ? { inputOrder } : {}),
        },
      );
      return {
        result: isSameCubeIR(written, read, {
          readExpression: this.options.expressions.read,
        })
          ? 'same'
          : 'different',
        assumed,
      };
    } catch {
      return { result: 'invalid', assumed };
    }
  }

  /**
   * The first candidate that writes back the same Pure, or, while the
   * columns aren't known, the first that may be taken unchecked
   */
  private choose(
    candidates: readonly Candidate[],
    inputs: readonly ReadStep[],
    read: IR,
    refusal: CubeLambdaRefusal,
  ): ReadStep {
    for (const candidate of candidates) {
      const { result, assumed } = this.check(
        candidate.node,
        inputs,
        read,
        candidate.assume,
      );
      if (result === 'same') {
        return this.add(candidate.node, inputs, read, assumed);
      }
      if (result === 'unknown' && candidate.takenUnchecked) {
        this.unchecked.push(candidate.node.id);
        return this.add(candidate.node, inputs, read, assumed);
      }
      if (result === 'different' && candidate.takenWhenDifferent) {
        this.rewritten.push(candidate.node.id);
        return this.add(candidate.node, inputs, read, assumed);
      }
    }
    throw refusalError(refusal);
  }

  private readRelation(ir: IR, lets: ReadonlySet<string>): ReadStep {
    if (ir.k === 'var') {
      const bound = this.parts.lets.get(ir.name);
      if (!bound || lets.has(ir.name)) {
        throw new CubeLambdaReadError(
          CubeLambdaReadErrorKind.SHAPE,
          CUBE_QUERY_READER_MESSAGE.UNBOUND_LET(ir.name),
        );
      }
      this.readLets.add(ir.name);
      // the steps after it read the variable, as the run that bound it wrote them
      const step = this.readRelation(bound, new Set(lets).add(ir.name));
      return { id: step.id, ir };
    }
    const call = ir.k === 'func' ? this.options.bindCall?.(ir) : undefined;
    if (call) {
      const inputs = this.callInputsOf(ir, call).map((input) =>
        this.readRelation(input, lets),
      );
      // its other values may read the lambda's parameters, by name
      return this.noteParameterReads(
        this.add(call.create(this.nextId(call.type)), inputs, ir),
        ir.k === 'func'
          ? ir.params.filter((_, index) => !call.inputs.includes(index))
          : [],
      );
    }
    if (isCubeLambdaSource(ir)) {
      const source = this.options.bindSource(ir);
      // an SQL island reads the lets it names, each one whether or not its
      // rows are an input
      if (ir.k === 'sqlAccessor') {
        ir.variables
          .filter((name) => this.parts.lets.has(name))
          .forEach((name) => this.readLets.add(name));
      }
      if ('relation' in source) {
        // read as the host's own steps: the steps after it read the source,
        // as written, from the last of them
        const last = this.readRelation(source.relation, lets);
        const step = { id: last.id, ir };
        return ir.k === 'sqlAccessor'
          ? this.noteParameterReads(step, [ir])
          : step;
      }
      const inputs = this.sqlInputsOf(ir).map((input) =>
        this.readRelation(input, lets),
      );
      const step = this.add(
        source.create(this.nextId(source.type), inputs.length),
        inputs,
        ir,
      );
      // an island may read the lambda's parameters too, by name
      return ir.k === 'sqlAccessor'
        ? this.noteParameterReads(step, [ir])
        : step;
    }
    if (ir.k !== 'func') {
      throw new CubeLambdaReadError(
        CubeLambdaReadErrorKind.SHAPE,
        CUBE_QUERY_READER_MESSAGE.NOT_A_RELATION,
      );
    }
    const name = getCubeFunctionName(ir.name);
    const inputCount = RELATION_INPUTS.get(name);
    if (inputCount === undefined) {
      throw new CubeLambdaReadError(
        CubeLambdaReadErrorKind.NO_STEP,
        CUBE_QUERY_READER_MESSAGE.NO_STEP(name),
        name,
      );
    }
    const refuse = (why: string): never => {
      throw refusalError(unreadable(name, why));
    };
    if (name === 'rename') {
      return this.readRenames(ir, lets, refuse);
    }
    if (name === 'cast') {
      return this.readPivot(ir, [], lets, refuse);
    }
    if (isPlainExtend(ir)) {
      return this.readExtends(ir, lets, refuse);
    }
    if (isWindowExtend(ir)) {
      const partition = readWindowExtends(ir);
      return partition
        ? this.readPartition(partition, ir, undefined, lets)
        : refuse(CUBE_QUERY_READER_MESSAGE.WINDOW);
    }
    if (name === 'select') {
      return this.readSelect(ir, lets, refuse);
    }
    if (name === 'join') {
      const join = readJoinCall(ir);
      return join
        ? this.readJoin(join, ir, undefined, lets)
        : refuse(CUBE_QUERY_READER_MESSAGE.JOIN);
    }
    if (name === 'concatenate') {
      return this.readConcat(ir, lets);
    }
    const inputs = ir.params
      .slice(0, inputCount)
      .map((input) => this.readRelation(input, lets));
    const settings = ir.params.slice(inputCount);
    switch (name) {
      case 'filter':
        return this.readFilter(ir, inputs, settings[0], refuse);
      case 'groupBy':
      case 'aggregate':
        return this.readGroup(ir, inputs, name, settings, refuse);
      case 'sort': {
        const sorts = sortKeysOf(settings[0]);
        if (!sorts || settings.length !== 1) {
          return refuse(CUBE_QUERY_READER_MESSAGE.SORT_KEYS);
        }
        // a sort writes nothing where it stands: the steps that take rows by
        // its order write it, and are checked with it; Cube writes the order
        // again before each one, which is no new step
        const [input] = inputs as [ReadStep];
        if (this.isInOrder(input.id, sorts)) {
          return { id: input.id, ir, belowSort: input.ir };
        }
        const node = new Sort(this.nextId(Sort.TYPE), sorts);
        this.add(node, inputs, ir);
        return { id: node.id, ir, belowSort: input.ir };
      }
      case 'limit':
      case 'drop': {
        const size = integerOf(settings[0]);
        if (size === undefined || size < 1 || settings.length !== 1) {
          return refuse(CUBE_QUERY_READER_MESSAGE.SIZE);
        }
        const node =
          name === 'limit'
            ? new Limit(this.nextId(Limit.TYPE), size)
            : new Drop(this.nextId(Drop.TYPE), size);
        return this.choose(
          [{ node, takenUnchecked: true, takenWhenDifferent: true }],
          inputs,
          ir,
          unreadable(name, CUBE_QUERY_READER_MESSAGE.SIZE),
        );
      }
      case 'slice': {
        const start = integerOf(settings[0]);
        const stop = integerOf(settings[1]);
        if (
          start === undefined ||
          stop === undefined ||
          start < 0 ||
          stop <= start ||
          settings.length !== 2
        ) {
          return refuse(CUBE_QUERY_READER_MESSAGE.RANGE);
        }
        return this.choose(
          [
            {
              node: new Slice(this.nextId(Slice.TYPE), start, stop),
              takenUnchecked: true,
              takenWhenDifferent: true,
            },
          ],
          inputs,
          ir,
          unreadable(name, CUBE_QUERY_READER_MESSAGE.RANGE),
        );
      }
      case 'distinct':
        if (settings.length) {
          // `distinct(~[…])` also keeps only those columns
          return refuse('Cube reads a distinct of every column, ->distinct().');
        }
        return this.choose(
          [
            {
              node: new Distinct(this.nextId(Distinct.TYPE)),
              takenUnchecked: true,
              takenWhenDifferent: true,
            },
          ],
          inputs,
          ir,
          {
            kind: CubeLambdaReadErrorKind.NO_STEP,
            message: CUBE_QUERY_READER_MESSAGE.NO_STEP(name),
            functionName: name,
          },
        );
      case 'lateral': {
        const explode = readExplodeFunction(settings[0]);
        if (!explode || settings.length !== 1) {
          return refuse(CUBE_QUERY_READER_MESSAGE.EXPLODE);
        }
        return this.choose(
          [
            {
              node: new Explode(
                this.nextId(Explode.TYPE),
                explode.column,
                explode.path,
                explode.name,
              ),
              takenUnchecked: true,
            },
          ],
          inputs,
          ir,
          unreadable(name, CUBE_QUERY_READER_MESSAGE.EXPLODE),
        );
      }
      default:
        throw new CubeLambdaReadError(
          CubeLambdaReadErrorKind.NOT_YET,
          CUBE_QUERY_READER_MESSAGE.NOT_YET(name),
          name,
        );
    }
  }

  /**
   * A Filter, its rules read back, or a Filter by Expression of the condition
   * as it is. With unknown columns, a plainly negated rule can't be told from
   * Cube's own, which keeps the empty rows, so the condition stays as it is.
   */
  private readFilter(
    ir: IR,
    inputs: readonly ReadStep[],
    conditionIr: IR | undefined,
    refuse: (why: string) => never,
  ): ReadStep {
    if (!conditionIr) {
      return refuse('it has no condition.');
    }
    const condition =
      conditionIr.k === 'lambdaJson'
        ? this.options.expressions.read(conditionIr.json)
        : conditionIr;
    if (condition.k !== 'lambda' || condition.params.length !== 1) {
      return refuse('its condition is a lambda of one row, x | ….');
    }
    const reading = readFilterCondition(condition);
    const candidates: Candidate[] = [];
    if (reading) {
      candidates.push({
        node: new Filter(this.nextId(Filter.TYPE), reading.rule),
        takenUnchecked: !reading.hasPlainNegation,
      });
    }
    candidates.push({
      node: new ExpressionFilter(
        this.nextId(ExpressionFilter.TYPE),
        // the editor gets the condition's text from the engine; drawn, it
        // shows the condition as Cube prints it
        this.options.forDrawing ? printIRLambdaText(condition) : '',
        this.options.expressions.write(condition),
      ),
      takenUnchecked: true,
      takenWhenDifferent: true,
    });
    return this.noteParameterReads(
      this.choose(
        candidates,
        inputs,
        ir,
        unreadable('filter', 'Cube writes its condition another way.'),
      ),
      [condition],
    );
  }

  private readGroup(
    ir: IR,
    inputs: readonly ReadStep[],
    name: 'groupBy' | 'aggregate',
    settings: readonly IR[],
    refuse: (why: string) => never,
  ): ReadStep {
    const [keysIr, aggregationsIr, ...rest] =
      name === 'groupBy' ? settings : [undefined, ...settings];
    const columns = keysIr === undefined ? [] : columnNamesOf(keysIr);
    if (!columns || rest.length || aggregationsIr === undefined) {
      return refuse(CUBE_QUERY_READER_MESSAGE.COLUMNS);
    }
    const specs =
      aggregationsIr.k === 'colSpecArray'
        ? aggregationsIr.specs
        : aggregationsIr.k === 'colSpec'
          ? [aggregationsIr]
          : [];
    const aggregations = specs.map((spec) => {
      const aggregation = readAggregation(spec);
      return (
        aggregation ??
        refuse(
          CUBE_QUERY_READER_MESSAGE.AGGREGATION(
            spec.k === 'colSpec' ? spec.name : '?',
          ),
        )
      );
    });
    if (!aggregations.length) {
      return refuse(CUBE_QUERY_READER_MESSAGE.COLUMNS);
    }
    const group = new Group(
      this.nextId(Group.TYPE),
      columns,
      aggregations,
      undefined,
      this.options.forDrawing === true,
    );
    try {
      return this.choose(
        [{ node: group, takenUnchecked: true, takenWhenDifferent: true }],
        inputs,
        ir,
        unreadable(name, 'Cube writes its groups another way.'),
      );
    } catch (error) {
      // a group refused only for naming an aggregation like a column of its
      // input, which Pure allows and Cube's Group doesn't, says so
      const sameName =
        error instanceof CubeLambdaReadError && !group.allowsInputNames
          ? this.findInputNamedAggregation(group, inputs, ir)
          : undefined;
      if (sameName === undefined) {
        throw error;
      }
      throw new CubeLambdaReadError(
        CubeLambdaReadErrorKind.SAME_NAME_SUM,
        CUBE_QUERY_READER_MESSAGE.UNREADABLE(
          name,
          CUBE_QUERY_READER_MESSAGE.SAME_NAME(sameName),
        ),
        name,
      );
    }
  }

  /**
   * The first aggregation named like a column of the group's input that it
   * doesn't keep, when that is all that keeps Cube's Group from reading it:
   * as a group drawn as written, it reads
   */
  private findInputNamedAggregation(
    group: Group,
    inputs: readonly ReadStep[],
    read: IR,
  ): string | undefined {
    const relaxed = new Group(
      group.id,
      group.columns,
      group.aggregations,
      group.rest,
      true,
    );
    if (this.check(relaxed, inputs, read).result === 'invalid') {
      return undefined;
    }
    const [input] = inputs;
    const inputNames = (
      input === undefined
        ? undefined
        : buildSchemasAndValidity(
            new Query(this.inferenceNodes, this.connections, input.id),
            this.registry.queryRules,
          ).schemas.get(input.id)
    )
      ?.names()
      .map(foldColumnName);
    return group.aggregations.find((aggregation) =>
      inputNames?.includes(foldColumnName(aggregation.name)),
    )?.name;
  }

  /**
   * A `select`: the last of a Join, a Difference or a Partition, which it is
   * read with, when it is the one they write; else a Restrict
   */
  private readSelect(
    ir: IR,
    lets: ReadonlySet<string>,
    refuse: (why: string) => never,
  ): ReadStep {
    const [below, columnsIr, ...rest] = (
      ir as Extract<IR, { readonly k: 'func' }>
    ).params;
    const columns = columnNamesOf(columnsIr);
    if (below === undefined || !columns || rest.length) {
      return refuse(CUBE_QUERY_READER_MESSAGE.COLUMNS);
    }
    const difference = readDifferenceSelect(ir);
    if (difference) {
      const inputs = [
        this.readRelation(difference.left, lets),
        this.readRelation(difference.right, lets),
      ];
      return this.choose(
        [
          {
            node: new Difference(
              this.nextId(Difference.TYPE),
              difference.settings,
            ),
            takenUnchecked: true,
            takenWhenDifferent: true,
          },
        ],
        inputs,
        ir,
        unreadable('select', 'Cube writes this Difference another way.'),
      );
    }
    const join = readJoinCall(withoutJoinMerge(below));
    if (join) {
      return this.readJoin(join, below, { ir, columns }, lets);
    }
    if (isWindowExtend(below)) {
      const partition = readWindowExtends(below);
      if (partition) {
        return this.readPartition(partition, below, { ir, columns }, lets);
      }
    }
    return this.readRestrict(this.readRelation(below, lets), ir, columns);
  }

  private readRestrict(
    input: ReadStep,
    ir: IR,
    columns: readonly string[],
  ): ReadStep {
    return this.choose(
      [
        {
          node: new Restrict(this.nextId(Restrict.TYPE), columns),
          takenUnchecked: true,
          takenWhenDifferent: true,
        },
      ],
      [input],
      ir,
      unreadable('select', CUBE_QUERY_READER_MESSAGE.RESTRICT),
    );
  }

  /**
   * A step that writes a last `select`, read with it when it gives that
   * `select` (or when the columns aren't known: Cube's own, then); else read
   * without it, and the `select` the Restrict after it
   */
  private readWithSelect(
    node: QueryNode,
    inputs: readonly ReadStep[],
    withoutSelect: IR,
    select: { readonly ir: IR; readonly columns: readonly string[] },
  ): ReadStep {
    const { result, assumed } = this.check(node, inputs, select.ir);
    if (result === 'same' || result === 'unknown') {
      if (result === 'unknown') {
        this.unchecked.push(node.id);
      }
      return this.add(node, inputs, select.ir, assumed);
    }
    const step = this.choose(
      [{ node, takenUnchecked: true, takenWhenDifferent: true }],
      inputs,
      withoutSelect,
      unreadable(
        getCubeFunctionName(
          (withoutSelect as Extract<IR, { readonly k: 'func' }>).name,
        ),
        CUBE_QUERY_READER_MESSAGE.RESTRICT,
      ),
    );
    return this.readRestrict(step, select.ir, select.columns);
  }

  /** A Join, as `emitJoin` writes it, its last `select` read with it when it is the Join's */
  private readJoin(
    join: JoinReading,
    joined: IR,
    select:
      | { readonly ir: IR; readonly columns: readonly string[] }
      | undefined,
    lets: ReadonlySet<string>,
  ): ReadStep {
    const inputs = [
      this.readRelation(join.left, lets),
      this.readRelation(join.right, lets),
    ];
    const node = new Join(this.nextId(Join.TYPE), join.settings);
    return select
      ? this.readWithSelect(node, inputs, joined, select)
      : this.choose(
          [{ node, takenUnchecked: true, takenWhenDifferent: true }],
          inputs,
          joined,
          unreadable('join', CUBE_QUERY_READER_MESSAGE.JOIN),
        );
  }

  /**
   * A Partition, as `emitPartition` writes it; with its last `select`, its
   * window functions in that select's order, when it lists them all
   */
  private readPartition(
    partition: PartitionReading,
    windowed: IR,
    select:
      | { readonly ir: IR; readonly columns: readonly string[] }
      | undefined,
    lets: ReadonlySet<string>,
  ): ReadStep {
    const input = this.readRelation(partition.input, lets);
    const make = (aggregations: PartitionReading['aggregations']): Partition =>
      new Partition(
        this.nextId(Partition.TYPE),
        partition.columns,
        partition.sorts,
        aggregations,
      );
    if (select) {
      const names = partition.aggregations.map(({ name }) => name);
      const order = select.columns.filter((column) => names.includes(column));
      const reordered = order.map((name) =>
        partition.aggregations.find((aggregation) => aggregation.name === name),
      );
      if (
        order.length === names.length &&
        reordered.every((aggregation) => aggregation !== undefined)
      ) {
        return this.readWithSelect(
          make(reordered as PartitionReading['aggregations']),
          [input],
          windowed,
          select,
        );
      }
      return this.readRestrict(
        this.choose(
          [
            {
              node: make(partition.aggregations),
              takenUnchecked: true,
              takenWhenDifferent: true,
            },
          ],
          [input],
          windowed,
          unreadable('extend', CUBE_QUERY_READER_MESSAGE.WINDOW),
        ),
        select.ir,
        select.columns,
      );
    }
    return this.choose(
      [
        {
          node: make(partition.aggregations),
          takenUnchecked: true,
          takenWhenDifferent: true,
        },
      ],
      [input],
      windowed,
      unreadable('extend', CUBE_QUERY_READER_MESSAGE.WINDOW),
    );
  }

  /**
   * A Concat: its inputs below the conversions Cube writes to the types they
   * share, which make it a Concat that converts types; else as it is, or
   * converting where Cube would
   */
  private readConcat(ir: IR, lets: ReadonlySet<string>): ReadStep {
    const [first, second] = (ir as Extract<IR, { readonly k: 'func' }>)
      .params as [IR, IR];
    const firstBelow = peelConcatConversion(first);
    const secondBelow = peelConcatConversion(second);
    const converted = firstBelow !== undefined || secondBelow !== undefined;
    const inputs = [
      this.readRelation(firstBelow ?? first, lets),
      this.readRelation(secondBelow ?? second, lets),
    ];
    const widening = {
      node: new Concat(this.nextId(Concat.TYPE), true),
      takenUnchecked: converted,
      takenWhenDifferent: true,
    };
    return this.choose(
      converted
        ? [widening]
        : [
            {
              node: new Concat(this.nextId(Concat.TYPE)),
              takenUnchecked: true,
            },
            widening,
          ],
      inputs,
      ir,
      unreadable('concatenate', CUBE_QUERY_READER_MESSAGE.CONCAT),
    );
  }

  /**
   * A chain of `extend`s that aren't windows, as `emitExtend` writes one
   * Extend, a call for each column: one Extend of every column. Typed with
   * the schema the host typed the chain to, when it did; the step imported
   * waits for the editor to type it, as any Extend does.
   */
  private readExtends(
    ir: IR,
    lets: ReadonlySet<string>,
    refuse: (why: string) => never,
  ): ReadStep {
    const columns: ExtendColumn[] = [];
    const expressions: IR[] = [];
    let current: IR = ir;
    while (isPlainExtend(current)) {
      const [rows, specs] = (current as Extract<IR, { readonly k: 'func' }>)
        .params as [IR, IR];
      const list =
        specs.k === 'colSpecArray'
          ? specs.specs
          : specs.k === 'colSpec'
            ? [specs]
            : [];
      const read = list.map((spec): ExtendColumn => {
        const condition =
          spec.k === 'colSpec' && !spec.fn2 ? spec.fn1 : undefined;
        const expression =
          condition?.k === 'lambdaJson'
            ? this.options.expressions.read(condition.json)
            : condition;
        if (
          spec.k !== 'colSpec' ||
          expression?.k !== 'lambda' ||
          expression.params.length !== 1
        ) {
          return refuse(CUBE_QUERY_READER_MESSAGE.EXTEND);
        }
        expressions.push(expression);
        return {
          name: spec.name,
          code: '',
          lambda: this.options.expressions.write(expression),
        };
      });
      if (!read.length) {
        return refuse(CUBE_QUERY_READER_MESSAGE.EXTEND);
      }
      columns.unshift(...read);
      current = rows;
    }
    const input = this.readRelation(current, lets);
    const node = new Extend(this.nextId(Extend.TYPE), columns);
    const typed = this.options.relationSchemas?.get(ir);
    const step = this.choose(
      [
        {
          node,
          takenUnchecked: true,
          takenWhenDifferent: true,
          assume: ([inputSchema]) =>
            typed && inputSchema
              ? node.withTyping({
                  kind: 'typed',
                  signature: getExtendSignature(inputSchema, columns),
                  types: typed.columns
                    .slice(-columns.length)
                    .map((column) => column.type),
                })
              : node,
        },
      ],
      [input],
      ir,
      unreadable('extend', CUBE_QUERY_READER_MESSAGE.EXTEND),
    );
    return this.noteParameterReads(step, expressions);
  }

  /**
   * A pivot, as `emitPivot` writes one: `select` of its row, pivot and
   * aggregated columns, `pivot`, `cast` of its columns, then a `rename` of
   * each value's column (`renames`, innermost first)
   */
  private readPivot(
    cast: IR,
    renames: readonly IR[],
    lets: ReadonlySet<string>,
    refuse: (why: string) => never,
  ): ReadStep {
    const [pivoted, type] = cast.k === 'func' ? cast.params : [];
    if (
      pivoted?.k !== 'func' ||
      getCubeFunctionName(pivoted.name) !== 'pivot' ||
      pivoted.params.length !== 4 ||
      type?.k !== 'relationType'
    ) {
      return refuse(
        renames.length
          ? CUBE_QUERY_READER_MESSAGE.PIVOT
          : CUBE_QUERY_READER_MESSAGE.CAST,
      );
    }
    const [selected, columnIr, valuesIr, aggregationIr] = pivoted.params as [
      IR,
      IR,
      IR,
      IR,
    ];
    const kept =
      selected.k === 'func' ? columnNamesOf(selected.params[1]) : undefined;
    const aggregation = readAggregation(aggregationIr);
    const values =
      valuesIr.k === 'collection'
        ? valuesIr.values.map((value) =>
            value.k === 'literal' ? value.value : undefined,
          )
        : [];
    if (
      selected.k !== 'func' ||
      getCubeFunctionName(selected.name) !== 'select' ||
      selected.params.length !== 2 ||
      !kept ||
      columnIr.k !== 'colSpec' ||
      columnIr.fn1 ||
      !aggregation ||
      aggregation.name !== PIVOT_AGGREGATION_NAME ||
      !values.length ||
      values.some((value) => value === undefined)
    ) {
      return refuse(CUBE_QUERY_READER_MESSAGE.PIVOT);
    }
    const rows = kept.filter(
      (name) => name !== columnIr.name && name !== aggregation.column,
    );
    const input = this.readRelation(selected.params[0] as IR, lets);
    return this.choose(
      [
        {
          node: new Pivot(
            this.nextId(Pivot.TYPE),
            rows,
            columnIr.name,
            values as LiteralValue[],
            { function: aggregation.function, column: aggregation.column },
          ),
          takenUnchecked: true,
          takenWhenDifferent: true,
        },
      ],
      [input],
      renames.at(-1) ?? cast,
      unreadable('pivot', CUBE_QUERY_READER_MESSAGE.PIVOT),
    );
  }

  /**
   * A chain of `rename`s, as `emitRename` writes one Rename, a call for each
   * mapping: the chain is read as one Rename while no mapping names a column
   * another renames, and starts another step where one does
   */
  private readRenames(
    ir: IR,
    lets: ReadonlySet<string>,
    refuse: (why: string) => never,
  ): ReadStep {
    const chain: { readonly call: IR; readonly mapping: RenameMapping }[] = [];
    let current: IR = ir;
    while (
      current.k === 'func' &&
      getCubeFunctionName(current.name) === 'rename'
    ) {
      const [rows, from, to, ...rest] = current.params;
      if (
        rows === undefined ||
        from?.k !== 'colSpec' ||
        from.fn1 ||
        to?.k !== 'colSpec' ||
        to.fn1 ||
        rest.length
      ) {
        return refuse(CUBE_QUERY_READER_MESSAGE.RENAME);
      }
      chain.unshift({
        call: current,
        mapping: { from: from.name, to: to.name },
      });
      current = rows;
    }
    if (current.k === 'func' && getCubeFunctionName(current.name) === 'cast') {
      return this.readPivot(
        current,
        chain.map(({ call }) => call),
        lets,
        refuse,
      );
    }
    let step = this.readRelation(current, lets);
    let group: (typeof chain)[number][] = [];
    const flush = (): void => {
      const last = group.at(-1);
      if (last) {
        step = this.choose(
          [
            {
              node: new Rename(
                this.nextId(Rename.TYPE),
                group.map(({ mapping }) => mapping),
              ),
              takenUnchecked: true,
              takenWhenDifferent: true,
            },
          ],
          [step],
          last.call,
          unreadable('rename', CUBE_QUERY_READER_MESSAGE.RENAME),
        );
      }
      group = [];
    };
    chain.forEach((link) => {
      const names = group.flatMap(({ mapping }) => [mapping.from, mapping.to]);
      if (
        names.includes(link.mapping.from) ||
        names.includes(link.mapping.to)
      ) {
        flush();
      }
      group.push(link);
    });
    flush();
    return step;
  }
}

/**
 * The steps of a lambda's relation (Import Pure, PLAN §11.18), its sources
 * bound by the host, the last step selected. Throws a `CubeLambdaReadError`
 * naming the first function Cube can't read: nothing is read in part.
 */
export const readCubeQuery = (
  parts: CubeLambdaParts,
  options: CubeQueryReadOptions,
): CubeQueryReading => new CubeQueryReader(parts, options).read();
