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

import { action, computed, flow, makeObservable, observable } from 'mobx';
import type { LegendMarketplaceBaseStore } from '../LegendMarketplaceBaseStore.js';
import {
  ActionState,
  assertErrorThrown,
  isNonNullable,
  LogEvent,
  type GeneratorFn,
} from '@finos/legend-shared';
import {
  DataProductSearchResult,
  DataProductSearchResultDetailsType,
  LakehouseAdHocDataProductSearchResultOrigin,
  LakehouseDataProductSearchResultOriginType,
  LakehouseSDLCDataProductSearchResultOrigin,
  type MarketplaceServerClient,
  SearchType,
  type SearchSort,
  type TaxonomyNode,
} from '@finos/legend-server-marketplace';
import { ProductCardState } from './dataProducts/ProductCardState.js';
import {
  DATA_SPACE_ELEMENT_CLASSIFIER_PATH,
  V1_deserializeDataSpace,
} from '@finos/legend-extension-dsl-data-space/graph';
import {
  V1_entitlementsDataProductLiteResponseToDataProductLite,
  type V1_PureGraphManager,
  extractPackagePathFromPath,
  extractElementNameFromPath,
  V1_SdlcDeploymentDataProductOrigin,
} from '@finos/legend-graph';
import { StoredSummaryEntity, DepotScope } from '@finos/legend-server-depot';
import { LEGEND_MARKETPLACE_APP_EVENT } from '../../__lib__/LegendMarketplaceAppEvent.js';
import {
  LEGEND_MARKETPLACE_PAGE,
  LegendMarketplaceTelemetryHelper,
} from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import { splitMultiValueFilterInput } from '../../utils/SearchUtils.js';
import {
  getOrCreateGraphManager,
  processRawSearchResults,
} from './SearchResultsStoreUtils.js';

export const TAXONOMY_UNDEFINED_NODE_ID = '__undefined__';

export enum DataProductSort {
  DEFAULT = 'Default',
  NAME_ALPHABETICAL = 'Name A-Z',
  NAME_REVERSE_ALPHABETICAL = 'Name Z-A',
}

/** The server-side ordering for a sort option. */
export const toSearchSort = (sort: DataProductSort): SearchSort => {
  switch (sort) {
    case DataProductSort.NAME_ALPHABETICAL:
      return { sortBy: 'name', sortOrder: 'asc' };
    case DataProductSort.NAME_REVERSE_ALPHABETICAL:
      return { sortBy: 'name', sortOrder: 'desc' };
    default:
      return { sortBy: 'relevance', sortOrder: 'desc' };
  }
};

export enum DataProductTypeFilter {
  LAKEHOUSE = 'lakehouse',
  LEGACY = 'legacy',
}

export enum DataProductSourceFilter {
  EXTERNAL = 'External',
  INTERNAL = 'Internal',
}

/**
 * Query-string keys accepted by the `search_filters` parameter on the
 * DataSpaces and Lakehouse Access search endpoints.
 */
export enum SearchFilterKey {
  DATA_PRODUCT_TYPE = 'data_product_type',
  DATA_PRODUCT_SOURCE = 'data_product_source',
  LICENSE_TO = 'license_to',
  TAXONOMY = 'taxonomy',
  DEPLOYMENT_ID = 'deployment_id',
  TOPICS = 'topics',
}

export enum DataProductLicenseFilter {
  ENTERPRISE = 'Enterprise',
  LIMITED_ENTERPRISE = 'Limited Enterprise',
  RESTRICTED = 'Restricted',
  UNDEFINED = 'Unknown',
}

// Display label for a license value. The backend returns/expects
// 'Limited Enterprise', but the UI should show 'Partial Enterprise' for it.
// Used both for the license filter options and the license tag shown on
// individual data product cards.
export const getDataProductLicenseDisplayLabel = (license: string): string =>
  license === DataProductLicenseFilter.LIMITED_ENTERPRISE
    ? 'Partial Enterprise'
    : license;

const DATA_PRODUCT_LICENSE_TOOLTIPS: Record<DataProductLicenseFilter, string> =
  {
    [DataProductLicenseFilter.ENTERPRISE]:
      'Data product available for firmwide use without requesting access',
    [DataProductLicenseFilter.LIMITED_ENTERPRISE]:
      'Data product with some Access Point Groups available enterprise-wide; others require requesting access',
    [DataProductLicenseFilter.RESTRICTED]:
      'Data product that requires requesting access before you can query it',
    [DataProductLicenseFilter.UNDEFINED]:
      'Data product with no license defined',
  };

export const getDataProductLicenseTooltip = (
  license: DataProductLicenseFilter,
): string => DATA_PRODUCT_LICENSE_TOOLTIPS[license];

export interface FilterCounts {
  lakehouse_count: number;
  legacy_count: number;
  external_source_count: number;
  internal_source_count: number;
}

/**
 * Which {@link FilterCounts} key backs the count shown next to each
 * {@link DataProductSourceFilter} option. A lookup table rather than a ternary so a
 * third source value can't silently fall through to the wrong count.
 */
export const SOURCE_FILTER_COUNT_KEY: Record<
  DataProductSourceFilter,
  keyof FilterCounts
