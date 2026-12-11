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

import { describe, expect, jest, test } from '@jest/globals';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { ApplicationStoreProvider } from '@finos/legend-application';
import { integrationTest } from '@finos/legend-shared/test';
import {
  type PlainObject,
  guaranteeNonNullable,
  HttpStatus,
  NetworkClientError,
} from '@finos/legend-shared';
import { type DepotServerClient } from '@finos/legend-server-depot';
import { DataSpaceViewer } from '../DataSpaceViewer.js';
import { DATA_SPACE_VIEWER_ACTIVITY_MODE } from '../../stores/DataSpaceViewerNavigation.js';
import {
  DATA_SPACE_QUALITY_LEVEL,
  type DataSpaceQualityResult,
} from '../../stores/DataSpaceQualityState.js';
import { TEST__getDataSpaceViewerState } from '../__test-utils__/DataSpaceViewerTestUtils.js';
import type { V1_DataSpaceAnalysisResult } from '../../graph-manager/index.js';
import TEST_DATA__mappingProviderNoRuntime from './TEST_DATA__DataSpaceViewer__MappingProviderNoRuntime.json' with { type: 'json' };
import TEST_DATA__noExecutionContexts from './TEST_DATA__DataSpaceViewer__NoExecutionContexts.json' with { type: 'json' };
import TEST_DATA__relationExecutable from './TEST_DATA__DataSpaceViewer__RelationExecutable.json' with { type: 'json' };
import TEST_DATA__relatedDataSpaces from './TEST_DATA__DataSpaceViewer__RelatedDataSpaces.json' with { type: 'json' };

(global as unknown as { IntersectionObserver: unknown }).IntersectionObserver =
  jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

const renderDataSpaceViewer = async (
  V1_analysisResult: PlainObject<V1_DataSpaceAnalysisResult>,
  overrides?: Parameters<typeof TEST__getDataSpaceViewerState>[1],
): Promise<
  Awaited<ReturnType<typeof TEST__getDataSpaceViewerState>> & {
    renderResult: ReturnType<typeof render>;
  }
