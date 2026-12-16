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
  type CubeRelationFunction,
  CubeRelationFunctionColumns,
  getCubeRelationFunctionShortName,
} from './RelationFunction.js';

// The functions that take relations and give one, which Cube has no step of
// its own for, that Cube knows: a definition's flow draws a call of one as a
// step named by its label, its columns following its entry's rule. A call of
// any other such function is drawn too, as a step whose columns aren't known.
//
// To add a function, add its entry to the list of its package below, or
// start one beside them for a new package (see
// docs/wip/legend-cube/RELATION-FUNCTIONS.md):
//   - `path`: its path, as its package declares it;
//   - `relationInputs`: how many of its first parameters are relations, 1 or 2;
//   - `columns`: how its columns follow from its inputs', one of
//     `CubeRelationFunctionColumns`; `UNKNOWN` when none fits;
//   - `label`, `description`, and an `icon` of a step type, e.g. `concat`.
// Its name may not be one of Cube's own steps' (`filter`, `join`…), nor
// another entry's. `RelationFunctions.test.ts` checks the list; an engine
// test checks each rule against the engine's own typing, so add a case there.

const RELATION = 'meta::pure::functions::relation';

/** The functions of the engine's relation library that Cube has no step of its own for */
const ENGINE_RELATION_FUNCTIONS: readonly CubeRelationFunction[] = [
  {
    path: `${RELATION}::union`,
    label: 'Union',
    description:
      'The rows of both inputs, each once: both must have the same columns.',
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'concat',
  },
  {
    path: `${RELATION}::unionAll`,
    label: 'Union All',
    description:
      'The rows of both inputs, duplicates kept: both must have the same columns.',
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'concat',
  },
  {
    path: `${RELATION}::intersect`,
    label: 'Intersect',
    description:
      'The rows found in both inputs, each once: both must have the same columns.',
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'concat',
  },
  {
    path: `${RELATION}::intersectAll`,
    label: 'Intersect All',
    description:
      'The rows found in both inputs, as many times as both have them: both must have the same columns.',
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'concat',
  },
  {
    path: `${RELATION}::except`,
    label: 'Except',
    description:
      "The rows of the first input that the second doesn't have, each once: both must have the same columns.",
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'difference',
  },
  {
    path: `${RELATION}::exceptAll`,
    label: 'Except All',
    description:
      'The rows of the first input, less one for each the second has: both must have the same columns.',
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.SAME_AS_FIRST,
    icon: 'difference',
  },
  {
    path: `${RELATION}::asOfJoin`,
    label: 'As-Of Join',
    description:
      "Joins each row of the first input to the closest row of the second its condition matches; a row matching none is kept, with the second's columns empty.",
    relationInputs: 2,
    columns: CubeRelationFunctionColumns.LEFT_JOIN,
    icon: 'join',
  },
  {
    path: `${RELATION}::project`,
    label: 'Project',
    description:
      'New columns, each worked out from a row, and only those: Cube draws them without their types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.UNKNOWN,
    icon: 'extend',
  },
];

const DATA_PRODUCT_TRANSFORMATION =
  'meta::external::catalog::dataProduct::transformation';

/**
 * The platform's functions for a data product's definitions, which its plan
 * generation knows; they aren't in the open-source engine, so the engine test
 * doesn't check them
 */
const DATA_PRODUCT_RELATION_FUNCTIONS: readonly CubeRelationFunction[] = [
  {
    path: `${DATA_PRODUCT_TRANSFORMATION}::latest`,
    label: 'Latest',
    description:
      'Only the latest rows of its input, with the same columns and types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
    icon: 'filter',
  },
  {
    path: `${DATA_PRODUCT_TRANSFORMATION}::asOf`,
    label: 'As Of',
    description:
      'Only the rows of its input in effect on the business date it is given, with the same columns and types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
    icon: 'filter',
  },
  {
    path: `${DATA_PRODUCT_TRANSFORMATION}::asReproducible`,
    label: 'As Reproducible',
    description:
      'The rows of its input at the watermark it is given, which makes the access point reproducible, with the same columns and types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
    icon: 'filter',
  },
];

const LAKEHOUSE = 'meta::lakehouse';

/**
 * The platform's functions that read a lakehouse's rows at a watermark or at
 * given batches, which its plan generation knows; they aren't in the
 * open-source engine, so the engine test doesn't check them
 */
const LAKEHOUSE_RELATION_FUNCTIONS: readonly CubeRelationFunction[] = [
  {
    path: `${LAKEHOUSE}::forWatermarkId`,
    label: 'For Watermark ID',
    description:
      'The rows of its input at the watermark it names, with the same columns and types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
    icon: 'filter',
  },
  {
    path: `${LAKEHOUSE}::forVectorJSON`,
    label: 'For Vector JSON',
    description:
      'The rows of its input in the batches it is given, one for each ingest definition, with the same columns and types.',
    relationInputs: 1,
    columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
    icon: 'filter',
  },
];

/** The relation functions Cube knows, beside its own steps: see the top of this file to add one */
export const CUBE_RELATION_FUNCTIONS: readonly CubeRelationFunction[] = [
  ...ENGINE_RELATION_FUNCTIONS,
  ...DATA_PRODUCT_RELATION_FUNCTIONS,
  ...LAKEHOUSE_RELATION_FUNCTIONS,
];

const byPath = new Map(
  CUBE_RELATION_FUNCTIONS.map((entry) => [entry.path, entry]),
);
const byShortName = new Map(
  CUBE_RELATION_FUNCTIONS.map((entry) => [
    getCubeRelationFunctionShortName(entry.path),
    entry,
  ]),
);

/**
 * The function in Cube's list a call names: by its path, or by its name alone
 * when the call names it so, e.g. `->union(…)`; `undefined` for any other
 */
export const findCubeRelationFunction = (
  name: string,
): CubeRelationFunction | undefined =>
  name.includes('::') ? byPath.get(name) : byShortName.get(name);