> = {
  [DataProductSourceFilter.EXTERNAL]: 'external_source_count',
  [DataProductSourceFilter.INTERNAL]: 'internal_source_count',
};

export enum SearchResultsViewMode {
  TILE = 'tile',
  LIST = 'list',
  GRID = 'grid',
}

export const DEFAULT_ITEMS_PER_PAGE = 12;
/** The grid view shows three times as many products per page as the tile/list views. */
export const GRID_VIEW_ITEMS_PER_PAGE = DEFAULT_ITEMS_PER_PAGE * 3;

/**
 * The page size to use after the view mode changes: entering the grid moves to its
 * page size, and leaving it moves back — unless the user picked some other page size.
 */
export const getItemsPerPageOnViewModeChange = (
  itemsPerPage: number,
  from: SearchResultsViewMode,
  to: SearchResultsViewMode,
): number => {
  const wasGrid = from === SearchResultsViewMode.GRID;
  const isGrid = to === SearchResultsViewMode.GRID;
  if (isGrid && !wasGrid && itemsPerPage === DEFAULT_ITEMS_PER_PAGE) {
    return GRID_VIEW_ITEMS_PER_PAGE;
  }
  if (!isGrid && wasGrid && itemsPerPage === GRID_VIEW_ITEMS_PER_PAGE) {
    return DEFAULT_ITEMS_PER_PAGE;
  }
  return itemsPerPage;
};

/** The view mode a raw value (e.g. from the URL) stands for, if it is one. */
export const parseSearchResultsViewMode = (
  value: string | null | undefined,
): SearchResultsViewMode | undefined =>
  Object.values(SearchResultsViewMode).find((mode) => mode === value);

/** Values of `enumType` among the raw values (e.g. from the URL), ignoring the rest. */
export const parseEnumValues = <T extends string>(
  enumType: Record<string, T>,
  values: string[],
): T[] =>
  Object.values(enumType).filter((enumValue) => values.includes(enumValue));

/** The filters as they appear in a search results page URL, as raw values. */
export type SearchResultsFilterParams = {
  sources: string[];
  licenses: string[];
  taxonomyNodeIds?: string[];
  topics?: string[];
  deploymentIds?: string[];
};

export enum SearchResultViewOption {
  DATA_SPACES = 'Data Spaces',
  DATA_FIELDS = 'Data Fields',
}

export const LEGEND_MARKETPLACE_SETTING_KEY_VIEW_MODE =
  'marketplace.search-results.viewMode';

export interface SearchResultsStoreOptions {
  /**
   * Whether a failed search raises a notification. Defaults to `true`. A page that
   * shows the failure inline (e.g. one column of the search overview page) turns it
   * off, so one failing column doesn't raise a page-wide error.
   */
  notifyOnSearchError?: boolean;
  /**
   * The page the store's searches are made from, which a failed search is reported
   * against. Defaults to the store's own results page; the search overview page, which
   * shows a column of each, sets its own.
   */
  page?: LEGEND_MARKETPLACE_PAGE;
}

/**
 * The subset of a search results store that {@link SourceFilterSection} (the "Source"
 * filter section shared by every search experience's filters panel) needs.
 *
 * Declared structurally so that any search experience can reuse the section. The
 * concrete stores have private members, which would otherwise make them mutually
 * incompatible even where their public shapes match.
 */
export interface SourceFilterableSearchStore {
  searchQuery: string | undefined;
  selectedSources: Set<DataProductSourceFilter>;
  filterCounts: FilterCounts;
  hasActiveFilters: boolean;
  isFirstLoad: boolean;
  toggleSource(value: DataProductSourceFilter): void;
  clearAllFilters(): void;
  setPage(value: number): void;
}

/**
 * The subset of a search results store that {@link MarketplaceSearchFiltersPanel} needs.
 * Extends {@link SourceFilterableSearchStore} with the taxonomy-, license- and
 * topic-specific members that only the DataSpaces search experience has.
 */
export interface TaxonomyFilterableSearchStore
  extends SourceFilterableSearchStore {
  taxonomyTree: TaxonomyNode[];
  selectedTaxonomyNodeIds: Set<string>;
  selectedLicenses: Set<DataProductLicenseFilter>;
  selectedTopics: Set<string>;
  totalItems: number;
  toggleTaxonomyNode(nodeId: string): void;
  simpleToggleTaxonomyNode(nodeId: string): void;
  toggleLicense(value: DataProductLicenseFilter): void;
  addTopic(value: string): boolean;
  removeTopic(value: string): boolean;
}