> => {
  const setup = await TEST__getDataSpaceViewerState(
    V1_analysisResult,
    overrides,
  );
  let renderResult!: ReturnType<typeof render>;
  await act(async () => {
    renderResult = render(
      <ApplicationStoreProvider store={setup.applicationStore}>
        <DataSpaceViewer dataSpaceViewerState={setup.viewerState} />
      </ApplicationStoreProvider>,
    );
    // let async post-init effects settle
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return { ...setup, renderResult };
};

describe(integrationTest('DataSpaceViewer'), () => {
  test('renders clickable Data Product label for exec context with mappingProvider and no runtime', async () => {
    const viewDataProduct = jest.fn();
    const { viewerState } = await renderDataSpaceViewer(
      TEST_DATA__mappingProviderNoRuntime as PlainObject<V1_DataSpaceAnalysisResult>,
      { viewDataProduct },
    );
    await act(async () => {
      viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.EXECUTION_CONTEXT,
      );
    });

    expect(screen.getByTitle('Open Data Product')).toBeDefined();
    expect(
      screen.getByText(/test::product::UpstreamDataProduct/),
    ).toBeDefined();
    expect(screen.queryByText('Runtime')).toBeNull();
  });

  test('renders no execution-context UI when there are no execution contexts', async () => {
    const { viewerState } = await renderDataSpaceViewer(
      TEST_DATA__noExecutionContexts as PlainObject<V1_DataSpaceAnalysisResult>,
    );

    // No default exec context and no available exec contexts => no current one
    expect(viewerState.currentExecutionContext).toBeUndefined();
    // Header's execution-context selector should be absent
    expect(screen.queryByText(/Current Execution Context/i)).toBeNull();

    // Even without exec contexts, executables (Quick Start) should still render
    await act(async () => {
      viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.QUICK_START,
      );
    });
    expect(screen.getByText('Sample TDS Executable')).toBeDefined();
  });

  test('renders Relation label for executable with Relation return type', async () => {
    const { viewerState } = await renderDataSpaceViewer(
      TEST_DATA__relationExecutable as PlainObject<V1_DataSpaceAnalysisResult>,
    );
    await act(async () => {
      viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.QUICK_START,
      );
    });

    expect(screen.getByText('Sample Relation Executable')).toBeDefined();
    // Executable header should surface "Relation" as its type label
    expect(screen.getByText('Relation')).toBeDefined();
  });

  test('renders the quality badge and AI-Ready stamp when fetchDataSpaceQuality is wired up', async () => {
    const qualityResult: DataSpaceQualityResult = {
      qualityLevel: DATA_SPACE_QUALITY_LEVEL.DIAMOND,
      qualityBreakdown: {
        isDescriptionDocumented: true,
        isExecutablesPresent: true,
        isModelsDocumentationPresent: true,
        isEveryServiceDocumented: true,
        attributeCoverage: 1,
        documentedAttributeCount: 10,
        totalAttributeCount: 10,
      },
    };
    await renderDataSpaceViewer(
      TEST_DATA__mappingProviderNoRuntime as PlainObject<V1_DataSpaceAnalysisResult>,
      { fetchDataSpaceQuality: async () => qualityResult },
    );

    await waitFor(() => {
      expect(screen.getByText(/AI Readiness Badge:/)).toBeDefined();
    });
    expect(screen.getByText('AI-Ready')).toBeDefined();
  });

  describe('quality badge', () => {
    const buildQualityResult = (
      qualityLevel: DATA_SPACE_QUALITY_LEVEL,
      breakdown: Partial<DataSpaceQualityResult['qualityBreakdown']> = {},
    ): DataSpaceQualityResult => ({
      qualityLevel,
      qualityBreakdown: {
        isDescriptionDocumented: true,
        isExecutablesPresent: true,
        isModelsDocumentationPresent: true,
        isEveryServiceDocumented: true,
        attributeCoverage: 0.4,
        documentedAttributeCount: 4,
        totalAttributeCount: 10,
        ...breakdown,
      },
    });

    const renderWithQuality = async (
      qualityResult: DataSpaceQualityResult,
    ): Promise<void> => {
      const analysisResult: PlainObject<V1_DataSpaceAnalysisResult> =
        TEST_DATA__mappingProviderNoRuntime;
      await renderDataSpaceViewer(analysisResult, {
        fetchDataSpaceQuality: async () => qualityResult,
      });
      fireEvent.mouseOver(await screen.findByText(/AI Readiness Badge:/));
    };

    test.each([
      [DATA_SPACE_QUALITY_LEVEL.BRONZE, 'Bronze quality'],
      [DATA_SPACE_QUALITY_LEVEL.SILVER, 'Silver quality'],
      [DATA_SPACE_QUALITY_LEVEL.GOLD, 'Gold quality'],
      [DATA_SPACE_QUALITY_LEVEL.PLATINUM, 'Platinum quality'],
      [DATA_SPACE_QUALITY_LEVEL.DIAMOND, 'Diamond quality'],
    ])('shows the badge of a %s data space', async (level, label) => {
      await renderWithQuality(buildQualityResult(level));

      expect(await screen.findByLabelText(label)).toBeDefined();
    });

    test('lists what a BRONZE data space is missing for Silver, in its own words', async () => {
      await renderWithQuality(
        buildQualityResult(DATA_SPACE_QUALITY_LEVEL.BRONZE, {
          isDescriptionDocumented: false,
          isExecutablesPresent: false,
          isModelsDocumentationPresent: false,
        }),
      );

      expect(
        await screen.findByText(
          '➡️ 🥈 Silver quality: Write a description (2+ sentences), add Executables, add Models Documentation.',
        ),
      ).toBeDefined();
    });

    test('asks a SILVER data space to describe every executable only when some are not', async () => {
      await renderWithQuality(
        buildQualityResult(DATA_SPACE_QUALITY_LEVEL.SILVER, {
          isEveryServiceDocumented: false,
        }),
      );

      expect(
        await screen.findByText(
          '➡️ 🥇 Gold quality: Describe every executable, and describe at least 50% of attributes.',
        ),
      ).toBeDefined();
    });

    test('shows the current coverage, and what Diamond will also need, in the roadmap', async () => {
      await renderWithQuality(
        buildQualityResult(DATA_SPACE_QUALITY_LEVEL.GOLD),
      );

      expect(
        await screen.findByText(
          '➡️ 🏆 Platinum quality (AI-Ready): Describe 90%-95% of attributes (currently 40%).',
        ),
      ).toBeDefined();
      expect(
        screen.getByText(
          '🔒 💎 Diamond quality (AI-Ready): Describe 95%+ of attributes (currently 40%). Coming soon: will also require MCPs + Verified NLQs ground truth.',
        ),
      ).toBeDefined();
    });
  });

  test('renders no quality badge when fetchDataSpaceQuality is not wired up', async () => {
    await renderDataSpaceViewer(
      TEST_DATA__mappingProviderNoRuntime as PlainObject<V1_DataSpaceAnalysisResult>,
    );

    expect(screen.queryByText(/AI Readiness Badge:/)).toBeNull();
  });

  test('parses an encoded relatedDataSpaces entry and navigates to the Marketplace legacy DataProduct URL on click', async () => {
    const viewDataSpace = jest.fn();
    const setup = await renderDataSpaceViewer(
      TEST_DATA__relatedDataSpaces as PlainObject<V1_DataSpaceAnalysisResult>,
      { viewDataSpace },
    );
    await act(async () => {
      setup.viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.RELATED_DATA_SPACES,
      );
    });

    const button = screen.getByRole('button', {
      name: 'ProgrammaticNewsDataspace',
    });
    expect(button).toBeDefined();

    fireEvent.click(button);

    expect(viewDataSpace).toHaveBeenCalledTimes(1);
    expect(viewDataSpace).toHaveBeenCalledWith(
      'com.gs.vdp:vendor-data-programmatic-news:latest/ProgrammaticNews::dataspace::ProgrammaticNewsDataspace',
    );
  });

  test('renders the resolved DataSpace title (not the path name) for a related DataSpace', async () => {
    const getVersionEntity = jest
      .fn<DepotServerClient['getVersionEntity']>()
      .mockResolvedValue({
        path: 'ProgrammaticNews::dataspace::ProgrammaticNewsDataspace',
        content: { title: 'Programmatic News' },
      });
    const depotServerClient = {
      getVersionEntity,
    } as unknown as DepotServerClient;
    const setup = await renderDataSpaceViewer(
      TEST_DATA__relatedDataSpaces as PlainObject<V1_DataSpaceAnalysisResult>,
      { depotServerClient },
    );
    await act(async () => {
      setup.viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.RELATED_DATA_SPACES,
      );
    });

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Programmatic News' }),
      ).toBeDefined(),
    );
    expect(getVersionEntity).toHaveBeenCalledWith(
      'com.gs.vdp',
      'vendor-data-programmatic-news',
      '3.0.0',
      'ProgrammaticNews::dataspace::ProgrammaticNewsDataspace',
    );
    expect(
      screen.queryByRole('button', { name: 'ProgrammaticNewsDataspace' }),
    ).toBeNull();
  });

  test('falls back to the path when a related DataSpace has no title', async () => {
    const getVersionEntity = jest
      .fn<DepotServerClient['getVersionEntity']>()
      .mockResolvedValue({
        path: 'ProgrammaticNews::dataspace::ProgrammaticNewsDataspace',
        content: {},
      });
    const depotServerClient = {
      getVersionEntity,
    } as unknown as DepotServerClient;
    const setup = await renderDataSpaceViewer(
      TEST_DATA__relatedDataSpaces as PlainObject<V1_DataSpaceAnalysisResult>,
      { depotServerClient },
    );
    await act(async () => {
      setup.viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.RELATED_DATA_SPACES,
      );
    });

    await waitFor(() =>
      expect(
        screen.getByRole('button', {
          name: 'ProgrammaticNewsDataspace',
        }),
      ).toBeDefined(),
    );
  });

  test('renders an unresolvable related DataSpace as a disabled button without warning', async () => {
    const getVersionEntity = jest
      .fn<DepotServerClient['getVersionEntity']>()
      .mockRejectedValue(
        new NetworkClientError(
          { status: HttpStatus.NOT_FOUND } as Response,
          undefined,
        ),
      );
    const depotServerClient = {
      getVersionEntity,
    } as unknown as DepotServerClient;
    const setup = await TEST__getDataSpaceViewerState(
      TEST_DATA__relatedDataSpaces as PlainObject<V1_DataSpaceAnalysisResult>,
      { depotServerClient },
    );
    const notifyWarning = jest.spyOn(
      setup.applicationStore.notificationService,
      'notifyWarning',
    );
    await act(async () => {
      render(
        <ApplicationStoreProvider store={setup.applicationStore}>
          <DataSpaceViewer dataSpaceViewerState={setup.viewerState} />
        </ApplicationStoreProvider>,
      );
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    await act(async () => {
      setup.viewerState.setCurrentActivity(
        DATA_SPACE_VIEWER_ACTIVITY_MODE.RELATED_DATA_SPACES,
      );
    });

    const button = await waitFor(() =>
      screen.getByRole('button', { name: 'ProgrammaticNewsDataspace' }),
    );
    expect(button).toHaveProperty('disabled', true);
    expect(notifyWarning).not.toHaveBeenCalled();
  });

  describe('topics', () => {
    const TOPICS = ['reference data', 'pricing', 'market data'];

    const withTopics = (
      topics: string[],
    ): PlainObject<V1_DataSpaceAnalysisResult> => ({
      ...(TEST_DATA__relatedDataSpaces as PlainObject<V1_DataSpaceAnalysisResult>),
      info: { ...TEST_DATA__relatedDataSpaces.info, topics },
    });

    const generateTopicUrl = (topic: string): string =>
      `/dataSpace/results?topics=${encodeURIComponent(topic)}`;

    const getTopicsList = (): HTMLElement =>
      screen.getByRole('list', { name: 'Topics' });

    /**
     * Reports whether a click's default (following the link) was prevented, then
     * prevents it so jsdom doesn't try to navigate.
     */
    const clickAndCheckIfPrevented = (
      element: HTMLElement,
      eventInit?: MouseEventInit,
    ): boolean => {
      let wasPrevented = false;
      const listener = (event: Event): void => {
        wasPrevented = event.defaultPrevented;
        event.preventDefault();
      };
      document.addEventListener('click', listener);
      fireEvent.click(element, eventInit);
      document.removeEventListener('click', listener);
      return wasPrevented;
    };

    test('lists each topic as a link to the search for it', async () => {
      await renderDataSpaceViewer(withTopics(TOPICS), { generateTopicUrl });

      const links = within(getTopicsList()).getAllByRole('link');
      expect(links.map((link) => link.textContent)).toEqual(TOPICS);
      expect(links.map((link) => link.getAttribute('href'))).toEqual([
        '/dataSpace/results?topics=reference%20data',
        '/dataSpace/results?topics=pricing',
        '/dataSpace/results?topics=market%20data',
      ]);
    });

    test('opens every topic link in a new tab, without giving that page access to this one', async () => {
      await renderDataSpaceViewer(withTopics(TOPICS), { generateTopicUrl });

      const links = within(getTopicsList()).getAllByRole('link');
      expect(links).toHaveLength(3);
      links.forEach((link) => {
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      });
    });

    test.each([
      ['click', {}],
      ['Ctrl-click', { ctrlKey: true }],
      ['Cmd-click', { metaKey: true }],
      ['Shift-click', { shiftKey: true }],
      ['Alt-click', { altKey: true }],
      ['middle-click', { button: 1 }],
    ])(
      'leaves a %s on a topic entirely to the browser',
      async (_description, eventInit) => {
        await renderDataSpaceViewer(withTopics(TOPICS), { generateTopicUrl });

        const wasPrevented = clickAndCheckIfPrevented(
          screen.getByRole('link', { name: 'pricing (opens in a new tab)' }),
          eventInit,
        );

        expect(wasPrevented).toBe(false);
      },
    );

    test('announces each topic link by its topic, and that it opens in a new tab', async () => {
      await renderDataSpaceViewer(withTopics(TOPICS), { generateTopicUrl });

      expect(
        within(getTopicsList())
          .getAllByRole('link')
          .map((link) => link.getAttribute('aria-label')),
      ).toEqual([
        'reference data (opens in a new tab)',
        'pricing (opens in a new tab)',
        'market data (opens in a new tab)',
      ]);
      expect(
        screen
          .getByRole('link', { name: 'reference data (opens in a new tab)' })
          .getAttribute('title'),
      ).toBe('Find Data Spaces tagged with “reference data”');
    });

    test('shows topics as plain text when the host has no search to link to', async () => {
      await renderDataSpaceViewer(withTopics(TOPICS));

      const topicsList = getTopicsList();
      expect(within(topicsList).getAllByRole('listitem')).toHaveLength(3);
      expect(within(topicsList).getByText('reference data')).toBeDefined();
      expect(within(topicsList).queryAllByRole('link')).toHaveLength(0);
      expect(within(topicsList).queryAllByRole('button')).toHaveLength(0);
    });

    test('ignores blank and repeated topics', async () => {
      await renderDataSpaceViewer(
        withTopics(['reference data', '  ', '', ' reference data ', 'pricing']),
        { generateTopicUrl },
      );

      expect(
        within(getTopicsList())
          .getAllByRole('link')
          .map((link) => link.textContent),
      ).toEqual(['reference data', 'pricing']);
    });

    test('shows no Topics row, and still renders, for a DataSpace with no info block', async () => {
      expect(TEST_DATA__noExecutionContexts).not.toHaveProperty('info');

      await renderDataSpaceViewer(
        TEST_DATA__noExecutionContexts as PlainObject<V1_DataSpaceAnalysisResult>,
        { generateTopicUrl },
      );

      expect(screen.queryByText('Topics')).toBeNull();
      expect(screen.getAllByText(/description/i).length).toBeGreaterThan(0);
    });

    test('shows no Topics row when there are no topics', async () => {
      await renderDataSpaceViewer(withTopics([]), { generateTopicUrl });

      expect(screen.queryByText('Topics')).toBeNull();
      expect(screen.queryByRole('list', { name: 'Topics' })).toBeNull();
    });

    test('shows the topics right under the status badges, ahead of the Description section', async () => {
      await renderDataSpaceViewer(
        {
          ...withTopics(TOPICS),
          info: {
            ...TEST_DATA__relatedDataSpaces.info,
            topics: TOPICS,
            isVerified: true,
          },
        },
        { generateTopicUrl },
      );

      const topicsRow = guaranteeNonNullable(
        getTopicsList().closest('.data-space__viewer__topics'),
      );
      const badges = guaranteeNonNullable(
        document.querySelector('.data-space__viewer__wiki__badges'),
      );
      const firstWikiSection = guaranteeNonNullable(
        document.querySelector('.viewer__wiki__section'),
      );

      expect(badges.nextElementSibling).toBe(topicsRow);
      expect(topicsRow.closest('.viewer__wiki__section')).toBeNull();
      expect(
        topicsRow.compareDocumentPosition(firstWikiSection) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });
});
