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

import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { flowResult } from 'mobx';
import { waitFor } from '@testing-library/react';
import type { PlainObject } from '@finos/legend-shared';
import { createSpy } from '@finos/legend-shared/test';
import type { DataProductSearchResponse } from '@finos/legend-server-marketplace';
import { TEST__provideMockLegendMarketplaceBaseStore } from '../../components/__test-utils__/LegendMarketplaceStoreTestUtils.js';
import {
  LegendMarketplaceSearchResultsStore,
  SearchResultsViewMode,
  DataProductTypeFilter,
  DataProductSourceFilter,
  DataProductLicenseFilter,
  SearchFilterKey,
  TAXONOMY_UNDEFINED_NODE_ID,
  SOURCE_FILTER_COUNT_KEY,
  getDataProductLicenseTooltip,
} from '../lakehouse/LegendMarketplaceSearchResultsStore.js';
import type { LegendMarketplaceBaseStore } from '../LegendMarketplaceBaseStore.js';
import { LegendMarketplaceTelemetryHelper } from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import {
  mockProdSearchResultResponse,
  mockTaxonomyTreeResponse,
} from '../../components/__test-utils__/TEST_DATA__LakehouseSearchResultData.js';
import {
  buildUndefinedTaxonomyNode,
  matchesUndefinedTaxonomyNode,
} from '../../components/MarketplaceSearchFiltersPanel/MarketplaceSearchFiltersPanelHelper.js';

const setupStore = async (): Promise<{
  store: LegendMarketplaceSearchResultsStore;
  baseStore: LegendMarketplaceBaseStore;
}> => {
  const baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
    dataProductEnv: 'prod',
  });
  const store = new LegendMarketplaceSearchResultsStore(baseStore);
  return { store, baseStore };
};

describe('LegendMarketplaceSearchResultsStore - Taxonomy', () => {
  describe('setTaxonomyTree', () => {
    test('sets taxonomy tree on store', async () => {
      const { store } = await setupStore();

      expect(store.taxonomyTree).toHaveLength(0);
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);
      expect(store.taxonomyTree).toHaveLength(2);
    });
  });

  describe('setSelectedTaxonomyNodeIds', () => {
    test('sets selected node IDs', async () => {
      const { store } = await setupStore();

      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
      store.setSelectedTaxonomyNodeIds(['referenceData', 'derivedData']);
      expect(store.selectedTaxonomyNodeIds.size).toBe(2);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('derivedData')).toBe(true);
    });

    test('clears selected node IDs with empty array', async () => {
      const { store } = await setupStore();

      store.setSelectedTaxonomyNodeIds(['referenceData']);
      expect(store.selectedTaxonomyNodeIds.size).toBe(1);

      store.setSelectedTaxonomyNodeIds([]);
      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
    });
  });

  describe('toggleTaxonomyNode', () => {
    test('selecting a leaf node adds it and all ancestor nodes', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');

      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::esg'),
      ).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData'),
      ).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
      expect(store.selectedTaxonomyNodeIds.size).toBe(3);
    });

    test('selecting a parent node adds it, all descendants, and ancestors', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData');

      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData'),
      ).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::esg'),
      ).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::pricing'),
      ).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
      expect(store.selectedTaxonomyNodeIds.size).toBe(4);
    });

    test('selecting a top-level node adds it and all nested descendants', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData');

      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData'),
      ).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::esg'),
      ).toBe(true);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::pricing'),
      ).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('referenceData::static')).toBe(
        true,
      );
      expect(store.selectedTaxonomyNodeIds.size).toBe(5);
    });

    test('deselecting a leaf node removes only that node', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      expect(store.selectedTaxonomyNodeIds.size).toBe(3);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      expect(store.selectedTaxonomyNodeIds.size).toBe(2);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData'),
      ).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
    });

    test('deselecting a parent node removes it and all descendants', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData');
      expect(store.selectedTaxonomyNodeIds.size).toBe(4);

      store.toggleTaxonomyNode('referenceData::marketData');
      expect(store.selectedTaxonomyNodeIds.size).toBe(1);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
    });

    test('toggling nodes from different branches works independently', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      store.toggleTaxonomyNode('derivedData::analytics');

      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::esg'),
      ).toBe(true);
      expect(store.selectedTaxonomyNodeIds.has('derivedData::analytics')).toBe(
        true,
      );
      expect(store.selectedTaxonomyNodeIds.size).toBe(5);
    });

    test('toggling a node not found in tree still adds/removes it', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('nonExistentNode');
      expect(store.selectedTaxonomyNodeIds.has('nonExistentNode')).toBe(true);

      store.toggleTaxonomyNode('nonExistentNode');
      expect(store.selectedTaxonomyNodeIds.has('nonExistentNode')).toBe(false);
    });

    test('selecting top-level then deselecting clears everything', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData');
      expect(store.selectedTaxonomyNodeIds.size).toBe(5);

      store.toggleTaxonomyNode('referenceData');
      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
    });

    test('deselecting mid-level removes it and descendants but keeps ancestors', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      expect(store.selectedTaxonomyNodeIds.size).toBe(3);

      store.toggleTaxonomyNode('referenceData::marketData');
      expect(store.selectedTaxonomyNodeIds.size).toBe(1);
      expect(store.selectedTaxonomyNodeIds.has('referenceData')).toBe(true);
    });
  });

  describe('simpleToggleTaxonomyNode', () => {
    test('adds a single node without ancestors or descendants', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.simpleToggleTaxonomyNode('referenceData::marketData::esg');

      expect(store.selectedTaxonomyNodeIds.size).toBe(1);
      expect(
        store.selectedTaxonomyNodeIds.has('referenceData::marketData::esg'),
      ).toBe(true);
    });

    test('removes a single node', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.simpleToggleTaxonomyNode('referenceData::marketData::esg');
      store.simpleToggleTaxonomyNode('referenceData::marketData::esg');

      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
    });
  });
});

