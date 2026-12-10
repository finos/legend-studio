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
import { guaranteeNonNullable } from '@finos/legend-shared';
import { createSpy } from '@finos/legend-shared/test';
import { TEST__provideMockLegendMarketplaceBaseStore } from '../../components/__test-utils__/LegendMarketplaceStoreTestUtils.js';
import {
  LegendMarketplaceSearchOverviewStore,
  SEARCH_OVERVIEW_MAX_WAIT_MS,
} from '../lakehouse/LegendMarketplaceSearchOverviewStore.js';

type Deferred = {
  promise: Promise<void>;
  resolve: () => void;
  reject: (error: Error) => void;
};

const createDeferred = (): Deferred => {
  let resolve!: () => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<void>((_resolve, _reject) => {
    resolve = _resolve;
    reject = _reject;
  });
  return { promise, resolve, reject };
};

/**
 * A store whose two column searches answer when the test says so. Each call to
 * `search` takes the next pair of deferred searches.
 */
const setupStore = async (
  rounds: { dataProducts: Deferred; dataSpaces: Deferred }[],
): Promise<LegendMarketplaceSearchOverviewStore> => {
  const baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
    dataProductEnv: 'prod',
  });
  const store = new LegendMarketplaceSearchOverviewStore(baseStore);
  let dataProductsCalls = 0;
  let dataSpacesCalls = 0;
  createSpy(store, 'searchDataProducts').mockImplementation(
    () =>
      guaranteeNonNullable(rounds[dataProductsCalls++]).dataProducts.promise,
  );
  createSpy(store, 'searchDataSpaces').mockImplementation(
    () => guaranteeNonNullable(rounds[dataSpacesCalls++]).dataSpaces.promise,
  );
  return store;
};

const newRound = (): { dataProducts: Deferred; dataSpaces: Deferred } => ({
  dataProducts: createDeferred(),
  dataSpaces: createDeferred(),
});

const flushMicrotasks = async (): Promise<void> => {
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
  }
};

afterEach(() => {
  jest.useRealTimers();
});

describe('LegendMarketplaceSearchOverviewStore', () => {
  test('is loading before the first search has started', async () => {
    const store = await setupStore([]);

    expect(store.isSearching).toBe(false);
    expect(store.isLoading).toBe(true);
  });

  test('is searching until both columns have finished', async () => {
    const round = newRound();
    const store = await setupStore([round]);

    const search = store.search(undefined);
    expect(store.isSearching).toBe(true);

    round.dataProducts.resolve();
    await flushMicrotasks();
    // only the faster column has answered
    expect(store.isSearching).toBe(true);

    round.dataSpaces.resolve();
    await search;
    expect(store.isSearching).toBe(false);
  });

  test('is no longer loading once the round is over', async () => {
    const round = newRound();
    const store = await setupStore([round]);
    const search = store.search(undefined);
    expect(store.isLoading).toBe(true);

    round.dataProducts.resolve();
    round.dataSpaces.resolve();
    await search;

    expect(store.isLoading).toBe(false);
  });

  test('is no longer loading after a round even if a column never got going', async () => {
    const round = newRound();
    const store = await setupStore([round]);
    const search = store.search(undefined);
    round.dataProducts.resolve();
    round.dataSpaces.resolve();
    await search;

    // e.g. its setup failed: it stays in its initial state, and shows that in its own column
    expect(
      store.dataSpacesStore.executingSemanticSearchState.isInInitialState,
    ).toBe(true);
    expect(store.isLoading).toBe(false);
  });

  test('a round ends even when a search throws', async () => {
    const store = await setupStore([]);
    createSpy(store, 'searchDataProducts').mockResolvedValue(undefined);
    createSpy(store, 'searchDataSpaces').mockRejectedValue(new Error('boom'));

    await expect(store.search(undefined)).rejects.toThrow('boom');

    expect(store.isSearching).toBe(false);
  });

  test('a search that rejects does not end the round while the other is still running', async () => {
    const round = newRound();
    const store = await setupStore([round]);
    // handled from the start, so a too-early rejection fails this test, not the run
    const searchRejects = expect(store.search(undefined)).rejects.toThrow(
      'boom',
    );

    round.dataProducts.reject(new Error('boom'));
    await flushMicrotasks();
    // the other column hasn't answered yet, so the columns stay hidden
    expect(store.isSearching).toBe(true);

    round.dataSpaces.resolve();
    await searchRejects;
    expect(store.isSearching).toBe(false);
  });

  test('a newer round supersedes an older one', async () => {
    const first = newRound();
    const second = newRound();
    const store = await setupStore([first, second]);

    const firstSearch = store.search(undefined);
    const secondSearch = store.search(undefined);

    first.dataProducts.resolve();
    first.dataSpaces.resolve();
    await firstSearch;
    // the older round finishing doesn't end the newer one
    expect(store.isSearching).toBe(true);

    second.dataProducts.resolve();
    second.dataSpaces.resolve();
    await secondSearch;
    expect(store.isSearching).toBe(false);
  });

  describe('safety cap', () => {
    test('reveals the page when a column never answers', async () => {
      jest.useFakeTimers();
      const store = await setupStore([newRound()]);

      store.search(undefined).catch(() => undefined);
      expect(store.isSearching).toBe(true);

      jest.advanceTimersByTime(SEARCH_OVERVIEW_MAX_WAIT_MS - 1);
      expect(store.isSearching).toBe(true);
      jest.advanceTimersByTime(1);
      expect(store.isSearching).toBe(false);
      store.dispose();
    });

    test('is measured from the latest round, not an older one', async () => {
      jest.useFakeTimers();
      const store = await setupStore([newRound(), newRound()]);

      store.search(undefined).catch(() => undefined);
      jest.advanceTimersByTime(SEARCH_OVERVIEW_MAX_WAIT_MS - 1000);
      store.search(undefined).catch(() => undefined);

      // the first round's cap would have passed by now, but the second is still waiting
      jest.advanceTimersByTime(2000);
      expect(store.isSearching).toBe(true);

      jest.advanceTimersByTime(SEARCH_OVERVIEW_MAX_WAIT_MS);
      expect(store.isSearching).toBe(false);
      store.dispose();
    });

    test('dispose cancels a pending cap', async () => {
      jest.useFakeTimers();
      const store = await setupStore([newRound()]);
      store.search(undefined).catch(() => undefined);

      store.dispose();

      expect(jest.getTimerCount()).toBe(0);
    });
  });
});
