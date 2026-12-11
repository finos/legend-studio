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
  action,
  computed,
  flow,
  flowResult,
  makeObservable,
  observable,
} from 'mobx';
import {
  ActionState,
  assertErrorThrown,
  LogEvent,
  type GeneratorFn,
  type PlainObject,
} from '@finos/legend-shared';
import {
  type DataProductSearchResponse,
  type MarketplaceServerClient,
  SearchType,
} from '@finos/legend-server-marketplace';
import type { V1_PureGraphManager } from '@finos/legend-graph';
import type { LegendMarketplaceBaseStore } from '../LegendMarketplaceBaseStore.js';
import type { ProductCardState } from './dataProducts/ProductCardState.js';
import { LEGEND_MARKETPLACE_APP_EVENT } from '../../__lib__/LegendMarketplaceAppEvent.js';
import { splitMultiValueFilterInput } from '../../utils/SearchUtils.js';
import {
  LEGEND_MARKETPLACE_PAGE,
  LegendMarketplaceTelemetryHelper,
} from '../../__lib__/LegendMarketplaceTelemetryHelper.js';
import {
  getOrCreateGraphManager,
  processRawSearchResults,
} from './SearchResultsStoreUtils.js';
import {
  DataProductSourceFilter,
  DataProductLicenseFilter,
  type FilterCounts,
  type SearchResultsStoreOptions,
  DEFAULT_ITEMS_PER_PAGE,
  type SearchResultsFilterParams,
  getItemsPerPageOnViewModeChange,
  parseEnumValues,
  type SourceFilterableSearchStore,
  DataProductSort,
  toSearchSort,
  LEGEND_MARKETPLACE_SETTING_KEY_VIEW_MODE,
  SearchFilterKey,
  SearchResultsViewMode,
} from './LegendMarketplaceSearchResultsStore.js';

/** A query that may be a deployment ID (DID): digits only. */
const DEPLOYMENT_ID_QUERY_PATTERN = /^\d+$/;

/**
 * The subset of {@link LegendMarketplaceLakehouseAccessSearchResultsStore} that
 * {@link LakehouseAccessSearchFiltersPanel} needs, on top of the common
 * {@link SourceFilterableSearchStore} shape shared with the DataSpaces filters panel.
 */
export interface DeploymentIdFilterableSearchStore
  extends SourceFilterableSearchStore {
  selectedDeploymentIds: Set<string>;
  selectedLicenses: Set<DataProductLicenseFilter>;
  toggleLicense(value: DataProductLicenseFilter): void;
  addDeploymentId(value: string): void;
  applyDeploymentIdFilter(value: string): void;
  removeDeploymentId(value: string): void;
}

/**
 * Search results store for the Lakehouse Access experience.
 *
 * This is deliberately a fork of `LegendMarketplaceSearchResultsStore` rather than a
 * parameterization of it. This tab only ever shows Lakehouse Data Products, so producer
 * search (which bypasses the search service and merges in DataSpaces) and the
 * `data_product_type` filter are both meaningless here — the server enforces
 * `data_product_type=lakehouse` on this endpoint and would discard any type filter we sent.
 *
 * Taxonomy is deliberately absent too: the server builds the taxonomy tree unscoped by
 * product type, so its nodes and counts would describe the DataSpace corpus rather than
 * the Lakehouse Data Products this tab shows. Deployment ID takes its place as the
 * Lakehouse-specific narrowing filter.
 */
export class LegendMarketplaceLakehouseAccessSearchResultsStore {
  readonly marketplaceBaseStore: LegendMarketplaceBaseStore;
  readonly marketplaceServerClient: MarketplaceServerClient;
  searchQuery: string | undefined = undefined;
  productCardStates: ProductCardState[] = [];
  sort: DataProductSort = DataProductSort.DEFAULT;
  viewMode: SearchResultsViewMode;
  selectedSources: Set<DataProductSourceFilter> =
    new Set<DataProductSourceFilter>();
  selectedLicenses: Set<DataProductLicenseFilter> =
    new Set<DataProductLicenseFilter>();
  selectedDeploymentIds: Set<string> = new Set<string>();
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

  readonly executingSearchState = ActionState.create();
  private _currentFetchToken = 0;
  private _abortController: AbortController | undefined = undefined;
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