export class LegendMarketplaceSearchResultsStore {
  readonly marketplaceBaseStore: LegendMarketplaceBaseStore;
  readonly marketplaceServerClient: MarketplaceServerClient;
  searchQuery: string | undefined = undefined;
  private _lastTaxonomyQueryKey: string | undefined = undefined;
  useProducerSearch: boolean | undefined = undefined;
  semanticSearchProductCardStates: ProductCardState[] = [];
  producerSearchDataProductCardStates: ProductCardState[] = [];
  producerSearchLegacyDataProductCardStates: ProductCardState[] = [];
  sort: DataProductSort = DataProductSort.DEFAULT;
  viewMode: SearchResultsViewMode;
  taxonomyTree: TaxonomyNode[] = [];
  selectedTaxonomyNodeIds: Set<string> = new Set<string>();
  /** Taxonomy nodes restored from the URL, still to be expanded once the tree loads. */
  private pendingTaxonomyNodeIds: string[] = [];
  selectedDataProductTypes: Set<DataProductTypeFilter> =
    new Set<DataProductTypeFilter>();
  selectedSources: Set<DataProductSourceFilter> =
    new Set<DataProductSourceFilter>();
  selectedLicenses: Set<DataProductLicenseFilter> =
    new Set<DataProductLicenseFilter>();
  selectedTopics: Set<string> = new Set<string>();
  filterCounts: FilterCounts = {
    lakehouse_count: 0,
    legacy_count: 0,
    external_source_count: 0,
    internal_source_count: 0,
  };

  page = 1;
  itemsPerPage = DEFAULT_ITEMS_PER_PAGE;
  totalItems = 0;
  showAllProducts = false;
  hasFilteredDataProducts = false;

  readonly executingSemanticSearchState = ActionState.create();
  readonly fetchingProducerSearchDataProductsState = ActionState.create();
  readonly fetchingProducerSearchLegacyDataProductsState = ActionState.create();
  /**
   * Cache holder for `getOrCreateGraphManager` — a graph manager is expensive to
   * construct and initialize, and is safe to reuse across searches from this store
   * for as long as the store (and the page it backs) is alive.
   */
  private readonly _graphManagerCache: {
    current: V1_PureGraphManager | undefined;
  } = { current: undefined };
  private readonly _notifyOnSearchError: boolean;
  private readonly _page: LEGEND_MARKETPLACE_PAGE;
  /**
   * Bumped on every semantic search, so that a slower, older search can't overwrite
   * the results of a newer one when it finally resolves.
   */
  private _currentSemanticSearchToken = 0;

