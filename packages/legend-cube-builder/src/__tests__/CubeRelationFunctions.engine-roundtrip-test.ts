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
import {
  columnAccess,
  CUBE_RELATION_FUNCTIONS,
  type CubeRelationFunction,
  CubeRelationFunctionColumns,
  func,
  type IR,
  lambda,
  QueryEmitter,
  type RelationalTableSource,
  RelationFunction,
  Schema,
} from '@finos/legend-cube';
import {
  TEST__chainOf,
  TEST__northwindTable,
  TEST__resolveSources,
  TEST__typingDifferences,
} from '../__test-utils__/CubeOperationsTestUtils.js';
import { V1_createEngineBackedCubeEngine } from '../graph-manager/protocol/pure/v1/__test-utils__/V1_CubeEngineTestUtils.js';
import { CUBE_NORTHWIND_MODEL } from '../stores/fixtures/CubeNorthwindModel.js';

// Each function of Cube's list of relation functions whose columns Cube
// knows, typed by the engine (`lambdaRelationType`) on two tables, against
// what its entry's rule (`CubeRelationFunctionColumns`) gives for them: the
// same names, in the same order, of the same types, as Cube's inference is
// checked (CubeInferenceConformance). An engine function added to the list
// with a rule other than `UNKNOWN` needs a case here; a platform's own
// function, which the open-source engine doesn't have, is checked on its
// engine before it is added.

/** Two tables of the same columns, for a set operation */
const SAME = ['CUBETEST', 'EMP_REGION', 'CUBETEST', 'EMP_REGION'] as const;
/** Two tables of no column in common, for a join */
const DISTINCT = [
  'CUBETEST',
  'EMP_REGION',
  'CUBETEST',
  'CATEGORY_REGION',
] as const;

interface RelationFunctionCase {
  readonly tables: readonly [string, string, string, string];
  /** The values it takes after its relations */
  readonly values?: readonly IR[];
  /**
   * The columns whose nullability the engine doesn't report, which Cube
   * says are nullable: those of the second input of a left join
   */
  readonly widerNullable?: readonly string[];
}

const CASES: Readonly<Record<string, RelationFunctionCase>> = {
  union: { tables: SAME },
  unionAll: { tables: SAME },
  intersect: { tables: SAME },
  intersectAll: { tables: SAME },
  except: { tables: SAME },
  exceptAll: { tables: SAME },
  asOfJoin: {
    tables: DISTINCT,
    // the latest category whose id is below the employee's
    values: [
      lambda(
        ['e', 'c'],
        [
          func('greaterThan', [
            columnAccess('e', 'EMPLOYEE_ID'),
            columnAccess('c', 'CATEGORY_ID'),
          ]),
        ],
      ),
    ],
    widerNullable: ['CATEGORY_ID', 'SHIP_REGION'],
  },
};

const shortName = (entry: CubeRelationFunction): string =>
  entry.path.split('::').at(-1) ?? entry.path;

/** The engine's functions in the list whose columns Cube knows */
const KNOWN = CUBE_RELATION_FUNCTIONS.filter(
  (entry) =>
    entry.path.startsWith('meta::pure::functions::relation::') &&
    entry.columns !== CubeRelationFunctionColumns.UNKNOWN,
);

/** The lambda reading a table, resolved: `|#>{db.schema.table}#` */
const tableLambda = (source: RelationalTableSource): IR =>
  new QueryEmitter(TEST__chainOf([source])).emitTypingLambda(source.id);

const relationOf = (typingLambda: IR): IR => {
  if (typingLambda.k !== 'lambda' || !typingLambda.body[0]) {
    throw new Error('A typing lambda reads one relation');
  }
  return typingLambda.body[0];
};

describe("Cube's list of relation functions, against the engine", () => {
  test('each function whose columns Cube knows has a case', () => {
    expect(KNOWN.map(shortName).filter((name) => !CASES[name])).toEqual([]);
  });

  test.each(KNOWN.map((entry) => [shortName(entry), entry] as const))(
    '%s: its columns are as the engine types them',
    async (name, entry) => {
      const { engine } = V1_createEngineBackedCubeEngine();
      const testCase = CASES[name] as RelationFunctionCase;
      const [schema1, table1, schema2, table2] = testCase.tables;
      const [firstTable, secondTable] = await TEST__resolveSources(engine, [
        TEST__northwindTable('first', table1, schema1),
        TEST__northwindTable('second', table2, schema2),
      ]);
      const first = tableLambda(firstTable as RelationalTableSource);
      const second = tableLambda(secondTable as RelationalTableSource);
      const typed = await engine.typeLambdas(
        CUBE_NORTHWIND_MODEL,
        new Map([
          ['first', first],
          ['second', second],
          [
            'output',
            lambda(
              [],
              [
                func(entry.path, [
                  relationOf(first),
                  relationOf(second),
                  ...(testCase.values ?? []),
                ]),
              ],
            ),
          ],
        ]),
      );
      const inputs = [typed.get('first'), typed.get('second')];
      inputs.forEach((each) => expect(each).toBeInstanceOf(Schema));
      const step = new RelationFunction('output', {
        functionName: entry.path,
        definition: entry,
        values: [],
      });
      expect(
        TEST__typingDifferences(
          name,
          step.schematize(inputs as Schema[]),
          typed.get('output'),
          { widerNullable: testCase.widerNullable },
        ),
      ).toEqual([]);
    },
  );
});
