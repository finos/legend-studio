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

import { describe, expect, test } from '@jest/globals';
import { func, ingestAccessor } from '../../../ir/CubeIR.js';
import {
  getCubeRelationInputCount,
  hasCubeStep,
  isCubeLambdaSource,
} from '../../../ir/reader/QueryReader.js';
import { MESSAGE_INPUT_SCHEMAS_DIFFER } from '../../../messages/CubeMessages.js';
import { Schema, SchemaColumn } from '../../../schema/Schema.js';
import { PrimitiveType } from '../../../types/CubeType.js';
import { CONCAT_PORT_LABELS } from '../Concat.js';
import {
  type CubeRelationFunction,
  CubeRelationFunctionColumns,
  getCubeRelationFunctionShortName,
  RelationFunction,
} from '../RelationFunction.js';
import {
  CUBE_RELATION_FUNCTIONS,
  findCubeRelationFunction,
} from '../RelationFunctions.js';

const STRING = PrimitiveType.get('String');
const INTEGER = PrimitiveType.get('Integer');

const schemaOf = (...columns: [string, typeof STRING, boolean?][]): Schema =>
  new Schema(
    columns.map(
      ([name, type, nullable]) =>
        new SchemaColumn(name, type, nullable ?? false),
    ),
  );

const describeSchema = (schema: Schema | undefined): string[] | undefined =>
  schema?.columns.map(
    (column) =>
      `${column.name}${column.nullable ? '?' : ''}: ${column.type.displayName}`,
  );

const entryOf = (
  columns: CubeRelationFunctionColumns,
  relationInputs: 1 | 2,
): CubeRelationFunction => ({
  path: 'test::fns::fn',
  label: 'Fn',
  description: 'A function of the test.',
  relationInputs,
  columns,
});

const stepOf = (
  definition: CubeRelationFunction | undefined,
  functionName = 'fn',
): RelationFunction =>
  new RelationFunction('relationFunction1', {
    functionName,
    definition,
    values: [],
  });

const TRADES = schemaOf(['ID', INTEGER], ['BOOK', STRING]);

describe("Cube's list of relation functions", () => {
  test('names each function once, by path and by name alone', () => {
    const paths = CUBE_RELATION_FUNCTIONS.map((entry) => entry.path);
    expect(new Set(paths).size).toBe(paths.length);
    const names = paths.map(getCubeRelationFunctionShortName);
    expect(new Set(names).size).toBe(names.length);
  });

  test("names none of Cube's own steps, which a definition reads first", () => {
    expect(
      CUBE_RELATION_FUNCTIONS.map((entry) =>
        getCubeRelationFunctionShortName(entry.path),
      ).filter(hasCubeStep),
    ).toEqual([]);
  });

  test('gives each function as many inputs as its columns rule reads', () => {
    CUBE_RELATION_FUNCTIONS.forEach((entry) => {
      expect(entry.path).toMatch(/^\w+(?:::\w+)+$/u);
      expect(entry.label).not.toBe('');
      expect(entry.description).toMatch(/\.$/u);
      if (
        entry.columns === CubeRelationFunctionColumns.SAME_AS_FIRST ||
        entry.columns === CubeRelationFunctionColumns.LEFT_JOIN
      ) {
        expect(entry.relationInputs).toBe(2);
      }
      if (entry.columns === CubeRelationFunctionColumns.SAME_AS_INPUT) {
        expect(entry.relationInputs).toBe(1);
      }
    });
  });

  test('finds a function by its path, or by its name alone, and nothing of another package', () => {
    const union = findCubeRelationFunction('union');
    expect(union?.path).toBe('meta::pure::functions::relation::union');
    expect(findCubeRelationFunction(union?.path ?? '')).toBe(union);
    expect(findCubeRelationFunction('my::pkg::union')).toBeUndefined();
    expect(findCubeRelationFunction('deduplicate')).toBeUndefined();
  });

  test("finds a data product's platform function, latest(), which keeps its input's columns", () => {
    const latest = findCubeRelationFunction('latest');
    expect(latest?.path).toBe(
      'meta::external::catalog::dataProduct::transformation::latest',
    );
    expect(findCubeRelationFunction(latest?.path ?? '')).toBe(latest);
    expect(latest?.columns).toBe(CubeRelationFunctionColumns.SAME_AS_INPUT);
    expect(getCubeRelationInputCount('latest')).toBe(1);
  });

  test.each([
    ['asOf', 'meta::external::catalog::dataProduct::transformation::asOf'],
    [
      'asReproducible',
      'meta::external::catalog::dataProduct::transformation::asReproducible',
    ],
    ['forWatermarkId', 'meta::lakehouse::forWatermarkId'],
    ['forVectorJSON', 'meta::lakehouse::forVectorJSON'],
  ])(
    "finds the platform's %s(), which keeps its input's columns, by its name and by its path, %s",
    (name, path) => {
      const entry = findCubeRelationFunction(name);
      expect(entry?.path).toBe(path);
      expect(findCubeRelationFunction(path)).toBe(entry);
      expect(entry?.columns).toBe(CubeRelationFunctionColumns.SAME_AS_INPUT);
      expect(getCubeRelationInputCount(name)).toBe(1);
      expect(
        isCubeLambdaSource(
          func(path, [ingestAccessor(['test::Ingest', 'TRADES'])]),
        ),
      ).toBe(false);
    },
  );

  test("doesn't take the lake's forVectorJson(), a name of another case, for the lakehouse's forVectorJSON()", () => {
    expect(findCubeRelationFunction('forVectorJson')).toBeUndefined();
    expect(
      findCubeRelationFunction('meta::datalake::functions::forVectorJson'),
    ).toBeUndefined();
  });

  test("counts a listed function's relations, and doesn't take a call of one by its path for a source", () => {
    expect(getCubeRelationInputCount('union')).toBe(2);
    expect(getCubeRelationInputCount('project')).toBe(1);
    expect(getCubeRelationInputCount('deduplicate')).toBeUndefined();
    expect(getCubeRelationInputCount('filter')).toBe(1);
    const rows = ingestAccessor(['test::Ingest', 'TRADES']);
    expect(
      isCubeLambdaSource(
        func('meta::pure::functions::relation::union', [rows, rows]),
      ),
    ).toBe(false);
    expect(isCubeLambdaSource(func('my::pkg::trades', []))).toBe(true);
  });
});

