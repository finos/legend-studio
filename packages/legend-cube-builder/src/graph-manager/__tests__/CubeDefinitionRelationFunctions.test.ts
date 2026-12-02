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
  buildSchemasAndValidity,
  CubeLambdaReadErrorKind,
  RelationFunction,
} from '@finos/legend-cube';
import type { PlainObject } from '@finos/legend-shared';
import {
  describeCubeDefinitionUncheckedFunctions,
  findCubeDefinitionIngestDefinitions,
  readCubeDefinition,
  type CubeDefinitionFlowReading,
  type CubeDefinitionReading,
} from '../CubeDefinitionReader.js';
import DEFINITIONS from './CubeAccessPointDefinitions.json' with { type: 'json' };

// A definition that calls a function that takes relations and gives one,
// which Cube has no step of its own for: of Cube's list, e.g. `->union(…)`,
// drawn as a step whose columns follow its entry's rule, e.g. a data
// product's `->latest()`, which keeps its input's; of any other, drawn as a
// step whose columns aren't known, the steps after it unchecked. The data is
// made up.

const INGEST_DEFINITION = DEFINITIONS.ingestDefinition;

const withIngestDefinition = {
  getIngestDefinition: (path: string): PlainObject | undefined =>
    path === INGEST_DEFINITION
      ? (DEFINITIONS.ingestDefinitionContent as PlainObject)
      : undefined,
};

const asFlow = (reading: CubeDefinitionReading): CubeDefinitionFlowReading => {
  if (reading.kind !== 'flow') {
    throw new Error(`Refused: ${reading.message}`);
  }
  return reading;
};

const lambdaOf = (body: unknown, parameters: unknown[] = []): unknown => ({
  _type: 'lambda',
  parameters,
  body: [body],
});

const dataSet = (name: string): unknown => ({
  _type: 'classInstance',
  type: 'I',
  value: { metadata: false, path: [INGEST_DEFINITION, name] },
});

const call = (name: string, ...parameters: unknown[]): unknown => ({
  _type: 'func',
  function: name,
  parameters,
});

const column = (row: string, name: string): unknown => ({
  _type: 'property',
  parameters: [{ _type: 'var', name: row }],
  property: name,
});

const select = (relation: unknown, ...names: string[]): unknown =>
  call('select', relation, {
    _type: 'classInstance',
    type: 'colSpecArray',
    value: { colSpecs: names.map((name) => ({ name })) },
  });

/** `->filter(p | $p.<name> == '<value>')` */
const filter = (relation: unknown, name: string, value: string): unknown =>
  call('filter', relation, {
    _type: 'lambda',
    parameters: [{ _type: 'var', name: 'p' }],
    body: [call('equal', column('p', name), { _type: 'string', value })],
  });

const COLUMNS = ['BUSINESS_DATE', 'INSTRUMENT_ID', 'QUANTITY'];

const stepTypes = (flow: CubeDefinitionFlowReading): string[] =>
  flow.steps.map((step) => step.type);

const relationFunctionOf = (
  flow: CubeDefinitionFlowReading,
  stepId: string,
): RelationFunction => {
  const node = flow.query.nodes.find((each) => each.id === stepId);
  if (!(node instanceof RelationFunction)) {
    throw new Error(`${stepId} is no relation function's step`);
  }
  return node;
};

const columnsOf = (
  flow: CubeDefinitionFlowReading,
  stepId: string,
): string[] | undefined =>
  buildSchemasAndValidity(flow.query)
    .schemas.get(stepId)
    ?.columns.map(
      (each) =>
        `${each.name}${each.nullable ? '?' : ''}: ${each.type.displayName}`,
    );

