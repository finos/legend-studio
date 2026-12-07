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

import {
  test,
  describe,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals';
import { unitTest } from '@finos/legend-shared/test';
import {
  AbstractServerClient,
  guaranteeNonNullable,
} from '@finos/legend-shared';
import { ApplicationStore } from '@finos/legend-application';
import { flowResult } from 'mobx';
import { V1_PermitTaskAction } from '@finos/legend-graph';
import { TEST__getTestLegendMarketplaceApplicationConfig } from '../../application/__test-utils__/LegendMarketplaceApplicationTestUtils.js';
import { LegendMarketplacePluginManager } from '../../application/LegendMarketplacePluginManager.js';
import {
  type LegendMarketplaceApplicationStore,
  LegendMarketplaceBaseStore,
} from '../LegendMarketplaceBaseStore.js';

const CLIENT_NAME = 'test-client';
const ACCESS_TOKEN = 'test-token';
const CURRENT_USER_PATH = '/server/v1/currentUser';

let fetchSpy: jest.SpiedFunction<typeof globalThis.fetch>;

beforeEach(() => {
  fetchSpy = jest.spyOn(globalThis, 'fetch');
  fetchSpy.mockResolvedValue({
    ok: true,
    status: 200,
    json: () => Promise.resolve('testUser'),
  } as Response);
});

afterEach(() => {
  jest.restoreAllMocks();
  AbstractServerClient.setDefaultAuthenticationTokenProvider(undefined);
});

const createApplicationStore = (overrides?: {
  engineClientName?: string | undefined;
  engineUseCookieAuthOnly?: boolean | undefined;
  permitWorkflowClientName?: string | undefined;
  sdlc?: { url: string; client?: string; useCookieAuthOnly?: boolean };
}): LegendMarketplaceApplicationStore =>
  new ApplicationStore(
    TEST__getTestLegendMarketplaceApplicationConfig(overrides),
    LegendMarketplacePluginManager.create(),
  );

const currentUserRequest = (): [string, RequestInit] => {
  const call = fetchSpy.mock.calls.find(([url]) =>
    String(url).includes(CURRENT_USER_PATH),
  );
  expect(call).toBeDefined();
  const [url, options] = call as [string, RequestInit];
  return [String(url), options];
};

describe(unitTest('LegendMarketplaceBaseStore - engine authentication'), () => {
  test('the configured client name reaches the identity request', async () => {
    const baseStore = new LegendMarketplaceBaseStore(
      createApplicationStore({ engineClientName: CLIENT_NAME }),
    );

    await flowResult(baseStore.initialize());

    expect(currentUserRequest()[0]).toContain(`client_name=${CLIENT_NAME}`);
  });

  test('the identity request carries no client name when none is configured', async () => {
    const baseStore = new LegendMarketplaceBaseStore(createApplicationStore());

    await flowResult(baseStore.initialize());

    expect(currentUserRequest()[0]).not.toContain('client_name');
  });

  test('the identity request carries the bearer token once the token client is on', async () => {
    const applicationStore = createApplicationStore({
      engineClientName: CLIENT_NAME,
    });
    applicationStore.setEnableTokenClient(true);
    applicationStore.setAccessToken(ACCESS_TOKEN);
    const baseStore = new LegendMarketplaceBaseStore(applicationStore);

    await flowResult(baseStore.initialize());

    const [, options] = currentUserRequest();
    expect(
      (options.headers as Record<string, string> | undefined)?.Authorization,
    ).toBe(`Bearer ${ACCESS_TOKEN}`);
    expect(options.credentials).toBe('omit');
  });

  test('a cookie-only engine keeps the identity request on the session cookie', async () => {
    const applicationStore = createApplicationStore({
      engineClientName: CLIENT_NAME,
      engineUseCookieAuthOnly: true,
    });
    applicationStore.setEnableTokenClient(true);
    applicationStore.setAccessToken(ACCESS_TOKEN);
    const baseStore = new LegendMarketplaceBaseStore(applicationStore);

    await flowResult(baseStore.initialize());

    const [url, options] = currentUserRequest();
    expect(
      (options.headers as Record<string, string> | undefined)?.Authorization,
    ).toBeUndefined();
    expect(options.credentials).toBe('include');
    expect(url).toContain(`client_name=${CLIENT_NAME}`);
  });
});

describe(unitTest('LegendMarketplaceBaseStore - permit workflow'), () => {
  test('the permit workflow client uses the bearer token when the token client is on', async () => {
    const applicationStore = createApplicationStore();
    applicationStore.setEnableTokenClient(true);
    applicationStore.setAccessToken(ACCESS_TOKEN);
    const baseStore = new LegendMarketplaceBaseStore(applicationStore);

    await guaranteeNonNullable(
      baseStore.permitWorkflowServerClient,
    ).getProcessInstanceDetail('test-instance', undefined);

    const call = fetchSpy.mock.calls.find(([url]) =>
      String(url).includes('/access/workflow/test-instance'),
    );
    expect(call).toBeDefined();
    const [, options] = call as [string, RequestInit];
    expect(
      (options.headers as Record<string, string> | undefined)?.Authorization,
    ).toBe(`Bearer ${ACCESS_TOKEN}`);
    expect(options.credentials).toBe('omit');
  });

  test('workflow service requests carry client_name when it is configured', async () => {
    const baseStore = new LegendMarketplaceBaseStore(
      createApplicationStore({ permitWorkflowClientName: CLIENT_NAME }),
    );
    const client = guaranteeNonNullable(baseStore.permitWorkflowServerClient);

    await client.getProcessInstanceDetail('test-instance', ACCESS_TOKEN);
    await client.performTaskAction(
      'test-instance',
      'test-task',
      V1_PermitTaskAction.APPROVE,
      'ok',
      ACCESS_TOKEN,
    );

    const workflowUrls = fetchSpy.mock.calls
      .map(([url]) => String(url))
      .filter((url) => url.includes('/access/workflow/test-instance'));
    expect(workflowUrls).toHaveLength(2);
    workflowUrls.forEach((url) =>
      expect(url).toContain(`client_name=${CLIENT_NAME}`),
    );
  });

  test('workflow service requests omit client_name when it is not configured', async () => {
    const baseStore = new LegendMarketplaceBaseStore(createApplicationStore());

    await guaranteeNonNullable(
      baseStore.permitWorkflowServerClient,
    ).getProcessInstanceDetail('test-instance', ACCESS_TOKEN);

    const call = fetchSpy.mock.calls.find(([url]) =>
      String(url).includes('/access/workflow/test-instance'),
    );
    expect(String(call?.[0])).not.toContain('client_name');
  });

  test('requests to the auth server do not carry the workflow client_name', async () => {
    const baseStore = new LegendMarketplaceBaseStore(
      createApplicationStore({ permitWorkflowClientName: CLIENT_NAME }),
    );

    await guaranteeNonNullable(
      baseStore.permitWorkflowServerClient,
    ).getDataRequestWithWorkflow('request-1', ACCESS_TOKEN);

    const call = fetchSpy.mock.calls.find(([url]) =>
      String(url).includes('/datarequests/request-1'),
    );
    expect(call).toBeDefined();
    expect(String(call?.[0])).not.toContain('client_name');
  });
});

describe(unitTest('LegendMarketplaceBaseStore - sdlc'), () => {
  const SDLC_URL = 'https://test-sdlc-url/api';

  test('no sdlc client or data space sdlc service is created when sdlc is not configured', () => {
    const baseStore = new LegendMarketplaceBaseStore(createApplicationStore());

    expect(baseStore.sdlcServerClient).toBeUndefined();
    expect(baseStore.dataSpaceSDLCService).toBeUndefined();
  });

  test('the data space sdlc service reads data space entities from the configured sdlc server', async () => {
    const baseStore = new LegendMarketplaceBaseStore(
      createApplicationStore({ sdlc: { url: SDLC_URL } }),
    );
    expect(baseStore.dataSpaceSDLCService?.sdlcServerClient).toBe(
      baseStore.sdlcServerClient,
    );
    fetchSpy.mockResolvedValue({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve({
          path: 'model::TestDataSpace',
          classifierPath: 'meta::pure::metamodel::dataSpace::DataSpace',
          content: {},
        }),
    } as Response);

    await baseStore.dataSpaceSDLCService?.getDataSpaceEntity(
      'PROD-1',
      'model::TestDataSpace',
    );

    expect(String(fetchSpy.mock.calls.at(-1)?.[0])).toBe(
      `${SDLC_URL}/projects/PROD-1/entities/model::TestDataSpace`,
    );
  });

  test('the sdlc client calls the configured sdlc server with its client name and session cookie', async () => {
    fetchSpy.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(false),
    } as Response);
    const applicationStore = createApplicationStore({
      sdlc: { url: SDLC_URL, client: 'gitlab', useCookieAuthOnly: true },
    });
    applicationStore.setEnableTokenClient(true);
    applicationStore.setAccessToken(ACCESS_TOKEN);
    const baseStore = new LegendMarketplaceBaseStore(applicationStore);

    await expect(baseStore.sdlcServerClient?.isAuthorized()).resolves.toBe(
      false,
    );

    const call = fetchSpy.mock.calls.find(([url]) =>
      String(url).startsWith(`${SDLC_URL}/auth/authorized`),
    );
    expect(call).toBeDefined();
    const [url, options] = call as [string, RequestInit];
    expect(String(url)).toContain('client_name=gitlab');
    expect(options.credentials).toBe('include');
    expect(
      (options.headers as Record<string, string> | undefined)?.Authorization,
    ).toBeUndefined();
  });
});