describe('LegendMarketplaceSearchResultsStore - Filters', () => {
  describe('toggleDataProductType', () => {
    test('adds a data product type when not selected', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);

      expect(
        store.selectedDataProductTypes.has(DataProductTypeFilter.LAKEHOUSE),
      ).toBe(true);
      expect(store.selectedDataProductTypes.size).toBe(1);
    });

    test('removes a data product type when already selected', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);
      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);

      expect(
        store.selectedDataProductTypes.has(DataProductTypeFilter.LAKEHOUSE),
      ).toBe(false);
      expect(store.selectedDataProductTypes.size).toBe(0);
    });

    test('can select multiple data product types', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);
      store.toggleDataProductType(DataProductTypeFilter.LEGACY);

      expect(store.selectedDataProductTypes.size).toBe(2);
      expect(
        store.selectedDataProductTypes.has(DataProductTypeFilter.LAKEHOUSE),
      ).toBe(true);
      expect(
        store.selectedDataProductTypes.has(DataProductTypeFilter.LEGACY),
      ).toBe(true);
    });
  });

  describe('toggleSource', () => {
    test('adds a source when not selected', async () => {
      const { store } = await setupStore();

      store.toggleSource(DataProductSourceFilter.EXTERNAL);

      expect(store.selectedSources.has(DataProductSourceFilter.EXTERNAL)).toBe(
        true,
      );
      expect(store.selectedSources.size).toBe(1);
    });

    test('removes a source when already selected', async () => {
      const { store } = await setupStore();

      store.toggleSource(DataProductSourceFilter.EXTERNAL);
      store.toggleSource(DataProductSourceFilter.EXTERNAL);

      expect(store.selectedSources.has(DataProductSourceFilter.EXTERNAL)).toBe(
        false,
      );
      expect(store.selectedSources.size).toBe(0);
    });
  });

  describe('SOURCE_FILTER_COUNT_KEY', () => {
    test('maps every DataProductSourceFilter to its correct FilterCounts key', () => {
      expect(SOURCE_FILTER_COUNT_KEY[DataProductSourceFilter.EXTERNAL]).toBe(
        'external_source_count',
      );
      expect(SOURCE_FILTER_COUNT_KEY[DataProductSourceFilter.INTERNAL]).toBe(
        'internal_source_count',
      );
      // Guards against a new DataProductSourceFilter value silently falling
      // through to the wrong count (or none at all).
      expect(Object.keys(SOURCE_FILTER_COUNT_KEY)).toHaveLength(
        Object.values(DataProductSourceFilter).length,
      );
    });
  });

  describe('clearAllFilters', () => {
    test('clears all filter types', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);
      store.toggleSource(DataProductSourceFilter.EXTERNAL);
      store.toggleTaxonomyNode('referenceData');

      expect(store.hasActiveFilters).toBe(true);

      store.clearAllFilters();

      expect(store.selectedDataProductTypes.size).toBe(0);
      expect(store.selectedSources.size).toBe(0);
      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
      expect(store.hasActiveFilters).toBe(false);
    });

    test('is a no-op when no filters are active', async () => {
      const { store } = await setupStore();

      store.clearAllFilters();

      expect(store.hasActiveFilters).toBe(false);
    });
  });

  describe('hasActiveFilters', () => {
    test('returns false when no filters are active', async () => {
      const { store } = await setupStore();

      expect(store.hasActiveFilters).toBe(false);
    });

    test('returns true when data product type filter is active', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);

      expect(store.hasActiveFilters).toBe(true);
    });

    test('returns true when source filter is active', async () => {
      const { store } = await setupStore();

      store.toggleSource(DataProductSourceFilter.EXTERNAL);

      expect(store.hasActiveFilters).toBe(true);
    });

    test('returns true when taxonomy filter is active', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');

      expect(store.hasActiveFilters).toBe(true);
    });
  });

  describe('computeFilterNodeIds', () => {
    const callComputeFilterNodeIds = (store: object): string[] =>
      (
        store as unknown as { computeFilterNodeIds: () => string[] }
      ).computeFilterNodeIds.call(store);

    test('returns only leaf node when a single leaf is selected', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');

      const result = callComputeFilterNodeIds(store);
      expect(result).toContain('referenceData::marketData::esg');
      expect(result).not.toContain('referenceData');
      expect(result).not.toContain('referenceData::marketData');
      expect(result).toHaveLength(1);
    });

    test('returns parent when all its children are selected', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData');

      const result = callComputeFilterNodeIds(store);
      expect(result).toContain('referenceData::marketData');
      expect(result).not.toContain('referenceData::marketData::esg');
      expect(result).not.toContain('referenceData::marketData::pricing');
    });

    test('returns parent when all direct children happen to be selected via ancestors', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      store.toggleTaxonomyNode('referenceData::static');

      const result = callComputeFilterNodeIds(store);
      expect(result).toContain('referenceData');
      expect(result).toHaveLength(1);
    });

    test('returns empty array when no taxonomy nodes are selected', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      const result = callComputeFilterNodeIds(store);
      expect(result).toHaveLength(0);
    });
  });

  describe('buildSearchFilters', () => {
    test('returns empty array when no filters are active', async () => {
      const { store } = await setupStore();

      const filters = store.buildSearchFilters();
      expect(filters).toEqual([]);
    });

    test('builds correct filter string for single data product type', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);

      const filters = store.buildSearchFilters();
      expect(filters).toEqual(['data_product_type=lakehouse']);
    });

    test('builds correct filter string for multiple data product types', async () => {
      const { store } = await setupStore();

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);
      store.toggleDataProductType(DataProductTypeFilter.LEGACY);

      const filters = store.buildSearchFilters();
      expect(filters).toEqual(
        expect.arrayContaining([
          expect.stringMatching(
            /^data_product_type=.*lakehouse.*legacy|data_product_type=.*legacy.*lakehouse$/,
          ),
        ]),
      );
      expect(filters).toHaveLength(1);
    });

    test('builds correct filter string for source filter', async () => {
      const { store } = await setupStore();

      store.toggleSource(DataProductSourceFilter.EXTERNAL);

      const filters = store.buildSearchFilters();
      expect(filters).toEqual(['data_product_source=External']);
    });

    test('builds correct filter string for taxonomy filter', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(1);
      expect(filters[0]).toBe('taxonomy=referenceData::marketData::esg');
    });

    test('builds correct filter string for multiple filter types combined', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);
      store.toggleSource(DataProductSourceFilter.EXTERNAL);
      store.toggleTaxonomyNode('referenceData::marketData::esg');

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(3);
      expect(filters).toEqual(
        expect.arrayContaining([
          'data_product_type=lakehouse',
          'data_product_source=External',
          expect.stringContaining('taxonomy='),
        ]),
      );
    });
  });

  describe('isOnLastPage', () => {
    test('returns false when totalItems is 0', async () => {
      const { store } = await setupStore();
      store.setTotalItems(0);
      store.setPage(1);
      expect(store.isOnLastPage).toBe(false);
    });

    test('returns true when on the last page', async () => {
      const { store } = await setupStore();
      store.setItemsPerPage(12);
      store.setTotalItems(20);
      store.setPage(2); // ceil(20/12) = 2
      expect(store.isOnLastPage).toBe(true);
    });

    test('returns false when not on the last page', async () => {
      const { store } = await setupStore();
      store.setItemsPerPage(12);
      store.setTotalItems(25);
      store.setPage(1); // ceil(25/12) = 3
      expect(store.isOnLastPage).toBe(false);
    });

    test('returns true when all items fit on a single page', async () => {
      const { store } = await setupStore();
      store.setItemsPerPage(12);
      store.setTotalItems(5);
      store.setPage(1);
      expect(store.isOnLastPage).toBe(true);
    });
  });

  describe('showAllProducts', () => {
    test('defaults to false', async () => {
      const { store } = await setupStore();
      expect(store.showAllProducts).toBe(false);
    });

    test('can be toggled on', async () => {
      const { store } = await setupStore();
      store.setShowAllProducts(true);
      expect(store.showAllProducts).toBe(true);
    });

    test('can be toggled back off', async () => {
      const { store } = await setupStore();
      store.setShowAllProducts(true);
      store.setShowAllProducts(false);
      expect(store.showAllProducts).toBe(false);
    });
  });
});

