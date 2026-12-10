/**
 * Copyright (c) 2020-present, Goldman Sachs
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

import { stub_RawLambda } from '@finos/legend-graph';
import {
  guaranteeNonNullable,
  guaranteeType,
  type PlainObject,
} from '@finos/legend-shared';
import { createSpy, integrationTest } from '@finos/legend-shared/test';
import { test, expect, jest } from '@jest/globals';
import TEST_DATA__DSL_DataSpace_AnalyticsResult from './TEST_DATA__DSL_DataSpace_AnalyticsResult.json' with { type: 'json' };
import TEST_DATA__DSL_DataSpace_Entities from './TEST_DATA__DSL_DataSpace_Entities.json' with { type: 'json' };
import TEST_DATA__DSL_DataSpace_Artifacts from './TEST_DATA__DSL_DataSpace_Artifacts.json' with { type: 'json' };
import {
  TEST__provideMockedQueryEditorStore,
  TEST_QUERY_NAME,
  TEST__setUpDataSpaceExistingQueryEditor,
  TEST__provideMockedDataSpaceTemplateQueryCreatorStore,
  TEST__setUpDataSpaceTemplateQueryEditor,
} from '../__test-utils__/QueryEditorComponentTestUtils.js';
import { DSL_DataSpace_GraphManagerPreset } from '@finos/legend-extension-dsl-data-space/graph';
import {
  act,
  fireEvent,
  getByText,
  getByDisplayValue,
  waitFor,
} from '@testing-library/react';
import {
  DSL_DataSpace_LegendApplicationPlugin,
  DataSpaceQueryBuilderState,
} from '@finos/legend-extension-dsl-data-space/application';
import {
  QUERY_BUILDER_TEST_ID,
  QUERY_BUILDER_EVENT,
  QUERY_BUILDER_OPENED_FROM,
  QueryBuilder_GraphManagerPreset,
} from '@finos/legend-query-builder';
import { LegendQuerySourceType } from '../../__lib__/LegendQuerySourceInfo.js';

test(
  integrationTest('Load Existing Data Product Query in Query Editor'),
  async () => {
    const mockedQueryEditorStore = TEST__provideMockedQueryEditorStore({
      extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
      extraPresets: [new DSL_DataSpace_GraphManagerPreset()],
    });
    mockedQueryEditorStore.setExistingQueryName(TEST_QUERY_NAME);
    const { renderResult, queryBuilderState } =
      await TEST__setUpDataSpaceExistingQueryEditor(
        mockedQueryEditorStore,
        TEST_DATA__DSL_DataSpace_AnalyticsResult,
        'domain::COVIDDatapace',
        'dummyContext',
        stub_RawLambda(),
        TEST_DATA__DSL_DataSpace_Entities,
      );
    const _class = 'domain::COVIDData';
    const dataSpaceQueryBuilderState = guaranteeType(
      queryBuilderState,
      DataSpaceQueryBuilderState,
    );
    expect(dataSpaceQueryBuilderState.dataSpaceAnalysisResult?.info).toEqual({
      deprecationNotice: 'This data product is being replaced',
      isExternal: true,
      isInDevelopment: false,
      isVerified: true,
      relatedDataSpaces: ['domain::COVIDDatapaceV2', 'domain::FluDatapace'],
      topics: ['Public Health', 'Epidemiology'],
    });
    const _modelClass =
      queryBuilderState.graphManagerState.graph.getClass(_class);
    await act(async () => {
      queryBuilderState.changeSourceElement(_modelClass);
    });
    const explorerPanel = await waitFor(() =>
      renderResult.getByTestId(QUERY_BUILDER_TEST_ID.QUERY_BUILDER_EXPLORER),
    );
    await waitFor(() => getByText(explorerPanel, 'Cases'));
    await waitFor(() => getByText(explorerPanel, 'Case Type'));
    const templateQueryPanel = await waitFor(() =>
      renderResult.getByTestId(
        QUERY_BUILDER_TEST_ID.QUERY_BUILDER_TEMPLATE_QUERY_PANE,
      ),
    );
    const templateQueryIndicator = await waitFor(() =>
      getByText(templateQueryPanel, /Templates\s*\(\s*3\s*\)/),
    );
    fireEvent.click(templateQueryIndicator);
    await waitFor(() =>
      renderResult.getByText('this is template with function pointer'),
    );
    await waitFor(() =>
      renderResult.getByText('this is template with service'),
    );
    await waitFor(() =>
      renderResult.getByText('this is template with inline query'),
    );
    await act(async () => {
      fireEvent.click(renderResult.getByTitle('See more options'));
    });
    await act(async () => {
      fireEvent.click(renderResult.getByText('About Data Space'));
    });
    const aboutDataSpaceModal = await waitFor(() =>
      renderResult.getByRole('dialog'),
    );
    await waitFor(() => getByText(aboutDataSpaceModal, 'COVID Sample Data'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'dummyContext'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'CovidDataMapping'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'H2Runtime'));

    const mockWriteText = jest
      .fn<(text: string) => Promise<void>>()
      .mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText: mockWriteText },
    });
    const copyLinkButton = renderResult.getByTitle(
      'copy data space query set up link to clipboard',
    );
    await act(async () => {
      fireEvent.click(copyLinkButton);
    });
    expect(mockWriteText).toHaveBeenCalledTimes(1);
    expect(mockWriteText).toHaveBeenCalledWith(
      expect.stringContaining('/edit/test-query-id'),
    );

    // TODO: below is for testing data product quick start module
    // const openDataSpaceButton = await waitFor(() =>
    //   renderResult.getByTitle('Open advanced search for data product...'),
    // );
    // await waitFor(() => fireEvent.click(openDataSpaceButton));
    // const dataspaceViewModal = await waitFor(() =>
    //   renderResult.getByRole('dialog'),
    // );
    // await waitFor(() => getByText(dataspaceViewModal, 'Quick Start'));
    // // check 3 templates are displayed in quick start panel
    // await waitFor(() => getByText(dataspaceViewModal, 'this is template with function pointer'));
    // await waitFor(() => getByText(dataspaceViewModal, 'this is template with service'));
    // await waitFor(() => getByText(dataspaceViewModal, 'this is template with inline query'));
  },
);

test(
  integrationTest('Load Template Data Product Query in Query Editor'),
  async () => {
    const mockedQueryEditorStore =
      TEST__provideMockedDataSpaceTemplateQueryCreatorStore({
        extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
        extraPresets: [
          new DSL_DataSpace_GraphManagerPreset(),
          new QueryBuilder_GraphManagerPreset(),
        ],
      });
    const { renderResult } = await TEST__setUpDataSpaceTemplateQueryEditor(
      mockedQueryEditorStore,
      TEST_DATA__DSL_DataSpace_AnalyticsResult,
      'domain::COVIDDatapace',
      'dummyContext',
      stub_RawLambda(),
      TEST_DATA__DSL_DataSpace_Entities,
    );
    const explorerPanel = await waitFor(() =>
      renderResult.getByTestId(QUERY_BUILDER_TEST_ID.QUERY_BUILDER_EXPLORER),
    );
    await waitFor(() => getByText(explorerPanel, 'Fips'));
    await waitFor(() => getByText(explorerPanel, 'Cases'));
    await waitFor(() => getByText(explorerPanel, 'Case Type'));
    expect(
      renderResult.getByRole('button', { name: 'Run Query' }),
    ).toBeDefined();
    await act(async () => {
      fireEvent.click(renderResult.getByTitle('See more options'));
    });
    await act(async () => {
      fireEvent.click(renderResult.getByText('About Data Space'));
    });
    const aboutDataSpaceModal = await waitFor(() =>
      renderResult.getByRole('dialog'),
    );
    await waitFor(() =>
      getByText(aboutDataSpaceModal, 'test-group:test-artifact:test-version'),
    );
    await waitFor(() => getByText(aboutDataSpaceModal, 'COVID Sample Data'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'dummyContext'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'CovidDataMapping'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'H2Runtime'));

    const mockWriteText = jest
      .fn<(text: string) => Promise<void>>()
      .mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText: mockWriteText },
    });
    const copyLinkButton = renderResult.getByTitle(
      'copy data space query set up link to clipboard',
    );
    await act(async () => {
      fireEvent.click(copyLinkButton);
    });
    expect(mockWriteText).toHaveBeenCalledTimes(1);
    expect(mockWriteText).toHaveBeenCalledWith(
      expect.stringContaining('/dataspace/'),
    );
    expect(mockWriteText).toHaveBeenCalledWith(
      expect.stringContaining(
        'test-group%3Atest-artifact%3Atest-version/domain%3A%3ACOVIDDatapace/template/templateQuery',
      ),
    );

    await act(async () => {
      fireEvent.keyDown(aboutDataSpaceModal, { key: 'Escape' });
    });

    fireEvent.click(renderResult.getByRole('button', { name: 'Run Query' }));
    const executeDialog = await waitFor(() => renderResult.getByRole('dialog'));
    expect(getByText(executeDialog, 'Set Parameter Values')).toBeDefined();
    expect(getByText(executeDialog, 'fips')).toBeDefined();
    expect(getByText(executeDialog, 'String')).toBeDefined();
    // verify preset parameter value from URL params is shown in the input
    expect(getByDisplayValue(executeDialog, 'value')).toBeDefined();
  },
);

test(
  integrationTest(
    'Template data product query creator logs where the query was started from',
  ),
  async () => {
    const mockedQueryEditorStore =
      TEST__provideMockedDataSpaceTemplateQueryCreatorStore({
        extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
        extraPresets: [
          new DSL_DataSpace_GraphManagerPreset(),
          new QueryBuilder_GraphManagerPreset(),
        ],
      });
    const logEventSpy = createSpy(
      mockedQueryEditorStore.applicationStore.telemetryService,
      'logEvent',
    );
    await TEST__setUpDataSpaceTemplateQueryEditor(
      mockedQueryEditorStore,
      TEST_DATA__DSL_DataSpace_AnalyticsResult,
      'domain::COVIDDatapace',
      'dummyContext',
      stub_RawLambda(),
      TEST_DATA__DSL_DataSpace_Entities,
    );

    await waitFor(() =>
      expect(logEventSpy).toHaveBeenCalledWith(
        QUERY_BUILDER_EVENT.OPENED,
        expect.objectContaining({
          openedFrom: QUERY_BUILDER_OPENED_FROM.QUERY_CREATOR,
          sourceType: LegendQuerySourceType.DATA_SPACE_TEMPLATE,
          groupId: 'test-group',
          artifactId: 'test-artifact',
          versionId: 'test-version',
          dataSpace: 'domain::COVIDDatapace',
          templateQueryId: 'templateQuery',
          restoredFromRecent: false,
          timings: expect.objectContaining({ total: expect.any(Number) }),
        }),
      ),
    );
  },
);

test(
  integrationTest(
    'Existing data product query logs opened with the saved-query surface',
  ),
  async () => {
    const mockedQueryEditorStore = TEST__provideMockedQueryEditorStore({
      extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
      extraPresets: [new DSL_DataSpace_GraphManagerPreset()],
    });
    mockedQueryEditorStore.setExistingQueryName(TEST_QUERY_NAME);
    const logEventSpy = createSpy(
      mockedQueryEditorStore.applicationStore.telemetryService,
      'logEvent',
    );
    await TEST__setUpDataSpaceExistingQueryEditor(
      mockedQueryEditorStore,
      TEST_DATA__DSL_DataSpace_AnalyticsResult,
      'domain::COVIDDatapace',
      'dummyContext',
      stub_RawLambda(),
      TEST_DATA__DSL_DataSpace_Entities,
    );

    await waitFor(() =>
      expect(mockedQueryEditorStore.initState.hasSucceeded).toBe(true),
    );
    // a saved query reports the same canonical event as a creator, distinguished
    // by `openedFrom` rather than by which event fired
    expect(logEventSpy).toHaveBeenCalledWith(
      QUERY_BUILDER_EVENT.OPENED,
      expect.objectContaining({
        openedFrom: QUERY_BUILDER_OPENED_FROM.QUERY_SAVED,
      }),
    );
  },
);

test(
  integrationTest(
    'Load Existing Data Product Query with minimal graph in Query Editor',
  ),
  async () => {
    const mockedQueryEditorStore = TEST__provideMockedQueryEditorStore({
      extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
      extraPresets: [new DSL_DataSpace_GraphManagerPreset()],
    });
    mockedQueryEditorStore.setExistingQueryName(TEST_QUERY_NAME);
    const { renderResult, queryBuilderState } =
      await TEST__setUpDataSpaceExistingQueryEditor(
        mockedQueryEditorStore,
        TEST_DATA__DSL_DataSpace_AnalyticsResult,
        'domain::COVIDDatapace',
        'dummyContext',
        stub_RawLambda(),
        [],
        true,
        TEST_DATA__DSL_DataSpace_Artifacts,
      );

    const _class = 'domain::COVIDData';
    const dataSpaceQueryBuilderState = guaranteeType(
      queryBuilderState,
      DataSpaceQueryBuilderState,
    );
    expect(dataSpaceQueryBuilderState.dataSpaceAnalysisResult?.info).toEqual({
      deprecationNotice: 'This data product is being replaced',
      isExternal: true,
      isInDevelopment: false,
      isVerified: true,
      relatedDataSpaces: ['domain::COVIDDatapaceV2', 'domain::FluDatapace'],
      topics: ['Public Health', 'Epidemiology'],
    });
    const _modelClass =
      queryBuilderState.graphManagerState.graph.getClass(_class);
    await act(async () => {
      queryBuilderState.changeSourceElement(_modelClass);
    });
    const explorerPanel = await waitFor(() =>
      renderResult.getByTestId(QUERY_BUILDER_TEST_ID.QUERY_BUILDER_EXPLORER),
    );
    await waitFor(() => getByText(explorerPanel, 'Cases'));
    await waitFor(() => getByText(explorerPanel, 'Case Type'));
    const templateQueryPanel = await waitFor(() =>
      renderResult.getByTestId(
        QUERY_BUILDER_TEST_ID.QUERY_BUILDER_TEMPLATE_QUERY_PANE,
      ),
    );
    const templateQueryIndicator = await waitFor(() =>
      getByText(templateQueryPanel, /Templates\s*\(\s*3\s*\)/),
    );
    fireEvent.click(templateQueryIndicator);
    await waitFor(() =>
      renderResult.getByText('this is template with function pointer'),
    );
    await waitFor(() =>
      renderResult.getByText('this is template with service'),
    );
    await waitFor(() =>
      renderResult.getByText('this is template with inline query'),
    );
    await act(async () => {
      fireEvent.click(renderResult.getByTitle('See more options'));
    });
    await act(async () => {
      fireEvent.click(renderResult.getByText('About Data Space'));
    });
    const aboutDataSpaceModal = await waitFor(() =>
      renderResult.getByRole('dialog'),
    );
    await waitFor(() => getByText(aboutDataSpaceModal, 'COVID Sample Data'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'dummyContext'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'CovidDataMapping'));
    await waitFor(() => getByText(aboutDataSpaceModal, 'H2Runtime'));
  },
);

test(
  integrationTest(
    'Switching execution context to a mapping whose root class is absent from the previous minimal graph changes the source class',
  ),
  async () => {
    const OTHER_CONTEXT = 'otherContext';
    const OTHER_MAPPING = 'mapping::OtherMapping';
    const OTHER_CLASS = 'domain::OtherData';

    // the minimal graph is built from the artifacts, so the second context is added to them
    const artifacts = JSON.parse(
      JSON.stringify(TEST_DATA__DSL_DataSpace_Artifacts),
    ) as typeof TEST_DATA__DSL_DataSpace_Artifacts;
    const findArtifact = (fileName: string) =>
      guaranteeNonNullable(
        artifacts.find((artifact) => artifact.file.path.endsWith(fileName)),
      );
    const analyticsArtifact = findArtifact('AnalyticsResult.json');
    const analytics = JSON.parse(analyticsArtifact.file.content) as {
      elements: string[];
      executionContexts: PlainObject[];
    };
    analytics.executionContexts.push({
      ...guaranteeNonNullable(analytics.executionContexts[0]),
      mapping: OTHER_MAPPING,
      name: OTHER_CONTEXT,
    });
    // the data space only exposes these classes
    analytics.elements = ['domain::COVIDData', OTHER_CLASS];
    analyticsArtifact.file.content = JSON.stringify(analytics);
    artifacts.push(
      {
        ...findArtifact('MappingAnalysis_1.json'),
        file: {
          path: 'domain/COVIDDatapace/dataSpace-analytics/MappingAnalysis_2.json',
          content: JSON.stringify({
            _type: 'MappingAnalysisCoveragePartition',
            mapping: OTHER_MAPPING,
            analysisResult: {
              mappedEntities: [
                {
                  info: {
                    classPath: OTHER_CLASS,
                    isRootEntity: true,
                    subClasses: [],
                  },
                  path: OTHER_CLASS,
                  properties: [{ _type: 'MappedProperty', name: 'id' }],
                },
              ],
            },
          }),
        },
      },
      {
        ...findArtifact('MappingModel_1.json'),
        file: {
          path: 'domain/COVIDDatapace/dataSpace-analytics/MappingModel_2.json',
          content: JSON.stringify({
            _type: 'MappingModelCoveragePartition',
            mapping: OTHER_MAPPING,
            model: {
              _type: 'data',
              elements: [
                {
                  _type: 'class',
                  constraints: [],
                  name: 'OtherData',
                  originalMilestonedProperties: [],
                  package: 'domain',
                  properties: [
                    {
                      multiplicity: { lowerBound: 1, upperBound: 1 },
                      name: 'id',
                      stereotypes: [],
                      taggedValues: [],
                      type: 'Integer',
                    },
                  ],
                  qualifiedProperties: [],
                  stereotypes: [],
                  superTypes: ['meta::pure::metamodel::type::Any'],
                  taggedValues: [],
                },
              ],
            },
          }),
        },
      },
    );

    const mockedQueryEditorStore = TEST__provideMockedQueryEditorStore({
      extraPlugins: [new DSL_DataSpace_LegendApplicationPlugin()],
      extraPresets: [new DSL_DataSpace_GraphManagerPreset()],
    });
    mockedQueryEditorStore.setExistingQueryName(TEST_QUERY_NAME);
    const { queryBuilderState } = await TEST__setUpDataSpaceExistingQueryEditor(
      mockedQueryEditorStore,
      TEST_DATA__DSL_DataSpace_AnalyticsResult,
      'domain::COVIDDatapace',
      'dummyContext',
      stub_RawLambda(),
      [],
      true,
      artifacts,
    );
    await waitFor(() =>
      expect(mockedQueryEditorStore.initState.hasSucceeded).toBe(true),
    );
    const dataSpaceQueryBuilderState = guaranteeType(
      queryBuilderState,
      DataSpaceQueryBuilderState,
    );
    const graph = dataSpaceQueryBuilderState.graphManagerState.graph;
    await act(async () => {
      dataSpaceQueryBuilderState.changeSourceElement(
        graph.getClass('domain::COVIDData'),
      );
    });
    expect(dataSpaceQueryBuilderState.sourceClass?.path).toBe(
      'domain::COVIDData',
    );
    // the minimal graph built for the first context does not have the class of the other one
    expect(graph.getNullableClass(OTHER_CLASS)).toBeUndefined();

    const otherContext = guaranteeNonNullable(
      dataSpaceQueryBuilderState.dataSpace.executionContexts?.find(
        (context) => context.name === OTHER_CONTEXT,
      ),
    );
    await act(async () => {
      dataSpaceQueryBuilderState.setExecutionContext(otherContext);
      await dataSpaceQueryBuilderState.propagateExecutionContextChange();
    });

    await waitFor(() =>
      expect(dataSpaceQueryBuilderState.sourceClass?.path).toBe(OTHER_CLASS),
    );
    expect(dataSpaceQueryBuilderState.sourceClass).toBe(
      dataSpaceQueryBuilderState.graphManagerState.graph.getClass(OTHER_CLASS),
    );
  },
);
