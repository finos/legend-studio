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

import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { ApplicationStore } from '../ApplicationStore.js';
import { LegendApplicationConfig } from '../../application/LegendApplicationConfig.js';
import { LegendApplicationPluginManager } from '../../application/LegendApplicationPluginManager.js';
import type { LegendApplicationPlugin } from '../LegendApplicationPlugin.js';
import { TEST__getApplicationVersionData } from '../__test-utils__/ApplicationStoreTestUtils.js';

class TEST__LegendApplicationConfig extends LegendApplicationConfig {
  getDefaultApplicationStorageKey(): string {
    return 'test';
  }
}

const createApplicationStore = (): ApplicationStore<
  LegendApplicationConfig,
  LegendApplicationPluginManager<LegendApplicationPlugin>
> =>
  new ApplicationStore(
    new TEST__LegendApplicationConfig({
      configData: {
        appName: 'test',
        env: 'test',
        legendCookieDomain: 'example.com',
      },
      versionData: TEST__getApplicationVersionData(),
    }),
    new LegendApplicationPluginManager<LegendApplicationPlugin>(),
  );

// jsdom runs on http://localhost, where `Secure` cookies and cookies for other
// domains are dropped, so record what is written instead.
let cookieWrites: string[];

beforeEach(() => {
  cookieWrites = [];
  Object.defineProperty(document, 'cookie', {
    configurable: true,
    get: () => '',
    set: (value: string) => {
      cookieWrites.push(value);
    },
  });
});

afterEach(() => {
  delete (document as { cookie?: string }).cookie;
});

describe('ApplicationStore access token cookie', () => {
  test('writes a live token with a max-age matching its lifetime', () => {
    const applicationStore = createApplicationStore();

    applicationStore.setAccessToken('live-token', 600);

    expect(applicationStore.getAccessToken()).toBe('live-token');
    expect(cookieWrites).toEqual([
      'legend-access-token=live-token; path=/; Domain=example.com; Secure; SameSite=Strict; max-age=600',
    ]);
  });

  test('expires the cookie instead of writing an already expired token', () => {
    const applicationStore = createApplicationStore();

    applicationStore.setAccessToken('expired-token', -30);

    expect(applicationStore.getAccessToken()).toBeUndefined();
    expect(cookieWrites).toEqual([
      'legend-access-token=; path=/; Domain=example.com; Secure; SameSite=Strict; max-age=0',
    ]);
  });
});