describe('LegendMarketplaceSearchResultsStore - ViewMode', () => {
  test('defaults to TILE view mode', async () => {
    const { store } = await setupStore();

    expect(store.viewMode).toBe(SearchResultsViewMode.TILE);
  });

  test('setViewMode changes view mode to LIST', async () => {
    const { store } = await setupStore();

    store.setViewMode(SearchResultsViewMode.LIST);
    expect(store.viewMode).toBe(SearchResultsViewMode.LIST);
  });

  test('setViewMode changes view mode back to TILE', async () => {
    const { store } = await setupStore();

    store.setViewMode(SearchResultsViewMode.LIST);
    expect(store.viewMode).toBe(SearchResultsViewMode.LIST);

    store.setViewMode(SearchResultsViewMode.TILE);
    expect(store.viewMode).toBe(SearchResultsViewMode.TILE);
  });
});

describe('LegendMarketplaceSearchResultsStore - Show All Products', () => {
  test('isOnLastPage combined with showAllProducts reflects correct state', async () => {
    const { store } = await setupStore();

    store.setItemsPerPage(12);
    store.setTotalItems(12);
    store.setPage(1);

    // On last page, show all not toggled — "Can't find" should appear
    expect(store.isOnLastPage).toBe(true);
    expect(store.showAllProducts).toBe(false);

    // After toggling show all — "Can't find" should disappear
    store.setShowAllProducts(true);
    expect(store.isOnLastPage).toBe(true);
    expect(store.showAllProducts).toBe(true);
  });

  test('hasFilteredDataProducts defaults to false and can be set', async () => {
    const { store } = await setupStore();
    expect(store.hasFilteredDataProducts).toBe(false);

    store.setHasFilteredDataProducts(true);
    expect(store.hasFilteredDataProducts).toBe(true);

    store.setHasFilteredDataProducts(false);
    expect(store.hasFilteredDataProducts).toBe(false);
  });
});

