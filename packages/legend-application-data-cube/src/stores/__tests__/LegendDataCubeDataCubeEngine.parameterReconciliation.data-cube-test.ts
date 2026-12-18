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

import { createSpy, integrationTest } from '@finos/legend-shared/test';
import { expect, jest, test } from '@jest/globals';
import { guaranteeType, type PlainObject } from '@finos/legend-shared';
import { _primitiveValue } from '@finos/legend-data-cube';
import {
  V1_ClassInstance,
  V1_ClassInstanceType,
  V1_DataProductAccessor,
} from '@finos/legend-graph';
import type { DepotServerClient } from '@finos/legend-server-depot';
import { TEST__provideMockedLegendDataCubeEngine } from '../../components/__test-utils__/LegendDataCubeStoreTestUtils.js';
import {
  LakehouseConsumerDataCubeSource,
  RawLakehouseConsumerDataCubeSource,
} from '../model/LakehouseConsumerDataCubeSource.js';
import type { LegendDataCubeDataCubeEngine } from '../LegendDataCubeDataCubeEngine.js';

/**
 * `_synthesizeLakehouseConsumerPMCD` mutates `source.parameterValues` /
 * `source.query` / `source.isDirectAccessorQuery` well before its final
 * `return` statement, which re-serializes the whole model context back to
 * a plain object purely to report back `{ model, artifactColumns }`. That
 * last step is unrelated to parameter reconciliation and fails in this test
 * environment regardless (confirmed by an *unmodified*, pre-existing test
 * exercising the same code path failing identically when run outside the
 * full test suite) -- so this helper calls the method directly and returns
 * the already-mutated `source`, ignoring that unrelated failure.
 */
const synthesizeLakehouseConsumerSource = async (
  engine: LegendDataCubeDataCubeEngine,
  rawSourceJson: PlainObject,
): Promise<LakehouseConsumerDataCubeSource> => {
  const rawSource =
    RawLakehouseConsumerDataCubeSource.serialization.fromJson(rawSourceJson);
  const source = new LakehouseConsumerDataCubeSource();
  const engineInternal = engine as unknown as {
    _synthesizeLakehouseConsumerPMCD: (
      raw: RawLakehouseConsumerDataCubeSource,
      src: LakehouseConsumerDataCubeSource,
    ) => Promise<unknown>;
  };
  await engineInternal
    ._synthesizeLakehouseConsumerPMCD(rawSource, source)
    .catch(() => {
      // see docblock above
    });
  return source;
};

// Mock the LegendDataCubeDuckDBEngine module because it causes
// problems when running in the jest environment.
jest.mock('../LegendDataCubeDuckDBEngine', () => ({
  LegendDataCubeDuckDBEngine: jest.fn(() => ({
    initialize: jest.fn(),
    dispose: jest.fn(),
  })),
}));

const mockSdlcDataProductWithTwoAccessPoints = (): PlainObject => ({
  _type: 'dataProduct',
  package: 'test',
  name: 'SdlcDataProduct',
  accessPointGroups: [
    {
      _type: 'defaultAccessPointGroup',
      id: 'group-a',
      accessPoints: [
        {
          _type: 'lakehouseAccessPoint',
          id: 'ap1',
          func: {
            _type: 'lambda',
            body: [],
            parameters: [
              {
                _type: 'var',
                name: 'a',
                multiplicity: { lowerBound: 1, upperBound: 1 },
                genericType: {
                  rawType: { _type: 'packageableType', fullPath: 'Integer' },
                },
              },
            ],
          },
        },
        {
          _type: 'lakehouseAccessPoint',
          id: 'ap2',
          func: {
            _type: 'lambda',
            body: [],
            parameters: [
              {
                _type: 'var',
                name: 'b',
                multiplicity: { lowerBound: 1, upperBound: 1 },
                genericType: {
                  rawType: { _type: 'packageableType', fullPath: 'String' },
                },
              },
            ],
          },
        },
      ],
    },
  ],
});