  constructor(
    marketplaceBaseStore: LegendMarketplaceBaseStore,
    options?: SearchResultsStoreOptions,
  ) {
    this.marketplaceBaseStore = marketplaceBaseStore;
    this.marketplaceServerClient = marketplaceBaseStore.marketplaceServerClient;
    this._notifyOnSearchError = options?.notifyOnSearchError ?? true;
    this._page = options?.page ?? LEGEND_MARKETPLACE_PAGE.SEARCH_RESULTS_PAGE;

    const persistedViewMode =
      this.marketplaceBaseStore.applicationStore.settingService.getStringValue(
        LEGEND_MARKETPLACE_SETTING_KEY_VIEW_MODE,
      );
    this.viewMode =
      persistedViewMode === SearchResultsViewMode.LIST
        ? SearchResultsViewMode.LIST
        : persistedViewMode === SearchResultsViewMode.GRID
          ? SearchResultsViewMode.GRID
          : SearchResultsViewMode.TILE;
    this.itemsPerPage = getItemsPerPageOnViewModeChange(
      this.itemsPerPage,
      SearchResultsViewMode.TILE,
      this.viewMode,
    );

    makeObservable<
      LegendMarketplaceSearchResultsStore,
      | '_lastTaxonomyQueryKey'
      | '_graphManagerCache'
      | '_notifyOnSearchError'
      | '_page'
      | '_currentSemanticSearchToken'
    >(this, {
      searchQuery: observable,
      useProducerSearch: observable,
      semanticSearchProductCardStates: observable,
      producerSearchDataProductCardStates: observable,
      producerSearchLegacyDataProductCardStates: observable,
      sort: observable,
      viewMode: observable,
      taxonomyTree: observable,
      selectedTaxonomyNodeIds: observable,
      selectedDataProductTypes: observable,
      selectedSources: observable,
      selectedLicenses: observable,
      selectedTopics: observable,
      filterCounts: observable,
      _lastTaxonomyQueryKey: false,
      _graphManagerCache: false,
      _notifyOnSearchError: false,
      _page: false,
      _currentSemanticSearchToken: false,
      setSearchQuery: action,
      setUseProducerSearch: action,
      page: observable,
      itemsPerPage: observable,
      totalItems: observable,
      showAllProducts: observable,
      hasFilteredDataProducts: observable,
      setSemanticSearchProductCardStates: action,
      setProducerSearchDataProductCardStates: action,
      setProducerSearchLegacyDataProductCardStates: action,
      setSort: action,
      setViewMode: action,
      setPage: action,
      setItemsPerPage: action,
      setTotalItems: action,
      setShowAllProducts: action,
      setHasFilteredDataProducts: action,
      setTaxonomyTree: action,
      setFilterCounts: action,
      setSelectedTaxonomyNodeIds: action,
      toggleTaxonomyNode: action,
      simpleToggleTaxonomyNode: action,
      toggleDataProductType: action,
      toggleSource: action,
      toggleLicense: action,
      addTopic: action,
      removeTopic: action,
      clearFiltersForNewQuery: action,
      applyFilterParams: action,
      taxonomyUrlNodeIds: computed,
      clearAllFilters: action,
      filterSortProducts: computed,
      isLoading: computed,
      isFirstLoad: computed,
      isOnLastPage: computed,
      hasActiveFilters: computed,
      executeSearch: flow,
    });
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  setUseProducerSearch(value: boolean): void {
    this.useProducerSearch = value;
  }

  get isOnLastPage(): boolean {
    if (this.totalItems === 0) {
      return false;
    }
    const totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    return this.page >= totalPages;
  }

  get filterSortProducts(): ProductCardState[] | undefined {
    const productCardStates = this.useProducerSearch
      ? [
          ...this.producerSearchDataProductCardStates,
          ...this.producerSearchLegacyDataProductCardStates,
        ].sort((a, b) => a.title.localeCompare(b.title))
      : this.semanticSearchProductCardStates;
    let filtered = productCardStates.filter((productCardState) =>
      this.marketplaceBaseStore.envState.filterDataProduct(productCardState),
    );
    if (this.useProducerSearch && this.selectedTaxonomyNodeIds.size > 0) {
      filtered = filtered.filter((productCardState) => {
        const productTaxonomyPaths =
          productCardState.searchResult.tags2.flatMap((tag) =>
            tag.split(',').map((t) => t.trim()),
          );
        return productTaxonomyPaths.some((path) =>
          Array.from(this.selectedTaxonomyNodeIds).some(
            (selectedId) =>
              path === selectedId || path.startsWith(`${selectedId}::`),
          ),
        );
      });
    }
    // Producer search is not paginated server-side, so it is still sorted here;
    // semantic search results are already sorted by the server.
    if (!this.useProducerSearch) {
      return filtered;
    }
    return filtered.sort((a, b) => {
      switch (this.sort) {
        case DataProductSort.DEFAULT:
          return 0;
        case DataProductSort.NAME_ALPHABETICAL:
          return a.title.localeCompare(b.title);
        case DataProductSort.NAME_REVERSE_ALPHABETICAL:
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
  }

  get isLoading(): boolean {
    return this.useProducerSearch
      ? this.fetchingProducerSearchDataProductsState.isInProgress ||
          this.fetchingProducerSearchDataProductsState.isInInitialState ||
          this.fetchingProducerSearchLegacyDataProductsState.isInProgress
      : this.executingSemanticSearchState.isInProgress ||
          this.executingSemanticSearchState.isInInitialState;
  }

  get isFirstLoad(): boolean {
    return this.executingSemanticSearchState.isInInitialState;
  }

  setPage(value: number): void {
    this.page = value;
  }

  setItemsPerPage(value: number): void {
    this.itemsPerPage = value;
    this.page = 1;
  }

  setTotalItems(value: number): void {
    this.totalItems = value;
  }

  setShowAllProducts(value: boolean): void {
    this.showAllProducts = value;
  }

  setHasFilteredDataProducts(value: boolean): void {
    this.hasFilteredDataProducts = value;
  }

  setSemanticSearchProductCardStates(
    dataProductCardStates: ProductCardState[],
  ): void {
    this.semanticSearchProductCardStates = dataProductCardStates;
  }

  setProducerSearchDataProductCardStates(
    dataProductCardStates: ProductCardState[],
  ): void {
    this.producerSearchDataProductCardStates = dataProductCardStates;
  }

  setProducerSearchLegacyDataProductCardStates(
    dataProductCardStates: ProductCardState[],
  ): void {
    this.producerSearchLegacyDataProductCardStates = dataProductCardStates;
  }

  setSort(sort: DataProductSort): void {
    this.sort = sort;
  }

  setViewMode(viewMode: SearchResultsViewMode): void {
    const itemsPerPage = getItemsPerPageOnViewModeChange(
      this.itemsPerPage,
      this.viewMode,
      viewMode,
    );
    if (itemsPerPage !== this.itemsPerPage) {
      this.setItemsPerPage(itemsPerPage);
    }
    this.viewMode = viewMode;
    this.marketplaceBaseStore.applicationStore.settingService.persistValue(
      LEGEND_MARKETPLACE_SETTING_KEY_VIEW_MODE,
      viewMode,
    );
  }

  setTaxonomyTree(tree: TaxonomyNode[]): void {
    this.taxonomyTree = tree;
    this.expandPendingTaxonomyNodes();
  }

  setFilterCounts(counts: FilterCounts): void {
    this.filterCounts = counts;
  }

  setSelectedTaxonomyNodeIds(ids: string[]): void {
    this.selectedTaxonomyNodeIds = new Set(ids);
  }

  private collectAllNodeIds(node: TaxonomyNode): string[] {
    const ids: string[] = [node.id];
    for (const child of node.children) {
      ids.push(...this.collectAllNodeIds(child));
    }
    return ids;
  }

  private findNode(
    nodes: TaxonomyNode[],
    nodeId: string,
  ): TaxonomyNode | undefined {
    for (const node of nodes) {
      if (node.id === nodeId) {
        return node;
      }
      const found = this.findNode(node.children, nodeId);
      if (found) {
        return found;
      }
    }
    return undefined;
  }

  private findAncestorPath(
    nodes: TaxonomyNode[],
    nodeId: string,
    currentPath: TaxonomyNode[] = [],
  ): TaxonomyNode[] | undefined {
    for (const node of nodes) {
      if (node.id === nodeId) {
        return [...currentPath];
      }
      const found = this.findAncestorPath(node.children, nodeId, [
        ...currentPath,
        node,
      ]);
      if (found) {
        return found;
      }
    }
    return undefined;
  }

  toggleTaxonomyNode(nodeId: string): void {
    const wasSelected = this.selectedTaxonomyNodeIds.has(nodeId);
    if (wasSelected) {
      this.deselectTaxonomyNode(nodeId);
    } else {
      this.selectTaxonomyNode(nodeId);
    }
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'taxonomy',
      nodeId,
      wasSelected ? 'deselect' : 'select',
      this.searchQuery,
    );
  }

  private deselectTaxonomyNode(nodeId: string): void {
    const node = this.findNode(this.taxonomyTree, nodeId);
    if (node) {
      const idsToRemove = this.collectAllNodeIds(node);
      for (const id of idsToRemove) {
        this.selectedTaxonomyNodeIds.delete(id);
      }
    } else {
      this.selectedTaxonomyNodeIds.delete(nodeId);
    }
  }

  private selectTaxonomyNode(nodeId: string): void {
    const node = this.findNode(this.taxonomyTree, nodeId);
    if (node) {
      const idsToAdd = this.collectAllNodeIds(node);
      for (const id of idsToAdd) {
        this.selectedTaxonomyNodeIds.add(id);
      }
    } else {
      this.selectedTaxonomyNodeIds.add(nodeId);
    }
    const ancestors = this.findAncestorPath(this.taxonomyTree, nodeId, []);
    if (ancestors) {
      for (const ancestor of ancestors) {
        this.selectedTaxonomyNodeIds.add(ancestor.id);
      }
    }
  }

  simpleToggleTaxonomyNode(nodeId: string): void {
    const wasSelected = this.selectedTaxonomyNodeIds.has(nodeId);
    if (wasSelected) {
      this.selectedTaxonomyNodeIds.delete(nodeId);
    } else {
      this.selectedTaxonomyNodeIds.add(nodeId);
    }
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'taxonomy',
      nodeId,
      wasSelected ? 'deselect' : 'select',
      this.searchQuery,
    );
  }

  toggleDataProductType(value: DataProductTypeFilter): void {
    if (this.selectedDataProductTypes.has(value)) {
      this.selectedDataProductTypes.delete(value);
    } else {
      this.selectedDataProductTypes.add(value);
    }
  }

  toggleSource(value: DataProductSourceFilter): void {
    const wasSelected = this.selectedSources.has(value);
    if (wasSelected) {
      this.selectedSources.delete(value);
    } else {
      this.selectedSources.add(value);
    }
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'source',
      value,
      wasSelected ? 'deselect' : 'select',
      this.searchQuery,
    );
  }

  toggleLicense(value: DataProductLicenseFilter): void {
    const wasSelected = this.selectedLicenses.has(value);
    if (wasSelected) {
      this.selectedLicenses.delete(value);
    } else {
      this.selectedLicenses.add(value);
    }
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'license',
      value,
      wasSelected ? 'deselect' : 'select',
      this.searchQuery,
    );
  }