describe('LegendMarketplaceSearchResultsStore - Access (License) Filter', () => {
  describe('toggleLicense', () => {
    test('adds a license when not selected', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);

      expect(
        store.selectedLicenses.has(DataProductLicenseFilter.ENTERPRISE),
      ).toBe(true);
      expect(store.selectedLicenses.size).toBe(1);
    });

    test('removes a license when already selected', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);
      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);

      expect(
        store.selectedLicenses.has(DataProductLicenseFilter.ENTERPRISE),
      ).toBe(false);
      expect(store.selectedLicenses.size).toBe(0);
    });

    test('can select multiple licenses', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);
      store.toggleLicense(DataProductLicenseFilter.RESTRICTED);

      expect(store.selectedLicenses.size).toBe(2);
      expect(
        store.selectedLicenses.has(DataProductLicenseFilter.ENTERPRISE),
      ).toBe(true);
      expect(
        store.selectedLicenses.has(DataProductLicenseFilter.RESTRICTED),
      ).toBe(true);
    });

    test('can select all license values', async () => {
      const { store } = await setupStore();

      Object.values(DataProductLicenseFilter).forEach((v) =>
        store.toggleLicense(v),
      );

      expect(store.selectedLicenses.size).toBe(
        Object.values(DataProductLicenseFilter).length,
      );
    });
  });

  describe('hasActiveFilters with licenses', () => {
    test('returns true when license filter is active', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.RESTRICTED);

      expect(store.hasActiveFilters).toBe(true);
    });
  });

  describe('clearAllFilters clears licenses', () => {
    test('clears selected licenses along with other filters', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);
      store.toggleLicense(DataProductLicenseFilter.RESTRICTED);
      store.toggleDataProductType(DataProductTypeFilter.LAKEHOUSE);

      expect(store.hasActiveFilters).toBe(true);

      store.clearAllFilters();

      expect(store.selectedLicenses.size).toBe(0);
      expect(store.selectedDataProductTypes.size).toBe(0);
      expect(store.hasActiveFilters).toBe(false);
    });
  });

  describe('buildSearchFilters with licenses', () => {
    test('builds correct filter string for a single license', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);

      const filters = store.buildSearchFilters();
      expect(filters).toEqual(['license_to=Enterprise']);
    });

    test('builds correct filter string for multiple licenses', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);
      store.toggleLicense(DataProductLicenseFilter.RESTRICTED);

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(1);
      expect(filters[0]).toMatch(/^license_to=/);
      expect(filters[0]).toContain('Enterprise');
      expect(filters[0]).toContain('Restricted');
    });

    test('maps UNDEFINED license to empty string for the backend', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.UNDEFINED);

      const filters = store.buildSearchFilters();
      expect(filters).toEqual(['license_to=']);
    });

    test('maps UNDEFINED to empty string alongside other licenses', async () => {
      const { store } = await setupStore();

      store.toggleLicense(DataProductLicenseFilter.ENTERPRISE);
      store.toggleLicense(DataProductLicenseFilter.UNDEFINED);

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(1);
      const licenseFilter = filters[0] as string;
      expect(licenseFilter).toMatch(/^license_to=/);
      // The value should contain 'Enterprise' and an empty segment
      const values = licenseFilter.replace('license_to=', '').split(',');
      expect(values).toContain('Enterprise');
      expect(values).toContain('');
    });
  });
});

