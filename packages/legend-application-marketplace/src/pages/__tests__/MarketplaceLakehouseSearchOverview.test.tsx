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
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { useSearchParams } from '@finos/legend-application/browser';
import {
  TEST__provideMockLegendMarketplaceBaseStore,
  TEST__setUpMarketplaceLakehouse,
} from '../../components/__test-utils__/LegendMarketplaceStoreTestUtils.js';
import { guaranteeNonNullable, type PlainObject } from '@finos/legend-shared';
import { createSpy } from '@finos/legend-shared/test';
import {
  mockLakehouseAccessSearchResultResponse,
  mockProdSearchResultResponse,
} from '../../components/__test-utils__/TEST_DATA__LakehouseSearchResultData.js';
import type { IngestDeploymentServerConfig } from '@finos/legend-server-lakehouse';
import type { DataProductSearchResponse } from '@finos/legend-server-marketplace';
import { generateSearchOverviewRoute } from '../../__lib__/LegendMarketplaceNavigation.js';
import { LEGEND_MARKETPLACE_APP_EVENT } from '../../__lib__/LegendMarketplaceAppEvent.js';
import { LEGEND_MARKETPLACE_PAGE } from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import { SEARCH_OVERVIEW_COLUMN_SIZE } from '../../stores/lakehouse/LegendMarketplaceSearchOverviewStore.js';

jest.mock('react-oidc-context', () => {
  const { MOCK__reactOIDCContext } = jest.requireActual<{
    MOCK__reactOIDCContext: unknown;
  }>('@finos/legend-shared/test');
  return MOCK__reactOIDCContext;
});

jest.mock('@finos/legend-application/browser', () => {
  const actualModule = jest.requireActual<Record<string, unknown>>(
    '@finos/legend-application/browser',
  );
  return {
    ...actualModule,
    useSearchParams: jest.fn(),
  };
});

const mockUseSearchParams = useSearchParams as jest.Mock;
const mockSetSearchParams = jest.fn();

const EMPTY_RESPONSE: PlainObject<DataProductSearchResponse> = {
  results: [],
  as_of_time: '2026-01-27T00:00:00.000Z',
  metadata: {
    next_page_number: null,
    num_pages: 0,
    page_number: 1,
    page_size: SEARCH_OVERVIEW_COLUMN_SIZE,
    prev_page_number: null,
    total_count: 0,
  },
};

// The DataSpaces endpoint only ever returns legacy entries, so keep just those of the
// shared fixture, which mixes them with Lakehouse ones.
const prodResults = mockProdSearchResultResponse.results as {
  dataProductDetails: { _type: string };
}[];
const dataSpacesResults = prodResults.filter(
  (result) => result.dataProductDetails._type === 'legacy',
);
const DATA_SPACES_RESPONSE: PlainObject<DataProductSearchResponse> = {
  ...mockProdSearchResultResponse,
  results: dataSpacesResults,
  metadata: {
    ...(mockProdSearchResultResponse.metadata as Record<string, unknown>),
    total_count: dataSpacesResults.length,
  },
};