describe('A function Cube has no step for, and no list entry', () => {
  test('is drawn as a step, its columns not known, so the steps after it are unchecked', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          filter(
            call('deduplicate', dataSet('EOD_POSITIONS')),
            'STATUS',
            'OPEN',
          ),
        ),
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual([
      'ingestDataset',
      RelationFunction.TYPE,
      'filter',
    ]);
    const [, deduplicate, filtered] = flow.steps;
    expect(flow.relationFunctions).toEqual([
      {
        stepId: deduplicate?.id,
        name: 'deduplicate',
        listed: false,
        columnsKnown: false,
      },
    ]);
    const node = relationFunctionOf(flow, deduplicate?.id ?? '');
    expect(node.title).toBe('deduplicate()');
    expect(node.definition).toBeUndefined();
    expect(columnsOf(flow, deduplicate?.id ?? '')).toBeUndefined();
    expect(flow.uncheckedStepIds).toEqual([filtered?.id]);
    expect(describeCubeDefinitionUncheckedFunctions(flow)).toBe(
      "Cube doesn't know the columns deduplicate() gives, so the steps after it aren't checked.",
    );
  });

  test('at the end of the definition, gives its rows, with no note', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(call('deduplicate', dataSet('EOD_POSITIONS'))),
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual(['ingestDataset', RelationFunction.TYPE]);
    expect(flow.outputStepId).toBe(flow.steps[1]?.id);
    expect(describeCubeDefinitionUncheckedFunctions(flow)).toBeUndefined();
  });

  test('keeps the values it takes after its rows, as Pure prints them', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          call('latestAsOf', dataSet('EOD_POSITIONS'), {
            _type: 'strictDate',
            value: '2026-01-31',
          }),
        ),
        withIngestDefinition,
      ),
    );
    const node = relationFunctionOf(flow, flow.outputStepId);
    expect(node.values).toEqual(['%2026-01-31']);
  });

  test('is still refused when what it takes first is no rows, e.g. a date', () => {
    const reading = readCubeDefinition(
      lambdaOf(
        call('deduplicate', { _type: 'strictDate', value: '2026-01-31' }),
      ),
      withIngestDefinition,
    );
    expect(reading.kind).toBe('refused');
    expect(reading.kind === 'refused' ? reading.reason : undefined).toBe(
      CubeLambdaReadErrorKind.NO_STEP,
    );
  });
});