describe('LegendMarketplaceSearchResultsStore - Undefined Taxonomy Node', () => {
  describe('buildSearchFilters with undefined taxonomy node', () => {
    test('maps TAXONOMY_UNDEFINED_NODE_ID to empty string for the backend', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.simpleToggleTaxonomyNode(TAXONOMY_UNDEFINED_NODE_ID);

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(1);
      expect(filters[0]).toBe('taxonomy=');
    });

    test('includes both real taxonomy IDs and empty string for undefined', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.toggleTaxonomyNode('referenceData::marketData::esg');
      store.simpleToggleTaxonomyNode(TAXONOMY_UNDEFINED_NODE_ID);

      const filters = store.buildSearchFilters();
      expect(filters).toHaveLength(1);
      const taxonomyFilter = filters[0] as string;
      expect(taxonomyFilter).toMatch(/^taxonomy=/);
      const values = taxonomyFilter.replace('taxonomy=', '').split(',');
      expect(values).toContain('referenceData::marketData::esg');
      expect(values).toContain('');
    });
  });

  describe('clearAllFilters clears undefined taxonomy selection', () => {
    test('clears the undefined taxonomy node along with others', async () => {
      const { store } = await setupStore();
      store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

      store.simpleToggleTaxonomyNode(TAXONOMY_UNDEFINED_NODE_ID);
      store.toggleTaxonomyNode('referenceData::marketData::esg');

      expect(store.hasActiveFilters).toBe(true);

      store.clearAllFilters();

      expect(store.selectedTaxonomyNodeIds.size).toBe(0);
      expect(store.hasActiveFilters).toBe(false);
    });
  });
});

describe('MarketplaceSearchFiltersPanelHelper', () => {
  describe('buildUndefinedTaxonomyNode', () => {
    test('creates a node with the undefined ID and label', () => {
      const node = buildUndefinedTaxonomyNode();

      expect(node.id).toBe(TAXONOMY_UNDEFINED_NODE_ID);
      expect(node.label).toBe('Unknown');
      expect(node.count).toBe(0);
      expect(node.children).toEqual([]);
    });
  });

  describe('matchesUndefinedTaxonomyNode', () => {
    test('matches full "unknown" term', () => {
      expect(matchesUndefinedTaxonomyNode('unknown')).toBe(true);
    });

    test('matches partial term "unkn"', () => {
      expect(matchesUndefinedTaxonomyNode('unkn')).toBe(true);
    });

    test('matches single character "u"', () => {
      expect(matchesUndefinedTaxonomyNode('u')).toBe(true);
    });

    test('is case-insensitive', () => {
      expect(matchesUndefinedTaxonomyNode('UNKNOWN')).toBe(true);
      expect(matchesUndefinedTaxonomyNode('Unkn')).toBe(true);
    });

    test('does not match unrelated terms', () => {
      expect(matchesUndefinedTaxonomyNode('enterprise')).toBe(false);
      expect(matchesUndefinedTaxonomyNode('other')).toBe(false);
      expect(matchesUndefinedTaxonomyNode('xyz')).toBe(false);
    });

    test('matches empty string (everything matches empty search)', () => {
      expect(matchesUndefinedTaxonomyNode('')).toBe(true);
    });
  });
});