describe('A relation function step', () => {
  test("of a function Cube doesn't know: one input, no columns, named after the call", () => {
    const step = stepOf(undefined, 'test::fns::deduplicate');
    expect(step.ports).toHaveLength(1);
    expect(step.title).toBe('deduplicate()');
    expect(step.validate([TRADES])).toBe(false);
    expect(step.schematize([TRADES])).toBeUndefined();
    expect(step.outputOrder([[]])).toBeUndefined();
    expect(step.acceptsNewInputs).toBe(false);
  });

  test('keeping its input’s columns', () => {
    const step = stepOf(entryOf(CubeRelationFunctionColumns.SAME_AS_INPUT, 1));
    expect(step.title).toBe('Fn');
    expect(step.schematize([TRADES])).toBe(TRADES);
  });

  test('of two inputs of the same columns: checked as a Concat, nullable when either is', () => {
    const step = stepOf(entryOf(CubeRelationFunctionColumns.SAME_AS_FIRST, 2));
    expect(step.portLabels).toBe(CONCAT_PORT_LABELS);
    expect(
      describeSchema(
        step.schematize([
          TRADES,
          schemaOf(['ID', INTEGER], ['BOOK', STRING, true]),
        ]),
      ),
    ).toEqual(['ID: Integer', 'BOOK?: String']);
    const errors: string[] = [];
    expect(
      step.validate(
        [TRADES, schemaOf(['BOOK', STRING], ['ID', INTEGER])],
        errors,
      ),
    ).toBe(false);
    expect(errors[0]).toBe(MESSAGE_INPUT_SCHEMAS_DIFFER);
  });

  test('of a left join: the first input’s columns, then the second’s, nullable, of names of their own', () => {
    const step = stepOf(entryOf(CubeRelationFunctionColumns.LEFT_JOIN, 2));
    expect(step.portLabels).toEqual(['Left', 'Right']);
    expect(
      describeSchema(
        step.schematize([
          TRADES,
          schemaOf(['BOOK_ID', STRING], ['DESK', STRING]),
        ]),
      ),
    ).toEqual([
      'ID: Integer',
      'BOOK: String',
      'BOOK_ID?: String',
      'DESK?: String',
    ]);
    const errors: string[] = [];
    expect(step.validate([TRADES, schemaOf(['BOOK', STRING])], errors)).toBe(
      false,
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('BOOK');
  });

  test('of an entry whose columns Cube doesn’t know: none', () => {
    const step = stepOf(entryOf(CubeRelationFunctionColumns.UNKNOWN, 1));
    expect(step.title).toBe('Fn');
    expect(step.schematize([TRADES])).toBeUndefined();
  });
});