  /**
   * Topics are sent as typed, since the backend normalizes them; only exact duplicates
   * are skipped. Returns whether the selection changed.
   */
  addTopic(value: string): boolean {
    const newTopics = new Set(
      splitMultiValueFilterInput(value).filter(
        (topic) => !this.selectedTopics.has(topic),
      ),
    );
    if (newTopics.size === 0) {
      return false;
    }
    newTopics.forEach((topic) => this.selectedTopics.add(topic));
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      SearchFilterKey.TOPICS,
      Array.from(newTopics).join(','),
      'select',
      this.searchQuery,
    );
    return true;
  }

  removeTopic(value: string): boolean {
    const wasRemoved = this.selectedTopics.delete(value);
    if (wasRemoved) {
      LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
        this.marketplaceBaseStore.applicationStore.telemetryService,
        SearchFilterKey.TOPICS,
        value,
        'deselect',
        this.searchQuery,
      );
    }
    return wasRemoved;
  }

  /**
   * Restores filters from a shared URL. Values the filters don't recognize (e.g. from
   * a stale link) are ignored.
   */
  applyFilterParams(params: SearchResultsFilterParams): void {
    parseEnumValues(DataProductSourceFilter, params.sources).forEach((value) =>
      this.selectedSources.add(value),
    );
    parseEnumValues(DataProductLicenseFilter, params.licenses).forEach(
      (value) => this.selectedLicenses.add(value),
    );
    params.taxonomyNodeIds?.forEach((id) => {
      this.selectedTaxonomyNodeIds.add(id);
      this.pendingTaxonomyNodeIds.push(id);
    });
    params.topics?.forEach((topic) => this.selectedTopics.add(topic));
    this.expandPendingTaxonomyNodes();
  }

  /**
   * The URL only holds the nodes the search filters on (a selected node stands for its
   * whole subtree), so restoring them has to select the subtrees and ancestors the way
   * a click would, which takes the tree: do it as soon as the tree is there.
   */
  private expandPendingTaxonomyNodes(): void {
    if (
      this.taxonomyTree.length === 0 ||
      this.pendingTaxonomyNodeIds.length === 0
    ) {
      return;
    }
    const pendingIds = this.pendingTaxonomyNodeIds;
    this.pendingTaxonomyNodeIds = [];
    pendingIds.forEach((id) => this.selectTaxonomyNode(id));
  }

  /**
   * The taxonomy nodes to keep in the page URL: just the ones the search filters on,
   * not every node selected under or above them, which would make the URL huge.
   */
  get taxonomyUrlNodeIds(): string[] {
    return this.computeFilterNodeIds();
  }

  /**
   * Resets the filters for a new query, except topics, which persist until "Clear all".
   */
  clearFiltersForNewQuery(): void {
    this.pendingTaxonomyNodeIds = [];
    this.selectedDataProductTypes.clear();
    this.selectedSources.clear();
    this.selectedLicenses.clear();
    this.selectedTaxonomyNodeIds.clear();
  }

  clearAllFilters(): void {
    this.clearFiltersForNewQuery();
    this.selectedTopics.clear();
  }

  get hasActiveFilters(): boolean {
    return (
      this.selectedDataProductTypes.size > 0 ||
      this.selectedSources.size > 0 ||
      this.selectedLicenses.size > 0 ||
      this.selectedTaxonomyNodeIds.size > 0 ||
      this.selectedTopics.size > 0
    );
  }

  private computeFilterNodeIds(): string[] {
    const selectedIds = this.selectedTaxonomyNodeIds;
    if (selectedIds.size === 0) {
      return [];
    }
    const filterIds: string[] = [];
    const visitedIds = new Set<string>();

    const processNode = (node: TaxonomyNode): void => {
      visitedIds.add(node.id);
      if (!selectedIds.has(node.id)) {
        node.children.forEach((child) => {
          processNode(child);
        });
        return;
      }
      const selectedChildCount = node.children.filter((c) =>
        selectedIds.has(c.id),
      ).length;
      if (
        node.children.length === 0 ||
        selectedChildCount === 0 ||
        selectedChildCount === node.children.length
      ) {
        filterIds.push(node.id);
        const markVisited = (n: TaxonomyNode): void => {
          visitedIds.add(n.id);
          n.children.forEach(markVisited);
        };
        node.children.forEach(markVisited);
      } else {
        node.children.forEach((child) => {
          processNode(child);
        });
      }
    };

    this.taxonomyTree.forEach((rootNode) => {
      processNode(rootNode);
    });

    for (const id of selectedIds) {
      if (!visitedIds.has(id)) {
        filterIds.push(id);
      }
    }
    return filterIds;
  }

  buildSearchFilters(): string[] {
    const filters: string[] = [];
    if (this.selectedDataProductTypes.size > 0) {
      filters.push(
        `${SearchFilterKey.DATA_PRODUCT_TYPE}=${Array.from(this.selectedDataProductTypes).join(',')}`,
      );
    }
    if (this.selectedSources.size > 0) {
      filters.push(
        `${SearchFilterKey.DATA_PRODUCT_SOURCE}=${Array.from(this.selectedSources).join(',')}`,
      );
    }
    if (this.selectedLicenses.size > 0) {
      // Map UNDEFINED → '' since the backend filters by empty string for unlicensed products.
      const licenseValues = Array.from(this.selectedLicenses).map((l) =>
        l === DataProductLicenseFilter.UNDEFINED ? '' : l,
      );
      filters.push(`${SearchFilterKey.LICENSE_TO}=${licenseValues.join(',')}`);
    }
    // Map TAXONOMY_UNDEFINED_NODE_ID to '' so the backend can filter for products
    // with no taxonomy tags, the same way license_to='' handles undefined licenses.
    const taxonomyFilterIds = this.computeFilterNodeIds().filter(
      (id) => id !== TAXONOMY_UNDEFINED_NODE_ID,
    );
    if (this.selectedTaxonomyNodeIds.has(TAXONOMY_UNDEFINED_NODE_ID)) {
      taxonomyFilterIds.push('');
    }
    if (taxonomyFilterIds.length > 0) {
      filters.push(
        `${SearchFilterKey.TAXONOMY}=${taxonomyFilterIds.join(',')}`,
      );
    }
    // The backend ORs topics (results match any of them); topics can't contain commas.
    if (this.selectedTopics.size > 0) {
      filters.push(
        `${SearchFilterKey.TOPICS}=${Array.from(this.selectedTopics).join(',')}`,
      );
    }
    return filters;
  }

  *executeSearch(
    query: string,
    useProducerSearch: boolean,
    token: string | undefined,
  ): GeneratorFn<void> {
    // Taken before any await, so tokens follow the order searches were started in.
    const searchToken = ++this._currentSemanticSearchToken;
    if (!useProducerSearch) {
      this.executingSemanticSearchState.inProgress();
    }
    try {
      this.setSemanticSearchProductCardStates([]);
      this.setProducerSearchDataProductCardStates([]);
      this.setProducerSearchLegacyDataProductCardStates([]);

      const searchFilters = this.buildSearchFilters();
      // Captured before any async work so the taxonomy cache key describes this
      // request; sorted so the order topics were added in doesn't matter.
      const searchTopics = Array.from(this.selectedTopics).sort();

      const graphManager = yield* getOrCreateGraphManager(
        this.marketplaceBaseStore,
        this._graphManagerCache,
      );
      // a newer search started during setup: skip a request it would only throw away
      if (searchToken !== this._currentSemanticSearchToken) {
        return;
      }

      if (useProducerSearch) {
        yield this.executeProducerSearch(query, graphManager, token);
      } else {
        yield this.executeSemanticSearch(
          query,
          graphManager,
          token,
          searchFilters,
          searchToken,
          searchTopics,
        );
      }
    } catch (error) {
      if (searchToken !== this._currentSemanticSearchToken) {
        return;
      }
      assertErrorThrown(error);
      if (!useProducerSearch) {
        // A failure before the search itself started (e.g. while setting up the graph
        // manager) would otherwise leave it loading forever.
        this.executingSemanticSearchState.fail();
      }
      // Logged even when the error isn't notified (e.g. on the search overview, which
      // shows it in the column instead), so that the failure is never silent.
      this.marketplaceBaseStore.applicationStore.logService.error(
        LogEvent.create(LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE),
        error,
      );
      LegendMarketplaceTelemetryHelper.logEvent_SearchFailure(
        this.marketplaceBaseStore.applicationStore.telemetryService,
        LEGEND_MARKETPLACE_APP_EVENT.DATA_SPACE_SEARCH_FAILURE,
        query,
        this._page,
        error.message,
      );
      if (!this._notifyOnSearchError) {
        return;
      }
      if (
        this.marketplaceBaseStore.applicationStore.config.options
          .showDevFeatures
      ) {
        this.marketplaceBaseStore.applicationStore.notificationService.notifyError(
          error,
          `Error executing search: ${error.name}\n${error.message}\n${error.cause}\n${error.stack}`,
        );
      } else {
        this.marketplaceBaseStore.applicationStore.notificationService.notifyError(
          `Error executing search: ${error.message}`,
        );
      }
    }
  }

  private async executeSemanticSearch(
    query: string,
    graphManager: V1_PureGraphManager,
    token: string | undefined,
    filters: string[],
    searchToken: number,
    searchTopics: string[],
  ): Promise<void> {
    try {
      const rawResults = await this.marketplaceServerClient.dataSpaceSearch(
        query,
        SearchType.HYBRID,
        filters,
        this.itemsPerPage,
        this.page,
        this.showAllProducts,
        toSearchSort(this.sort),
      );

      if (searchToken !== this._currentSemanticSearchToken) {
        return;
      }

      const { productCardStates, response } = processRawSearchResults(
        this.marketplaceBaseStore,
        rawResults,
        graphManager,
        token,
      );

      this.setTotalItems(response.metadata.total_count);
      this.setHasFilteredDataProducts(
        response.metadata.has_filtered_products ?? false,
      );
      this.setSemanticSearchProductCardStates(productCardStates);

      // Rebuild the taxonomy tree only when the query or topics change.
      // Source and license filters are not applied to taxonomy counts by the backend,
      // so there is no point keying on them.
      const taxonomyKey = JSON.stringify([query, searchTopics]);
      if (
        response.filters_metadata &&
        taxonomyKey !== this._lastTaxonomyQueryKey
      ) {
        this.setTaxonomyTree(response.filters_metadata.taxonomy_tree);
        this._lastTaxonomyQueryKey = taxonomyKey;
      }

      this.setFilterCounts({
        lakehouse_count: response.metadata.lakehouse_count ?? 0,
        legacy_count: response.metadata.legacy_count ?? 0,
        external_source_count: response.metadata.external_source_count ?? 0,
        internal_source_count: response.metadata.internal_source_count ?? 0,
      });
      this.executingSemanticSearchState.pass();
    } catch (error) {
      if (searchToken !== this._currentSemanticSearchToken) {
        return;
      }
      this.executingSemanticSearchState.fail();
      throw error;
    }
  }

  private async executeProducerSearch(
    query: string,
    graphManager: V1_PureGraphManager,
    token: string | undefined,
  ): Promise<void> {
    await Promise.all([
      this.DEPRECATED_fetchDataProducts(query, graphManager, token),
      this.fetchLegacyDataProducts(query, graphManager, token),
    ]);

    this.setTotalItems(
      this.producerSearchDataProductCardStates.length +
        this.producerSearchLegacyDataProductCardStates.length,
    );
  }

  private async DEPRECATED_fetchDataProducts(
    query: string,
    graphManager: V1_PureGraphManager,
    token: string | undefined,
  ): Promise<void> {
    this.fetchingProducerSearchDataProductsState.inProgress();
    try {
      const rawResponse =
        await this.marketplaceBaseStore.lakehouseContractServerClient.getAllLiteDataProducts(
          this.marketplaceBaseStore.envState.lakehouseEnvironment,
          undefined,
          token,
        );
      const dataProductLiteDetails =
        V1_entitlementsDataProductLiteResponseToDataProductLite(rawResponse);

      const usedImages = new Set<string>();
      const productCardStates = dataProductLiteDetails
        .map((detail) => {
          try {
            const origin =
              detail.origin instanceof V1_SdlcDeploymentDataProductOrigin
                ? LakehouseSDLCDataProductSearchResultOrigin.serialization.fromJson(
                    {
                      _type: LakehouseDataProductSearchResultOriginType.SDLC,
                      groupId: detail.origin.group,
                      artifactId: detail.origin.artifact,
                      versionId: detail.origin.version,
                      path: detail.fullPath,
                    },
                  )
                : LakehouseAdHocDataProductSearchResultOrigin.serialization.fromJson(
                    {
                      _type: LakehouseDataProductSearchResultOriginType.AD_HOC,
                    },
                  );
            const searchResult = DataProductSearchResult.serialization.fromJson(
              {
                dataProductTitle: detail.title ?? detail.id,
                dataProductDescription: detail.description,
                tags1: [],
                tags2: [],
                tag_score: 0,
                similarity: 0,
                dataProductDetails: {
                  _type: DataProductSearchResultDetailsType.LAKEHOUSE,
                  dataProductId: detail.id,
                  deploymentId: detail.deploymentId,
                  producerEnvironmentName:
                    detail.lakehouseEnvironment?.producerEnvironmentName,
                  producerEnvironmentType: detail.lakehouseEnvironment?.type,
                  origin,
                },
              },
            );

            return new ProductCardState(
              this.marketplaceBaseStore,
              searchResult,
              graphManager,
              new Map(),
              usedImages,
            );
          } catch (error) {
            this.marketplaceBaseStore.applicationStore.logService.error(
              LogEvent.create(
                LEGEND_MARKETPLACE_APP_EVENT.DESERIALIZE_DATA_PRODUCT_SEARCH_RESULT_FAILURE,
              ),
              `Can't deserialize data product search result: ${error}`,
            );
            return undefined;
          }
        })
        .filter(isNonNullable);
      const filteredProductCardStates = productCardStates.filter(
        (productCardState) =>
          productCardState.title.toLowerCase().includes(query.toLowerCase()),
      );
      filteredProductCardStates.forEach((dataProductState) =>
        dataProductState.init(token),
      );
      this.setProducerSearchDataProductCardStates(filteredProductCardStates);
      this.fetchingProducerSearchDataProductsState.pass();
    } catch (error) {
      this.fetchingProducerSearchDataProductsState.fail();
      throw error;
    }
  }

  private async fetchLegacyDataProducts(
    query: string,
    graphManager: V1_PureGraphManager,
    token: string | undefined,
  ): Promise<void> {
    if (!this.marketplaceBaseStore.envState.supportsLegacyDataProducts()) {
      return;
    }

    this.fetchingProducerSearchLegacyDataProductsState.inProgress();
    try {
      const rawDataSpaceEntitySummaries =
        await this.marketplaceBaseStore.depotServerClient.getEntitiesSummaryByClassifier(
          DATA_SPACE_ELEMENT_CLASSIFIER_PATH,
          {
            scope: DepotScope.RELEASES,
            summary: true,
          },
        );
      const dataSpaceEntitySummaries = rawDataSpaceEntitySummaries.map(
        (entity) => StoredSummaryEntity.serialization.fromJson(entity),
      );
      const usedImages = new Set<string>();
      const productCardStates = dataSpaceEntitySummaries
        .map((entity) => {
          try {
            const dataSpace = V1_deserializeDataSpace({
              executionContexts: [],
              defaultExecutionContext: '',
              package: extractPackagePathFromPath(entity.path) ?? entity.path,
              name: extractElementNameFromPath(entity.path),
            });
            const searchResult = DataProductSearchResult.serialization.fromJson(
              {
                dataProductTitle: dataSpace.title ?? dataSpace.name,
                dataProductDescription: dataSpace.description,
                tags1: [],
                tags2: [],
                tag_score: 0,
                similarity: 0,
                dataProductDetails: {
                  _type: DataProductSearchResultDetailsType.LEGACY,
                  groupId: entity.groupId,
                  artifactId: entity.artifactId,
                  versionId: entity.versionId,
                  path: entity.path,
                },
              },
            );
            return new ProductCardState(
              this.marketplaceBaseStore,
              searchResult,
              graphManager,
              new Map(),
              usedImages,
            );
          } catch (error) {
            this.marketplaceBaseStore.applicationStore.logService.error(
              LogEvent.create(
                LEGEND_MARKETPLACE_APP_EVENT.DESERIALIZE_DATA_PRODUCT_SEARCH_RESULT_FAILURE,
              ),
              `Can't deserialize data product search result: ${error}`,
            );
            return undefined;
          }
        })
        .filter(isNonNullable);
      const filteredProductCardStates = productCardStates.filter(
        (productCardState) =>
          productCardState.title.toLowerCase().includes(query.toLowerCase()),
      );
      filteredProductCardStates.forEach((dataProductState) =>
        dataProductState.init(token),
      );
      this.setProducerSearchLegacyDataProductCardStates(
        filteredProductCardStates,
      );
      this.fetchingProducerSearchLegacyDataProductsState.pass();
    } catch (error) {
      this.fetchingProducerSearchLegacyDataProductsState.fail();
      throw error;
    }
  }
}
