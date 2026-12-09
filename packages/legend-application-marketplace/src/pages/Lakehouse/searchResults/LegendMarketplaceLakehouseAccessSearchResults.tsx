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

import { observer } from 'mobx-react-lite';
import { flowResult } from 'mobx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Container, Typography } from '@mui/material';
import { FilterIcon } from '@finos/legend-art';
import { useSyncStateAndSearchParam } from '@finos/legend-application';
import { useSearchParams } from '@finos/legend-application/browser';
import { isNonEmptyString } from '@finos/legend-shared';
import {
  readListParam,
  useAccessTokenRef,
  useHasReadSearchParams,
  useSyncSearchParams,
} from '../../../utils/SearchResultsPageHooks.js';
import {
  useLegendMarketplaceLakehouseAccessSearchResultsStore,
  withLegendMarketplaceLakehouseAccessSearchResultsStore,
} from '../../../application/providers/LegendMarketplaceLakehouseAccessSearchResultsStoreProvider.js';
import {
  type DataProductSort,
  parseSearchResultsViewMode,
  SearchResultsViewMode,
} from '../../../stores/lakehouse/LegendMarketplaceSearchResultsStore.js';
import { LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN } from '../../../__lib__/LegendMarketplaceNavigation.js';
import {
  LegendMarketplaceSearchBar,
  MarketplaceSearchMode,
} from '../../../components/SearchBar/LegendMarketplaceSearchBar.js';
import { LAKEHOUSE_ACCESS_TAB_INTRO_BANNER_TEXT } from '../../../__lib__/LegendMarketplaceSearchMode.js';
import { LegendMarketplacePage } from '../../LegendMarketplacePage.js';
import { TimedInfoBanner } from '../../../components/TimedInfoBanner/TimedInfoBanner.js';
import type { ProductCardState } from '../../../stores/lakehouse/dataProducts/ProductCardState.js';
import {
  LEGEND_MARKETPLACE_PAGE,
  LegendMarketplaceTelemetryHelper,
} from '../../../__lib__/LegendMarketplaceTelemetryHelper.js';
import { generatePathForDataProductSearchResult } from '../../../utils/SearchUtils.js';
import { logClickingDataProductCard } from '../../../utils/LogUtils.js';
import { LakehouseAccessSearchFiltersPanel } from '../../../components/LakehouseAccessSearchFiltersPanel/LakehouseAccessSearchFiltersPanel.js';
import { SearchResultsCardGrid } from '../../../components/SearchResultsCardGrid/SearchResultsCardGrid.js';
import { SearchResultsSortControls } from '../../../components/SearchResultsSortControls/SearchResultsSortControls.js';
import { DEPLOYMENT_ID_ABBREVIATION } from '../../../components/LakehouseProductCard/LakehouseProductIds.js';

