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
import { useCallback, useEffect } from 'react';
import { Container, Typography } from '@mui/material';
import { useSyncStateAndSearchParam } from '@finos/legend-application';
import { useSearchParams } from '@finos/legend-application/browser';
import { isNonEmptyString } from '@finos/legend-shared';
import {
  useLegendMarketplaceSearchOverviewStore,
  withLegendMarketplaceSearchOverviewStore,
} from '../../../application/providers/LegendMarketplaceSearchOverviewStoreProvider.js';
import {
  generateLakehouseAccessSearchResultsRoute,
  generateLakehouseSearchResultsRoute,
  LEGEND_MARKETPLACE_SEARCH_OVERVIEW_QUERY_PARAM_TOKEN,
} from '../../../__lib__/LegendMarketplaceNavigation.js';
import {
  LegendMarketplaceSearchBar,
  MarketplaceSearchMode,
} from '../../../components/SearchBar/LegendMarketplaceSearchBar.js';
import { LegendMarketplacePage } from '../../LegendMarketplacePage.js';
import { SEARCH_OVERVIEW_COLUMN_SIZE } from '../../../stores/lakehouse/LegendMarketplaceSearchOverviewStore.js';
import { SearchResultsLoadingIndicator } from '../../../components/SearchResultsCardGrid/SearchResultsLoadingIndicator.js';
import { LakehouseProductListItem } from '../../../components/LakehouseProductCard/LakehouseProductListItem.js';
import { LegendMarketplaceInfoTooltip } from '../../../components/InfoTooltip/LegendMarketplaceInfoTooltip.js';
import type { LakehouseProductIdsDisplay } from '../../../components/LakehouseProductCard/LakehouseProductIds.js';
import type { ProductCardState } from '../../../stores/lakehouse/dataProducts/ProductCardState.js';
import {
  useAccessTokenRef,
  useHasReadSearchParams,
  useProductCardClick,
} from '../../../utils/SearchResultsPageHooks.js';
import {
  LEGEND_MARKETPLACE_PAGE,
  LegendMarketplaceTelemetryHelper,
} from '../../../__lib__/LegendMarketplaceTelemetryHelper.js';

/**
 * The overview's two columns share one grid, so that row N of each column is the same
 * height and their dividers line up (see `_lakehouse-search-overview.scss`). The stylesheet
 * needs the number of result rows, and the total with the heading and link rows; they
 * come from the same constant that sets how many results each column asks for, so the
 * two can't drift apart.
 */
const SEARCH_OVERVIEW_GRID_STYLE: React.CSSProperties &
  Record<'--search-overview-item-rows' | '--search-overview-rows', number> = {
  '--search-overview-item-rows': SEARCH_OVERVIEW_COLUMN_SIZE,
  '--search-overview-rows': SEARCH_OVERVIEW_COLUMN_SIZE + 2,
};

/**
 * What each column holds. Users seeing both side by side for the first time can't tell a
 * Data Product from a DataSpace by name alone, so each column's heading says what it is
 * on hover.
 */
const DATA_PRODUCTS_COLUMN_DESCRIPTION =
  'A Lakehouse-scoped data API used for entitlements.';
const DATA_SPACES_COLUMN_DESCRIPTION =
  "The firm's data-domain artifact for business concepts.";

/**
 * One column of the overview: a heading with the result count, the top results, and a
 * link on to the dedicated results page. The link is there whenever the column has
 * results, not only when there are more of them: that page also has the filters,
 * sorting, and views this one leaves out, and the header tabs don't carry the query.
 * Loading, failure, and "nothing found" are all this column's own, so the other column
 * is never held up by or blamed for them.
 *
 * NOTE: no scores are shown. The two columns are ranked by different searches, so their
 * scores aren't comparable.
 */
