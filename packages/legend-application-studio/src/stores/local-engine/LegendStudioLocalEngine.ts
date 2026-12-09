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

import type {
  LocalEngineRequest,
  LocalEngineResponse,
  LocalEngineRoute,
} from '@finos/legend-graph';

/**
 * What a local engine's Dev Tool settings can ask of Studio
 */
export interface LegendStudioLocalEngineDevToolContext {
  /**
   * Checks the engine's availability anew and, if the session left local
   * mode, returns to it: for a change that may make the engine usable again,
   * e.g. a credential the user entered
   */
  retry: () => void;
}

/**
 * A local engine answers some engine calls in the browser, instead of the
 * engine server. A plugin provides it (see
 * `LegendStudioApplicationPlugin.getExtraLocalEngines`), and the deployment's
 * configuration (`engine.local`) decides which calls go to it.
 *
 * It receives exactly what the engine server would receive, and must answer
 * exactly what the engine server would answer: the route's own status and
 * body. Studio handles the answer as it handles the server's.
 */
export interface LegendStudioLocalEngine {
  /**
   * Names the engine in the configuration and in telemetry
   */
  key: string;
  /**
   * Names the engine to the user: in notifications and in the Dev Tool panel
   */
  label: string;
  /**
   * The calls the engine answers, by route (see `LocalEngineRoute`),
   * e.g. `grammar/grammarToJson/model`
   */
  supportedRoutes: LocalEngineRoute[];
  /**
   * Answers one call as the engine server's route would: the same request in,
   * the same status and body out. A failure is the server's error status and
   * error JSON, not a thrown error.
   */
  answer(
    route: LocalEngineRoute,
    request: LocalEngineRequest,
  ): Promise<LocalEngineResponse>;
  /**
   * Whether the engine can run in this browser, e.g. whether its module loads.
   * Studio checks it before the first local call, and again only when the
   * engine is chosen anew or its Dev Tool settings retry; when it resolves to
   * `false`, the calls go to the engine server.
   */
  isAvailable?(): Promise<boolean>;
  /**
   * Whether an answer means "this call is not supported here", rather than an
   * error in the user's model. Studio then reruns the call on the engine
   * server, and every later call goes there too, until the engine is chosen
   * anew or its Dev Tool settings retry.
   */
  isRefusal?(response: LocalEngineResponse): boolean;
  /**
   * Whether the engine needs WebAssembly GC, which Studio checks in the
   * browser before the first local call. `true` unless set: an engine that
   * runs elsewhere, e.g. on a server, sets it to `false`.
   */
  requiresWebAssemblyGC?: boolean;
  /**
   * Fields shown under the engine in the Dev Tool panel while it is the
   * chosen local engine, e.g. for a credential it needs.
   *
   * NOTE: Studio calls this while it renders the panel: return an element,
   * and call no hooks here.
   */
  renderDevToolSettings?(
    context: LegendStudioLocalEngineDevToolContext,
  ): React.ReactNode | undefined;
}
