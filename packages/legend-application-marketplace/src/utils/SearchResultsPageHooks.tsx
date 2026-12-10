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
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import type { SetURLSearchParams } from 'react-router';
import { isNonEmptyString } from '@finos/legend-shared';
import { useAuth } from 'react-oidc-context';
import type { GenericLegendApplicationStore } from '@finos/legend-application';
import type { ProductCardState } from '../stores/lakehouse/dataProducts/ProductCardState.js';
import type { LEGEND_MARKETPLACE_PAGE } from '../__lib__/LegendMarketplaceTelemetryHelper.js';
import { generatePathForDataProductSearchResult } from './SearchUtils.js';
import { logClickingDataProductCard } from './LogUtils.js';

/**
 * Keeps a ref to the current OIDC access token in sync, for use inside callbacks
 * (like a search action) that read the token at call time rather than at render
 * time — a plain `auth.user?.access_token` read would close over a stale value.
 *
 * Shared by every search results page that needs to pass a bearer token down into
 * `executeSearch`, instead of each page re-declaring the same ref + sync effect.
 */
export const useAccessTokenRef = (): RefObject<string | undefined> => {
  const auth = useAuth();
  const tokenRef = useRef(auth.user?.access_token);

  useEffect(() => {
    tokenRef.current = auth.user?.access_token;
  }, [auth.user?.access_token]);

  return tokenRef;
};

/**
 * Flips to `true` one commit after mount.
 *
 * Search results pages sync store state (search query, mode, filters) from the URL
 * via effects of their own, declared before this hook is called. Gating the initial
 * search on this flag — rather than on a specific store field being defined — waits
 * for those sync effects to run first, without caring which fields they populate.
 * Without it, a route that carries no query param at all (e.g. arriving from a
 * header tab) would leave the relevant field `undefined` forever and the initial
 * search would never fire.
 */
export const useHasReadSearchParams = (): boolean => {
  const [hasReadSearchParams, setHasReadSearchParams] = useState(false);

  useEffect(() => {
    setHasReadSearchParams(true);
  }, []);

  return hasReadSearchParams;
};

/**
 * Handles a click on a search result: opens the data product (or DataSpace) it stands
 * for, and logs the click against the page it was made from.
 *
 * Shared by every search results page, which differ only in `page`, instead of each
 * page re-declaring the same handler.
 */
export const useProductCardClick = (
  applicationStore: GenericLegendApplicationStore,
  page: LEGEND_MARKETPLACE_PAGE,
): ((productCardState: ProductCardState) => void) =>
  useCallback(
    (productCardState: ProductCardState) => {
      const path = generatePathForDataProductSearchResult(
        productCardState.searchResult,
      );
      if (path) {
        applicationStore.navigationService.navigator.visitAddress(
          applicationStore.navigationService.navigator.generateAddress(path),
        );
      }
      logClickingDataProductCard(productCardState, applicationStore, page);
    },
    [applicationStore, page],
  );

/** The values of a comma-separated list search param (empty if it's absent). */
export const readListParam = (
  searchParams: URLSearchParams,
  key: string,
): string[] =>
  (searchParams.get(key) ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(isNonEmptyString);

/**
 * Writes the given search params (an empty value removes the param) to the URL, in
 * place, so a search results page's filters and view mode can be shared. Other
 * params, like the query, are left alone.
 *
 * Nothing is written until `enabled`: the page has to restore the values already in
 * the URL first, or its (still empty) state would wipe them.
 */
export const useSyncSearchParams = (
  params: Record<string, string>,
  enabled: boolean,
  setSearchParams: SetURLSearchParams,
): void => {
  // react-router's setSearchParams changes on every render, so keep it in a ref
  const setSearchParamsRef = useRef(setSearchParams);
  setSearchParamsRef.current = setSearchParams;
  const serializedParams = JSON.stringify(params);

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const entries = Object.entries(
      JSON.parse(serializedParams) as Record<string, string>,
    );
    setSearchParamsRef.current(
      (current) => {
        const next = new URLSearchParams(current);
        entries.forEach(([key, value]) => {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        });
        return next.toString() === current.toString() ? current : next;
      },
      { replace: true },
    );
  }, [enabled, serializedParams]);
};