const SearchOverviewColumn = observer(
  (props: {
    title: string;
    description: string;
    columnClassName: string;
    totalItems: number;
    /**
     * The search has results it didn't send. NOTE: not the same as `totalItems` being
     * more than `products`, which also leaves out results this environment hides.
     */
    hasMoreResults: boolean;
    products: ProductCardState[] | undefined;
    isLoading: boolean;
    hasFailed: boolean;
    emptyMessage: string;
    onOpenResultsPage: () => void;
    onRetry: () => void;
    onProductCardClick: (productCardState: ProductCardState) => void;
    productIds?: LakehouseProductIdsDisplay | undefined;
  }) => {
    const {
      title,
      description,
      columnClassName,
      totalItems,
      hasMoreResults,
      products,
      isLoading,
      hasFailed,
      emptyMessage,
      onOpenResultsPage,
      onRetry,
      onProductCardClick,
      productIds,
    } = props;

    const renderBody = (): React.ReactNode => {
      if (isLoading) {
        return (
          <div className="marketplace-search-overview__column__loading">
            <SearchResultsLoadingIndicator />
          </div>
        );
      }
      if (hasFailed) {
        return (
          <div className="marketplace-search-overview__column__message">
            <Typography
              variant="body1"
              className="marketplace-search-overview__column__message__text"
            >
              Couldn&apos;t load {title}.
            </Typography>
            <button
              type="button"
              className="marketplace-search-overview__column__link"
              onClick={onRetry}
            >
              Retry
            </button>
          </div>
        );
      }
      if (totalItems === 0) {
        return (
          <div className="marketplace-search-overview__column__message">
            <Typography
              variant="body1"
              className="marketplace-search-overview__column__message__text"
            >
              {emptyMessage}
            </Typography>
          </div>
        );
      }
      return (
        <>
          <div className="marketplace-lakehouse-search-results__list-view marketplace-search-overview__column__list">
            {products?.map((productCardState) => (
              <LakehouseProductListItem
                key={productCardState.guid}
                productCardState={productCardState}
                onClick={onProductCardClick}
                productIds={productIds}
              />
            ))}
          </div>
          <button
            type="button"
            className="marketplace-search-overview__column__link marketplace-search-overview__column__results-link"
            onClick={onOpenResultsPage}
          >
            {hasMoreResults
              ? `Filter and sort all ${totalItems} in ${title} →`
              : `Filter and sort in ${title} →`}
          </button>
        </>
      );
    };

    return (
      <section
        className={`marketplace-search-overview__column ${columnClassName}`}
        aria-label={title}
      >
        <Typography
          variant="h4"
          className="marketplace-lakehouse-search-results__subtitles marketplace-search-overview__column__heading"
        >
          <span>
            {isLoading || hasFailed ? title : `${totalItems} ${title}`}
          </span>
          <LegendMarketplaceInfoTooltip title={description} />
        </Typography>
        {renderBody()}
      </section>
    );
  },
);

/**
 * The default home page search: the top Lakehouse Data Products and the top DataSpaces
 * for the query, side by side. Each column links on to its dedicated results page,
 * which has the filters, sorting, and pagination this page leaves out.
 */