  constructor(
    marketplaceBaseStore: LegendMarketplaceBaseStore,
    options?: SearchResultsStoreOptions,
  ) {
    this.marketplaceBaseStore = marketplaceBaseStore;
    this.marketplaceServerClient = marketplaceBaseStore.marketplaceServerClient;
    this._notifyOnSearchError = options?.notifyOnSearchError ?? true;
    this._page = options?.page ?? LEGEND_MARKETPLACE_PAGE.LAKEHOUSE_ACCESS_PAGE;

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
      LegendMarketplaceLakehouseAccessSearchResultsStore,
      | '_currentFetchToken'
      | '_abortController'
      | '_graphManagerCache'
      | '_notifyOnSearchError'
      | '_page'
    >(this, {
      searchQuery: observable,
      productCardStates: observable,
      sort: observable,
      viewMode: observable,
      selectedSources: observable,
      selectedLicenses: observable,
      selectedDeploymentIds: observable,
      filterCounts: observable,
      page: observable,
      itemsPerPage: observable,
      totalItems: observable,
      showAllProducts: observable,
      hasFilteredDataProducts: observable,
      _currentFetchToken: false,
      _abortController: false,
      _graphManagerCache: false,
      _notifyOnSearchError: false,
      _page: false,
      setSearchQuery: action,
      setProductCardStates: action,
      setSort: action,
      setViewMode: action,
      setPage: action,
      setItemsPerPage: action,
      setTotalItems: action,
      setShowAllProducts: action,
      setHasFilteredDataProducts: action,
      setFilterCounts: action,
      toggleSource: action,
      toggleLicense: action,
      addDeploymentId: action,
      applyDeploymentIdFilter: action,
      applyDeploymentIdFilterOffer: action,
      removeDeploymentId: action,
      applyFilterParams: action,
      clearAllFilters: action,
      filterSortProducts: computed,
      isLoading: computed,
      isFirstLoad: computed,
      isOnLastPage: computed,
      hasActiveFilters: computed,
      deploymentIdFilterOffer: computed,
      executeSearch: flow,
    });
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  get isOnLastPage(): boolean {
    if (this.totalItems === 0) {
      return false;
    }
    const totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    return this.page >= totalPages;
  }

  get filterSortProducts(): ProductCardState[] | undefined {
    // Sorting is done by the server so that it holds across pages.
    return this.productCardStates.filter((productCardState) =>
      this.marketplaceBaseStore.envState.filterDataProduct(productCardState),
    );
  }

  get isLoading(): boolean {
    return (
      this.executingSearchState.isInProgress ||
      this.executingSearchState.isInInitialState
    );
  }

  get isFirstLoad(): boolean {
    return this.executingSearchState.isInInitialState;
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

  setProductCardStates(dataProductCardStates: ProductCardState[]): void {
    this.productCardStates = dataProductCardStates;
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

  setFilterCounts(counts: FilterCounts): void {
    this.filterCounts = counts;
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

  /**
   * Deployment IDs are entered free-form rather than picked from a facet: the search
   * response carries no list of available deployment IDs, and deriving one from the
   * current page would silently omit matches on other pages.
   */
  addDeploymentId(value: string): void {
    const trimmedValue = value.trim();
    if (trimmedValue.length === 0) {
      return;
    }
    splitMultiValueFilterInput(trimmedValue).forEach((part) =>
      this.selectedDeploymentIds.add(part),
    );
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'deployment_id',
      trimmedValue,
      'select',
      this.searchQuery,
    );
  }

  /**
   * Filters on the given deployment IDs (see {@link addDeploymentId}) from the first
   * page. Both the Deployment ID field of the filters panel and the "Filter on DID"
   * offer go through here; the caller then runs the search.
   */
  applyDeploymentIdFilter(value: string): void {
    this.addDeploymentId(value);
    this.setPage(1);
  }

  /**
   * Filters on the DID the query may be: the "Filter on DID <n>" offer (see
   * {@link deploymentIdFilterOffer}). The caller then runs the search.
   */
  applyDeploymentIdFilterOffer(): void {
    const deploymentId = this.deploymentIdFilterOffer;
    if (deploymentId === undefined) {
      return;
    }
    LegendMarketplaceTelemetryHelper.logEvent_ClickFilterOnDeploymentId(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      Number(deploymentId),
      this.searchQuery,
    );
    this.applyDeploymentIdFilter(deploymentId);
  }

  removeDeploymentId(value: string): void {
    this.selectedDeploymentIds.delete(value);
    LegendMarketplaceTelemetryHelper.logEvent_ApplySearchFilter(
      this.marketplaceBaseStore.applicationStore.telemetryService,
      'deployment_id',
      value,
      'deselect',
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
    params.deploymentIds
      ?.filter((value) => DEPLOYMENT_ID_QUERY_PATTERN.test(value))
      .forEach((value) => this.selectedDeploymentIds.add(value));
  }

  clearAllFilters(): void {
    this.selectedSources.clear();
    this.selectedLicenses.clear();
    this.selectedDeploymentIds.clear();
  }

  /**
   * Resets filters and pagination, then runs the first search for this tab. Called
   * once by the page, after it has given URL param sync a chance to populate
   * `searchQuery` — kept here rather than as an inline effect so the page doesn't
   * need to re-sequence "reset then search" itself.
   */
  initialize(
    token: string | undefined,
    onError: (error: Error) => void,
    initialFilters?: SearchResultsFilterParams,
  ): void {
    this.clearAllFilters();
    if (initialFilters) {
      this.applyFilterParams(initialFilters);
    }
    this.setPage(1);
    this.setShowAllProducts(false);
    flowResult(this.executeSearch(this.searchQuery ?? '', token)).catch(
      onError,
    );
  }

  get hasActiveFilters(): boolean {
    return (
      this.selectedSources.size > 0 ||
      this.selectedLicenses.size > 0 ||
      this.selectedDeploymentIds.size > 0
    );
  }

  /**
   * An all-digit query may be a deployment ID (DID), so the page offers to filter on
   * it (never on its own): the DID to offer, unless that DID is filtered already.
   *
   * NOTE: DIDs are numbers, so a query too long to be one (beyond
   * `Number.MAX_SAFE_INTEGER`) isn't offered.
   */
  get deploymentIdFilterOffer(): string | undefined {
    const query = this.searchQuery?.trim();
    if (
      query === undefined ||
      !DEPLOYMENT_ID_QUERY_PATTERN.test(query) ||
      !Number.isSafeInteger(Number(query)) ||
      this.selectedDeploymentIds.has(query)
    ) {
      return undefined;
    }
    return query;
  }

  /**
   * NOTE: deliberately never emits `data_product_type`. The Lakehouse Access endpoint
   * enforces that filter server-side and would silently discard whatever we sent.
   */
  buildSearchFilters(): string[] {
    const filters: string[] = [];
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
    if (this.selectedDeploymentIds.size > 0) {
      filters.push(
        `${SearchFilterKey.DEPLOYMENT_ID}=${Array.from(this.selectedDeploymentIds).join(',')}`,
      );
    }
    return filters;
  }

  *executeSearch(query: string, token: string | undefined): GeneratorFn<void> {
    const fetchToken = ++this._currentFetchToken;

    this._abortController?.abort();
    this._abortController = new AbortController();
    const { signal } = this._abortController;

    this.executingSearchState.inProgress();

    try {
      this.setProductCardStates([]);

      const searchFilters = this.buildSearchFilters();

      const graphManager = yield* getOrCreateGraphManager(
        this.marketplaceBaseStore,
        this._graphManagerCache,
      );

      const rawResults =
        (yield this.marketplaceServerClient.lakehouseAccessSearch(
          query,
          this.marketplaceBaseStore.envState.lakehouseEnvironment,
          {
            searchType: SearchType.FULL_TEXT,
            searchFilters,
            pageSize: this.itemsPerPage,
            pageNumber: this.page,
            showAll: this.showAllProducts,
            sort: toSearchSort(this.sort),
            signal,
          },
        )) as PlainObject<DataProductSearchResponse>;

      if (signal.aborted || fetchToken !== this._currentFetchToken) {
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
      this.setProductCardStates(productCardStates);

      this.setFilterCounts({
        lakehouse_count: response.metadata.lakehouse_count ?? 0,
        legacy_count: response.metadata.legacy_count ?? 0,
        external_source_count: response.metadata.external_source_count ?? 0,
        internal_source_count: response.metadata.internal_source_count ?? 0,
      });

      this.executingSearchState.pass();
    } catch (error) {
      if (fetchToken !== this._currentFetchToken) {
        return;
      }
      assertErrorThrown(error);
      this.executingSearchState.fail();
      this.marketplaceBaseStore.applicationStore.logService.error(
        LogEvent.create(
          LEGEND_MARKETPLACE_APP_EVENT.LAKEHOUSE_ACCESS_SEARCH_FAILURE,
        ),
        error,
      );
      LegendMarketplaceTelemetryHelper.logEvent_SearchFailure(
        this.marketplaceBaseStore.applicationStore.telemetryService,
        LEGEND_MARKETPLACE_APP_EVENT.LAKEHOUSE_ACCESS_SEARCH_FAILURE,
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

  dispose(): void {
    this._abortController?.abort();
    this._abortController = undefined;
  }
}
