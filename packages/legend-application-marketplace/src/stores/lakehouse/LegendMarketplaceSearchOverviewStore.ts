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

import { action, computed, flowResult, makeObservable, observable } from 'mobx';
import type { LegendMarketplaceBaseStore } from '../LegendMarketplaceBaseStore.js';
import { LegendMarketplaceLakehouseAccessSearchResultsStore } from './LegendMarketplaceLakehouseAccessSearchResultsStore.js';
import { LegendMarketplaceSearchResultsStore } from './LegendMarketplaceSearchResultsStore.js';
import { LEGEND_MARKETPLACE_PAGE } from '../../__lib__/LegendMarketplaceTelemetryHelper.js';

/** How many results each column of the overview shows, before linking on to its results page. */
export const SEARCH_OVERVIEW_COLUMN_SIZE = 6;

/**
 * The longest the page waits for both columns before showing what it has. The overview
 * reveals both columns together, so a column whose request never answers would otherwise
 * keep the whole page loading; past this, that column shows its own loading state instead.
 */
export const SEARCH_OVERVIEW_MAX_WAIT_MS = 15_000;

/**
 * Store for the search overview page: the default home page search, showing the top
 * Lakehouse Data Products and the top DataSpaces for a query side by side.
 *
 * Each column is backed by the same store as its dedicated results page, so the two
 * columns search exactly as those pages do (Data Products over the full-text path and
 * scoped to the Lakehouse environment, DataSpaces over the hybrid path with no
 * environment). The columns are independent: each fails and is empty on its own, and
 * their relevance scores are never compared or merged.
 *
 * The columns are revealed together: a search "round" (see {@link search}) lasts until
 * both columns have finished, whether they succeeded or failed, and the page shows one
 * loading state until then. This avoids the faster column appearing first and then
 * shifting as the slower one lands.
 *
 * NOTE: the overview applies no filters, and failures are shown inline in the failing
 * column rather than as a notification.
 */
export class LegendMarketplaceSearchOverviewStore {
  readonly marketplaceBaseStore: LegendMarketplaceBaseStore;
  readonly dataProductsStore: LegendMarketplaceLakehouseAccessSearchResultsStore;
  readonly dataSpacesStore: LegendMarketplaceSearchResultsStore;
  searchQuery: string | undefined = undefined;
  /** A round of searches is running, and the columns aren't revealed yet. */
  isSearching = false;
  /** The first round has started; before that there is nothing to show yet. */
  hasStartedSearching = false;
  /** Identifies the latest round, so that an older round can't end a newer one. */
  private _searchRound = 0;
  private _maxWaitTimer: ReturnType<typeof setTimeout> | undefined = undefined;

  constructor(marketplaceBaseStore: LegendMarketplaceBaseStore) {
    this.marketplaceBaseStore = marketplaceBaseStore;

    this.dataProductsStore =
      new LegendMarketplaceLakehouseAccessSearchResultsStore(
        marketplaceBaseStore,
        {
          notifyOnSearchError: false,
          page: LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
        },
      );
    this.dataProductsStore.setItemsPerPage(SEARCH_OVERVIEW_COLUMN_SIZE);

    this.dataSpacesStore = new LegendMarketplaceSearchResultsStore(
      marketplaceBaseStore,
      {
        notifyOnSearchError: false,
        page: LEGEND_MARKETPLACE_PAGE.SEARCH_OVERVIEW_PAGE,
      },
    );
    this.dataSpacesStore.setItemsPerPage(SEARCH_OVERVIEW_COLUMN_SIZE);
    this.dataSpacesStore.setUseProducerSearch(false);

    makeObservable<
      LegendMarketplaceSearchOverviewStore,
      'startSearchRound' | 'endSearchRound'
    >(this, {
      searchQuery: observable,
      isSearching: observable,
      hasStartedSearching: observable,
      setSearchQuery: action,
      startSearchRound: action,
      endSearchRound: action,
      isLoading: computed,
      hasNoResults: computed,
    });
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
    this.dataProductsStore.setSearchQuery(query);
    this.dataSpacesStore.setSearchQuery(query);
  }

  /**
   * The page shows its one loading state instead of the columns: while a round of
   * searches runs, and before the first one has started (so the first paint isn't an
   * empty page).
   *
   * NOTE: this deliberately doesn't look at the columns' own search states. A column
   * whose search never got going would otherwise keep the page loading, past the end of
   * the round; it shows its own state in its column instead. Likewise, retrying a single
   * column doesn't count: that column shows its own loading state and the other column
   * stays.
   */
  get isLoading(): boolean {
    return this.isSearching || !this.hasStartedSearching;
  }

  /**
   * Both columns searched successfully and found nothing. A column that is still
   * loading or that failed doesn't count as empty.
   */
  get hasNoResults(): boolean {
    return (
      this.dataProductsStore.executingSearchState.hasSucceeded &&
      this.dataSpacesStore.executingSemanticSearchState.hasSucceeded &&
      this.dataProductsStore.totalItems === 0 &&
      this.dataSpacesStore.totalItems === 0
    );
  }

  searchDataProducts(token: string | undefined): Promise<void> {
    return flowResult(
      this.dataProductsStore.executeSearch(this.searchQuery ?? '', token),
    );
  }

  searchDataSpaces(token: string | undefined): Promise<void> {
    return flowResult(
      this.dataSpacesStore.executeSearch(this.searchQuery ?? '', false, token),
    );
  }

  /**
   * Runs both columns' searches concurrently, as one round: {@link isSearching} holds
   * from here until both have finished (or {@link SEARCH_OVERVIEW_MAX_WAIT_MS} passes).
   * A newer round supersedes an older one; the column stores themselves ignore the
   * responses of searches they have since replaced.
   *
   * If a search rejects, the round still waits for the other one, and the first failure
   * is rethrown once the round is over.
   */
  async search(token: string | undefined): Promise<void> {
    const round = this.startSearchRound();
    let results: PromiseSettledResult<void>[];
    try {
      // `allSettled` rather than `all`: `all` would reject as soon as one search does,
      // ending the round and revealing the columns while the other is still running.
      results = await Promise.allSettled([
        this.searchDataProducts(token),
        this.searchDataSpaces(token),
      ]);
    } finally {
      this.endSearchRound(round);
    }
    const failure = results.find(
      (result): result is PromiseRejectedResult => result.status === 'rejected',
    );
    if (failure) {
      throw failure.reason;
    }
  }

  private startSearchRound(): number {
    const round = ++this._searchRound;
    this.hasStartedSearching = true;
    this.isSearching = true;
    clearTimeout(this._maxWaitTimer);
    this._maxWaitTimer = setTimeout(
      () => this.endSearchRound(round),
      SEARCH_OVERVIEW_MAX_WAIT_MS,
    );
    return round;
  }

  private endSearchRound(round: number): void {
    if (round !== this._searchRound) {
      return;
    }
    clearTimeout(this._maxWaitTimer);
    this._maxWaitTimer = undefined;
    this.isSearching = false;
  }

  dispose(): void {
    clearTimeout(this._maxWaitTimer);
    this._maxWaitTimer = undefined;
    this.dataProductsStore.dispose();
  }
}