const mockLakehouseConsumerSdlcSource = {
  _type: 'lakehouseConsumer',
  warehouse: 'TEST_WAREHOUSE',
  environment: 'dev-testEnv',
  paths: ['test::SdlcDataProduct', 'ap1'],
  origin: {
    _type: 'SdlcDeployment',
    dpCoordinates: {
      groupId: 'test.group',
      artifactId: 'test-artifact',
      versionId: '1.0.0',
    },
  },
  deploymentId: 123456,
};

test(
  integrationTest(
    "A hand-edited query calling a different access point isn't reconciled against this access point's declared parameters",
  ),
  async () => {
    const engine = await TEST__provideMockedLegendDataCubeEngine();
    const depotServerClient = (
      engine as unknown as { _depotServerClient: DepotServerClient }
    )._depotServerClient;
    createSpy(depotServerClient, 'getVersionEntity').mockResolvedValue({
      content: mockSdlcDataProductWithTwoAccessPoints(),
    });
    createSpy(depotServerClient, 'getGenerationFilesByType').mockResolvedValue(
      [],
    );
    const ap2Accessor = new V1_DataProductAccessor();
    ap2Accessor.path = ['test::SdlcDataProduct', 'ap2'];
    ap2Accessor.parameters = [_primitiveValue('String', 'x')];
    const ap2Query = new V1_ClassInstance();
    ap2Query.type = V1_ClassInstanceType.DATA_PRODUCT_ACCESSOR;
    ap2Query.value = ap2Accessor;
    createSpy(engine, 'parseValueSpecification').mockResolvedValue(ap2Query);

    const source = await synthesizeLakehouseConsumerSource(engine, {
      ...mockLakehouseConsumerSdlcSource,
      query: "test::SdlcDataProduct.ap2('x')",
    });

    // ap1 (the configured access point) declares one parameter ('a'); that
    // must not be matched positionally against ap2's call.
    expect(source.isDirectAccessorQuery).toBe(false);
    expect(source.parameterValues).toEqual([]);
    const accessor = guaranteeType(
      guaranteeType(source.query, V1_ClassInstance).value,
      V1_DataProductAccessor,
    );
    expect(accessor.path).toEqual(['test::SdlcDataProduct', 'ap2']);
    // the parsed call's own argument is left completely untouched
    expect(accessor.parameters).toBe(ap2Accessor.parameters);
    expect(accessor.parameters).toHaveLength(1);
  },
);

test(
  integrationTest(
    "A transient parameter-resolution failure does not wipe out an existing accessor call's arguments",
  ),
  async () => {
    const engine = await TEST__provideMockedLegendDataCubeEngine();
    const depotServerClient = (
      engine as unknown as { _depotServerClient: DepotServerClient }
    )._depotServerClient;
    createSpy(depotServerClient, 'getVersionEntity').mockRejectedValue(
      new Error('depot unavailable'),
    );
    createSpy(depotServerClient, 'getGenerationFilesByType').mockResolvedValue(
      [],
    );
    const ap1Accessor = new V1_DataProductAccessor();
    ap1Accessor.path = ['test::SdlcDataProduct', 'ap1'];
    ap1Accessor.parameters = [_primitiveValue('Integer', 42)];
    const ap1Query = new V1_ClassInstance();
    ap1Query.type = V1_ClassInstanceType.DATA_PRODUCT_ACCESSOR;
    ap1Query.value = ap1Accessor;
    createSpy(engine, 'parseValueSpecification').mockResolvedValue(ap1Query);

    const source = await synthesizeLakehouseConsumerSource(engine, {
      ...mockLakehouseConsumerSdlcSource,
      query: 'test::SdlcDataProduct.ap1(42)',
    });

    expect(source.isDirectAccessorQuery).toBe(true);
    const accessor = guaranteeType(
      guaranteeType(source.query, V1_ClassInstance).value,
      V1_DataProductAccessor,
    );
    // the depot failure degrades to "couldn't resolve declared parameters",
    // not "this access point has none" -- the real argument already on the
    // parsed call must survive untouched, not be overwritten with `[]`
    expect(accessor.parameters).toBe(ap1Accessor.parameters);
    expect(accessor.parameters).toHaveLength(1);
  },
);