const setupTestComponent = async (
  query: string,
  options?: {
    dataProductsResponse?: PlainObject<DataProductSearchResponse>;
    dataSpacesResponse?: PlainObject<DataProductSearchResponse>;
    dataProductsError?: Error;
    dataSpacesError?: Error;
    // a DataSpaces search that answers when the test says so
    dataSpacesPromise?: Promise<PlainObject<DataProductSearchResponse>>;
    // setting up the graph manager the searches need fails, so they never get going
    failSearchSetup?: boolean;
  },
) => {
  const MOCK__baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
    dataProductEnv: 'prod',
  });
  mockUseSearchParams.mockReturnValue([
    new URLSearchParams({ query }),
    mockSetSearchParams,
  ]);
  if (options?.failSearchSetup) {
    createSpy(
      MOCK__baseStore,
      'createInitializedGraphManager',
    ).mockRejectedValue(new Error('engine unavailable'));
  }

  const dataProductsSearch = createSpy(
    MOCK__baseStore.marketplaceServerClient,
    'lakehouseAccessSearch',
  );
  if (options?.dataProductsError) {
    dataProductsSearch.mockRejectedValue(options.dataProductsError);
  } else {
    dataProductsSearch.mockResolvedValue(
      options?.dataProductsResponse ?? mockLakehouseAccessSearchResultResponse,
    );
  }
  const dataSpacesSearch = createSpy(
    MOCK__baseStore.marketplaceServerClient,
    'dataSpaceSearch',
  );
  if (options?.dataSpacesError) {
    dataSpacesSearch.mockRejectedValue(options.dataSpacesError);
  } else if (options?.dataSpacesPromise) {
    dataSpacesSearch.mockReturnValue(options.dataSpacesPromise);
  } else {
    dataSpacesSearch.mockResolvedValue(
      options?.dataSpacesResponse ?? DATA_SPACES_RESPONSE,
    );
  }

  // The unified endpoint must never be hit from this page.
  createSpy(
    MOCK__baseStore.marketplaceServerClient,
    'dataProductSearch',
  ).mockResolvedValue(mockLakehouseAccessSearchResultResponse);

  const mockEnvironment: PlainObject<IngestDeploymentServerConfig> = {
    ingestEnvironmentUrn: 'production-analytics',
    environmentClassification: 'prod',
    ingestServerUrl: 'https://test-prod-ingest-server.com',
    environmentName: 'production-analytics',
  };
  createSpy(
    MOCK__baseStore.lakehousePlatformServerClient,
    'findProducerServer',
  ).mockResolvedValue(mockEnvironment);
  createSpy(
    MOCK__baseStore.lakehouseContractServerClient,
    'getOwnersForDid',
  ).mockResolvedValue({ owners: [] });

  // Set up before the page renders, since it searches as soon as it does.
  const logEvent = createSpy(
    MOCK__baseStore.applicationStore.telemetryService,
    'logEvent',
  ).mockReturnValue(undefined);
  const logError = createSpy(
    MOCK__baseStore.applicationStore.logService,
    'error',
  ).mockReturnValue(undefined);

  await TEST__setUpMarketplaceLakehouse(
    MOCK__baseStore,
    generateSearchOverviewRoute(query),
  );

  return { MOCK__baseStore, logEvent, logError };
};

const flushMicrotasks = (): Promise<void> =>
  new Promise((resolve) => queueMicrotask(resolve));

function createDeferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T) => void;
} {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((_resolve) => {
    resolve = _resolve;
  });
  return { promise, resolve };
}

const getLoadingState = (): HTMLElement | null =>
  document.querySelector('.marketplace-search-overview__loading');

const getColumn = (name: string): HTMLElement =>
  screen.getByRole('region', { name });

afterEach(() => {
  jest.restoreAllMocks();
});

beforeEach(() => {
  localStorage.clear();
  mockUseSearchParams.mockReset();
  mockSetSearchParams.mockReset();
});

