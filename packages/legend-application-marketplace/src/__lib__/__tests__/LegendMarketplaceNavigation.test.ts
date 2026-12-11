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

import { describe, expect, test } from '@jest/globals';
import { unitTest } from '@finos/legend-shared/test';
import {
  EXTERNAL_APPLICATION_NAVIGATION__generateStudioReviewUrl,
  EXTERNAL_APPLICATION_NAVIGATION__generateStudioWorkspaceUrl,
  generateSearchOverviewRoute,
  generateSearchResultsRouteForMode,
  generateLakehouseSearchResultsRoute,
} from '../LegendMarketplaceNavigation.js';
import { MarketplaceSearchMode } from '../LegendMarketplaceSearchMode.js';

const STUDIO = 'https://studio.test';

describe(unitTest('Legend Studio links'), () => {
  test('a group workspace, and a user one', () => {
    expect(
      EXTERNAL_APPLICATION_NAVIGATION__generateStudioWorkspaceUrl(
        STUDIO,
        'PROD-1',
        'onboarding-run 1',
      ),
    ).toBe(`${STUDIO}/edit/PROD-1/groupWorkspace/onboarding-run%201/`);
    expect(
      EXTERNAL_APPLICATION_NAVIGATION__generateStudioWorkspaceUrl(
        STUDIO,
        'PROD-1',
        'mine',
        false,
      ),
    ).toBe(`${STUDIO}/edit/PROD-1/mine/`);
  });

  test('a review', () => {
    expect(
      EXTERNAL_APPLICATION_NAVIGATION__generateStudioReviewUrl(
        STUDIO,
        'PROD-1',
        '42',
      ),
    ).toBe(`${STUDIO}/review/PROD-1/42`);
  });
});

describe(unitTest('Search results routes'), () => {
  test('the search overview route carries the query, when there is one', () => {
    expect(generateSearchOverviewRoute('customer data')).toBe(
      '/search/results?query=customer%20data',
    );
    expect(generateSearchOverviewRoute(undefined)).toBe('/search/results');
    expect(generateSearchOverviewRoute('')).toBe('/search/results');
  });

  test('only the default search mode lands on the overview', () => {
    expect(
      generateSearchResultsRouteForMode(
        'data',
        MarketplaceSearchMode.DATA_SPACES,
      ),
    ).toBe('/search/results?query=data');
    expect(
      generateSearchResultsRouteForMode('data', MarketplaceSearchMode.PRODUCER),
    ).toBe('/dataSpace/results?query=data&useProducerSearch=true');
    expect(
      generateSearchResultsRouteForMode(
        'data',
        MarketplaceSearchMode.DATA_FIELDS,
      ),
    ).toBe('/dataProduct/fields/results?query=data');
    expect(
      generateSearchResultsRouteForMode(
        'data',
        MarketplaceSearchMode.LAKEHOUSE_ACCESS,
      ),
    ).toBe('/dataProducts/results?query=data');
  });
});

/** Decodes a route, so assertions don't depend on query-string encoding. */
const parseRoute = (
  route: string,
): { path: string; params: URLSearchParams } => {
  const url = new URL(route, 'http://marketplace.test');
  return { path: url.pathname, params: url.searchParams };
};

describe(unitTest('generateLakehouseSearchResultsRoute'), () => {
  test('has no search params by default', () => {
    expect(generateLakehouseSearchResultsRoute(undefined, false)).toBe(
      '/dataSpace/results',
    );
  });

  test('links to the results filtered by topics, without a query', () => {
    const { path, params } = parseRoute(
      generateLakehouseSearchResultsRoute(undefined, false, [
        'ESG',
        'Credit Risk',
      ]),
    );

    expect(path).toBe('/dataSpace/results');
    expect(params.get('topics')).toBe('ESG,Credit Risk');
    expect(params.has('query')).toBe(false);
  });

  test('keeps the query and producer search alongside the topics', () => {
    const { params } = parseRoute(
      generateLakehouseSearchResultsRoute('orders', true, ['ESG']),
    );

    expect(params.get('query')).toBe('orders');
    expect(params.get('useProducerSearch')).toBe('true');
    expect(params.get('topics')).toBe('ESG');
  });

  test('omits the topics param when the list is empty', () => {
    expect(generateLakehouseSearchResultsRoute('orders', false, [])).toBe(
      '/dataSpace/results?query=orders',
    );
  });
});
