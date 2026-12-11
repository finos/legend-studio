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

import { beforeEach, describe, expect, jest, test } from '@jest/globals';
import {
  act,
  fireEvent,
  getByRole,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { useSearchParams } from '@finos/legend-application/browser';
import {
  TEST__provideMockLegendMarketplaceBaseStore,
  TEST__setUpMarketplaceLakehouse,
} from '../../components/__test-utils__/LegendMarketplaceStoreTestUtils.js';
import {
  guaranteeNonNullable,
  LegendUser,
  type PlainObject,
  UserSearchService,
} from '@finos/legend-shared';
import { createSpy } from '@finos/legend-shared/test';
import {
  mockDataProductsLiteResponse,
  mockLegacyDataProductSummaryEntity,
} from '../../components/__test-utils__/TEST_DATA__LakehouseData.js';
import type { StoredSummaryEntity } from '@finos/legend-server-depot';
import {
  mockDevSearchResultResponse,
  mockProdParSearchResultResponse,
  mockProdSearchResultResponse,
  mockPaginatedSearchResultPage1Response,
  mockPaginatedSearchResultPage2Response,
} from '../../components/__test-utils__/TEST_DATA__LakehouseSearchResultData.js';
import type { IngestDeploymentServerConfig } from '@finos/legend-server-lakehouse';
import { getSearchResultProjectGAV } from '../../utils/SearchUtils.js';
import {
  DataProductSearchResult,
  LakehouseDataProductSearchResultDetails,
  LakehouseSDLCDataProductSearchResultOrigin,
  type DataProductSearchResponse,
} from '@finos/legend-server-marketplace';
import { LegendMarketplaceTelemetryHelper } from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import { generateFieldSearchResultsRoute } from '../../__lib__/LegendMarketplaceNavigation.js';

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

// Helper to wait for microtask queue to flush
const flushMicrotasks = (): Promise<void> =>
  new Promise((resolve) => queueMicrotask(resolve));

const setupTestComponent = async (
  query: string,
  dataProductEnv: 'prod' | 'prod-par' | 'dev',
  useProducerSearch?: boolean,
  extraSearchParams: Record<string, string> = {},
) => {
  const MOCK__baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
    dataProductEnv,
  });
  mockUseSearchParams.mockReturnValue([
    new URLSearchParams({
      query,
      ...(useProducerSearch ? { useProducerSearch: 'true' } : {}),
      ...extraSearchParams,
    }),
    mockSetSearchParams,
  ]);

  // Spies for semantic search.
  // `dataSpaceSearch` isn't scoped to a Lakehouse deployment environment (DataSpaces
  // are SDLC artifacts, not Lakehouse deployments), so — unlike the unified endpoint it
  // replaced — it never receives `dataProductEnv` as an argument. The per-environment
  // fixture is instead selected from the `dataProductEnv` this component was set up
  // with, to keep exercising the same three fixtures across environments.
  createSpy(
    MOCK__baseStore.marketplaceServerClient,
    'dataSpaceSearch',
  ).mockImplementation(async () => {
    if (dataProductEnv === 'prod') {
      return mockProdSearchResultResponse;
    } else if (dataProductEnv === 'prod-par') {
      return mockProdParSearchResultResponse;
    } else {
      return mockDevSearchResultResponse;
    }
  });

  // Spies for producer search
  createSpy(
    MOCK__baseStore.lakehouseContractServerClient,
    'getAllLiteDataProducts',
  ).mockResolvedValue(mockDataProductsLiteResponse);
  createSpy(
    MOCK__baseStore.depotServerClient,
    'getEntitiesSummaryByClassifier',
  ).mockResolvedValue([
    mockLegacyDataProductSummaryEntity,
  ] as unknown as PlainObject<StoredSummaryEntity>[]);

  // Mock environment API call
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

  // Mock owners API call
  const ownerIds = ['owner1@example.com', 'owner2@example.com'];
  const mockOwnersResponse = {
    owners: ownerIds,
  };
  createSpy(
    MOCK__baseStore.lakehouseContractServerClient,
    'getOwnersForDid',
  ).mockResolvedValue(mockOwnersResponse);

  // Pre-populate a UserSearchService so the owners tooltip resolves each owner
  // id. Previously the tooltip fell back to rendering the raw id, but with
  // `hideIfNotFound` enabled it now hides unresolved users.
  const userSearchService = new UserSearchService({});
  ownerIds.forEach((ownerId) => {
    userSearchService.setUser(ownerId, new LegendUser(ownerId, ownerId));
  });
  (
    MOCK__baseStore as unknown as { userSearchService: UserSearchService }
  ).userSearchService = userSearchService;

  // Mock the plugin's handleDataProductOwnersResponse
  const mockPlugin =
    MOCK__baseStore.applicationStore.pluginManager.getApplicationPlugins()[0];
  if (mockPlugin) {
    mockPlugin.handleDataProductOwnersResponse = jest.fn(
      (response: PlainObject<{ owners: string[] }>) =>
        response.owners as string[],
    );
  }

  const { renderResult } = await TEST__setUpMarketplaceLakehouse(
    MOCK__baseStore,
    `/dataSpace/results?query=${query}${useProducerSearch ? '&useProducerSearch=true' : ''}`,
  );

  return { MOCK__baseStore, renderResult };
};

beforeEach(() => {
  localStorage.clear();
  mockUseSearchParams.mockReset();
  mockSetSearchParams.mockReset();
});

/**
 * The URL search params after every `setSearchParams` update so far, applied in
 * order — the page updates them from several places (query, producer search, view
 * mode, filters), so tests shouldn't depend on how many calls that takes.
 */
const getAppliedSearchParams = (): URLSearchParams =>
  mockSetSearchParams.mock.calls.reduce<URLSearchParams>((params, call) => {
    const update = call[0] as (params: URLSearchParams) => URLSearchParams;
    return update(params);
  }, new URLSearchParams());

// The default sort, sent to the server when no other sort is selected.
const RELEVANCE_SORT = { sortBy: 'relevance', sortOrder: 'desc' };

