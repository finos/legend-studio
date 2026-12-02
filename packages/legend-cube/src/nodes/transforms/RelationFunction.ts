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

import {
  BINARY_PORT_LABELS,
  BINARY_PORTS,
  QueryNode,
  UNARY_PORTS,
} from '../../graph/QueryNode.js';
import type { RowOrder } from '../../inference/RowOrder.js';
import { ensureSchemas } from '../../inference/ValidationUtils.js';
import { MESSAGE_DUPLICATE_COLUMNS_BETWEEN_INPUTS } from '../../messages/CubeMessages.js';
import { Schema, SchemaColumn } from '../../schema/Schema.js';
import type { JsonObject } from '../../utils/Json.js';
import {
  CONCAT_PORT_LABELS,
  getConcatSchema,
  validateConcatSchemas,
} from './Concat.js';

/**
 * How the columns of a relation function's rows follow from those of its
 * inputs: one of a few rules, so a function is added to Cube's list
 * (`CUBE_RELATION_FUNCTIONS`) as data
 */
export enum CubeRelationFunctionColumns {
  /** Its input's, as they are, e.g. a function that keeps some of the rows */
  SAME_AS_INPUT = 'sameAsInput',
  /**
   * Two inputs of the same columns, in the same order, as a Concat checks
   * them: the first's names, each nullable when either input's is, e.g.
   * `union`
   */
  SAME_AS_FIRST = 'sameAsFirst',
  /**
   * The first input's, then the second's, which must have names of their
   * own; the second's are empty for a row of the first that matches none,
   * so nullable, e.g. `asOfJoin`
   */
  LEFT_JOIN = 'leftJoin',
  /** Not known: the steps after it aren't checked */
  UNKNOWN = 'unknown',
}

/**
 * A function that takes relations and gives one, which Cube has no step of
 * its own for: what Cube knows of it, to draw it as a step
 * (`RelationFunction`). The functions Cube knows are listed in
 * `CUBE_RELATION_FUNCTIONS`.
 */
export interface CubeRelationFunction {
  /** Its path, e.g. `meta::pure::functions::relation::union` */
  readonly path: string;
  /** Its name on its step, e.g. "Union" */
  readonly label: string;
  /** What it does, in a sentence, for its step's tooltip */
  readonly description: string;
  /** How many of its first parameters are relations: its step's inputs */
  readonly relationInputs: 1 | 2;
  /** How its rows' columns follow from its inputs' */
  readonly columns: CubeRelationFunctionColumns;
  /**
   * The icon of its step, one of a step type's (`NodeDefinition.icon`), e.g.
   * `concat`; a function's by default
   */
  readonly icon?: string | undefined;
}

/** The function's name, its package left out: `union` for `meta::pure::functions::relation::union` */
export const getCubeRelationFunctionShortName = (name: string): string =>
  name.slice(name.lastIndexOf(':') + 1);

/**
 * A call of a function that takes relations and gives one, which Cube has no
 * step of its own for, e.g. `->union(…)`: one step, whose inputs are the
 * relations it takes, and its other values kept as Pure prints them. For a
 * function in Cube's list (`CUBE_RELATION_FUNCTIONS`), its columns follow its
 * entry's rule; for any other, they aren't known, and the steps after it
 * aren't checked. A definition's flow draws it; Cube's editor doesn't read
 * one yet, so it has no emitter or saved form.
 */
export class RelationFunction extends QueryNode {
  static readonly TYPE = 'relationFunction';

  /** The function as the query names it, e.g. `union` or `my::pkg::latest` */
  readonly functionName: string;
  /** Its entry in Cube's list; `undefined` for a function Cube doesn't know */
  readonly definition: CubeRelationFunction | undefined;
  /** The values it takes after its relations, as Pure prints them, e.g. a condition's lambda */
  readonly values: readonly string[];
  private readonly inputCount: 1 | 2;

  constructor(
    id: string,
    call: {
      readonly functionName: string;
      readonly definition: CubeRelationFunction | undefined;
      readonly values: readonly string[];
    },
    rest?: JsonObject,
  ) {
    super(id, rest);
    this.functionName = call.functionName;
    this.definition = call.definition;
    this.values = call.values;
    this.inputCount = call.definition?.relationInputs ?? 1;
  }

  get type(): string {
    return RelationFunction.TYPE;
  }

  get ports(): readonly string[] {
    return this.inputCount === 2 ? BINARY_PORTS : UNARY_PORTS;
  }

  override get portLabels(): readonly string[] {
    if (this.inputCount !== 2) {
      return [];
    }
    return this.columns === CubeRelationFunctionColumns.SAME_AS_FIRST
      ? CONCAT_PORT_LABELS
      : BINARY_PORT_LABELS;
  }

  /** Its inputs are the relations the call takes */
  override get acceptsNewInputs(): boolean {
    return false;
  }

  /** How its columns follow from its inputs': not known for a function Cube doesn't know */
  get columns(): CubeRelationFunctionColumns {
    return this.definition?.columns ?? CubeRelationFunctionColumns.UNKNOWN;
  }

  /** The function's name, its package left out, e.g. `latest` */
  get shortName(): string {
    return getCubeRelationFunctionShortName(this.functionName);
  }

  /** Its name on its step: its entry's label, or the function's name, e.g. `latest()` */
  get title(): string {
    return this.definition?.label ?? `${this.shortName}()`;
  }

  /** Not known: what it does to the rows' order isn't said */
  override outputOrder(
    inputOrders: readonly (RowOrder | undefined)[],
  ): RowOrder | undefined {
    return undefined;
  }

  validate(inputSchemas: readonly Schema[], errors?: string[]): boolean {
    const schemas = ensureSchemas(inputSchemas, this.ports);
    const [first, second] = schemas as [Schema, Schema | undefined];
    switch (this.columns) {
      case CubeRelationFunctionColumns.SAME_AS_INPUT:
        return true;
      case CubeRelationFunctionColumns.SAME_AS_FIRST:
        return second !== undefined
          ? validateConcatSchemas(first, second, errors)
          : false;
      case CubeRelationFunctionColumns.LEFT_JOIN: {
        if (second === undefined) {
          return false;
        }
        const names = new Set(first.names());
        const shared = second.names().filter((name) => names.has(name));
        if (shared.length) {
          errors?.push(MESSAGE_DUPLICATE_COLUMNS_BETWEEN_INPUTS(shared));
        }
        return !shared.length;
      }
      default:
        // its columns aren't known; it gives no reason, as an Unknown node
        return false;
    }
  }

  schematize(inputSchemas: readonly Schema[]): Schema | undefined {
    if (!this.validate(inputSchemas)) {
      return undefined;
    }
    const [first, second] = inputSchemas as [Schema, Schema | undefined];
    switch (this.columns) {
      case CubeRelationFunctionColumns.SAME_AS_INPUT:
        return first;
      case CubeRelationFunctionColumns.SAME_AS_FIRST:
        return second ? getConcatSchema(first, second) : undefined;
      case CubeRelationFunctionColumns.LEFT_JOIN:
        return second
          ? new Schema([
              ...first.columns,
              ...second.columns.map(
                (column) => new SchemaColumn(column.name, column.type, true),
              ),
            ])
          : undefined;
      default:
        return undefined;
    }
  }

  describe(): string {
    return this.definition
      ? `${this.definition.label}: ${this.definition.description}`
      : `${this.shortName}(): Cube has no step for it, so its columns aren't known.`;
  }
}