describe("A function of Cube's list", () => {
  test('a set operation has the columns of its inputs, so the steps after it are checked', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          filter(
            call(
              'union',
              select(dataSet('EOD_POSITIONS'), ...COLUMNS),
              select(dataSet('CLIENT_POSITIONS'), ...COLUMNS),
            ),
            'INSTRUMENT_ID',
            'XYZ',
          ),
        ),
        withIngestDefinition,
      ),
    );
    const union = flow.steps.find(
      (step) => step.type === RelationFunction.TYPE,
    );
    expect(union?.inputs).toHaveLength(2);
    const node = relationFunctionOf(flow, union?.id ?? '');
    expect(node.title).toBe('Union');
    expect(node.portLabels).toEqual(['First', 'Second']);
    expect(flow.relationFunctions).toEqual([
      { stepId: union?.id, name: 'union', listed: true, columnsKnown: true },
    ]);
    expect(columnsOf(flow, union?.id ?? '')).toEqual(
      columnsOf(flow, union?.inputs[0] ?? ''),
    );
    expect(flow.uncheckedStepIds).toEqual([]);
    expect(describeCubeDefinitionUncheckedFunctions(flow)).toBeUndefined();
  });

  test('is found by its path too', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          call(
            'meta::pure::functions::relation::except',
            select(dataSet('EOD_POSITIONS'), ...COLUMNS),
            select(dataSet('CLIENT_POSITIONS'), ...COLUMNS),
          ),
        ),
        withIngestDefinition,
      ),
    );
    const node = relationFunctionOf(flow, flow.outputStepId);
    expect(node.title).toBe('Except');
    expect(flow.relationFunctions[0]?.listed).toBe(true);
  });

  test("a data product's latest() keeps its input's columns and types, so the steps after it are checked", () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          filter(
            call('latest', select(dataSet('EOD_POSITIONS'), ...COLUMNS)),
            'INSTRUMENT_ID',
            'XYZ',
          ),
        ),
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual([
      'ingestDataset',
      'restrict',
      RelationFunction.TYPE,
      'filter',
    ]);
    const [, restricted, latest, filtered] = flow.steps;
    const node = relationFunctionOf(flow, latest?.id ?? '');
    expect(node.title).toBe('Latest');
    expect(flow.relationFunctions).toEqual([
      { stepId: latest?.id, name: 'latest', listed: true, columnsKnown: true },
    ]);
    expect(columnsOf(flow, latest?.id ?? '')).toEqual(
      columnsOf(flow, restricted?.id ?? ''),
    );
    expect(columnsOf(flow, latest?.id ?? '')).toHaveLength(COLUMNS.length);
    expect(columnsOf(flow, filtered?.id ?? '')).toEqual(
      columnsOf(flow, latest?.id ?? ''),
    );
    expect(flow.uncheckedStepIds).toEqual([]);
    expect(describeCubeDefinitionUncheckedFunctions(flow)).toBeUndefined();
  });

  test('latest() is found by its path too, and not taken for a source', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          call(
            'meta::external::catalog::dataProduct::transformation::latest',
            dataSet('EOD_POSITIONS'),
          ),
        ),
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual(['ingestDataset', RelationFunction.TYPE]);
    expect(relationFunctionOf(flow, flow.outputStepId).title).toBe('Latest');
  });

  test('the data sets of each relation it takes are found, to load their definitions', () => {
    expect(
      findCubeDefinitionIngestDefinitions(
        lambdaOf(
          call(
            'union',
            select(dataSet('EOD_POSITIONS'), ...COLUMNS),
            call('latest', select(dataSet('CLIENT_POSITIONS'), ...COLUMNS)),
          ),
        ),
      ),
    ).toEqual([INGEST_DEFINITION]);
  });

  test('an as-of join has the first input’s columns, then the second’s, which may be empty', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          filter(
            call(
              'asOfJoin',
              select(dataSet('EOD_POSITIONS'), 'LEGAL_ENTITY_ID', 'QUANTITY'),
              dataSet('LEGAL_ENTITIES'),
              {
                _type: 'lambda',
                parameters: [
                  { _type: 'var', name: 'a' },
                  { _type: 'var', name: 'b' },
                ],
                body: [
                  call(
                    'equal',
                    column('a', 'LEGAL_ENTITY_ID'),
                    column('b', 'LEI'),
                  ),
                ],
              },
            ),
            'COUNTRY',
            'GB',
          ),
        ),
        withIngestDefinition,
      ),
    );
    const join = flow.steps.find((step) => step.type === RelationFunction.TYPE);
    const node = relationFunctionOf(flow, join?.id ?? '');
    expect(node.title).toBe('As-Of Join');
    expect(node.values).toEqual(['{a, b | $a.LEGAL_ENTITY_ID == $b.LEI}']);
    expect(
      columnsOf(flow, join?.id ?? '')?.map((each) => each.split(':')[0]),
    ).toEqual([
      'LEGAL_ENTITY_ID',
      'QUANTITY',
      'LEI?',
      'LEGAL_ENTITY_NAME?',
      'COUNTRY?',
    ]);
    expect(flow.uncheckedStepIds).toEqual([]);
  });

  test('an entry whose columns Cube doesn’t know leaves the steps after it unchecked, and says so', () => {
    const flow = asFlow(
      readCubeDefinition(
        lambdaOf(
          filter(
            call('project', dataSet('EOD_POSITIONS'), {
              _type: 'classInstance',
              type: 'colSpecArray',
              value: {
                colSpecs: [
                  {
                    name: 'DESK_NAME',
                    function1: {
                      _type: 'lambda',
                      parameters: [{ _type: 'var', name: 'r' }],
                      body: [column('r', 'DESK')],
                    },
                  },
                ],
              },
            }),
            'DESK_NAME',
            'Rates',
          ),
        ),
        withIngestDefinition,
      ),
    );
    expect(flow.relationFunctions[0]).toMatchObject({
      name: 'project',
      listed: true,
      columnsKnown: false,
    });
    expect(describeCubeDefinitionUncheckedFunctions(flow)).toBe(
      "Cube doesn't know the columns Project gives, so the steps after it aren't checked.",
    );
  });
});