export const LegendMarketplaceLakehouseAccessSearchResults =
  withLegendMarketplaceLakehouseAccessSearchResultsStore(
    observer(() => {
      const searchResultsStore =
        useLegendMarketplaceLakehouseAccessSearchResultsStore();
      const [searchParams, setSearchParams] = useSearchParams();

      const marketplaceBaseStore = searchResultsStore.marketplaceBaseStore;
      const applicationStore = marketplaceBaseStore.applicationStore;

      const tokenRef = useAccessTokenRef();

      const runSearch = useCallback(() => {
        flowResult(
          searchResultsStore.executeSearch(
            searchResultsStore.searchQuery ?? '',
            tokenRef.current,
          ),
        ).catch(applicationStore.alertUnhandledError);
      }, [searchResultsStore, applicationStore, tokenRef]);

      useSyncStateAndSearchParam(
        searchResultsStore.searchQuery,
        useCallback(
          (val: string | null) => {
            if (val !== null) {
              searchResultsStore.setSearchQuery(val);
            }
          },
          [searchResultsStore],
        ),
        LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.QUERY,
        searchParams.get(
          LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.QUERY,
        ),
        setSearchParams,
        useCallback(() => true, []),
      );

      // The search param sync above only assigns `searchQuery` when the URL actually
      // carries a `query` param, so on the bare route (arriving from the header tab)
      // it stays `undefined` — see `useHasReadSearchParams` for why the initial search
      // is gated on this instead of on `searchQuery` being defined.
      const hasReadSearchParams = useHasReadSearchParams();

      // Filters in the URL (a shared link) are applied on the first search only; any
      // later search (a new query) resets them, as before.
      const hasRestoredFiltersFromUrl = useRef(false);
      const [areFiltersSyncedToUrl, setAreFiltersSyncedToUrl] = useState(false);

      useEffect(() => {
        if (!hasReadSearchParams) {
          return;
        }
        const urlFilters = hasRestoredFiltersFromUrl.current
          ? undefined
          : {
              sources: readListParam(
                searchParams,
                LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.SOURCE,
              ),
              licenses: readListParam(
                searchParams,
                LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.ACCESS,
              ),
              deploymentIds: readListParam(
                searchParams,
                LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.DEPLOYMENT_ID,
              ),
            };
        hasRestoredFiltersFromUrl.current = true;
        const urlViewMode = parseSearchResultsViewMode(
          searchParams.get(
            LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.VIEW,
          ),
        );
        if (urlViewMode) {
          searchResultsStore.setViewMode(urlViewMode);
        }
        searchResultsStore.initialize(
          tokenRef.current,
          applicationStore.alertUnhandledError,
          urlFilters,
        );
        // Only start writing filters to the URL once the ones in it were restored,
        // otherwise the (still empty) store would wipe them.
        setAreFiltersSyncedToUrl(true);
        // `searchParams` is deliberately read once, on the first search.
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [
        hasReadSearchParams,
        searchResultsStore,
        searchResultsStore.searchQuery,
        tokenRef,
        applicationStore,
      ]);

      const sourceParam = Array.from(searchResultsStore.selectedSources).join(
        ',',
      );
      const accessParam = Array.from(searchResultsStore.selectedLicenses).join(
        ',',
      );
      const deploymentIdParam = Array.from(
        searchResultsStore.selectedDeploymentIds,
      ).join(',');

      // Keep the filters and view mode in the URL so the page can be shared.
      useSyncSearchParams(
        {
          [LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.VIEW]:
            searchResultsStore.viewMode,
          [LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.SOURCE]:
            sourceParam,
          [LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.ACCESS]:
            accessParam,
          [LEGEND_MARKETPLACE_LAKEHOUSE_ACCESS_SEARCH_RESULTS_QUERY_PARAM_TOKEN.DEPLOYMENT_ID]:
            deploymentIdParam,
        },
        areFiltersSyncedToUrl,
        setSearchParams,
      );

      const isLoadingDataProducts = searchResultsStore.isLoading;

      const handleSearch = (
        _query: string | undefined,
        _mode: MarketplaceSearchMode,
      ): void => {
        // NOTE: the mode switcher is not offered on this tab (`showSettings` is
        // false), so the mode is always LAKEHOUSE_ACCESS and is ignored here.
        if (isNonEmptyString(_query)) {
          searchResultsStore.setSearchQuery(_query);
          LegendMarketplaceTelemetryHelper.logEvent_SearchQuery(
            applicationStore.telemetryService,
            _query,
            false,
            LEGEND_MARKETPLACE_PAGE.LAKEHOUSE_ACCESS_PAGE,
          );
        }
      };

      // Sorting happens on the server, so a new sort starts over from the first page.
      const handleSortChange = useCallback(
        (sort: DataProductSort) => {
          searchResultsStore.setSort(sort);
          searchResultsStore.setPage(1);
          runSearch();
        },
        [searchResultsStore, runSearch],
      );

      const handlePageChange = useCallback(
        (page: number) => {
          searchResultsStore.setPage(page);
          runSearch();
        },
        [searchResultsStore, runSearch],
      );

      const handleItemsPerPageChange = useCallback(
        (itemsPerPage: number) => {
          searchResultsStore.setItemsPerPage(itemsPerPage);
          runSearch();
        },
        [searchResultsStore, runSearch],
      );

      // Entering or leaving the grid view changes the page size, so refetch.
      const changeViewMode = useCallback(
        (viewMode: SearchResultsViewMode) => {
          const previousItemsPerPage = searchResultsStore.itemsPerPage;
          searchResultsStore.setViewMode(viewMode);
          if (searchResultsStore.itemsPerPage !== previousItemsPerPage) {
            runSearch();
          }
          LegendMarketplaceTelemetryHelper.logEvent_ToggleViewMode(
            applicationStore.telemetryService,
            viewMode,
          );
        },
        [searchResultsStore, applicationStore, runSearch],
      );

      const handleProductCardClick = useCallback(
        (productCardState: ProductCardState) => {
          const path = generatePathForDataProductSearchResult(
            productCardState.searchResult,
          );
          if (path) {
            applicationStore.navigationService.navigator.visitAddress(
              applicationStore.navigationService.navigator.generateAddress(
                path,
              ),
            );
          }
          logClickingDataProductCard(
            productCardState,
            applicationStore,
            LEGEND_MARKETPLACE_PAGE.LAKEHOUSE_ACCESS_PAGE,
          );
        },
        [applicationStore],
      );

      const handleShowAllProducts = useCallback(() => {
        LegendMarketplaceTelemetryHelper.logEvent_ShowAllDataProducts(
          applicationStore.telemetryService,
          searchResultsStore.searchQuery,
        );
        searchResultsStore.setShowAllProducts(true);
        runSearch();
      }, [searchResultsStore, applicationStore, runSearch]);

      const handleFilterOnDeploymentId = useCallback(() => {
        searchResultsStore.applyDeploymentIdFilterOffer();
        runSearch();
      }, [searchResultsStore, runSearch]);
      const deploymentIdFilterOffer =
        searchResultsStore.deploymentIdFilterOffer;

      return (
        <LegendMarketplacePage className="marketplace-lakehouse-search-results marketplace-lakehouse-access-search-results">
          <Container className="marketplace-lakehouse-search-results__search-container">
            <LegendMarketplaceSearchBar
              showSettings={false}
              onSearch={handleSearch}
              stateSearchQuery={searchResultsStore.searchQuery}
              stateSearchMode={MarketplaceSearchMode.LAKEHOUSE_ACCESS}
              placeholder="Search Lakehouse data products"
              className="marketplace-lakehouse-search-results__search-bar"
              enableAutosuggest={false}
            />
          </Container>
          <div className="legend-marketplace-search-results__sort-bar">
            <div className="legend-marketplace-search-results__sort-bar__container">
              <Typography
                variant="h4"
                className="marketplace-lakehouse-search-results__subtitles"
              >
                {`${searchResultsStore.totalItems} Products`}
              </Typography>
              <SearchResultsSortControls
                viewMode={searchResultsStore.viewMode}
                onTileViewClick={() =>
                  changeViewMode(SearchResultsViewMode.TILE)
                }
                onListViewClick={() =>
                  changeViewMode(SearchResultsViewMode.LIST)
                }
                onGridViewClick={() =>
                  changeViewMode(SearchResultsViewMode.GRID)
                }
                sort={searchResultsStore.sort}
                onSortChange={handleSortChange}
              />
            </div>
          </div>
          <Container
            maxWidth="xxxl"
            className="marketplace-lakehouse-search-results__results-container"
          >
            <div className="marketplace-lakehouse-search-results__results-layout">
              <div className="marketplace-lakehouse-search-results__sidebar">
                <LakehouseAccessSearchFiltersPanel
                  store={searchResultsStore}
                  onFiltersChanged={runSearch}
                />
              </div>
              <div className="marketplace-lakehouse-search-results__main-content">
                <TimedInfoBanner className="marketplace-lakehouse-search-results__intro-banner">
                  {LAKEHOUSE_ACCESS_TAB_INTRO_BANNER_TEXT}
                </TimedInfoBanner>
                {deploymentIdFilterOffer !== undefined && (
                  <div className="marketplace-lakehouse-search-results__did-offer">
                    <button
                      type="button"
                      className="marketplace-lakehouse-search-results__did-offer__btn"
                      onClick={handleFilterOnDeploymentId}
                    >
                      <FilterIcon />
                      {`Filter on ${DEPLOYMENT_ID_ABBREVIATION} ${deploymentIdFilterOffer}`}
                    </button>
                  </div>
                )}
                <SearchResultsCardGrid
                  isLoading={isLoadingDataProducts}
                  totalItems={searchResultsStore.totalItems}
                  viewMode={searchResultsStore.viewMode}
                  products={searchResultsStore.filterSortProducts}
                  onProductCardClick={handleProductCardClick}
                  canShowAll={
                    !searchResultsStore.showAllProducts &&
                    // with no results there is nothing to be "on the last page" of,
                    // and the backend may not report filtered products, so offer
                    // "show all" regardless
                    (searchResultsStore.totalItems === 0 ||
                      (searchResultsStore.isOnLastPage &&
                        searchResultsStore.hasFilteredDataProducts))
                  }
                  isShowingAll={searchResultsStore.showAllProducts}
                  onShowAllProducts={handleShowAllProducts}
                  itemsPerPage={searchResultsStore.itemsPerPage}
                  page={searchResultsStore.page}
                  onPageChange={handlePageChange}
                  onItemsPerPageChange={handleItemsPerPageChange}
                  productIds={{
                    searchQuery: searchResultsStore.searchQuery,
                    page: LEGEND_MARKETPLACE_PAGE.LAKEHOUSE_ACCESS_PAGE,
                  }}
                />
              </div>
            </div>
          </Container>
        </LegendMarketplacePage>
      );
    }),
  );