describe('getDataProductLicenseTooltip', () => {
  test('returns correct tooltip for ENTERPRISE', () => {
    expect(
      getDataProductLicenseTooltip(DataProductLicenseFilter.ENTERPRISE),
    ).toBe('Data product available for firmwide use without requesting access');
  });

  test('returns correct tooltip for LIMITED_ENTERPRISE', () => {
    expect(
      getDataProductLicenseTooltip(DataProductLicenseFilter.LIMITED_ENTERPRISE),
    ).toBe(
      'Data product with some Access Point Groups available enterprise-wide; others require requesting access',
    );
  });

  test('returns correct tooltip for RESTRICTED', () => {
    expect(
      getDataProductLicenseTooltip(DataProductLicenseFilter.RESTRICTED),
    ).toBe(
      'Data product that requires requesting access before you can query it',
    );
  });

  test('returns correct tooltip for UNDEFINED', () => {
    expect(
      getDataProductLicenseTooltip(DataProductLicenseFilter.UNDEFINED),
    ).toBe('Data product with no license defined');
  });
});

describe('LegendMarketplaceSearchResultsStore - executeSearch', () => {
  const EMPTY_RESPONSE: PlainObject<DataProductSearchResponse> = {
    results: [],
    as_of_time: '2026-01-27T00:00:00.000Z',
    metadata: {
      next_page_number: null,
      num_pages: 0,
      page_number: 1,
      page_size: 12,
      prev_page_number: null,
      total_count: 0,
    },
  };

  test('an older search that resolves late does not overwrite a newer one', async () => {
    const { store, baseStore } = await setupStore();
    let resolveOld: (
      value: PlainObject<DataProductSearchResponse>,
    ) => void = () => undefined;
    createSpy(
      baseStore.marketplaceServerClient,
      'dataSpaceSearch',
    ).mockImplementation(async (query: string) =>
      query === 'old'
        ? new Promise<PlainObject<DataProductSearchResponse>>((resolve) => {
            resolveOld = resolve;
          })
        : EMPTY_RESPONSE,
    );

    const oldSearch = flowResult(store.executeSearch('old', false, undefined));
    await flowResult(store.executeSearch('new', false, undefined));
    expect(store.totalItems).toBe(0);

    // the older search finally answers, with results
    resolveOld(mockProdSearchResultResponse);
    await oldSearch;

    expect(store.totalItems).toBe(0);
    expect(store.semanticSearchProductCardStates).toHaveLength(0);
    expect(store.executingSemanticSearchState.hasSucceeded).toBe(true);
  });

  test('an older search still setting up when a newer one finishes does not leave it loading', async () => {
    const { store, baseStore } = await setupStore();
    // the older search's graph manager setup finishes only when the test says so
    const createGraphManager =
      baseStore.createInitializedGraphManager.bind(baseStore);
    let finishOlderSetup: () => void = () => undefined;
    const olderSetupFinished = new Promise<void>((resolve) => {
      finishOlderSetup = resolve;
    });
    createSpy(
      baseStore,
      'createInitializedGraphManager',
    ).mockImplementationOnce(async () => {
      await olderSetupFinished;
      return createGraphManager();
    });
    const dataSpaceSearch = createSpy(
      baseStore.marketplaceServerClient,
      'dataSpaceSearch',
    ).mockImplementation(async (query: string) =>
      query === 'trades' ? mockProdSearchResultResponse : EMPTY_RESPONSE,
    );

    const olderSearch = flowResult(
      store.executeSearch('orders', false, undefined),
    );
    await flowResult(store.executeSearch('trades', false, undefined));
    expect(store.executingSemanticSearchState.hasSucceeded).toBe(true);

    finishOlderSetup();
    await olderSearch;

    // the newer search's results stay, and the column isn't loading again
    expect(store.executingSemanticSearchState.hasSucceeded).toBe(true);
    expect(store.isLoading).toBe(false);
    expect(store.semanticSearchProductCardStates.length).toBeGreaterThan(0);
    // the outdated search didn't even send its request
    expect(dataSpaceSearch).toHaveBeenCalledTimes(1);
  });

  test('a failed search notifies by default', async () => {
    const { store, baseStore } = await setupStore();
    createSpy(
      baseStore.marketplaceServerClient,
      'dataSpaceSearch',
    ).mockRejectedValue(new Error('boom'));
    const notifyError = createSpy(
      baseStore.applicationStore.notificationService,
      'notifyError',
    );

    await flowResult(store.executeSearch('data', false, undefined));

    expect(store.executingSemanticSearchState.hasFailed).toBe(true);
    expect(notifyError).toHaveBeenCalledTimes(1);
  });

  test('a failure before the search starts ends it as failed, rather than leaving it loading', async () => {
    const { store, baseStore } = await setupStore();
    createSpy(baseStore, 'createInitializedGraphManager').mockRejectedValue(
      new Error('engine unavailable'),
    );
    createSpy(baseStore.applicationStore.notificationService, 'notifyError');
    const dataSpaceSearch = createSpy(
      baseStore.marketplaceServerClient,
      'dataSpaceSearch',
    );

    await flowResult(store.executeSearch('data', false, undefined));

    // setting up the graph manager failed, so the search itself never ran
    expect(dataSpaceSearch).not.toHaveBeenCalled();
    expect(store.executingSemanticSearchState.hasFailed).toBe(true);
    expect(store.isLoading).toBe(false);
  });

  test('a failed search does not notify when notifyOnSearchError is off', async () => {
    const baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
      dataProductEnv: 'prod',
    });
    const store = new LegendMarketplaceSearchResultsStore(baseStore, {
      notifyOnSearchError: false,
    });
    createSpy(
      baseStore.marketplaceServerClient,
      'dataSpaceSearch',
    ).mockRejectedValue(new Error('boom'));
    const notifyError = createSpy(
      baseStore.applicationStore.notificationService,
      'notifyError',
    );

    await flowResult(store.executeSearch('data', false, undefined));

    // the failure is still recorded, for the page to show inline
    expect(store.executingSemanticSearchState.hasFailed).toBe(true);
    expect(notifyError).not.toHaveBeenCalled();
    expect(jest.isMockFunction(notifyError)).toBe(true);
  });
});