describe('MarketplaceLakehouseSearchResults', () => {
  test('renders search box pre-filled based on URL query param', async () => {
    await setupTestComponent('data', 'prod');

    expect(screen.getByDisplayValue('data')).toBeDefined();
  });

  test('Sets useProducerSearch state based on param', async () => {
    await setupTestComponent('data', 'prod', true);

    const searchSettingsButton = screen.getByTitle('Search settings');
    fireEvent.click(searchSettingsButton);
    const producerSearchSwitch: HTMLInputElement = screen.getByRole('switch', {
      name: /Producer Search/,
    });
    expect(producerSearchSwitch.checked).toBe(true);
  });

  test('Sort dropdown is rendered', async () => {
    await setupTestComponent('data', 'prod');

    // Check sort option displays
    const sortDropdown = screen.getByText('Sort');
    fireEvent.mouseDown(sortDropdown);
    screen.getByText('Default');
    screen.getByText('Name A-Z');
    screen.getByText('Name Z-A');
  });

  test('Updating search box value and clicking search button updates URL', async () => {
    await setupTestComponent('data', 'prod');

    const searchInput = await screen.findByDisplayValue('data');

    // Verify that URL param has initial value
    expect(getAppliedSearchParams().get('query')).toBe('data');

    // Update search input
    fireEvent.change(searchInput, { target: { value: 'new search' } });
    screen.getByDisplayValue('new search');

    await act(async () => {
      // Click search
      const searchButton = screen.getByTitle('Search');
      fireEvent.click(searchButton);

      // Wait for microtask queue to flush to update search params
      await flushMicrotasks();
    });

    expect(getAppliedSearchParams().get('query')).toBe('new search');
  });

  test('Field search navigates to the dedicated field results page and logs telemetry', async () => {
    const telemetrySpy = jest
      .spyOn(LegendMarketplaceTelemetryHelper, 'logEvent_SearchQuery')
      .mockImplementation(jest.fn());
    const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
    const mockGoToLocation = jest.fn();
    MOCK__baseStore.applicationStore.navigationService.navigator.goToLocation =
      mockGoToLocation;

    const searchInput = await screen.findByDisplayValue('data');
    fireEvent.change(searchInput, { target: { value: 'field metadata' } });

    fireEvent.click(screen.getByTitle('Search settings'));
    fireEvent.click(
      screen.getByRole('switch', {
        name: /Field Search/,
      }),
    );

    await act(async () => {
      fireEvent.click(screen.getByTitle('Search'));
      await flushMicrotasks();
    });

    expect(mockGoToLocation).toHaveBeenCalledWith(
      generateFieldSearchResultsRoute('field metadata'),
    );
    expect(telemetrySpy).toHaveBeenCalledWith(
      MOCK__baseStore.applicationStore.telemetryService,
      'field metadata',
      false,
      'Search Results Page',
      true,
    );
  });

  test('Toggling useProducerSearch and clicking search button updates URL', async () => {
    await setupTestComponent('data', 'prod');

    // Verify that URL param has initial value
    expect(getAppliedSearchParams().get('useProducerSearch')).toBe('false');

    // Turn on producer search
    const searchSettingsButton = screen.getByTitle('Search settings');
    fireEvent.click(searchSettingsButton);
    const producerSearchSwitch: HTMLInputElement = screen.getByRole('switch', {
      name: /Producer Search/,
    });
    fireEvent.click(producerSearchSwitch);
    expect(producerSearchSwitch.checked).toBe(true);

    await act(async () => {
      // Click search
      const searchButton = screen.getByTitle('Search');
      fireEvent.click(searchButton);

      // Wait for microtask queue to flush to update search params
      await flushMicrotasks();
      expect(getAppliedSearchParams().get('useProducerSearch')).toBe('true');
    });
  });

  test('clicking the Data Fields tab navigates to field search with current query', async () => {
    const { MOCK__baseStore } = await setupTestComponent('customer', 'prod');
    const mockGoToLocation = jest.fn();
    MOCK__baseStore.applicationStore.navigationService.navigator.goToLocation =
      mockGoToLocation;

    await screen.findByText('4 Data Spaces');
    fireEvent.click(screen.getByRole('radio', { name: 'Data Fields' }));

    expect(mockGoToLocation).toHaveBeenCalledWith(
      generateFieldSearchResultsRoute('customer'),
    );
  });

  test('shows an intro banner explaining this tab now shows Data Spaces only', async () => {
    await setupTestComponent('data', 'prod');

    expect(
      await screen.findByText(/This tab now shows Data Spaces only/),
    ).toBeDefined();
  });

  test('intro banner links "Data Products tab" to the Data Products tab, with a space before it', async () => {
    await setupTestComponent('data', 'prod');

    const link = await screen.findByRole('link', {
      name: 'Data Products tab',
    });
    expect(link.getAttribute('href')).toContain('/dataProducts/results');
    // Regression check for a flex-layout bug where the space before this link, being
    // its own text-node child of a `display: flex` container, silently collapsed.
    expect(link.previousSibling?.textContent?.endsWith(' ')).toBe(true);
  });

  test('search type tabs are not shown when there is no search query', async () => {
    await setupTestComponent('', 'prod');

    await screen.findByPlaceholderText('Search Legend Marketplace');
    expect(screen.queryByRole('radio', { name: 'Data Spaces' })).toBeNull();
    expect(screen.queryByRole('radio', { name: 'Data Fields' })).toBeNull();
  });

  describe('Semantic search', () => {
    test('Semantic search only calls semantic search endpoint', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
      await screen.findByText('4 Data Spaces');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledTimes(1);
      expect(
        MOCK__baseStore.lakehouseContractServerClient.getAllLiteDataProducts,
      ).not.toHaveBeenCalled();
      expect(
        MOCK__baseStore.depotServerClient.getEntitiesSummaryByClassifier,
      ).not.toHaveBeenCalled();
    });

    test('Prod data product environment only displays production data products and legacy data products', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Lakehouse Data Product with title shows title
      expect(screen.getByText('Lakehouse SDLC Data Product'));
      screen.getByText('This is a lakehouse SDLC Data Product');

      // Lakehouse Data Product without title shows name
      expect(screen.getByText('LAKEHOUSE_SDLC_DATA_PRODUCT_NO_TITLE'));

      // Legacy Data Product with title shows title
      expect(screen.getByText('Legacy Data Product'));

      // Legacy Data Product without title shows name
      expect(screen.getAllByText('Legacy_Data_Product_No_Title'));
    });

    test('Production-parallel environment displays production-parallel data products', async () => {
      await setupTestComponent('data', 'prod-par');

      expect(await screen.findByText('2 Data Spaces'));

      // Shows SDLC Data Product title
      expect(screen.getByText('Lakehouse SDLC Data Product'));

      // Shows Ad-hoc Data Product title
      expect(screen.getByText('Lakehouse Ad-hoc Data Product'));
    });

    test('Development environment displays development data products', async () => {
      await setupTestComponent('data', 'dev');

      expect(await screen.findByText('2 Data Spaces'));

      // Shows title
      expect(screen.getByText('Lakehouse SDLC Data Product'));
      expect(screen.getByText('Lakehouse Ad-hoc Data Product'));

      // Shows version if snapshot
      screen.getByText('test_branch-SNAPSHOT');
    });

    test('shows info popper for Lakehouse data products with correct details', async () => {
      await setupTestComponent('data', 'prod');

      const contentContainer = guaranteeNonNullable(
        screen.getByText('Lakehouse SDLC Data Product').parentElement,
      );
      const infoButton = getByRole(contentContainer, 'button', {
        name: 'More Info',
      });
      fireEvent.click(guaranteeNonNullable(infoButton));

      await screen.findByText('Description');
      expect(
        screen.getAllByText('This is a lakehouse SDLC Data Product'),
      ).toHaveLength(2);

      screen.getByText('Deployment Details');
      screen.getByText('Data Product ID');
      screen.getByText('LAKEHOUSE_SDLC_DATA_PRODUCT');
      screen.getByText('Deployment ID');
      screen.getByText('12345');
      screen.getByText('Producer Environment Name');
      screen.getByText('test-prod-producer-env');
      screen.getByText('Producer Environment Type');
      screen.getByText('PRODUCTION');

      screen.getByText('Data Product Project');
      screen.getByText('Group');
      screen.getByText('com.example.lakehouse');
      screen.getByText('Artifact');
      screen.getByText('lakehouse-sdlc-data-product');
      screen.getByText('Version');
      screen.getByText('1.0.0');
      screen.getByText('Path');
      screen.getByText('test::Lakehouse_Sdlc_Data_Product');
    });

    test('Clicking on Lakehouse Data Product card navigates to data product viewer page', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      const mockVisitAddress = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.visitAddress =
        mockVisitAddress;

      const findDataProductTitle = await screen.findAllByText(
        'Lakehouse SDLC Data Product',
      );
      const dataProductTitle = guaranteeNonNullable(findDataProductTitle[0]);
      fireEvent.click(dataProductTitle);

      expect(mockVisitAddress).toHaveBeenCalledWith(
        expect.stringContaining(
          '/dataProduct/deployed/LAKEHOUSE_SDLC_DATA_PRODUCT/12345',
        ),
      );
    });

    test('Clicking on Legacy Data Product card navigates to data product viewer page', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      const mockVisitAddress = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.visitAddress =
        mockVisitAddress;

      const dataProductTitle = guaranteeNonNullable(
        (await screen.findAllByText('Legacy Data Product'))[0],
      );
      fireEvent.click(dataProductTitle);

      expect(mockVisitAddress).toHaveBeenCalledWith(
        expect.stringContaining(
          '/dataspace/com.example.legacy%3Alegacy-data-product%3A2.0.0/test%3A%3ALegacy_Data_Product',
        ),
      );
    });

    test('Lakehouse data products show ingest environment name in chip', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Wait for the environment to be fetched and displayed
      await waitFor(() => {
        const lakehouseChips = screen.getAllByText(
          /Lakehouse - production-analytics/,
        );
        expect(lakehouseChips.length).toBe(2);
      });

      // Check that legacy data product is rendered
      expect(await screen.findByText('Legacy Data Product'));
    });

    test('Lakehouse data products show license chip when licenseTo is set', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // The mock data has licenseTo: 'Enterprise' on some results
      await waitFor(() => {
        const licenseChips = screen.getAllByTitle('License To');
        expect(licenseChips.length).toBeGreaterThanOrEqual(1);
        // Verify the label uses getDataProductLicenseDisplayLabel
        expect(licenseChips[0]?.textContent).toBe('Enterprise');
      });
    });

    test('Clicking on ingest environment chip displays tooltip with owners', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Wait for the environment to be fetched and displayed
      const lakehouseChips = await waitFor(() =>
        screen.getAllByText(/Lakehouse - production-analytics/),
      );

      // Click on the first Lakehouse chip to open the tooltip
      await act(async () => {
        fireEvent.click(guaranteeNonNullable(lakehouseChips[0]));
      });

      // Wait for the tooltip to appear with owners
      await waitFor(() => {
        expect(screen.getByText('owner1@example.com')).toBeDefined();
        expect(screen.getByText('owner2@example.com')).toBeDefined();
      });
    });

    // The ID line, the exact-match marking and the "Filter on DID" offer belong to
    // the Lakehouse Access tab: Lakehouse data products shown here stay as they were.
    test.each(['LAKEHOUSE_SDLC_DATA_PRODUCT', '12345'])(
      'Lakehouse data product cards show no IDs and mark no match for the query %p',
      async (query) => {
        await setupTestComponent(query, 'prod');

        await screen.findByText('4 Data Spaces');
        expect(screen.getByText('Lakehouse SDLC Data Product')).toBeDefined();
        expect(
          screen.queryByRole('button', {
            name: /^Copy (?:data product|deployment) ID/,
          }),
        ).toBeNull();
        expect(
          document.querySelector('.marketplace-lakehouse-product-ids'),
        ).toBeNull();
        expect(screen.queryByText(/^Exact (?:ID|DID) match$/)).toBeNull();
        expect(
          document.querySelector(
            '.marketplace-lakehouse-data-product-card--exact-match',
          ),
        ).toBeNull();
        expect(
          screen.queryByRole('button', { name: /^Filter on DID/ }),
        ).toBeNull();
        // an untitled product's title is its plain ID
        expect(
          screen
            .getByText('LAKEHOUSE_SDLC_DATA_PRODUCT_NO_TITLE')
            .querySelector('wbr'),
        ).toBeNull();
      },
    );
  });

  describe('Producer Search', () => {
    test('Producer search only calls lakehouse and metadata endpoints', async () => {
      const { MOCK__baseStore } = await setupTestComponent(
        'data',
        'prod',
        true,
      );

      await screen.findByText('3 Data Spaces');

      expect(
        MOCK__baseStore.lakehouseContractServerClient.getAllLiteDataProducts,
      ).toHaveBeenCalledTimes(1);
      expect(
        MOCK__baseStore.depotServerClient.getEntitiesSummaryByClassifier,
      ).toHaveBeenCalledTimes(1);
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).not.toHaveBeenCalled();
    });

    test('Prod data product environment only displays production data products and legacy data products', async () => {
      await setupTestComponent('data', 'prod', true);

      await screen.findByText('3 Data Spaces');

      // Data product with title shows title
      expect(screen.getByText('SDLC Production Data Product'));
      screen.getByText(
        'Comprehensive customer analytics data for business intelligence and reporting',
      );

      // Data product without title shows name
      expect(screen.getByText('SDLC_PRODUCTION_DATAPRODUCT_NO_TITLE'));

      // Legacy data product shows title
      expect(screen.getByText('LegacyDataProduct'));

      // Doesn't show non-production data products
      expect(screen.queryByText('SDLC Prod-Parallel Data Product')).toBeNull();
      expect(screen.queryByText('SDLC Development Data Product')).toBeNull();
    });

    test('Production-parallel environment displays production-parallel data products', async () => {
      await setupTestComponent('data', 'prod-par', true);

      expect(await screen.findByText('1 Data Spaces'));

      // Shows title
      expect(screen.getByText('SDLC Prod-Parallel Data Product'));
      // Shows version
      screen.getByText('master-SNAPSHOT');

      // Doesn't show production or dev data products
      expect(screen.queryByText('SDLC Production Data Product')).toBeNull();
      expect(
        screen.queryByText('SDLC_PRODUCTION_DATAPRODUCT_NO_TITLE'),
      ).toBeNull();
      expect(screen.queryByText('SDLC Development Data Product')).toBeNull();
    });

    test('Development environment displays development data products and legacy data products', async () => {
      await setupTestComponent('data', 'dev', true);

      expect(await screen.findByText('2 Data Spaces'));

      // Shows title
      expect(screen.getByText('SDLC Development Data Product'));
      // Shows version
      screen.getByText('master-SNAPSHOT');

      // Shows legacy data product
      expect(screen.getByText('LegacyDataProduct'));

      // Doesn't show production or production-parallel data products
      expect(screen.queryByText('SDLC Production Data Product')).toBeNull();
      expect(
        screen.queryByText('SDLC_PRODUCTION_DATAPRODUCT_NO_TITLE'),
      ).toBeNull();
      expect(screen.queryByText('SDLC Prod-Parallel Data Product')).toBeNull();
    });

    test('filters data products by name based on query param', async () => {
      await setupTestComponent('no_title', 'prod', true);

      expect(await screen.findByText('1 Data Spaces'));

      expect(screen.getByText('SDLC_PRODUCTION_DATAPRODUCT_NO_TITLE'));
      expect(screen.queryByText('SDLC Production Data Product')).toBeNull();
    });

    test('shows info popper for Lakehouse data products with correct details', async () => {
      await setupTestComponent('data', 'prod', true);

      const contentContainer = guaranteeNonNullable(
        screen.getByText('SDLC Production Data Product').parentElement,
      );
      const infoButton = getByRole(contentContainer, 'button', {
        name: 'More Info',
      });
      fireEvent.click(guaranteeNonNullable(infoButton));

      await screen.findByText('Description');
      expect(
        screen.getAllByText(
          'Comprehensive customer analytics data for business intelligence and reporting',
        ),
      ).toHaveLength(2);

      screen.getByText('Deployment Details');
      screen.getByText('Data Product ID');
      screen.getByText('SDLC_PRODUCTION_DATAPRODUCT');
      screen.getByText('Deployment ID');
      screen.getByText('12345');
      screen.getByText('Producer Environment Name');
      screen.getByText('production-analytics');
      screen.getByText('Producer Environment Type');
      screen.getByText('PRODUCTION');

      screen.getByText('Data Product Project');
      screen.getByText('Group');
      screen.getByText('com.example.analytics');
      screen.getByText('Artifact');
      screen.getByText('customer-analytics');
      screen.getByText('Version');
      screen.getByText('1.2.0');
      screen.getByText('Path');
      screen.getByText('test::dataproduct::Sdlc_Production_DataProduct');
    });

    test('Clicking on Lakehouse Data Product card navigates to data product viewer page', async () => {
      const { MOCK__baseStore } = await setupTestComponent(
        'data',
        'prod',
        true,
      );

      const mockVisitAddress = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.visitAddress =
        mockVisitAddress;

      const findDataProductTitle = await screen.findAllByText(
        'SDLC Production Data Product',
      );
      const dataProductTitle = guaranteeNonNullable(findDataProductTitle[0]);
      fireEvent.click(dataProductTitle);

      expect(mockVisitAddress).toHaveBeenCalledWith(
        expect.stringContaining(
          '/dataProduct/deployed/SDLC_PRODUCTION_DATAPRODUCT/12345',
        ),
      );
    });

    test('Clicking on Legacy Data Product card navigates to data product viewer page', async () => {
      const { MOCK__baseStore } = await setupTestComponent(
        'data',
        'prod',
        true,
      );

      const mockVisitAddress = jest.fn();
      MOCK__baseStore.applicationStore.navigationService.navigator.visitAddress =
        mockVisitAddress;

      const dataProductTitle = guaranteeNonNullable(
        (await screen.findAllByText('LegacyDataProduct'))[0],
      );
      fireEvent.click(dataProductTitle);

      expect(mockVisitAddress).toHaveBeenCalledWith(
        expect.stringContaining(
          '/dataspace/com.example.legacy%3Atest-legacy-data-product%3A1.0.0/test%3A%3Adataproduct%3A%3ALegacyDataProduct',
        ),
      );
    });

    test('Lakehouse data products show Lakehouse chip', async () => {
      await setupTestComponent('data', 'prod', true);

      expect(await screen.findByText('3 Data Spaces'));

      // Check for 2 lakehouse chips (text may include environment name).
      // NOTE: match the `Lakehouse - <env>` chip format specifically rather than a bare
      // /Lakehouse/, which would also pick up other text that mentions Lakehouse.
      expect(screen.getAllByText(/^Lakehouse - /)).toHaveLength(2);
      // Check that legacy data product is rendered
      expect(await screen.findByText('LegacyDataProduct'));
    });
  });

  describe('Pagination Controls', () => {
    test('Navigating to next page shows page 2 results', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => mockPaginatedSearchResultPage1Response);

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'paginated' } });

      await act(async () => {
        const searchButton = screen.getByTitle('Search');
        fireEvent.click(searchButton);
        await flushMicrotasks();
      });

      await screen.findByText('15 Data Spaces');
      expect(screen.getByText('Paginated Data Product 1')).toBeDefined();
      expect(screen.getByText('Paginated Data Product 12')).toBeDefined();
      expect(screen.queryByText('Paginated Data Product 13')).toBeNull();

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => mockPaginatedSearchResultPage2Response);

      const nextPageButton = screen.getByLabelText('Go to page 2');
      await act(async () => {
        fireEvent.click(nextPageButton);
        await flushMicrotasks();
      });

      await screen.findByText('Paginated Data Product 13');
      expect(screen.getByText('Paginated Data Product 14')).toBeDefined();
      expect(screen.getByText('Paginated Data Product 15')).toBeDefined();
      expect(screen.queryByText('Paginated Data Product 1')).toBeNull();

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenLastCalledWith(
        'paginated',
        'hybrid',
        [],
        12,
        2,
        false,
        RELEVANCE_SORT,
      );
    });

    test('Selecting items per page triggers search with updated page size', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      const paginationContainer = screen
        .getByText('Items per page:')
        .closest('.legend-marketplace-pagination-page-size');
      if (!paginationContainer) {
        throw new Error('Pagination container not found');
      }
      const itemsPerPageSelect =
        paginationContainer.querySelector('[role="combobox"]');
      if (!itemsPerPageSelect) {
        throw new Error('Items per page select not found');
      }
      fireEvent.mouseDown(itemsPerPageSelect);

      await act(async () => {
        fireEvent.click(screen.getByRole('option', { name: '48' }));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledTimes(1);
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        48,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    test('Pagination controls render for producer search', async () => {
      await setupTestComponent('data', 'prod', true);

      await screen.findByText('3 Data Spaces');

      expect(screen.getByText('Items per page:')).toBeDefined();
      expect(screen.getByText(/Showing/)).toBeDefined();
    });
  });

  describe('Taxonomy', () => {
    test('Taxonomy filter panel renders with tree nodes from search response', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Wait for taxonomy tree to render
      // Top-level (depth 0) nodes are expanded by default, so their
      // direct children (depth 1) are visible, but deeper nodes are collapsed
      await waitFor(() => {
        expect(screen.getByText('Reference Data')).toBeDefined();
      });
      expect(screen.getByText('Market Data')).toBeDefined();
      expect(screen.getByText('Static')).toBeDefined();
      expect(screen.getByText('Derived Data')).toBeDefined();
      expect(screen.getByText('Analytics')).toBeDefined();

      // Depth-2 nodes (children of depth-1) are collapsed by default
      expect(screen.queryByText('ESG')).toBeNull();
      expect(screen.queryByText('Pricing')).toBeNull();
    });

    test('Taxonomy header is rendered', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Filters')).toBeDefined();
      });
    });

    test('Empty taxonomy tree hides Taxonomy section', async () => {
      const MOCK__baseStore = await TEST__provideMockLegendMarketplaceBaseStore(
        {
          dataProductEnv: 'prod',
        },
      );
      mockUseSearchParams.mockReturnValue([
        new URLSearchParams({ query: 'data' }),
        mockSetSearchParams,
      ]);

      // Return a search response with empty taxonomy tree in filters_metadata
      const emptyTaxonomySearchResponse = {
        ...mockProdSearchResultResponse,
        filters_metadata: {
          taxonomy_tree: [],
        },
      };

      createSpy(
        MOCK__baseStore.marketplaceServerClient,
        'dataSpaceSearch',
      ).mockResolvedValue(emptyTaxonomySearchResponse);

      createSpy(
        MOCK__baseStore.lakehouseContractServerClient,
        'getAllLiteDataProducts',
      ).mockResolvedValue(mockDataProductsLiteResponse);
      createSpy(
        MOCK__baseStore.depotServerClient,
        'getEntitiesSummaryByClassifier',
      ).mockResolvedValue([
        mockLegacyDataProductSummaryEntity,
      ] as unknown as PlainObject<StoredSummaryEntity>[]);

      const mockEnvironment = {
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

      const mockPlugin =
        MOCK__baseStore.applicationStore.pluginManager.getApplicationPlugins()[0];
      if (mockPlugin) {
        mockPlugin.handleDataProductOwnersResponse = jest.fn(
          (response: PlainObject<{ owners: string[] }>) =>
            response.owners as string[],
        );
      }

      await TEST__setUpMarketplaceLakehouse(
        MOCK__baseStore,
        '/dataSpace/results?query=data',
      );

      await waitFor(() => {
        expect(screen.getByText('Filters')).toBeDefined();
        expect(screen.getByText('Source')).toBeDefined();
        expect(screen.queryByText('Taxonomy')).toBeNull();
      });
    });

    test('Filter sections render all filter categories', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        const filterPanel = document.querySelector(
          '.marketplace-search-filters-panel',
        ) as HTMLElement;
        expect(filterPanel).toBeDefined();
        const panel = within(filterPanel);

        // Filter panel header
        expect(panel.getByText('Filters')).toBeDefined();

        // Source section with options
        expect(panel.getByText('Source')).toBeDefined();
        expect(panel.getByText('External')).toBeDefined();
        expect(panel.getByText('Internal')).toBeDefined();

        // Taxonomy section with tree nodes
        expect(panel.getByText('Taxonomy')).toBeDefined();
      });
    });

    test('Clicking a filter checkbox triggers search with correct search_filters', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Clear initial call count
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      // Click on 'External' source filter checkbox in the filter panel
      await act(async () => {
        fireEvent.click(panel.getByText('External'));
        await flushMicrotasks();
      });

      // Verify dataSpaceSearch was called with the correct filter
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['data_product_source=External'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    test('Clicking multiple filters passes all filters to search', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Click on 'Internal' source filter
      await act(async () => {
        fireEvent.click(panel.getByText('Internal'));
        await flushMicrotasks();
      });

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Click on 'External' source filter
      await act(async () => {
        fireEvent.click(panel.getByText('External'));
        await flushMicrotasks();
      });

      // Verify the latest call has both filter values joined in one filter
      const lastCall = (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mock.calls[0];
      const filters = lastCall?.[2] as string[];
      expect(filters).toHaveLength(1);
      const filterValues = filters[0]?.split('=')[1]?.split(',') ?? [];
      expect(filters[0]?.startsWith('data_product_source=')).toBe(true);
      expect(filterValues).toEqual(
        expect.arrayContaining(['Internal', 'External']),
      );
    });

    test('Clear all button appears when filters are active and resets filters', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      // Initially no "Clear all" button
      expect(panel.queryByText('Clear all')).toBeNull();

      // Click a filter to activate
      await act(async () => {
        fireEvent.click(panel.getByText('External'));
        await flushMicrotasks();
      });

      // "Clear all" should now appear
      expect(panel.getByText('Clear all')).toBeDefined();

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Click "Clear all"
      await act(async () => {
        fireEvent.click(panel.getByText('Clear all'));
        await flushMicrotasks();
      });

      // Search should be re-triggered with empty filters
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );

      // "Clear all" should disappear
      expect(panel.queryByText('Clear all')).toBeNull();
    });

    test('Filter panel is not rendered for producer search', async () => {
      await setupTestComponent('data', 'prod', true);

      await screen.findByText('3 Data Spaces');

      // Filter panel should not be present
      expect(screen.queryByText('Source')).toBeNull();
    });
  });

  describe('Show All Products', () => {
    const createShowAllMockResponse = (
      hasFilteredProducts: boolean,
    ): PlainObject<DataProductSearchResponse> => {
      const metadata = {
        ...(mockProdSearchResultResponse.metadata as Record<string, unknown>),
        total_count: (mockProdSearchResultResponse.results as unknown[]).length,
        num_pages: 1,
        page_size: 12,
        page_number: 1,
        next_page_number: null,
        prev_page_number: null,
        has_filtered_products: hasFilteredProducts,
      };
      return {
        results: mockProdSearchResultResponse.results,
        metadata,
        filters_metadata: mockProdSearchResultResponse.filters_metadata,
        as_of_time: '2026-01-27T00:00:00.000Z',
      };
    };

    test('Show all button appears on last page when has_filtered_products is true', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
      await screen.findByText('4 Data Spaces');

      // Re-mock with has_filtered_products: true
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(true));

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'filtered' } });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });

      // On last page (single page) with has_filtered_products: true
      expect(
        screen.getByText("Can't find what you're looking for?"),
      ).toBeDefined();
      expect(screen.getByText('Show all data products')).toBeDefined();
    });

    test('Show all button is hidden when has_filtered_products is false', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
      await screen.findByText('4 Data Spaces');

      // Re-mock with has_filtered_products: false
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(false));

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'nofiltered' } });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });

      expect(
        screen.queryByText("Can't find what you're looking for?"),
      ).toBeNull();
      expect(screen.queryByText('Show all data products')).toBeNull();
    });

    test('Show all button is hidden for producer search', async () => {
      await setupTestComponent('data', 'prod', true);
      await screen.findByText('3 Data Spaces');

      expect(
        screen.queryByText("Can't find what you're looking for?"),
      ).toBeNull();
      expect(screen.queryByText('Show all data products')).toBeNull();
    });

    test('Clicking show all triggers re-search with show_all=true', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
      await screen.findByText('4 Data Spaces');

      // Re-mock with has_filtered_products: true
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(true));

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'showalltest' } });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });

      await screen.findByText('Show all data products');

      // Clear mock call history to isolate the "show all" click
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(false));

      await act(async () => {
        fireEvent.click(screen.getByText('Show all data products'));
        await flushMicrotasks();
      });

      // Should have been called with show_all=true (last param)
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'showalltest',
        'hybrid',
        [],
        12,
        expect.any(Number),
        true,
        RELEVANCE_SORT,
      );
    });

    test('hasFilteredDataProducts is reset between searches', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');
      await screen.findByText('4 Data Spaces');

      // First search: API returns has_filtered_products: true
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(true));

      const searchInput = screen.getByDisplayValue('data');
      fireEvent.change(searchInput, { target: { value: 'filtered' } });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });

      // "Show all" button should be visible
      expect(screen.getByText('Show all data products')).toBeDefined();

      // Second search: API returns has_filtered_products: false
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockImplementation(async () => createShowAllMockResponse(false));

      fireEvent.change(screen.getByDisplayValue('filtered'), {
        target: { value: 'unfiltered' },
      });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });

      // "Show all" button should no longer be visible
      expect(screen.queryByText('Show all data products')).toBeNull();
    });
  });

  describe('getSearchResultProjectGAV', () => {
    test('returns undefined when SDLC origin has null GAV fields', () => {
      const searchResult = new DataProductSearchResult();
      const details = new LakehouseDataProductSearchResultDetails();
      const origin = new LakehouseSDLCDataProductSearchResultOrigin();
      origin.groupId = null;
      origin.artifactId = 'some-artifact';
      origin.versionId = '1.0.0';
      origin.path = 'test::Path';
      details.origin = origin;
      details.dataProductId = 'TEST_PRODUCT';
      details.deploymentId = 1;
      details.producerEnvironmentName = 'test-env';
      searchResult.dataProductDetails = details;

      expect(getSearchResultProjectGAV(searchResult)).toBeUndefined();
    });

    test('returns GAV when SDLC origin has all non-null fields', () => {
      const searchResult = new DataProductSearchResult();
      const details = new LakehouseDataProductSearchResultDetails();
      const origin = new LakehouseSDLCDataProductSearchResultOrigin();
      origin.groupId = 'com.example';
      origin.artifactId = 'my-product';
      origin.versionId = '1.0.0';
      origin.path = 'test::Path';
      details.origin = origin;
      details.dataProductId = 'TEST_PRODUCT';
      details.deploymentId = 1;
      details.producerEnvironmentName = 'test-env';
      searchResult.dataProductDetails = details;

      expect(getSearchResultProjectGAV(searchResult)).toEqual({
        groupId: 'com.example',
        artifactId: 'my-product',
        versionId: '1.0.0',
      });
    });
  });

  describe('View Toggle', () => {
    test('renders tile and list view toggle buttons', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      expect(screen.getByTitle('Tile View')).toBeDefined();
      expect(screen.getByTitle('List View')).toBeDefined();
    });

    test('tile view is active by default', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const tileBtn = screen.getByTitle('Tile View');
      expect(tileBtn.className).toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );

      const listBtn = screen.getByTitle('List View');
      expect(listBtn.className).not.toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );
    });

    test('clicking list view toggle switches to list view', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const listBtn = screen.getByTitle('List View');
      await act(async () => {
        fireEvent.click(listBtn);
      });

      expect(listBtn.className).toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );

      const tileBtn = screen.getByTitle('Tile View');
      expect(tileBtn.className).not.toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );
    });

    test('clicking tile view toggle switches back to tile view', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Switch to list view first
      const listBtn = screen.getByTitle('List View');
      await act(async () => {
        fireEvent.click(listBtn);
      });

      // Switch back to tile view
      const tileBtn = screen.getByTitle('Tile View');
      await act(async () => {
        fireEvent.click(tileBtn);
      });

      expect(tileBtn.className).toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );
      expect(listBtn.className).not.toContain(
        'legend-marketplace-search-results__view-toggle__btn--active',
      );
    });

    test('list view renders data product items', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      // Switch to list view
      const listBtn = screen.getByTitle('List View');
      await act(async () => {
        fireEvent.click(listBtn);
      });

      // Data products should still be visible in list view
      expect(screen.getByText('Lakehouse SDLC Data Product')).toBeDefined();
    });

    test('view toggle is available in producer search mode', async () => {
      await setupTestComponent('data', 'prod', true);

      await screen.findByText('3 Data Spaces');

      expect(screen.getByTitle('Tile View')).toBeDefined();
      expect(screen.getByTitle('List View')).toBeDefined();
    });
  });

  describe('Access (License) Filter', () => {
    test('renders all license filter options under Access section', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      await waitFor(() => {
        expect(panel.getByText('Access')).toBeDefined();
      });

      // Check all license options are rendered with correct display labels
      expect(panel.getByText('Enterprise')).toBeDefined();
      expect(panel.getByText('Partial Enterprise')).toBeDefined();
      expect(panel.getByText('Restricted')).toBeDefined();
      // "Unknown" appears both in Access (license) and Taxonomy (node)
      expect(panel.getAllByText('Unknown').length).toBeGreaterThanOrEqual(1);
    });

    test('renders tooltip info icons for each license option', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Access')).toBeDefined();
      });

      // InfoCircleIcon renders with title attribute containing the tooltip text
      expect(
        screen.getByTitle(
          'Data product available for firmwide use without requesting access',
        ),
      ).toBeDefined();
      expect(
        screen.getByTitle(
          'Data product with some Access Point Groups available enterprise-wide; others require requesting access',
        ),
      ).toBeDefined();
      expect(
        screen.getByTitle(
          'Data product that requires requesting access before you can query it',
        ),
      ).toBeDefined();
      expect(
        screen.getByTitle('Data product with no license defined'),
      ).toBeDefined();
    });

    test('clicking a license filter triggers search with license_to filter', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      await waitFor(() => {
        expect(panel.getByText('Access')).toBeDefined();
      });

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Click on 'Enterprise' license filter
      await act(async () => {
        fireEvent.click(panel.getByText('Enterprise'));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['license_to=Enterprise'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    test('clicking multiple license filters passes combined filter', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      await waitFor(() => {
        expect(panel.getByText('Access')).toBeDefined();
      });

      // Click 'Enterprise' first
      await act(async () => {
        fireEvent.click(panel.getByText('Enterprise'));
        await flushMicrotasks();
      });

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Click 'Restricted'
      await act(async () => {
        fireEvent.click(panel.getByText('Restricted'));
        await flushMicrotasks();
      });

      const lastCall = (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mock.calls[0];
      const filters = lastCall?.[2] as string[];
      expect(filters).toHaveLength(1);
      expect(filters[0]?.startsWith('license_to=')).toBe(true);
      const licenseValues =
        filters[0]?.replace('license_to=', '').split(',') ?? [];
      expect(licenseValues).toEqual(
        expect.arrayContaining(['Enterprise', 'Restricted']),
      );
    });

    test('clicking Unknown license maps to empty string in filter', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      await waitFor(() => {
        expect(panel.getByText('Access')).toBeDefined();
      });

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();
      const undefinedOptions = panel.getAllByText('Unknown');
      const undefinedOption = undefinedOptions[0] as HTMLElement;
      await act(async () => {
        fireEvent.click(undefinedOption);
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['license_to='],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    test('clear all resets license filters', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      await waitFor(() => {
        expect(panel.getByText('Access')).toBeDefined();
      });

      // Click a license filter
      await act(async () => {
        fireEvent.click(panel.getByText('Enterprise'));
        await flushMicrotasks();
      });

      expect(panel.getByText('Clear all')).toBeDefined();

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Clear all
      await act(async () => {
        fireEvent.click(panel.getByText('Clear all'));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });
  });

  describe('Undefined Taxonomy Node', () => {
    test('renders the Unknown node at the bottom of the taxonomy tree', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Taxonomy')).toBeDefined();
      });

      // The synthetic "Unknown" node should be rendered in the tree
      // Note: There will be two "Unknown" texts — one in Access section (license)
      // and one in Taxonomy section
      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      const undefinedTexts = panel.getAllByText('Unknown');
      // At least 2: one for the license filter, one for the taxonomy node
      expect(undefinedTexts.length).toBeGreaterThanOrEqual(2);
    });

    test('clicking the Unknown taxonomy node triggers search with taxonomy= filter', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Taxonomy')).toBeDefined();
      });

      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // Find the taxonomy tree section and click the "Unknown" node there
      const treeContainer = document.querySelector(
        '.marketplace-search-filters-panel__tree',
      ) as HTMLElement;
      const tree = within(treeContainer);

      await act(async () => {
        fireEvent.click(tree.getByText('Unknown'));
        await flushMicrotasks();
      });

      const lastCall = (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mock.calls[0];
      const filters = lastCall?.[2] as string[];
      expect(filters).toHaveLength(1);
      expect(filters[0]).toBe('taxonomy=');
    });

    test('Unknown taxonomy node appears in search results when searching "unkn"', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Taxonomy')).toBeDefined();
      });

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      // Type in the taxonomy search box
      const searchInput = panel.getByPlaceholderText('Search taxonomy...');
      await act(async () => {
        fireEvent.change(searchInput, { target: { value: 'unkn' } });
      });

      // The "Unknown" node should still be visible via matchesUndefinedTaxonomyNode
      await waitFor(() => {
        const treeNodes = filterPanel.querySelectorAll(
          '.marketplace-search-filters-panel__tree',
        );
        // At least one tree container should have the Unknown node
        const hasUndefined = Array.from(treeNodes).some((container) =>
          container.textContent?.includes('Unknown'),
        );
        expect(hasUndefined).toBe(true);
      });
    });

    test('Unknown taxonomy node does not appear when search term does not match', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      await waitFor(() => {
        expect(screen.getByText('Taxonomy')).toBeDefined();
      });

      const filterPanel = document.querySelector(
        '.marketplace-search-filters-panel',
      ) as HTMLElement;
      const panel = within(filterPanel);

      // Type a term that does not match "unknown"
      const searchInput = panel.getByPlaceholderText('Search taxonomy...');
      await act(async () => {
        fireEvent.change(searchInput, { target: { value: 'xyz' } });
      });

      // Wait a tick for re-render
      await act(async () => {
        await flushMicrotasks();
      });

      // Should not find "Unknown" in any tree container (the taxonomy search
      // results should not show it either since "xyz" doesn't match the label)
      const treeNodes = filterPanel.querySelectorAll(
        '.marketplace-search-filters-panel__tree',
      );
      const hasUndefined = Array.from(treeNodes).some((container) =>
        container.textContent?.includes('Unknown'),
      );
      expect(hasUndefined).toBe(false);
    });
  });

  describe('Topics Filter', () => {
    const getFilterPanel = () =>
      within(
        document.querySelector(
          '.marketplace-search-filters-panel',
        ) as HTMLElement,
      );

    const applyTopic = async (value: string) => {
      const topicInput = screen.getByLabelText('Topics');
      await act(async () => {
        fireEvent.change(topicInput, { target: { value } });
        fireEvent.keyDown(topicInput, { key: 'Enter' });
        await flushMicrotasks();
      });
    };

    const removeTopicChip = async (topic: string) => {
      const chip = guaranteeNonNullable(
        getFilterPanel().getByText(topic).closest('.MuiChip-root'),
      ) as HTMLElement;
      await act(async () => {
        fireEvent.click(
          guaranteeNonNullable(chip.querySelector('.MuiChip-deleteIcon')),
        );
        await flushMicrotasks();
      });
    };

    /** Replays the `setSearchParams` calls, as the mocked URL never changes itself. */
    const replayUrlUpdates = (
      initialUrlParams: Record<string, string>,
    ): URLSearchParams[] => {
      let params = new URLSearchParams(initialUrlParams);
      return mockSetSearchParams.mock.calls.map(([update]) => {
        params = (update as (previous: URLSearchParams) => URLSearchParams)(
          params,
        );
        return params;
      });
    };

    const searchFor = async (query: string) => {
      fireEvent.change(screen.getByDisplayValue('data'), {
        target: { value: query },
      });
      await act(async () => {
        fireEvent.click(screen.getByTitle('Search'));
        await flushMicrotasks();
      });
    };

    test('renders a Topics section', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      expect(getFilterPanel().getByText('Topics')).toBeDefined();
      expect(screen.getByLabelText('Topics')).toBeDefined();
    });

    test('applying a topic re-searches with a topics filter and renders it as a chip', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await applyTopic('ESG');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['topics=ESG'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().getByText('ESG')).toBeDefined();
      expect(screen.getByLabelText<HTMLInputElement>('Topics').value).toBe('');
    });

    test('applying a topic with Enter keeps the focus in the box, for the next one', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      const topicInput = screen.getByLabelText<HTMLInputElement>('Topics');
      act(() => topicInput.focus());

      await applyTopic('ESG');

      expect(getFilterPanel().getByText('ESG')).toBeDefined();
      expect(document.activeElement).toBe(topicInput);
    });

    test('says how to apply a topic in the box itself, with no helper text below it', async () => {
      await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');

      expect(
        screen.getByLabelText<HTMLInputElement>('Topics').placeholder,
      ).toMatch(/press Enter/i);
      expect(screen.queryByText(/click away/i)).toBeNull();
    });

    test('does not apply a topic, or search, when the box loses focus', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      const topicInput = screen.getByLabelText<HTMLInputElement>('Topics');
      await act(async () => {
        fireEvent.change(topicInput, { target: { value: 'ESG' } });
        fireEvent.blur(topicInput);
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).not.toHaveBeenCalled();
      expect(getFilterPanel().queryByText('ESG')).toBeNull();
      expect(topicInput.value).toBe('ESG');
    });

    test('Clear all with a topic still being typed runs one search, with no topics', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('Credit Risk');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      // clicking Clear all blurs the box first
      const topicInput = screen.getByLabelText('Topics');
      await act(async () => {
        fireEvent.change(topicInput, { target: { value: 'ESG' } });
        fireEvent.blur(topicInput);
        fireEvent.click(getFilterPanel().getByText('Clear all'));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledTimes(1);
      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().queryByText('Credit Risk')).toBeNull();
      expect(getFilterPanel().queryByText('ESG')).toBeNull();
    });

    test('does not search when the topic text is blank', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await applyTopic('  , ');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).not.toHaveBeenCalled();
      expect(getFilterPanel().queryByText('Clear all')).toBeNull();
    });

    test('does not search again for a topic that is already applied', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('ESG');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await applyTopic('ESG');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).not.toHaveBeenCalled();
      expect(screen.getByLabelText<HTMLInputElement>('Topics').value).toBe('');
      expect(getFilterPanel().getAllByText('ESG')).toHaveLength(1);
    });

    test('comma-separated topics are applied together', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await applyTopic('ESG, Credit Risk');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['topics=ESG,Credit Risk'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().getByText('ESG')).toBeDefined();
      expect(getFilterPanel().getByText('Credit Risk')).toBeDefined();
    });

    test('topics combine with other filters', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await act(async () => {
        fireEvent.click(getFilterPanel().getByText('External'));
        await flushMicrotasks();
      });
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await applyTopic('ESG');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        ['data_product_source=External', 'topics=ESG'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    test('removing a topic chip re-searches without it', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('ESG');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await removeTopicChip('ESG');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().queryByText('ESG')).toBeNull();
    });

    test('clear all resets topics', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('ESG');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await act(async () => {
        fireEvent.click(getFilterPanel().getByText('Clear all'));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'data',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().queryByText('ESG')).toBeNull();
    });

    test('topics stay applied when searching for something new', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('ESG');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await searchFor('orders');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenLastCalledWith(
        'orders',
        'hybrid',
        ['topics=ESG'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().getByText('ESG')).toBeDefined();
      expect(getFilterPanel().getByText('Clear all')).toBeDefined();
    });

    test('a new search resets the other filters but keeps topics', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await act(async () => {
        fireEvent.click(getFilterPanel().getByText('External'));
        await flushMicrotasks();
      });
      await applyTopic('ESG');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await searchFor('orders');

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenLastCalledWith(
        'orders',
        'hybrid',
        ['topics=ESG'],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
    });

    describe('Taxonomy counts', () => {
      type TaxonomyNodeJson = {
        label: string;
        count: number;
        children: TaxonomyNodeJson[];
      };

      const setNodeCount = (
        nodes: TaxonomyNodeJson[],
        label: string,
        count: number,
      ): void => {
        nodes.forEach((node) => {
          if (node.label === label) {
            node.count = count;
          }
          setNodeCount(node.children, label, count);
        });
      };

      /** The prod fixture, with the "Static" taxonomy node's count changed from 2. */
      const buildResponseWithStaticCount = (
        count: number,
      ): PlainObject<DataProductSearchResponse> => {
        const response = JSON.parse(
          JSON.stringify(mockProdSearchResultResponse),
        ) as {
          filters_metadata: { taxonomy_tree: TaxonomyNodeJson[] };
        };
        setNodeCount(response.filters_metadata.taxonomy_tree, 'Static', count);
        return response as unknown as PlainObject<DataProductSearchResponse>;
      };

      const getTaxonomyCount = (label: string): string | null | undefined =>
        getFilterPanel()
          .getByText(label)
          .closest('.marketplace-search-filters-panel__tree-node__row')
          ?.querySelector('.marketplace-search-filters-panel__count')
          ?.textContent;

      /** Answers `narrowedResponse` for searches whose filters match, else the fixture. */
      const narrowSearchesWhere = (
        MOCK__baseStore: Awaited<
          ReturnType<typeof setupTestComponent>
        >['MOCK__baseStore'],
        isNarrowed: (filters: string[]) => boolean,
        narrowedResponse: PlainObject<DataProductSearchResponse>,
      ): void => {
        (
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
        ).mockImplementation(async (...args: unknown[]) =>
          isNarrowed(args[2] as string[])
            ? narrowedResponse
            : mockProdSearchResultResponse,
        );
      };

      test('refresh when topics change, and again when they are removed', async () => {
        const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

        await screen.findByText('4 Data Spaces');
        expect(getTaxonomyCount('Static')).toBe('2');

        narrowSearchesWhere(
          MOCK__baseStore,
          (filters) => filters.some((filter) => filter.startsWith('topics=')),
          buildResponseWithStaticCount(1),
        );

        await applyTopic('ESG');
        await waitFor(() => expect(getTaxonomyCount('Static')).toBe('1'));

        await removeTopicChip('ESG');
        await waitFor(() => expect(getTaxonomyCount('Static')).toBe('2'));
      });

      test('refresh when a topic is added to the topics already applied', async () => {
        const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

        await screen.findByText('4 Data Spaces');
        await applyTopic('ESG');
        narrowSearchesWhere(
          MOCK__baseStore,
          (filters) => filters.includes('topics=ESG,Credit Risk'),
          buildResponseWithStaticCount(0),
        );

        await applyTopic('Credit Risk');

        // A node with no matches is no longer given a count.
        await waitFor(() => expect(getTaxonomyCount('Static')).toBeUndefined());
      });

      test('are not refreshed when only another filter changes', async () => {
        const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

        await screen.findByText('4 Data Spaces');
        narrowSearchesWhere(
          MOCK__baseStore,
          (filters) => filters.includes('data_product_source=External'),
          buildResponseWithStaticCount(1),
        );
        (
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
        ).mockClear();

        await act(async () => {
          fireEvent.click(getFilterPanel().getByText('External'));
          await flushMicrotasks();
        });

        expect(
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
        ).toHaveBeenCalledWith(
          'data',
          'hybrid',
          ['data_product_source=External'],
          12,
          1,
          false,
          RELEVANCE_SORT,
        );
        // the backend doesn't apply source filters to taxonomy counts
        expect(getTaxonomyCount('Static')).toBe('2');
      });
    });

    describe('URL', () => {
      test('topics carried in the URL narrow the first search and show as chips', async () => {
        const { MOCK__baseStore } = await setupTestComponent(
          'data',
          'prod',
          false,
          { topics: 'ESG,Credit Risk' },
        );

        await screen.findByText('4 Data Spaces');

        // applied before the first search, not after it
        expect(
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
        ).toHaveBeenCalledTimes(1);
        expect(
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
        ).toHaveBeenCalledWith(
          'data',
          'hybrid',
          ['topics=ESG,Credit Risk'],
          12,
          1,
          false,
          RELEVANCE_SORT,
        );
        expect(getFilterPanel().getByText('ESG')).toBeDefined();
        expect(getFilterPanel().getByText('Credit Risk')).toBeDefined();
        expect(getFilterPanel().getByText('Clear all')).toBeDefined();
      });

      test('ignores blank and duplicate topics carried in the URL', async () => {
        const { MOCK__baseStore } = await setupTestComponent(
          'data',
          'prod',
          false,
          { topics: 'ESG, ,ESG' },
        );

        await screen.findByText('4 Data Spaces');

        expect(
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
        ).toHaveBeenCalledWith(
          'data',
          'hybrid',
          ['topics=ESG'],
          12,
          1,
          false,
          RELEVANCE_SORT,
        );
        expect(getFilterPanel().getAllByText('ESG')).toHaveLength(1);
      });

      test('does not add a topics param to the URL when there are no topics', async () => {
        await setupTestComponent('data', 'prod');

        await screen.findByText('4 Data Spaces');
        await act(async () => {
          await flushMicrotasks();
        });

        const urlParams = replayUrlUpdates({ query: 'data' });
        expect(urlParams.length).toBeGreaterThan(0);
        expect(urlParams.every((params) => !params.has('topics'))).toBe(true);
      });

      test('applying a topic adds it to the URL, keeping the query', async () => {
        await setupTestComponent('data', 'prod');

        await screen.findByText('4 Data Spaces');
        mockSetSearchParams.mockClear();

        await applyTopic('ESG, Credit Risk');
        await act(async () => {
          await flushMicrotasks();
        });

        const urlParams = replayUrlUpdates({ query: 'data' }).at(-1);
        expect(urlParams?.get('topics')).toBe('ESG,Credit Risk');
        expect(urlParams?.get('query')).toBe('data');
      });

      test('removing the last topic removes it from the URL, and it does not come back', async () => {
        await setupTestComponent('data', 'prod', false, { topics: 'ESG' });

        await screen.findByText('4 Data Spaces');
        mockSetSearchParams.mockClear();

        await removeTopicChip('ESG');
        await act(async () => {
          await flushMicrotasks();
        });

        // the mocked URL still has the topic: it must not be read back
        expect(getFilterPanel().queryByText('ESG')).toBeNull();
        const urlParams = replayUrlUpdates({ query: 'data', topics: 'ESG' });
        expect(urlParams.length).toBeGreaterThan(0);
        expect(urlParams.at(-1)?.has('topics')).toBe(false);
        expect(urlParams.at(-1)?.get('query')).toBe('data');
      });

      test('topics carried in the URL stay applied when searching for something new', async () => {
        const { MOCK__baseStore } = await setupTestComponent(
          'data',
          'prod',
          false,
          { topics: 'ESG' },
        );

        await screen.findByText('4 Data Spaces');
        (
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
        ).mockClear();

        await searchFor('orders');

        expect(
          MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
        ).toHaveBeenLastCalledWith(
          'orders',
          'hybrid',
          ['topics=ESG'],
          12,
          1,
          false,
          RELEVANCE_SORT,
        );
        expect(getFilterPanel().getByText('ESG')).toBeDefined();
      });
    });

    test('clear all after a new search still removes the topics', async () => {
      const { MOCK__baseStore } = await setupTestComponent('data', 'prod');

      await screen.findByText('4 Data Spaces');
      await applyTopic('ESG');
      await searchFor('orders');
      (
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch as jest.Mock
      ).mockClear();

      await act(async () => {
        fireEvent.click(getFilterPanel().getByText('Clear all'));
        await flushMicrotasks();
      });

      expect(
        MOCK__baseStore.marketplaceServerClient.dataSpaceSearch,
      ).toHaveBeenCalledWith(
        'orders',
        'hybrid',
        [],
        12,
        1,
        false,
        RELEVANCE_SORT,
      );
      expect(getFilterPanel().queryByText('ESG')).toBeNull();
    });
  });
});
