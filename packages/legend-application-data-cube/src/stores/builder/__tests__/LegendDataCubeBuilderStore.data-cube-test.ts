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

// NOTE: this must come first to break an existing module cycle
// (builder component -> store provider -> builder store -> builder component).
import '../../../components/builder/LegendDataCubeBuilder.js';
import { expect, jest, test } from '@jest/globals';
import { createSpy, unitTest } from '@finos/legend-shared/test';
import { DataCubeSpecification } from '@finos/legend-data-cube';
import {
  LegendDataCubeBuilderState,
  type LegendDataCubeBuilderStore,
} from '../LegendDataCubeBuilderStore.js';
import { BuilderSpecificationUpdateResult } from '../../LegendDataCubeDataCubeEngine.js';
import { LakehouseConsumerDataCubeSource } from '../../model/LakehouseConsumerDataCubeSource.js';
import { TEST__provideMockedLegendDataCubeBuilderStore } from '../../../components/__test-utils__/LegendDataCubeStoreTestUtils.js';

// the factory is hoisted above the `@jest/globals` import, so it must not
// reference `jest` itself - plain functions only (see
// LegendDataCubeCreatorState.data-cube-test.ts for the same constraint)
jest.mock('../../LegendDataCubeDuckDBEngine', () => ({
  LegendDataCubeDuckDBEngine: function LegendDataCubeDuckDBEngine() {
    return {
      initialize: () => Promise.resolve(),
      dispose: () => Promise.resolve(),
    };
  },
}));

const TEST_DATA__rawLakehouseConsumerSource = {
  warehouse: 'TEST_WAREHOUSE',
  environment: 'DEVELOPMENT',
  paths: ['test::dp', 'ap1'],
};

const buildStoreWithLakehouseConsumerBuilder =
  async (): Promise<LegendDataCubeBuilderStore> => {
    const builderStore = await TEST__provideMockedLegendDataCubeBuilderStore();
    const specification = new DataCubeSpecification();
    specification.source = TEST_DATA__rawLakehouseConsumerSource;
    builderStore.setBuilder(
      new LegendDataCubeBuilderState(
        builderStore,
        specification,
        undefined,
        new LakehouseConsumerDataCubeSource(),
      ),
    );
    return builderStore;
  };

test(
  unitTest(
    'updateBuilderWithNewSpecification returns SKIPPED when an update is already in progress',
  ),
  async () => {
    const builderStore = await buildStoreWithLakehouseConsumerBuilder();
    const processSource = createSpy(builderStore.engine, 'processSource');
    builderStore.queryEditorState.inProgress();

    const result = await builderStore.updateBuilderWithNewSpecification({
      code: '#P{test::dp.ap1}#()',
      queryChanged: false,
    });

    expect(result).toBe(BuilderSpecificationUpdateResult.SKIPPED);
    expect(processSource).not.toHaveBeenCalled();
  },
);

test(
  unitTest(
    'updateBuilderWithNewSpecification returns APPLIED and reloads the builder on success',
  ),
  async () => {
    const builderStore = await buildStoreWithLakehouseConsumerBuilder();
    const originalBuilder = builderStore.builder;
    const newSource = new LakehouseConsumerDataCubeSource();
    createSpy(builderStore.engine, 'processSource').mockResolvedValue(
      newSource,
    );
    const newSpecification = new DataCubeSpecification();
    createSpy(
      builderStore.engine,
      'generateBaseSpecification',
    ).mockResolvedValue(newSpecification);

    const result = await builderStore.updateBuilderWithNewSpecification({
      code: "#P{test::dp.ap1}#('x')",
      queryChanged: true,
    });

    expect(result).toBe(BuilderSpecificationUpdateResult.APPLIED);
    expect(builderStore.queryEditorState.hasSucceeded).toBe(true);
    // the builder was swapped for a freshly-reloaded one, not left as-is
    expect(builderStore.builder).not.toBe(originalBuilder);
    expect(builderStore.builder?.source).toBe(newSource);
  },
);

test(
  unitTest(
    'updateBuilderWithNewSpecification returns FAILED and alerts, without warning as if skipped',
  ),
  async () => {
    const builderStore = await buildStoreWithLakehouseConsumerBuilder();
    const originalBuilder = builderStore.builder;
    createSpy(builderStore.engine, 'processSource').mockRejectedValue(
      new Error('engine rejected the query'),
    );
    const alertError = createSpy(
      builderStore.alertService,
      'alertError',
    ).mockReturnValue(undefined);

    const result = await builderStore.updateBuilderWithNewSpecification({
      code: "#P{test::dp.ap1}#('x')",
      queryChanged: true,
    });

    expect(result).toBe(BuilderSpecificationUpdateResult.FAILED);
    expect(alertError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        message: expect.stringContaining('DataCube reload Failure'),
      }),
    );
    expect(builderStore.queryEditorState.hasFailed).toBe(true);
    // a real failure must not leave the previous (now stale) builder swapped
    // out for a new one it never actually built
    expect(builderStore.builder).toBe(originalBuilder);
  },
);