describe('LegendMarketplaceSearchResultsStore - filters and view mode from the URL', () => {
  test('applyFilterParams restores known filters and ignores unknown ones', async () => {
    const { store } = await setupStore();

    store.applyFilterParams({
      sources: ['Internal', 'Bogus'],
      licenses: ['Restricted', 'Nope'],
      taxonomyNodeIds: ['a.b'],
    });

    expect(Array.from(store.selectedSources)).toEqual(['Internal']);
    expect(Array.from(store.selectedLicenses)).toEqual(['Restricted']);
    expect(Array.from(store.selectedTaxonomyNodeIds)).toEqual(['a.b']);
  });

  test('the grid view shows 36 per page, and going back restores 12', async () => {
    const { store } = await setupStore();

    store.setViewMode(SearchResultsViewMode.GRID);
    expect(store.itemsPerPage).toBe(36);

    store.setViewMode(SearchResultsViewMode.LIST);
    expect(store.itemsPerPage).toBe(12);
  });

  test('changing view mode keeps the page when the page size is unchanged', async () => {
    const { store } = await setupStore();
    store.setPage(3);

    store.setViewMode(SearchResultsViewMode.LIST);

    expect(store.page).toBe(3);
  });
});

describe('LegendMarketplaceSearchResultsStore - taxonomy in the URL', () => {
  test('a selected parent is one URL entry, and restores to its whole subtree', async () => {
    const { store } = await setupStore();
    store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);
    store.toggleTaxonomyNode('referenceData');
    const selectedIds = Array.from(store.selectedTaxonomyNodeIds).sort();
    expect(selectedIds.length).toBeGreaterThan(1);
    expect(store.taxonomyUrlNodeIds).toEqual(['referenceData']);

    const { store: restored } = await setupStore();
    restored.applyFilterParams({
      sources: [],
      licenses: [],
      taxonomyNodeIds: store.taxonomyUrlNodeIds,
    });
    // the tree arrives after the first search, so the subtree is selected then
    restored.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);

    expect(Array.from(restored.selectedTaxonomyNodeIds).sort()).toEqual(
      selectedIds,
    );
  });

  test('a selected leaf is one URL entry', async () => {
    const { store } = await setupStore();
    store.setTaxonomyTree(mockTaxonomyTreeResponse.taxonomy_tree);
    store.toggleTaxonomyNode('referenceData::marketData::esg');

    expect(store.taxonomyUrlNodeIds).toEqual([
      'referenceData::marketData::esg',
    ]);
  });
});