describe('MarketplaceLakehouseSearchOverview', () => {
  test('renders search box pre-filled from the URL query param', async () => {
    await setupTestComponent('data');

    expect(screen.getByDisplayValue('data')).toBeDefined();
  });

  test('searches both endpoints once, with the same query and no filters', async () => {
    const { MOCK__baseStore } = await setupTestComponent('data');

    await screen.findByText('2 Data Products');
    await screen.findByText('2 Data Spaces');

    const { marketplaceServerClient } = MOCK__baseStore;
    expect(marketplaceServerClient.lakehouseAccessSearch).toHaveBeenCalledTimes(
      1,
    );
    expect(marketplaceServerClient.dataSpaceSearch).toHaveBeenCalledTimes(1);
    expect(marketplaceServerClient.dataProductSearch).not.toHaveBeenCalled();
  });

  test('Data Products are searched full-text, in the Lakehouse environment', async () => {
    const { MOCK__baseStore } = await setupTestComponent('data');

    await screen.findByText('2 Data Products');

    expect(
      MOCK__baseStore.marketplaceServerClient.lakehouseAccessSearch,
    ).toHaveBeenCalledWith(
      'data',
      MOCK__baseStore.envState.lakehouseEnvironment,
      expect.objectContaining({
        searchType: 'full_text',
        searchFilters: [],
        pageSize: SEARCH_OVERVIEW_COLUMN_SIZE,
        pageNumber: 1,
        showAll: false,
        // the overview always ranks by relevance
        sort: { sortBy: 'relevance', sortOrder: 'desc' },
      }),
    );
  });

  test('Data Spaces are searched hybrid, with no environment', async () => {
    const { MOCK__baseStore } = await setupTestComponent('data');

    await screen.findByText('2 Data Spaces');

    // query, search type, filters, page size, page number, show all — and no env
    expect(
      MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
    ).toHaveBeenCalledWith(
      'data',
      'hybrid',
      [],
      SEARCH_OVERVIEW_COLUMN_SIZE,
      1,
      false,
      // the overview always ranks by relevance
      { sortBy: 'relevance', sortOrder: 'desc' },
    );
  });

  test('shows each column with only its own kind of result', async () => {
    await setupTestComponent('data');

    await screen.findByText('2 Data Products');
    await screen.findByText('2 Data Spaces');

    const dataProducts = within(getColumn('Data Products'));
    expect(dataProducts.getByText('Lakehouse SDLC Data Product')).toBeDefined();
    expect(dataProducts.queryByText('Legacy Data Product')).toBeNull();

    const dataSpaces = within(getColumn('Data Spaces'));
    expect(dataSpaces.getByText('Legacy Data Product')).toBeDefined();
    expect(dataSpaces.queryByText('Lakehouse SDLC Data Product')).toBeNull();
  });

  test('says what a Data Product and a Data Space each are, on hover', async () => {
    await setupTestComponent('data');

    await screen.findByText('2 Data Products');

    const dataProducts = within(getColumn('Data Products'));

    // not shown until hovered
    expect(
      screen.queryByText('A Lakehouse-scoped data API used for entitlements.'),
    ).toBeNull();
    fireEvent.mouseOver(
      dataProducts.getByLabelText(
        'A Lakehouse-scoped data API used for entitlements.',
      ),
    );
    expect((await screen.findByRole('tooltip')).textContent).toBe(
      'A Lakehouse-scoped data API used for entitlements.',
    );

    expect(
      within(getColumn('Data Spaces')).getByLabelText(
        "The firm's data-domain artifact for business concepts.",
      ),
    ).toBeDefined();
  });

  test('tells the stylesheet how many rows the shared column grid has', async () => {
    await setupTestComponent('data');

    await screen.findByText('2 Data Products');

    // the columns share one grid so that their dividers line up: the result rows, plus
    // the heading and the link row
    const columns = document.querySelector(
      '.marketplace-search-overview__columns',
    ) as HTMLElement;
    expect(columns.style.getPropertyValue('--search-overview-item-rows')).toBe(
      String(SEARCH_OVERVIEW_COLUMN_SIZE),
    );
    expect(columns.style.getPropertyValue('--search-overview-rows')).toBe(
      String(SEARCH_OVERVIEW_COLUMN_SIZE + 2),
    );
  });

  test('offers no filters, sorting, or pagination', async () => {
    await setupTestComponent('data');

    await screen.findByText('2 Data Products');

    expect(
      document.querySelector('.marketplace-search-filters-panel'),
    ).toBeNull();
    expect(screen.queryByText('Sort')).toBeNull();
    expect(screen.queryByText('Items per page:')).toBeNull();
  });

  describe('Revealing the columns together', () => {
    test('shows one loading state, not the faster column first', async () => {
      const dataSpaces =
        createDeferred<PlainObject<DataProductSearchResponse>>();
      const { MOCK__baseStore } = await setupTestComponent('data', {
        dataSpacesPromise: dataSpaces.promise,
      });

      // Data Products has answered, but DataSpaces hasn't
      await waitFor(() =>
        expect(
          MOCK__baseStore.marketplaceServerClient.lakehouseAccessSearch,
        ).toHaveBeenCalledTimes(1),
      );
      await act(async () => {
        await flushMicrotasks();
      });

      expect(getLoadingState()?.getAttribute('aria-busy')).toBe('true');
      expect(
        screen.getByText('Searching Data Products and Data Spaces'),
      ).toBeDefined();
      expect(
        screen.queryByRole('region', { name: 'Data Products' }),
      ).toBeNull();
      expect(screen.queryByText('Lakehouse SDLC Data Product')).toBeNull();

      // once DataSpaces answers, both columns appear
      await act(async () => {
        dataSpaces.resolve(DATA_SPACES_RESPONSE);
        await flushMicrotasks();
      });

      expect(
        await within(getColumn('Data Products')).findByText(
          'Lakehouse SDLC Data Product',
        ),
      ).toBeDefined();
      expect(
        within(getColumn('Data Spaces')).getByText('Legacy Data Product'),
      ).toBeDefined();
      expect(getLoadingState()).toBeNull();
    });

    test('a new query hides both columns again until both have answered', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data');
      await screen.findByText('2 Data Products');
      const { marketplaceServerClient } = MOCK__baseStore;
      const dataSpaces =
        createDeferred<PlainObject<DataProductSearchResponse>>();
      (
        marketplaceServerClient.dataSpaceSearch as jest.Mock<
          () => Promise<unknown>
        >
      )
        .mockReset()
        .mockReturnValue(dataSpaces.promise);

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'orders' } });
      fireEvent.submit(searchInput.closest('form') as HTMLFormElement);

      await waitFor(() =>
        expect(
          marketplaceServerClient.lakehouseAccessSearch,
        ).toHaveBeenCalledWith('orders', expect.anything(), expect.anything()),
      );
      await act(async () => {
        await flushMicrotasks();
      });
      // Data Products has the new results, but nothing is shown until DataSpaces does
      expect(getLoadingState()).not.toBeNull();
      expect(
        screen.queryByRole('region', { name: 'Data Products' }),
      ).toBeNull();

      await act(async () => {
        dataSpaces.resolve(DATA_SPACES_RESPONSE);
        await flushMicrotasks();
      });

      expect(await screen.findByText('2 Data Spaces')).toBeDefined();
      expect(screen.getByText('2 Data Products')).toBeDefined();
      expect(getLoadingState()).toBeNull();
    });

    test('when the searches cannot get going, each column shows its error instead of loading forever', async () => {
      await setupTestComponent('data', { failSearchSetup: true });

      expect(
        await screen.findByText("Couldn't load Data Spaces."),
      ).toBeDefined();
      expect(
        await screen.findByText("Couldn't load Data Products."),
      ).toBeDefined();
      expect(getLoadingState()).toBeNull();
    });

    test('a failing search is logged and reported, as its own column', async () => {
      const { logEvent, logError } = await setupTestComponent('data', {
        dataProductsError: new Error('lakehouse down'),
        dataSpacesError: new Error('boom'),
      });
      await screen.findByText("Couldn't load Data Spaces.");
      await screen.findByText("Couldn't load Data Products.");

      const loggedEvents = logError.mock.calls.map(([event]) => event.name);
      expect(loggedEvents).toEqual(
        expect.arrayContaining([
          LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE,
          LEGEND_MARKETPLACE_APP_EVENT.LAKEHOUSE_ACCESS_SEARCH_FAILURE,
        ]),
      );
      const reportedFailures = (event: LEGEND_MARKETPLACE_APP_EVENT) =>
        logEvent.mock.calls
          .filter(([name]) => name === event)
          .map(([, data]) => data);
      expect(
        reportedFailures(
          LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE,
        ),
      ).toEqual([
        expect.objectContaining({
          query: 'data',
          searchedFrom: LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
          error: 'boom',
        }),
      ]);
      expect(
        reportedFailures(
          LEGEND_MARKETPLACE_APP_EVENT.LAKEHOUSE_ACCESS_SEARCH_FAILURE,
        ),
      ).toEqual([
        expect.objectContaining({
          query: 'data',
          searchedFrom: LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
          error: 'lakehouse down',
        }),
      ]);
    });

    test('a search replaced by a newer one is not reported as failed', async () => {
      let failFirstSearch!: (error: Error) => void;
      const { MOCK__baseStore, logEvent, logError } = await setupTestComponent(
        'data',
        {
          dataSpacesPromise: new Promise((_resolve, reject) => {
            failFirstSearch = reject;
          }),
        },
      );
      const { marketplaceServerClient } = MOCK__baseStore;
      (
        marketplaceServerClient.dataSpaceSearch as jest.Mock<
          () => Promise<unknown>
        >
      ).mockResolvedValue(DATA_SPACES_RESPONSE);

      const searchInput = await screen.findByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'orders' } });
      fireEvent.submit(searchInput.closest('form') as HTMLFormElement);
      expect(await screen.findByText('2 Data Spaces')).toBeDefined();

      await act(async () => {
        failFirstSearch(new Error('boom'));
        await flushMicrotasks();
      });

      expect(
        logEvent.mock.calls.filter(
          ([event]) =>
            event === LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE,
        ),
      ).toHaveLength(0);
      expect(
        logError.mock.calls.filter(
          ([event]) =>
            event.name ===
            LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE,
        ),
      ).toHaveLength(0);
      expect(screen.getByText('2 Data Spaces')).toBeDefined();
    });

    test('a failing column does not keep the page loading', async () => {
      await setupTestComponent('data', {
        dataSpacesError: new Error('boom'),
      });

      // both columns are revealed: the failure inline, the other column's results shown
      expect(
        await screen.findByText("Couldn't load Data Spaces."),
      ).toBeDefined();
      expect(
        within(getColumn('Data Products')).getByText(
          'Lakehouse SDLC Data Product',
        ),
      ).toBeDefined();
      expect(getLoadingState()).toBeNull();
    });
  });

  describe('Link to the results page', () => {
    test('each column links to its dedicated results page', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', {
        dataProductsResponse: {
          ...mockLakehouseAccessSearchResultResponse,
          metadata: {
            ...(mockLakehouseAccessSearchResultResponse.metadata as Record<
              string,
              unknown
            >),
            total_count: 25,
          },
        },
        dataSpacesResponse: {
          ...DATA_SPACES_RESPONSE,
          metadata: {
            ...(DATA_SPACES_RESPONSE.metadata as Record<string, unknown>),
            total_count: 40,
          },
        },
      });
      const mockGoToLocation = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.goToLocation =
        mockGoToLocation;

      fireEvent.click(
        await screen.findByText('Filter and sort all 25 in Data Products →'),
      );
      expect(mockGoToLocation).toHaveBeenLastCalledWith(
        '/dataProducts/results?query=data',
      );

      fireEvent.click(
        await screen.findByText('Filter and sort all 40 in Data Spaces →'),
      );
      expect(mockGoToLocation).toHaveBeenLastCalledWith(
        '/dataSpace/results?query=data',
      );
    });

    test('when a column shows every result, it still links on, to filter and sort them', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data');
      const mockGoToLocation = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.goToLocation =
        mockGoToLocation;

      await screen.findByText('2 Data Products');
      expect(screen.queryByText(/^Filter and sort all/)).toBeNull();

      fireEvent.click(screen.getByText('Filter and sort in Data Products →'));
      expect(mockGoToLocation).toHaveBeenLastCalledWith(
        '/dataProducts/results?query=data',
      );
      fireEvent.click(screen.getByText('Filter and sort in Data Spaces →'));
      expect(mockGoToLocation).toHaveBeenLastCalledWith(
        '/dataSpace/results?query=data',
      );
    });

    test('results this environment hides are not counted as more results', async () => {
      const results = mockLakehouseAccessSearchResultResponse.results as Record<
        string,
        unknown
      >[];
      const firstResult = guaranteeNonNullable(results[0]);
      // a development data product, which the prod environment hides
      const hiddenHere = {
        ...firstResult,
        dataProductDetails: {
          ...(firstResult.dataProductDetails as Record<string, unknown>),
          dataProductId: 'DEVELOPMENT_ONLY_DATA_PRODUCT',
          producerEnvironmentType: 'DEVELOPMENT',
        },
      };
      await setupTestComponent('data', {
        dataProductsResponse: {
          ...mockLakehouseAccessSearchResultResponse,
          results: [...results, hiddenHere],
          metadata: {
            ...(mockLakehouseAccessSearchResultResponse.metadata as Record<
              string,
              unknown
            >),
            // the server sent every result it has
            total_count: results.length + 1,
          },
        },
      });

      await screen.findByText(`${results.length + 1} Data Products`);
      expect(
        screen.queryByText(/^Filter and sort all .* Data Products/),
      ).toBeNull();
      expect(
        screen.getByText('Filter and sort in Data Products →'),
      ).toBeDefined();
    });

    test('an empty column has no link on', async () => {
      await setupTestComponent('data', {
        dataProductsResponse: EMPTY_RESPONSE,
      });

      await screen.findByText(/^No Data Products match/);
      expect(
        within(getColumn('Data Products')).queryByRole('button'),
      ).toBeNull();
      // the other column still links on
      expect(
        screen.getByText('Filter and sort in Data Spaces →'),
      ).toBeDefined();
    });
  });

  describe('Empty states', () => {
    test('an empty column points at the other column’s count', async () => {
      await setupTestComponent('data', {
        dataProductsResponse: EMPTY_RESPONSE,
      });

      expect(
        await screen.findByText(
          'No Data Products match "data". 2 Data Spaces do.',
        ),
      ).toBeDefined();
      expect(
        within(getColumn('Data Spaces')).getByText('Legacy Data Product'),
      ).toBeDefined();
    });

    test('an empty column does not point at a count the other column has not found for this query', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data');
      await screen.findByText('2 Data Spaces');

      // the next query finds no Data Products, and its DataSpaces search fails, so
      // DataSpaces is left holding the previous query's count
      const { marketplaceServerClient } = MOCK__baseStore;
      (
        marketplaceServerClient.lakehouseAccessSearch as jest.Mock
      ).mockResolvedValue(EMPTY_RESPONSE as never);
      (marketplaceServerClient.dataSpaceSearch as jest.Mock).mockRejectedValue(
        new Error('search unavailable') as never,
      );
      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'orders' } });
      fireEvent.submit(searchInput.closest('form') as HTMLFormElement);

      expect(
        await screen.findByText("Couldn't load Data Spaces."),
      ).toBeDefined();
      expect(
        within(getColumn('Data Products')).getByText(
          'No Data Products match "orders".',
        ),
      ).toBeDefined();
      expect(screen.queryByText(/Data Spaces do\./)).toBeNull();
    });

    test('shows one message when both columns are empty', async () => {
      await setupTestComponent('zzz', {
        dataProductsResponse: EMPTY_RESPONSE,
        dataSpacesResponse: EMPTY_RESPONSE,
      });

      expect(
        await screen.findByText('No results found for "zzz"'),
      ).toBeDefined();
      // not repeated in each column as well
      expect(
        screen.queryByRole('region', { name: 'Data Products' }),
      ).toBeNull();
      expect(screen.queryByRole('region', { name: 'Data Spaces' })).toBeNull();
      expect(screen.queryByText(/No Data Products match/)).toBeNull();
      expect(screen.queryByText(/No Data Spaces match/)).toBeNull();
    });

    test('a failed column is not counted as empty', async () => {
      await setupTestComponent('zzz', {
        dataProductsResponse: EMPTY_RESPONSE,
        dataSpacesError: new Error('boom'),
      });

      await screen.findByText("Couldn't load Data Spaces.");
      expect(screen.queryByText('No results found for "zzz"')).toBeNull();
    });
  });

  describe('Failures', () => {
    test('a failing column shows an inline error and the other column is unaffected', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', {
        dataSpacesError: new Error('boom'),
      });
      const notifyError = createSpy(
        MOCK__baseStore.applicationStore.notificationService,
        'notifyError',
      );

      expect(
        await screen.findByText("Couldn't load Data Spaces."),
      ).toBeDefined();
      expect(
        await within(getColumn('Data Products')).findByText(
          'Lakehouse SDLC Data Product',
        ),
      ).toBeDefined();
      // shown inline, rather than as a page-wide notification
      expect(notifyError).not.toHaveBeenCalled();
    });

    test('retry searches only the failed column again', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', {
        dataSpacesError: new Error('boom'),
      });
      await screen.findByText("Couldn't load Data Spaces.");
      const { marketplaceServerClient } = MOCK__baseStore;
      const dataSpaceSearch =
        marketplaceServerClient.dataSpaceSearch as jest.Mock<
          () => Promise<PlainObject<DataProductSearchResponse>>
        >;
      dataSpaceSearch.mockClear();
      dataSpaceSearch.mockResolvedValue(DATA_SPACES_RESPONSE);
      (marketplaceServerClient.lakehouseAccessSearch as jest.Mock).mockClear();

      fireEvent.click(screen.getByText('Retry'));

      expect(await screen.findByText('2 Data Spaces')).toBeDefined();
      expect(marketplaceServerClient.dataSpaceSearch).toHaveBeenCalledTimes(1);
      expect(
        marketplaceServerClient.lakehouseAccessSearch,
      ).not.toHaveBeenCalled();
    });
  });

  describe('Retrying a column', () => {
    test('keeps the other column on screen while the retry runs', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', {
        dataSpacesError: new Error('boom'),
      });
      await screen.findByText("Couldn't load Data Spaces.");
      const retry = createDeferred<PlainObject<DataProductSearchResponse>>();
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock<
          () => Promise<unknown>
        >
      )
        .mockReset()
        .mockReturnValue(retry.promise);

      fireEvent.click(screen.getByText('Retry'));
      await act(async () => {
        await flushMicrotasks();
      });

      // the page doesn't go back to its loading state: only that column loads
      expect(getLoadingState()).toBeNull();
      expect(
        within(getColumn('Data Products')).getByText(
          'Lakehouse SDLC Data Product',
        ),
      ).toBeDefined();
      expect(
        getColumn('Data Spaces').querySelector(
          '.marketplace-search-overview__column__loading',
        ),
      ).not.toBeNull();

      await act(async () => {
        retry.resolve(DATA_SPACES_RESPONSE);
        await flushMicrotasks();
      });
      expect(await screen.findByText('2 Data Spaces')).toBeDefined();
    });
  });

  describe('Searching again', () => {
    test('submitting a new query re-searches both columns', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data');
      await screen.findByText('2 Data Products');
      const { marketplaceServerClient } = MOCK__baseStore;
      (marketplaceServerClient.lakehouseAccessSearch as jest.Mock).mockClear();
      (marketplaceServerClient.dataSpaceSearch as jest.Mock).mockClear();

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'orders' } });
      fireEvent.submit(searchInput.closest('form') as HTMLFormElement);

      await waitFor(() => {
        expect(
          marketplaceServerClient.lakehouseAccessSearch,
        ).toHaveBeenCalledWith('orders', expect.anything(), expect.anything());
        expect(marketplaceServerClient.dataSpaceSearch).toHaveBeenCalledWith(
          'orders',
          'hybrid',
          [],
          SEARCH_OVERVIEW_COLUMN_SIZE,
          1,
          false,
          { sortBy: 'relevance', sortOrder: 'desc' },
        );
      });
    });
  });

  describe('Product cards', () => {
    test('clicking a result opens it', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data');
      const mockVisitAddress = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.visitAddress =
        mockVisitAddress;

      fireEvent.click(
        await within(getColumn('Data Products')).findByText(
          'Lakehouse SDLC Data Product',
        ),
      );

      expect(mockVisitAddress).toHaveBeenCalledWith(
        expect.stringContaining(
          '/dataProduct/deployed/LAKEHOUSE_SDLC_DATA_PRODUCT/12345',
        ),
      );
    });
  });
});
