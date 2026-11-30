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
  CUBE_QUERY_READER_MESSAGE,
  CubeLambdaReadErrorKind,
  ExpressionFilter,
  Extend,
  Filter,
  Group,
  ingestAccessor,
  IngestDatasetQualifier,
  IngestDatasetSource,
  isSameCubeIR,
  TypeFamily,
  type IR,
} from '@finos/legend-cube';
import type { PlainObject } from '@finos/legend-shared';
import { CUBE_DEFINITION_FLOW_MESSAGE } from '../../__lib__/LegendCubeDefinitionFlowLabels.js';
import {
  describeCubeDefinitionMaterializedViews,
  findCubeDefinitionIngestDefinitions,
  readCubeDefinition,
  type CubeDefinitionFlowReading,
  type CubeDefinitionReading,
} from '../CubeDefinitionReader.js';
import { readCubeLambdaJson } from '../protocol/pure/CubeProtocolJson.js';
import DEFINITIONS from './CubeAccessPointDefinitions.json' with { type: 'json' };

// A data product's access point definitions, as the data product carries
// them: the engine's grammar's JSON of each one's Pure (each `#I{…}#` read as
// the engine's parser reads one), and the ingest definition its data sets
// are in, as Depot gives its content. The data is made up.

const INGEST_DEFINITION = DEFINITIONS.ingestDefinition;
const { accessPoints } = DEFINITIONS;

/** The host's ingest definitions: the one the access points read */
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

const stepTypes = (flow: CubeDefinitionFlowReading): string[] =>
  flow.steps.map((step) => step.type);

/** A lambda of one query, as the engine's grammar gives one */
const queryOf = (body: unknown): unknown => ({
  _type: 'lambda',
  parameters: [],
  body: [body],
});

/** The relation of an access point's definition, as JSON */
const relationOf = (key: keyof typeof accessPoints): unknown =>
  (accessPoints[key] as { body: unknown[] }).body[0];

/** A parameter as the engine's grammar declares one: its name, type and multiplicity */
const parameterOf = (
  name: string,
  type?: string,
  multiplicity: [number, number | undefined] = [1, 1],
): unknown => ({
  _type: 'var',
  name,
  ...(type === undefined
    ? {}
    : {
        genericType: {
          rawType: { _type: 'packageableType', fullPath: type },
          typeArguments: [],
          multiplicityArguments: [],
          typeVariableValues: [],
        },
      }),
  multiplicity: {
    lowerBound: multiplicity[0],
    ...(multiplicity[1] === undefined ? {} : { upperBound: multiplicity[1] }),
  },
});

/** A lambda of one query that takes parameters, as the engine's grammar gives one */
const queryWith = (parameters: unknown[], body: unknown): unknown => ({
  _type: 'lambda',
  parameters,
  body: [body],
});

const variableOf = (name: string): unknown => ({ _type: 'var', name });

/** `<relation>->filter(p|<predicate>)` */
const filterOf = (relation: unknown, predicate: unknown): unknown => ({
  _type: 'func',
  function: 'filter',
  parameters: [
    relation,
    {
      _type: 'lambda',
      parameters: [variableOf('p')],
      body: [predicate],
    },
  ],
});

/** `$p.<column>` */
const columnOf = (column: string): unknown => ({
  _type: 'property',
  property: column,
  parameters: [variableOf('p')],
});

/** The data set the access points read, `#I{…EOD_POSITIONS}#` */
const EOD_POSITIONS = {
  _type: 'classInstance',
  type: 'I',
  value: { metadata: false, path: [INGEST_DEFINITION, 'EOD_POSITIONS'] },
};

