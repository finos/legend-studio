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

import { expect, jest, test } from '@jest/globals';
import { flowResult } from 'mobx';
import { noop } from '@finos/legend-shared';
import { unitTest } from '@finos/legend-shared/test';
import {
  ShowcaseRegistryServerClient,
  type Showcase,
} from '@finos/legend-server-showcase';
import { TEST__getTestEditorStore } from '../../editor/__test-utils__/EditorStoreTestUtils.js';
import type { EditorStore } from '../../editor/EditorStore.js';
import { LegendStudioPluginManager } from '../../../application/LegendStudioPluginManager.js';
import { LegendStudioApplicationPlugin } from '../../LegendStudioApplicationPlugin.js';
import type { LegendStudioLocalEngine } from '../LegendStudioLocalEngine.js';
import { LegendStudioLocalEngineRouter } from '../LegendStudioLocalEngineRouter.js';
import { ProjectViewerStore } from '../../project-view/ProjectViewerStore.js';
import { ShowcaseViewerStore } from '../../showcase/ShowcaseViewerStore.js';

class TEST__LocalEnginePlugin extends LegendStudioApplicationPlugin {
  constructor() {
    super('test-local-engine-plugin', '0.0.0');
  }

  override getExtraLocalEngines(): LegendStudioLocalEngine[] {
    return [
      {
        key: 'stand-in',
        label: 'Stand-in engine',
        supportedRoutes: ['grammar/grammarToJson/model'],
        answer: () => Promise.resolve({ status: 200, body: '{}' }),
      },
    ];
  }
}

const never = new Promise<never>(() => undefined);

const TEST__getEditorStore = (localMode: 'on' | 'off'): EditorStore => {
  const pluginManager = LegendStudioPluginManager.create();
  pluginManager.usePlugins([new TEST__LocalEnginePlugin()]).install();
  return TEST__getTestEditorStore(pluginManager, {
    engine: {
      url: 'https://testEngineUrl',
      local: { mode: localMode, routes: ['grammar/grammarToJson/model'] },
    },
    showcase: { url: 'https://testShowcaseUrl' },
  });
};

/** The graph manager's initialization, held there: what it was given is what the test reads */
const spyOnGraphManagerInitialization = (
  editorStore: EditorStore,
): jest.SpiedFunction<
  EditorStore['graphManagerState']['graphManager']['initialize']
> =>
  jest
    .spyOn(editorStore.graphManagerState.graphManager, 'initialize')
    .mockReturnValue(never);

const TEST_DATA__showcase = {
  title: 'Showcase',
  path: 'showcase/path',
  code: '',
} as unknown as Showcase;

test(
  unitTest(
    'The project viewer gives its engine client the local engine router where the deployment turns local mode on',
  ),
  async () => {
    const editorStore = TEST__getEditorStore('on');
    const initialize = spyOnGraphManagerInitialization(editorStore);
    flowResult(
      new ProjectViewerStore(editorStore).buildGraph([], new Map()),
    ).catch(noop());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(editorStore.localEngineRouter).toBeInstanceOf(
      LegendStudioLocalEngineRouter,
    );
    expect(initialize.mock.calls[0]?.[0].clientConfig.localEngineRouter).toBe(
      editorStore.localEngineRouter,
    );
  },
);

test(
  unitTest(
    'The showcase viewer gives its engine client the local engine router where the deployment turns local mode on',
  ),
  async () => {
    const editorStore = TEST__getEditorStore('on');
    const initialize = spyOnGraphManagerInitialization(editorStore);
    jest
      .spyOn(ShowcaseRegistryServerClient.prototype, 'getShowcase')
      .mockResolvedValue(TEST_DATA__showcase);
    flowResult(
      new ShowcaseViewerStore(editorStore).initialize({
        showcasePath: 'showcase/path',
      }),
    ).catch(noop());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(editorStore.localEngineRouter).toBeInstanceOf(
      LegendStudioLocalEngineRouter,
    );
    expect(initialize.mock.calls[0]?.[0].clientConfig.localEngineRouter).toBe(
      editorStore.localEngineRouter,
    );
  },
);

test(
  unitTest(
    'The project viewer gives its engine client no local engine router where local mode is off',
  ),
  async () => {
    const editorStore = TEST__getEditorStore('off');
    const initialize = spyOnGraphManagerInitialization(editorStore);
    flowResult(
      new ProjectViewerStore(editorStore).buildGraph([], new Map()),
    ).catch(noop());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(initialize).toHaveBeenCalledTimes(1);
    expect(editorStore.localEngineRouter).toBeUndefined();
    expect(
      initialize.mock.calls[0]?.[0].clientConfig.localEngineRouter,
    ).toBeUndefined();
  },
);

test(
  unitTest(
    'The showcase viewer gives its engine client no local engine router where local mode is off',
  ),
  async () => {
    const editorStore = TEST__getEditorStore('off');
    const initialize = spyOnGraphManagerInitialization(editorStore);
    jest
      .spyOn(ShowcaseRegistryServerClient.prototype, 'getShowcase')
      .mockResolvedValue(TEST_DATA__showcase);
    flowResult(
      new ShowcaseViewerStore(editorStore).initialize({
        showcasePath: 'showcase/path',
      }),
    ).catch(noop());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(initialize).toHaveBeenCalledTimes(1);
    expect(editorStore.localEngineRouter).toBeUndefined();
    expect(
      initialize.mock.calls[0]?.[0].clientConfig.localEngineRouter,
    ).toBeUndefined();
  },
);