describe('LegendMarketplaceSearchResultsStore - Topics', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('removeTopic', () => {
    test('removes a selected topic, logs it, and reports that it did', async () => {
      const { store } = await setupStore();
      store.addTopic('ESG');
      const logFilter = jest.spyOn(
        LegendMarketplaceTelemetryHelper,
        'logEvent_ApplySearchFilter',
      );

      expect(store.removeTopic('ESG')).toBe(true);

      expect(store.selectedTopics.has('ESG')).toBe(false);
      expect(logFilter).toHaveBeenCalledTimes(1);
      expect(logFilter).toHaveBeenCalledWith(
        expect.anything(),
        SearchFilterKey.TOPICS,
        'ESG',
        'deselect',
        undefined,
      );
    });

    test('is a no-op, logging nothing, for a topic that is not selected', async () => {
      const { store } = await setupStore();
      store.addTopic('ESG');
      const logFilter = jest.spyOn(
        LegendMarketplaceTelemetryHelper,
        'logEvent_ApplySearchFilter',
      );

      expect(store.removeTopic('Credit Risk')).toBe(false);

      expect(Array.from(store.selectedTopics)).toEqual(['ESG']);
      expect(logFilter).not.toHaveBeenCalled();
    });
  });

  test('logs applied topics under the topics filter key', async () => {
    const { store } = await setupStore();
    const logFilter = jest.spyOn(
      LegendMarketplaceTelemetryHelper,
      'logEvent_ApplySearchFilter',
    );

    store.addTopic('ESG, Credit Risk');

    expect(logFilter).toHaveBeenCalledWith(
      expect.anything(),
      SearchFilterKey.TOPICS,
      'ESG,Credit Risk',
      'select',
      undefined,
    );
  });

  describe('taxonomy tree refresh', () => {
    /** An empty response whose first taxonomy root count identifies it. */
    const responseWithRootCount = (
      count: number,
    ): PlainObject<DataProductSearchResponse> => {
      const response = JSON.parse(
        JSON.stringify(mockProdSearchResultResponse),
      ) as {
        results: unknown[];
        metadata: { total_count: number };
        filters_metadata: { taxonomy_tree: { count: number }[] };
      };
      response.results = [];
      response.metadata.total_count = 0;
      const rootNode = response.filters_metadata.taxonomy_tree[0];
      if (rootNode) {
        rootNode.count = count;
      }
      return response as unknown as PlainObject<DataProductSearchResponse>;
    };

    const getRootCount = (
      store: LegendMarketplaceSearchResultsStore,
    ): number | undefined => store.taxonomyTree[0]?.count;

    const runSearch = (store: LegendMarketplaceSearchResultsStore) =>
      flowResult(store.executeSearch('data', false, undefined));

    test('is not refreshed when the same topics are selected in a different order', async () => {
      const { store, baseStore } = await setupStore();
      const dataSpaceSearch = createSpy(
        baseStore.marketplaceServerClient,
        'dataSpaceSearch',
      );

      store.addTopic('ESG');
      store.addTopic('Credit Risk');
      dataSpaceSearch.mockResolvedValueOnce(responseWithRootCount(1));
      await runSearch(store);
      expect(getRootCount(store)).toBe(1);

      store.clearAllFilters();
      store.addTopic('Credit Risk');
      store.addTopic('ESG');
      dataSpaceSearch.mockResolvedValueOnce(responseWithRootCount(2));
      await runSearch(store);

      expect(getRootCount(store)).toBe(1);
    });

    test('is keyed on the topics a search was sent with, even if they change while it is in flight', async () => {
      const { store, baseStore } = await setupStore();
      const dataSpaceSearch = createSpy(
        baseStore.marketplaceServerClient,
        'dataSpaceSearch',
      );
      let respondToFirstSearch!: (
        response: PlainObject<DataProductSearchResponse>,
      ) => void;
      dataSpaceSearch.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            respondToFirstSearch = resolve;
          }),
      );

      store.addTopic('ESG');
      const firstSearch = runSearch(store);
      await waitFor(() => expect(dataSpaceSearch).toHaveBeenCalledTimes(1));
      expect(dataSpaceSearch.mock.calls[0]?.[2]).toEqual(['topics=ESG']);

      // the selection changes while the first search is in flight
      store.addTopic('Credit Risk');
      respondToFirstSearch(responseWithRootCount(1));
      await firstSearch;
      expect(getRootCount(store)).toBe(1);

      // that tree is for ESG alone, so the new selection must refresh it
      dataSpaceSearch.mockResolvedValueOnce(responseWithRootCount(2));
      await runSearch(store);

      expect(getRootCount(store)).toBe(2);
    });
  });
});