describe("Reading an access point's definition to draw it", () => {
  test('Reads it with no engine, its data sets typed from their ingest definition, every step checked', () => {
    const flow = asFlow(
      readCubeDefinition(
        accessPoints.POSITIONS_BY_LEGAL_ENTITY,
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual([
      IngestDatasetSource.TYPE,
      'filter',
      IngestDatasetSource.TYPE,
      'join',
      'group',
    ]);
    const [positions, filter, entities, join, group] = flow.steps;
    expect(flow.outputStepId).toBe(group?.id);
    expect(join?.inputs).toEqual([filter?.id, entities?.id]);
    expect(group?.inputs).toEqual([join?.id]);
    expect(
      [positions, entities].map((step) => {
        const node = flow.query.getNode(step?.id ?? '') as IngestDatasetSource;
        return [node.ingestDefinition, node.dataSet, node.resolution.kind];
      }),
    ).toEqual([
      [INGEST_DEFINITION, 'EOD_POSITIONS', 'resolved'],
      [INGEST_DEFINITION, 'LEGAL_ENTITIES', 'resolved'],
    ]);
    expect(flow.uncheckedStepIds).toEqual([]);
    expect(flow.unknownDataSets).toEqual([]);
    expect(flow.lets.size).toBe(0);
    // the group's sums are new columns of the output
    expect(
      buildSchemasAndValidity(flow.query)
        .schemas.get(flow.outputStepId)
        ?.names(),
    ).toEqual([
      'BUSINESS_DATE',
      'LEGAL_ENTITY_ID',
      'LEGAL_ENTITY_NAME',
      'INSTRUMENT_ID',
      'TOTAL_QUANTITY',
      'TOTAL_MARKET_VALUE_USD',
    ]);
  });

  test("Reads a group's sum named like the column it adds up, which only Cube's editor refuses, checked", () => {
    const flow = asFlow(
      readCubeDefinition(accessPoints.POSITIONS_BY_DESK, withIngestDefinition),
    );
    expect(stepTypes(flow)).toEqual([
      IngestDatasetSource.TYPE,
      'filter',
      'group',
    ]);
    expect(flow.uncheckedStepIds).toEqual([]);
    const group = flow.query.getNode(flow.outputStepId) as Group;
    expect(group).toBeInstanceOf(Group);
    expect(group.allowsInputNames).toBe(true);
    const { schemas, validity } = buildSchemasAndValidity(flow.query);
    expect([...validity.values()].flat()).toEqual([]);
    expect(schemas.get(group.id)?.names()).toEqual([
      'BUSINESS_DATE',
      'DESK',
      'QUANTITY',
      'MARKET_VALUE_USD',
    ]);
  });

  test("Draws a data set by name when the host doesn't have its ingest definition, or Cube can't read it, the steps after it unchecked", () => {
    [
      {},
      { getIngestDefinition: (): PlainObject | undefined => undefined },
      { getIngestDefinition: (): PlainObject => ({ _type: 'nothing' }) },
    ].forEach((options) => {
      const flow = asFlow(
        readCubeDefinition(accessPoints.POSITIONS_BY_BOOK, options),
      );
      expect(stepTypes(flow)).toEqual([
        IngestDatasetSource.TYPE,
        'filter',
        'group',
      ]);
      const [source, filter, group] = flow.steps;
      expect(
        (flow.query.getNode(source?.id ?? '') as IngestDatasetSource).resolution
          .kind,
      ).toBe('unresolved');
      expect(flow.unknownDataSets).toEqual([
        { ingestDefinition: INGEST_DEFINITION, dataSet: 'EOD_POSITIONS' },
      ]);
      expect(flow.uncheckedStepIds).toEqual([filter?.id, group?.id]);
    });
  });

  test('Names a data set its ingest definition lacks once, however often the definition reads it', () => {
    const positions = relationOf('POSITIONS_BY_DESK');
    const flow = asFlow(
      readCubeDefinition(
        queryOf({
          _type: 'func',
          function: 'concatenate',
          parameters: [positions, positions],
        }),
        {
          getIngestDefinition: () => ({
            ...(DEFINITIONS.ingestDefinitionContent as PlainObject),
            datasets: [],
          }),
        },
      ),
    );
    expect(flow.unknownDataSets).toEqual([
      { ingestDefinition: INGEST_DEFINITION, dataSet: 'EOD_POSITIONS' },
    ]);
    expect(
      flow.steps.filter((step) => step.type === IngestDatasetSource.TYPE),
    ).toHaveLength(2);
  });

  test('Keeps the relation each step was read from: the Pure up to it', () => {
    const lambda = accessPoints.POSITIONS_BY_LEGAL_ENTITY;
    const flow = asFlow(readCubeDefinition(lambda, withIngestDefinition));
    const output = flow.steps.find((step) => step.id === flow.outputStepId);
    const relation = (
      readCubeLambdaJson(lambda) as Extract<IR, { k: 'lambda' }>
    ).body[0] as IR;
    expect(isSameCubeIR(output?.ir as IR, relation)).toBe(true);
    expect(flow.steps[0]?.ir).toEqual({
      k: 'ingestAccessor',
      path: [INGEST_DEFINITION, 'EOD_POSITIONS'],
    });
  });

  test('Finds the ingest definitions a definition reads, once each, for the host to load first', () => {
    expect(
      findCubeDefinitionIngestDefinitions(
        accessPoints.POSITIONS_BY_LEGAL_ENTITY,
      ),
    ).toEqual([INGEST_DEFINITION]);
    // one with parameters too
    expect(
      findCubeDefinitionIngestDefinitions(accessPoints.CLIENT_POSITIONS),
    ).toEqual([INGEST_DEFINITION]);
    // a definition Cube can't read reads none it can say
    expect(
      findCubeDefinitionIngestDefinitions({
        _type: 'lambda',
        parameters: [],
        body: [EOD_POSITIONS, EOD_POSITIONS],
      }),
    ).toEqual([]);
    expect(findCubeDefinitionIngestDefinitions({})).toEqual([]);
  });

  test("Shows a filter's condition Cube's Filter doesn't write as it is, checked like the steps after it", () => {
    const flow = asFlow(
      readCubeDefinition(
        queryOf(
          filterOf(EOD_POSITIONS, {
            _type: 'func',
            function: 'equal',
            parameters: [columnOf('BOOK_ID'), columnOf('DESK')],
          }),
        ),
        withIngestDefinition,
      ),
    );
    const filter = flow.query.getNode(flow.outputStepId) as ExpressionFilter;
    expect(filter).toBeInstanceOf(ExpressionFilter);
    // no engine gives its text: Cube prints it
    expect(filter.code).toBe('p | $p.BOOK_ID == $p.DESK');
    expect(filter.isUnset()).toBe(false);
    expect(flow.uncheckedStepIds).toEqual([]);
    expect([...buildSchemasAndValidity(flow.query).validity.values()]).toEqual([
      [],
      [],
    ]);
    expect(flow.parameters).toEqual([]);
  });
});

/** The batch metadata of the data set the access points read, `#I{…EOD_POSITIONS|metadata}#`, as legend-graph writes it */
const EOD_POSITIONS_METADATA = {
  _type: 'classInstance',
  type: 'I',
  value: {
    metadata: true,
    accessorQualifier: 'metadata',
    path: [INGEST_DEFINITION, 'EOD_POSITIONS'],
  },
};

/** The columns of a data set's batch metadata, as legend-graph types them */
const METADATA_COLUMNS = [
  'table_name',
  'batch_start_ts_utc',
  'batch_end_ts_utc',
  'batch_status',
  'table_batch_id',
  'ingest_request_id',
  'batch_source_info',
  'additional_metadata',
  'batch_statistics',
];

/** `$p.<column> == '<value>'` */
const equalsText = (column: string, value: string): unknown => ({
  _type: 'func',
  function: 'equal',
  parameters: [columnOf(column), { _type: 'string', value }],
});

describe("Reading a definition of a data set's batch metadata", () => {
  test('Types it as legend-graph types the batch metadata, with or without its ingest definition, every step checked', () => {
    // the batches that succeeded
    const lambda = queryOf(
      filterOf(EOD_POSITIONS_METADATA, equalsText('batch_status', 'SUCCESS')),
    );
    // nothing for the host to load first
    expect(findCubeDefinitionIngestDefinitions(lambda)).toEqual([]);
    [withIngestDefinition, {}].forEach((options) => {
      const flow = asFlow(readCubeDefinition(lambda, options));
      expect(stepTypes(flow)).toEqual([IngestDatasetSource.TYPE, 'filter']);
      const source = flow.query.getNode(
        flow.steps[0]?.id ?? '',
      ) as IngestDatasetSource;
      expect(source.qualifier).toBe(IngestDatasetQualifier.METADATA);
      expect([source.ingestDefinition, source.dataSet]).toEqual([
        INGEST_DEFINITION,
        'EOD_POSITIONS',
      ]);
      expect(source.resolution.kind).toBe('resolved');
      expect(flow.uncheckedStepIds).toEqual([]);
      expect(flow.unknownDataSets).toEqual([]);
      expect(
        buildSchemasAndValidity(flow.query)
          .schemas.get(flow.outputStepId)
          ?.names(),
      ).toEqual(METADATA_COLUMNS);
      // the Pure up to the source: its accessor, with its qualifier
      expect(
        isSameCubeIR(
          flow.steps[0]?.ir as IR,
          ingestAccessor(
            [INGEST_DEFINITION, 'EOD_POSITIONS'],
            undefined,
            undefined,
            IngestDatasetQualifier.METADATA,
          ),
        ),
      ).toBe(true);
    });
  });

  test("Reads a data set's rows and its batch metadata as two steps, each typed as it reads", () => {
    // each position with its batch's status, the join made up
    const lambda = queryOf({
      _type: 'func',
      function: 'join',
      parameters: [
        EOD_POSITIONS,
        EOD_POSITIONS_METADATA,
        {
          _type: 'property',
          parameters: [
            { _type: 'packageableElementPtr', fullPath: 'JoinKind' },
          ],
          property: 'INNER',
        },
        {
          _type: 'lambda',
          parameters: [variableOf('p'), variableOf('m')],
          body: [
            {
              _type: 'func',
              function: 'equal',
              parameters: [
                columnOf('STATUS'),
                {
                  _type: 'property',
                  property: 'batch_status',
                  parameters: [variableOf('m')],
                },
              ],
            },
          ],
        },
      ],
    });
    // the definition, for the rows
    expect(findCubeDefinitionIngestDefinitions(lambda)).toEqual([
      INGEST_DEFINITION,
    ]);
    const flow = asFlow(readCubeDefinition(lambda, withIngestDefinition));
    expect(stepTypes(flow)).toEqual([
      IngestDatasetSource.TYPE,
      IngestDatasetSource.TYPE,
      'join',
    ]);
    const [rows, metadata] = flow.steps.map(
      (step) => flow.query.getNode(step.id) as IngestDatasetSource,
    );
    expect([rows?.dataSet, rows?.qualifier]).toEqual([
      'EOD_POSITIONS',
      undefined,
    ]);
    expect([metadata?.dataSet, metadata?.qualifier]).toEqual([
      'EOD_POSITIONS',
      IngestDatasetQualifier.METADATA,
    ]);
    expect(flow.uncheckedStepIds).toEqual([]);
    const schemas = buildSchemasAndValidity(flow.query).schemas;
    expect(schemas.get(rows?.id ?? '')?.names()).not.toEqual(METADATA_COLUMNS);
    expect(schemas.get(metadata?.id ?? '')?.names()).toEqual(METADATA_COLUMNS);
    // the join's keys first, as Cube's Join gives them
    expect([...(schemas.get(flow.outputStepId)?.names() ?? [])].sort()).toEqual(
      [
        ...(schemas.get(rows?.id ?? '')?.names() ?? []),
        ...METADATA_COLUMNS,
      ].sort(),
    );
  });

  /** `#I{…EOD_POSITIONS|<qualifier>}#`, as legend-graph writes it */
  const withQualifier = (qualifier: string): unknown =>
    queryOf({
      _type: 'classInstance',
      type: 'I',
      value: {
        metadata: false,
        accessorQualifier: qualifier,
        path: [INGEST_DEFINITION, 'EOD_POSITIONS'],
      },
    });

  /** The columns of the one source a definition reads, by what the host's definition says of it */
  const columnsRead = (
    lambda: unknown,
    host: typeof withIngestDefinition = withIngestDefinition,
  ): { qualifier: unknown; names: string[] } => {
    const flow = asFlow(readCubeDefinition(lambda, host));
    const source = flow.query.getNode(
      flow.steps[0]?.id ?? '',
    ) as IngestDatasetSource;
    return {
      qualifier: source.qualifier,
      names: [
        ...(buildSchemasAndValidity(flow.query)
          .schemas.get(source.id)
          ?.names() ?? []),
      ],
    };
  };

  /** The definition with a write mode, and EOD_POSITIONS with its preprocessors */
  const withWriteMode = (
    writeMode: string,
    preprocessors: string[] = [],
  ): typeof withIngestDefinition => {
    const content = JSON.parse(
      JSON.stringify(DEFINITIONS.ingestDefinitionContent),
    ) as { writeMode?: unknown; datasets: PlainObject[] };
    content.writeMode = { _type: writeMode };
    content.datasets
      .filter((each) => each.name === 'EOD_POSITIONS')
      .forEach((each) => {
        each.preprocessors = preprocessors.map((_type) => ({ _type }));
      });
    return {
      getIngestDefinition: (path: string): PlainObject | undefined =>
        path === INGEST_DEFINITION ? (content as PlainObject) : undefined,
    };
  };

  test.each([
    IngestDatasetQualifier.MILESTONED,
    IngestDatasetQualifier.INCOMING_MILESTONED,
  ])(
    "Reads a data set's %s rows as a source typed as its rows are, as the engine types them",
    (qualifier) => {
      const rows = columnsRead(queryOf(EOD_POSITIONS));
      expect(rows.qualifier).toBeUndefined();
      expect(columnsRead(withQualifier(qualifier))).toEqual({
        qualifier,
        names: rows.names,
      });
      // batch-milestoned, as the engine types the rows
      const milestoned = withWriteMode('batch_milestoned');
      expect(columnsRead(withQualifier(qualifier), milestoned).names).toEqual(
        columnsRead(queryOf(EOD_POSITIONS), milestoned).names,
      );
    },
  );

  test("Reads a data set's incoming rows as a source typed by its append log, whatever its write mode", () => {
    const rows = columnsRead(queryOf(EOD_POSITIONS)).names;
    const incoming = withQualifier(IngestDatasetQualifier.INCOMING);
    // no write mode, and append only: the batch and when it was appended
    [withIngestDefinition, withWriteMode('append_only')].forEach((host) =>
      expect(columnsRead(incoming, host)).toEqual({
        qualifier: IngestDatasetQualifier.INCOMING,
        names: [...rows, 'LAKE_BATCH_ID', 'LAKE_APPEND_TIME'],
      }),
    );
    // batch milestoned: its digest first, but not its batches in and out,
    // which its milestoned rows have
    expect(
      columnsRead(incoming, withWriteMode('batch_milestoned')).names,
    ).toEqual([...rows, 'LAKE_DIGEST', 'LAKE_BATCH_ID', 'LAKE_APPEND_TIME']);
    expect(
      columnsRead(incoming, withWriteMode('batch_milestoned_business_temporal'))
        .names,
    ).toEqual([...rows, 'LAKE_DIGEST', 'LAKE_BATCH_ID', 'LAKE_APPEND_TIME']);
    // no digest when it overwrites on snapshot
    expect(
      columnsRead(
        incoming,
        withWriteMode('batch_milestoned', ['OverwriteOnSnapshot']),
      ).names,
    ).toEqual([...rows, 'LAKE_BATCH_ID', 'LAKE_APPEND_TIME']);
    // the times it is in the lake from and until, when it keeps them
    expect(
      columnsRead(
        incoming,
        withWriteMode('append_only', ['IncludeInZOutZTimestamp']),
      ).names,
    ).toEqual([
      ...rows,
      'LAKE_BATCH_ID',
      'LAKE_APPEND_TIME',
      'LAKE_IN_Z',
      'LAKE_OUT_Z',
    ]);
  });

  test("Needs a definition for every qualifier but a data set's batch metadata", () => {
    [
      undefined,
      ...Object.values(IngestDatasetQualifier).filter(
        (each) => each !== IngestDatasetQualifier.METADATA,
      ),
    ].forEach((qualifier) =>
      expect(
        findCubeDefinitionIngestDefinitions(
          qualifier === undefined
            ? queryOf(EOD_POSITIONS)
            : withQualifier(qualifier),
        ),
      ).toEqual([INGEST_DEFINITION]),
    );
    expect(
      findCubeDefinitionIngestDefinitions(queryOf(EOD_POSITIONS_METADATA)),
    ).toEqual([]);
  });

  test("Refuses a qualifier Cube doesn't know, saying which, as a source", () => {
    expect(
      readCubeDefinition(withQualifier('sideways'), withIngestDefinition),
    ).toEqual({
      kind: 'refused',
      reason: CubeLambdaReadErrorKind.SOURCE,
      message: expect.stringContaining('not #I{…|sideways}#'),
    });
  });
});

/** A materialized view of the ingest definition, as its content declares one: a function over its data sets, no columns */
const viewOf = (name: string): PlainObject => ({
  name,
  primaryKey: ['BUSINESS_DATE', 'DESK'],
  source: {
    _type: 'FunctionSource',
    function: queryOf(
      filterOf(EOD_POSITIONS, equalsText('STATUS', 'SIGNED_OFF')),
    ),
  },
});

/** The host's ingest definitions: the one the access points read, with two views of its data sets */
const withViews = {
  getIngestDefinition: (path: string): PlainObject | undefined =>
    path === INGEST_DEFINITION
      ? {
          ...(DEFINITIONS.ingestDefinitionContent as PlainObject),
          datasets: [
            ...(
              DEFINITIONS.ingestDefinitionContent as {
                datasets: PlainObject[];
              }
            ).datasets,
            viewOf('SIGNED_OFF_POSITIONS'),
            viewOf('DESK_POSITIONS'),
          ],
        }
      : undefined,
};

/** `#I{<definition>.<data set>}#`, as the engine's grammar gives one */
const dataSetOf = (definition: string, dataSet: string): unknown => ({
  _type: 'classInstance',
  type: 'I',
  value: { metadata: false, path: [definition, dataSet] },
});

/** `<relation>->concatenate(<other>)` */
const concatenateOf = (relation: unknown, other: unknown): unknown => ({
  _type: 'func',
  function: 'concatenate',
  parameters: [relation, other],
});

describe('Reading a definition of materialized views', () => {
  test("Draws a view by name, the steps after it unchecked, and lists it as a view, not as columns that couldn't be loaded", () => {
    const flow = asFlow(
      readCubeDefinition(
        queryOf(
          filterOf(
            dataSetOf(INGEST_DEFINITION, 'SIGNED_OFF_POSITIONS'),
            equalsText('DESK', 'RATES'),
          ),
        ),
        withViews,
      ),
    );
    expect(stepTypes(flow)).toEqual([IngestDatasetSource.TYPE, 'filter']);
    const [source, filter] = flow.steps;
    expect(
      (flow.query.getNode(source?.id ?? '') as IngestDatasetSource).resolution
        .kind,
    ).toBe('unresolved');
    expect(flow.uncheckedStepIds).toEqual([filter?.id]);
    expect(flow.unknownDataSets).toEqual([]);
    expect(flow.materializedViews).toEqual([
      { ingestDefinition: INGEST_DEFINITION, dataSet: 'SIGNED_OFF_POSITIONS' },
    ]);
    expect(describeCubeDefinitionMaterializedViews(flow)).toBe(
      "SIGNED_OFF_POSITIONS is a materialized view, whose columns Cube doesn't read yet, so the steps after it aren't checked.",
    );
  });

  test("Lists each view once, apart from a data set whose ingest definition the host doesn't have", () => {
    const signedOff = dataSetOf(INGEST_DEFINITION, 'SIGNED_OFF_POSITIONS');
    const flow = asFlow(
      readCubeDefinition(
        queryOf(
          concatenateOf(
            concatenateOf(
              concatenateOf(signedOff, signedOff),
              dataSetOf(INGEST_DEFINITION, 'DESK_POSITIONS'),
            ),
            dataSetOf('markets::ingest::OtherIngest', 'TRADES'),
          ),
        ),
        withViews,
      ),
    );
    expect(flow.materializedViews).toEqual([
      { ingestDefinition: INGEST_DEFINITION, dataSet: 'SIGNED_OFF_POSITIONS' },
      { ingestDefinition: INGEST_DEFINITION, dataSet: 'DESK_POSITIONS' },
    ]);
    // a definition the host doesn't have: its columns couldn't be loaded
    expect(flow.unknownDataSets).toEqual([
      { ingestDefinition: 'markets::ingest::OtherIngest', dataSet: 'TRADES' },
    ]);
    expect(describeCubeDefinitionMaterializedViews(flow)).toBe(
      "SIGNED_OFF_POSITIONS and DESK_POSITIONS are materialized views, whose columns Cube doesn't read yet, so the steps after them aren't checked.",
    );
  });

  test("Can't tell a view without its ingest definition, nor needs it for a view's batch metadata", () => {
    const view = dataSetOf(INGEST_DEFINITION, 'SIGNED_OFF_POSITIONS');
    // no definition: its columns couldn't be loaded, view or not
    const unloaded = asFlow(readCubeDefinition(queryOf(view), {}));
    expect(unloaded.materializedViews).toEqual([]);
    expect(unloaded.unknownDataSets).toEqual([
      { ingestDefinition: INGEST_DEFINITION, dataSet: 'SIGNED_OFF_POSITIONS' },
    ]);
    expect(describeCubeDefinitionMaterializedViews(unloaded)).toBeUndefined();
    // a view's batch metadata has the columns of any data set's
    const metadata = asFlow(
      readCubeDefinition(
        queryOf({
          _type: 'classInstance',
          type: 'I',
          value: {
            metadata: true,
            accessorQualifier: 'metadata',
            path: [INGEST_DEFINITION, 'SIGNED_OFF_POSITIONS'],
          },
        }),
        withViews,
      ),
    );
    expect(metadata.materializedViews).toEqual([]);
    expect(metadata.unknownDataSets).toEqual([]);
    expect(metadata.uncheckedStepIds).toEqual([]);
  });
});

describe("Reading a definition's parameters", () => {
  test('Reads a filter on parameters as a filter by expression, and lists each parameter with its type and the steps that read it', () => {
    const flow = asFlow(
      readCubeDefinition(accessPoints.CLIENT_POSITIONS, withIngestDefinition),
    );
    expect(stepTypes(flow)).toEqual([
      IngestDatasetSource.TYPE,
      ExpressionFilter.TYPE,
      'restrict',
    ]);
    const [source, filter, restrict] = flow.steps;
    expect(flow.outputStepId).toBe(restrict?.id);
    const node = flow.query.getNode(filter?.id ?? '') as ExpressionFilter;
    expect(node.code).toBe(
      'p | ($p.BUSINESS_DATE == $businessDate) && ($p.CLIENT_ACCOUNT_ID == $clientAccountId)',
    );
    expect(
      (flow.query.getNode(source?.id ?? '') as IngestDatasetSource).resolution
        .kind,
    ).toBe('resolved');
    expect(flow.uncheckedStepIds).toEqual([]);
    expect(flow.unknownDataSets).toEqual([]);
    const { schemas, validity } = buildSchemasAndValidity(flow.query);
    expect([...validity.values()].flat()).toEqual([]);
    expect(schemas.get(flow.outputStepId)?.names()).toEqual([
      'BUSINESS_DATE',
      'CLIENT_ACCOUNT_ID',
      'INSTRUMENT_ID',
      'QUANTITY',
    ]);
    expect(
      flow.parameters.map((parameter) => [
        parameter.name,
        parameter.type?.fullName,
        parameter.type?.family,
        parameter.multiplicity,
        parameter.stepIds,
      ]),
    ).toEqual([
      [
        'businessDate',
        'StrictDate',
        TypeFamily.STRICT_DATE,
        '[1]',
        [filter?.id],
      ],
      ['clientAccountId', 'String', TypeFamily.STRING, '[1]', [filter?.id]],
    ]);
  });

  test("Lists a parameter no step reads, one of a type Cube doesn't know, and one with no type", () => {
    const flow = asFlow(
      readCubeDefinition(
        queryWith(
          [
            parameterOf('desk', 'meta::pure::precisePrimitives::Varchar'),
            parameterOf('status', 'markets::PositionStatus', [0, 1]),
            parameterOf('asOf'),
          ],
          filterOf(EOD_POSITIONS, {
            _type: 'func',
            function: 'equal',
            parameters: [columnOf('DESK'), variableOf('desk')],
          }),
        ),
        withIngestDefinition,
      ),
    );
    const filter = flow.steps[1];
    expect(
      flow.parameters.map((parameter) => [
        parameter.name,
        parameter.type?.displayName,
        parameter.type?.family,
        parameter.multiplicity,
        parameter.stepIds,
      ]),
    ).toEqual([
      ['desk', 'Varchar', TypeFamily.OPAQUE, '[1]', [filter?.id]],
      ['status', 'PositionStatus', TypeFamily.OPAQUE, '[0..1]', []],
      ['asOf', undefined, undefined, '[1]', []],
    ]);
  });

  test('Reads a parameter of many values, and one in a new column, where the steps keep the Pure as it is', () => {
    const flow = asFlow(
      readCubeDefinition(
        queryWith(
          [
            parameterOf('books', 'String', [0, undefined]),
            parameterOf('asOf', 'StrictDate'),
          ],
          {
            _type: 'func',
            function: 'extend',
            parameters: [
              filterOf(EOD_POSITIONS, {
                _type: 'func',
                function: 'in',
                parameters: [columnOf('BOOK_ID'), variableOf('books')],
              }),
              {
                _type: 'classInstance',
                type: 'colSpec',
                value: {
                  name: 'AS_OF',
                  function1: {
                    _type: 'lambda',
                    parameters: [variableOf('p')],
                    body: [variableOf('asOf')],
                  },
                },
              },
            ],
          },
        ),
        withIngestDefinition,
      ),
    );
    expect(stepTypes(flow)).toEqual([
      IngestDatasetSource.TYPE,
      ExpressionFilter.TYPE,
      Extend.TYPE,
    ]);
    const [, filter, extend] = flow.steps;
    expect(
      flow.parameters.map((parameter) => [
        parameter.name,
        parameter.multiplicity,
        parameter.stepIds,
      ]),
    ).toEqual([
      ['books', '[*]', [filter?.id]],
      ['asOf', '[1]', [extend?.id]],
    ]);
  });

  test("Reads a lambda's own parameter named like the definition's as the lambda's", () => {
    const flow = asFlow(
      readCubeDefinition(
        queryWith(
          [parameterOf('p', 'String')],
          filterOf(EOD_POSITIONS, {
            _type: 'func',
            function: 'equal',
            parameters: [
              columnOf('STATUS'),
              { _type: 'string', value: 'SIGNED_OFF' },
            ],
          }),
        ),
        withIngestDefinition,
      ),
    );
    expect(flow.query.getNode(flow.outputStepId)).toBeInstanceOf(Filter);
    expect(flow.parameters.map((parameter) => parameter.stepIds)).toEqual([[]]);
  });
});

describe("Refusing a definition Cube can't draw", () => {
  test("Refuses a parameter where Cube can't show one, naming the function, with a kind a host can count", () => {
    const n = parameterOf('n', 'Integer');
    const limit = (relation: unknown, size: unknown): unknown => ({
      _type: 'func',
      function: 'limit',
      parameters: [relation, size],
    });
    // a size, below a filter on another parameter Cube does show
    expect(
      readCubeDefinition(
        queryWith(
          [parameterOf('desk', 'String'), n],
          limit(
            filterOf(EOD_POSITIONS, {
              _type: 'func',
              function: 'equal',
              parameters: [columnOf('DESK'), variableOf('desk')],
            }),
            variableOf('n'),
          ),
        ),
        withIngestDefinition,
      ),
    ).toEqual({
      kind: 'refused',
      reason: CubeLambdaReadErrorKind.PARAMETERS,
      functionName: 'limit',
      message: CUBE_QUERY_READER_MESSAGE.PARAMETER('limit', ['n']),
    });
    // a join's condition
    const join = readCubeDefinition(
      queryWith([parameterOf('lei', 'String')], {
        _type: 'func',
        function: 'join',
        parameters: [
          EOD_POSITIONS,
          {
            _type: 'classInstance',
            type: 'I',
            value: {
              metadata: false,
              path: [INGEST_DEFINITION, 'LEGAL_ENTITIES'],
            },
          },
          {
            _type: 'property',
            property: 'INNER',
            parameters: [
              {
                _type: 'packageableElementPtr',
                fullPath: 'meta::pure::functions::relation::JoinKind',
              },
            ],
          },
          {
            _type: 'lambda',
            parameters: [variableOf('p'), variableOf('e')],
            body: [
              {
                _type: 'func',
                function: 'equal',
                parameters: [columnOf('LEGAL_ENTITY_ID'), variableOf('lei')],
              },
            ],
          },
        ],
      }),
      withIngestDefinition,
    );
    expect(join.kind === 'refused' && [join.reason, join.functionName]).toEqual(
      [CubeLambdaReadErrorKind.PARAMETERS, 'join'],
    );
    // the rows themselves
    expect(
      readCubeDefinition(
        queryWith(
          [parameterOf('rows', 'meta::pure::metamodel::relation::Relation')],
          limit(variableOf('rows'), { _type: 'integer', value: 10 }),
        ),
        withIngestDefinition,
      ),
    ).toEqual({
      kind: 'refused',
      reason: CubeLambdaReadErrorKind.PARAMETERS,
      message: CUBE_QUERY_READER_MESSAGE.PARAMETER_ROWS('rows'),
    });
    // a function Cube has no step for is one step, which shows its values
    // as Pure prints them, so it reads a parameter as any value
    const olap = readCubeDefinition(
      queryWith([n], {
        _type: 'func',
        function: 'olapGroupBy',
        parameters: [EOD_POSITIONS, variableOf('n')],
      }),
      withIngestDefinition,
    );
    expect(olap.kind).toBe('flow');
    expect(
      olap.kind === 'flow' &&
        olap.parameters.map((each) => `${each.name}: ${each.stepIds.join()}`),
    ).toEqual(['n: relationFunction101']);
  });

  test('Refuses a function Cube has no step for whose first value is no rows, naming it', () => {
    expect(
      readCubeDefinition(
        queryOf({
          _type: 'func',
          function: 'olapGroupBy',
          parameters: [{ _type: 'integer', value: 1 }],
        }),
        withIngestDefinition,
      ),
    ).toEqual({
      kind: 'refused',
      reason: CubeLambdaReadErrorKind.NO_STEP,
      functionName: 'olapGroupBy',
      message: CUBE_QUERY_READER_MESSAGE.NO_STEP('olapGroupBy'),
    });
  });

  test('Refuses a source other than an ingest data set, saying which', () => {
    const table = {
      _type: 'classInstance',
      type: '>',
      value: { path: ['db::Store', 'S', 'T'] },
    };
    const accessPoint = {
      _type: 'classInstance',
      type: 'P',
      value: { path: ['demo::Product', 'trades'] },
    };
    const join = (right: unknown): unknown => ({
      _type: 'func',
      function: 'concatenate',
      parameters: [relationOf('POSITIONS_BY_DESK'), right],
    });
    (
      [
        [table, CUBE_DEFINITION_FLOW_MESSAGE.TABLE],
        [accessPoint, CUBE_DEFINITION_FLOW_MESSAGE.ACCESS_POINT],
        [join(table), CUBE_DEFINITION_FLOW_MESSAGE.TABLE],
        [
          { _type: 'func', function: 'demo::trades', parameters: [] },
          CUBE_DEFINITION_FLOW_MESSAGE.FUNCTION('demo::trades'),
        ],
      ] as const
    ).forEach(([source, what]) =>
      expect(readCubeDefinition(queryOf(source), withIngestDefinition)).toEqual(
        {
          kind: 'refused',
          reason: CubeLambdaReadErrorKind.SOURCE,
          message: CUBE_DEFINITION_FLOW_MESSAGE.SOURCE(what),
        },
      ),
    );
  });

  test('Refuses a value Cube has no IR for, and what is no lambda', () => {
    const latest = readCubeDefinition(
      queryOf({
        _type: 'func',
        function: 'filter',
        parameters: [
          relationOf('POSITIONS_BY_BOOK'),
          {
            _type: 'lambda',
            parameters: [{ _type: 'var', name: 'p' }],
            body: [
              {
                _type: 'func',
                function: 'equal',
                parameters: [
                  {
                    _type: 'property',
                    property: 'BUSINESS_DATE',
                    parameters: [{ _type: 'var', name: 'p' }],
                  },
                  { _type: 'latestDate' },
                ],
              },
            ],
          },
        ],
      }),
      withIngestDefinition,
    );
    expect(latest.kind === 'refused' && latest.reason).toBe(
      CubeLambdaReadErrorKind.VALUE,
    );
    const notALambda = readCubeDefinition(
      { _type: 'integer', value: 1 },
      withIngestDefinition,
    );
    expect(notALambda.kind === 'refused' && notALambda.reason).toBe(
      CubeLambdaReadErrorKind.SHAPE,
    );
  });
});