export const LegendMarketplaceSearchOverview =
  withLegendMarketplaceSearchOverviewStore(
    observer(() => {
      const overviewStore = useLegendMarketplaceSearchOverviewStore();
      const [searchParams, setSearchParams] = useSearchParams();

      const applicationStore =
        overviewStore.marketplaceBaseStore.applicationStore;
      const { dataProductsStore, dataSpacesStore } = overviewStore;

      const tokenRef = useAccessTokenRef();

      useSyncStateAndSearchParam(
        overviewStore.searchQuery,
        useCallback(
          (val: string | null) => {
            if (val !== null) {
              overviewStore.setSearchQuery(val);
            }
          },
          [overviewStore],
        ),
        LEGEND_MARKETPLACE_SEARCH_OVERVIEW_QUERY_PARAM_TOKEN.QUERY,
        searchParams.get(
          LEGEND_MARKETPLACE_SEARCH_OVERVIEW_QUERY_PARAM_TOKEN.QUERY,
        ),
        setSearchParams,
        useCallback(() => true, []),
      );

      // See `useHasReadSearchParams` for why the initial search is gated on this
      // rather than on `searchQuery` being defined.
      const hasReadSearchParams = useHasReadSearchParams();

      useEffect(() => {
        if (!hasReadSearchParams) {
          return;
        }
        overviewStore
          .search(tokenRef.current)
          .catch(applicationStore.alertUnhandledError);
      }, [
        hasReadSearchParams,
        overviewStore,
        overviewStore.searchQuery,
        tokenRef,
        applicationStore,
      ]);

      const handleSearch = (
        _query: string | undefined,
        _mode: MarketplaceSearchMode,
      ): void => {
        // NOTE: the mode switcher is not offered on this page (`showSettings` is
        // false), so the mode is always DATA_SPACES and is ignored here.
        if (isNonEmptyString(_query)) {
          overviewStore.setSearchQuery(_query);
          LegendMarketplaceTelemetryHelper.logEvent_SearchQuery(
            applicationStore.telemetryService,
            _query,
            false,
            LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
          );
        }
      };

      const handleProductCardClick = useProductCardClick(
        applicationStore,
        LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
      );

      const query = overviewStore.searchQuery;
      // An empty column points at the other column's count only once the other search
      // has succeeded for this query: while it runs, or after it fails, its count is
      // still the previous query's (a store doesn't reset it when a search starts).
      const dataProductsFound = dataProductsStore.executingSearchState
        .hasSucceeded
        ? dataProductsStore.totalItems
        : 0;
      const dataSpacesFound = dataSpacesStore.executingSemanticSearchState
        .hasSucceeded
        ? dataSpacesStore.totalItems
        : 0;
      const goTo = (route: string): void =>
        applicationStore.navigationService.navigator.goToLocation(route);

      return (
        <LegendMarketplacePage className="marketplace-lakehouse-search-results marketplace-search-overview">
          <Container className="marketplace-lakehouse-search-results__search-container">
            <LegendMarketplaceSearchBar
              showSettings={false}
              onSearch={handleSearch}
              stateSearchQuery={query}
              stateSearchMode={MarketplaceSearchMode.DATA_SPACES}
              placeholder="Search Data Products and Data Spaces"
              className="marketplace-lakehouse-search-results__search-bar"
              enableAutosuggest={false}
            />
          </Container>
          <Container
            maxWidth="xxxl"
            className="marketplace-lakehouse-search-results__results-container"
          >
            {overviewStore.isLoading ? (
              // One loading state for both columns: they're revealed together, once
              // both searches have finished.
              <div
                className="marketplace-search-overview__loading"
                role="status"
                aria-busy={true}
              >
                <SearchResultsLoadingIndicator />
                <span className="marketplace-search-overview__sr-only">
                  Searching Data Products and Data Spaces
                </span>
              </div>
            ) : overviewStore.hasNoResults ? (
              // Both searches found nothing: one message for the page, rather than one in
              // each column as well.
              <div className="marketplace-search-overview__no-results">
                <Typography variant="h5">
                  {query
                    ? `No results found for "${query}"`
                    : 'No results found'}
                </Typography>
                <Typography
                  variant="body1"
                  className="marketplace-search-overview__no-results__text"
                >
                  Try different search terms.
                </Typography>
              </div>
            ) : (
              <div
                className="marketplace-search-overview__columns"
                style={SEARCH_OVERVIEW_GRID_STYLE}
              >
                <SearchOverviewColumn
                  title="Data Products"
                  description={DATA_PRODUCTS_COLUMN_DESCRIPTION}
                  columnClassName="marketplace-search-overview__column--data-products"
                  totalItems={dataProductsStore.totalItems}
                  hasMoreResults={
                    dataProductsStore.totalItems >
                    dataProductsStore.productCardStates.length
                  }
                  products={dataProductsStore.filterSortProducts}
                  isLoading={dataProductsStore.isLoading}
                  hasFailed={dataProductsStore.executingSearchState.hasFailed}
                  emptyMessage={
                    dataSpacesFound > 0
                      ? `No Data Products match "${query ?? ''}". ${dataSpacesFound} Data Spaces do.`
                      : `No Data Products match "${query ?? ''}".`
                  }
                  onOpenResultsPage={() =>
                    goTo(generateLakehouseAccessSearchResultsRoute(query))
                  }
                  onRetry={() => {
                    overviewStore
                      .searchDataProducts(tokenRef.current)
                      .catch(applicationStore.alertUnhandledError);
                  }}
                  onProductCardClick={handleProductCardClick}
                  productIds={{
                    searchQuery: query,
                    page: LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
                  }}
                />
                <SearchOverviewColumn
                  title="Data Spaces"
                  description={DATA_SPACES_COLUMN_DESCRIPTION}
                  columnClassName="marketplace-search-overview__column--data-spaces"
                  totalItems={dataSpacesStore.totalItems}
                  hasMoreResults={
                    dataSpacesStore.totalItems >
                    dataSpacesStore.semanticSearchProductCardStates.length
                  }
                  products={dataSpacesStore.filterSortProducts}
                  isLoading={dataSpacesStore.isLoading}
                  hasFailed={
                    dataSpacesStore.executingSemanticSearchState.hasFailed
                  }
                  emptyMessage={
                    dataProductsFound > 0
                      ? `No Data Spaces match "${query ?? ''}". ${dataProductsFound} Data Products do.`
                      : `No Data Spaces match "${query ?? ''}".`
                  }
                  onOpenResultsPage={() =>
                    goTo(generateLakehouseSearchResultsRoute(query, false))
                  }
                  onRetry={() => {
                    overviewStore
                      .searchDataSpaces(tokenRef.current)
                      .catch(applicationStore.alertUnhandledError);
                  }}
                  onProductCardClick={handleProductCardClick}
                />
              </div>
            )}
          </Container>
        </LegendMarketplacePage>
      );
    }),
  );
