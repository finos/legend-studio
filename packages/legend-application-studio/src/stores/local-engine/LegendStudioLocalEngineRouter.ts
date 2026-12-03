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

import { action, makeObservable, observable } from 'mobx';
import {
  LogEvent,
  assertErrorThrown,
  assertNonEmptyString,
  assertTrue,
  guaranteeNonNullable,
} from '@finos/legend-shared';
import type {
  LocalEngineRequest,
  LocalEngineResponse,
  LocalEngineRoute,
  LocalEngineRouter,
} from '@finos/legend-graph';
import type { LegendSourceInfo } from '@finos/legend-storage';
import type { LegendStudioApplicationStore } from '../LegendStudioBaseStore.js';
import type { LegendStudioApplicationPlugin } from '../LegendStudioApplicationPlugin.js';
import type { LegendStudioLocalEngine } from './LegendStudioLocalEngine.js';
import { LOCAL_ENGINE_MODE } from '../../application/LegendStudioApplicationConfig.js';
import { LEGEND_STUDIO_APP_EVENT } from '../../__lib__/LegendStudioEvent.js';
import { LEGEND_STUDIO_SETTING_KEY } from '../../__lib__/LegendStudioSetting.js';
import {
  LOCAL_ENGINE_CALL_OUTCOME,
  LOCAL_ENGINE_UNAVAILABLE_REASON,
  LegendStudioTelemetryHelper,
} from '../../__lib__/LegendStudioTelemetryHelper.js';

/**
 * The smallest WebAssembly module that declares a GC struct type: a browser
 * validates it only if it supports WebAssembly GC
 */
const WEBASSEMBLY_GC_PROBE = new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0,
]);

export const supportsWebAssemblyGC = (): boolean => {
  try {
    return (
      typeof WebAssembly === 'object' &&
      WebAssembly.validate(WEBASSEMBLY_GC_PROBE)
    );
  } catch {
    return false;
  }
};

/**
 * The local engines the plugins provide, refusing an empty or a duplicate key
 */
export const collectLocalEngines = (
  plugins: LegendStudioApplicationPlugin[],
): LegendStudioLocalEngine[] => {
  const engines = plugins.flatMap(
    (plugin) => plugin.getExtraLocalEngines?.() ?? [],
  );
  const keys = new Set<string>();
  engines.forEach((engine) => {
    assertNonEmptyString(
      engine.key,
      `Can't register local engine: its key is empty`,
    );
    assertTrue(
      !keys.has(engine.key),
      `Can't register local engine: more than one local engine has key '${engine.key}'`,
    );
    keys.add(engine.key);
  });
  return engines;
};

export interface LegendStudioLocalEngineRouterOptions {
  /**
   * Where in Studio the calls are made, for telemetry
   */
  getSourceInfo?: (() => LegendSourceInfo | undefined) | undefined;
  /**
   * Overrides the browser's WebAssembly GC check, for tests
   */
  supportsWebAssemblyGC?: (() => boolean) | undefined;
  /**
   * The engines the Dev Tool panel can choose from, the deployment's
   * included; by default only the deployment's
   */
  engines?: LegendStudioLocalEngine[] | undefined;
}

/**
 * Routes the calls of one session, i.e. one editor, to a local engine: the
 * deployment's, unless the Dev Tool panel chose another one in this browser.
 *
 * A call goes local when:
 * - the configuration lists it and the chosen engine supports it,
 * - the Dev Tool panel has not turned local mode off in this browser,
 * - the session has not left local mode after a refusal,
 * - and the chosen engine is available: checked before its first call, and
 *   again only when an engine is chosen anew or its Dev Tool settings retry.
 */
export class LegendStudioLocalEngineRouter implements LocalEngineRouter {
  readonly applicationStore: LegendStudioApplicationStore;
  /**
   * The engine the configuration names, or the only one
   */
  readonly defaultEngine: LegendStudioLocalEngine;
  /**
   * The engines the Dev Tool panel can choose from
   */
  readonly engines: LegendStudioLocalEngine[];
  private readonly routesByEngine: Map<
    LegendStudioLocalEngine,
    ReadonlySet<LocalEngineRoute>
  >;
  private readonly getSourceInfo: () => LegendSourceInfo | undefined;
  private readonly supportsWebAssemblyGC: () => boolean;
  private availability?:
    | { engine: LegendStudioLocalEngine; isAvailable: Promise<boolean> }
    | undefined;
  /**
   * Counts the choices and retries: a refusal of a call made before the last
   * of them does not take the session out of local mode
   */
  private generation = 0;

  /**
   * Chosen in the Dev Tool panel, and remembered in this browser
   */
  engine: LegendStudioLocalEngine;
  /**
   * Set by the Dev Tool panel, and remembered in this browser
   */
  isTurnedOffInThisBrowser: boolean;
  /**
   * Set after the local engine refuses a call: the session uses the engine
   * server until an engine is chosen anew or its Dev Tool settings retry
   */
  hasLeftLocalMode = false;

  constructor(
    applicationStore: LegendStudioApplicationStore,
    engine: LegendStudioLocalEngine,
    routes: LocalEngineRoute[],
    options?: LegendStudioLocalEngineRouterOptions,
  ) {
    makeObservable(this, {
      engine: observable.ref,
      isTurnedOffInThisBrowser: observable,
      hasLeftLocalMode: observable,
      setEngine: action,
      setTurnedOffInThisBrowser: action,
      leaveLocalMode: action,
      retry: action,
    });
    this.applicationStore = applicationStore;
    this.defaultEngine = engine;
    this.engines = options?.engines ?? [engine];
    assertTrue(
      this.engines.includes(engine),
      `Can't route local calls: local engine '${engine.key}' is not one of the engines to choose from`,
    );
    // NOTE: these are the routes the configuration lists: each engine
    // answers those of them it supports
    this.routesByEngine = new Map(
      this.engines.map((candidate) => [
        candidate,
        new Set(
          routes.filter((route) => candidate.supportedRoutes.includes(route)),
        ),
      ]),
    );
    this.getSourceInfo = options?.getSourceInfo ?? (() => undefined);
    this.supportsWebAssemblyGC =
      options?.supportsWebAssemblyGC ?? supportsWebAssemblyGC;
    const chosenEngineKey = applicationStore.settingService.getStringValue(
      LEGEND_STUDIO_SETTING_KEY.ENGINE_LOCAL_ENGINE,
    );
    this.engine =
      this.engines.find((candidate) => candidate.key === chosenEngineKey) ??
      engine;
    this.isTurnedOffInThisBrowser = Boolean(
      applicationStore.settingService.getBooleanValue(
        LEGEND_STUDIO_SETTING_KEY.ENGINE_LOCAL_ENGINE_OFF,
      ),
    );
  }

  /**
   * The router for a session, or `undefined` when no call can go local: local
   * mode is off in the configuration, no plugin provides the local engine, or
   * none of the listed calls is one it supports.
   */
  static create(
    applicationStore: LegendStudioApplicationStore,
    options?: LegendStudioLocalEngineRouterOptions,
  ): LegendStudioLocalEngineRouter | undefined {
    const config = applicationStore.config;
    if (config.localEngineMode !== LOCAL_ENGINE_MODE.ON) {
      return undefined;
    }
    const engines = collectLocalEngines(
      applicationStore.pluginManager.getApplicationPlugins(),
    );
    // NOTE: the deployment decides whether local mode is on and with which
    // engine; only then can a choice made in this browser apply
    const engine = config.localEngineKey
      ? engines.find((candidate) => candidate.key === config.localEngineKey)
      : engines.length === 1
        ? engines[0]
        : undefined;
    if (!engine) {
      applicationStore.logService.warn(
        LogEvent.create(LEGEND_STUDIO_APP_EVENT.LOCAL_ENGINE_UNAVAILABLE),
        config.localEngineKey
          ? `Local mode is on, but no plugin provides local engine '${config.localEngineKey}': using the engine server`
          : `Local mode is on, but plugins provide ${engines.length} local engines and the configuration names none: using the engine server`,
      );
      return undefined;
    }
    const answersAListedRoute = (candidate: LegendStudioLocalEngine): boolean =>
      config.localEngineRoutes.some((route) =>
        candidate.supportedRoutes.includes(route),
      );
    if (!answersAListedRoute(engine)) {
      return undefined;
    }
    return new LegendStudioLocalEngineRouter(
      applicationStore,
      engine,
      config.localEngineRoutes,
      { ...options, engines: engines.filter(answersAListedRoute) },
    );
  }

  /**
   * The calls that go to the chosen engine
   */
  get routes(): ReadonlySet<LocalEngineRoute> {
    return this.routesFor(this.engine);
  }

  private routesFor(
    engine: LegendStudioLocalEngine,
  ): ReadonlySet<LocalEngineRoute> {
    return guaranteeNonNullable(this.routesByEngine.get(engine));
  }

  /**
   * Chooses the engine in this browser, and turns local mode back on
   */
  setEngine(key: string): void {
    const engine = guaranteeNonNullable(
      this.engines.find((candidate) => candidate.key === key),
      `Can't choose local engine '${key}': it is not one of the engines to choose from`,
    );
    this.engine = engine;
    this.setTurnedOffInThisBrowser(false);
    // NOTE: choosing the deployment's engine keeps no choice, so this browser
    // follows the deployment if it later names another engine
    this.applicationStore.settingService.persistValue(
      LEGEND_STUDIO_SETTING_KEY.ENGINE_LOCAL_ENGINE,
      engine === this.defaultEngine ? undefined : engine.key,
    );
    this.retry();
  }

  setTurnedOffInThisBrowser(val: boolean): void {
    this.isTurnedOffInThisBrowser = val;
    this.applicationStore.settingService.persistValue(
      LEGEND_STUDIO_SETTING_KEY.ENGINE_LOCAL_ENGINE_OFF,
      val,
    );
  }

  /**
   * Checks the chosen engine's availability anew, and returns the session to
   * local mode
   */
  retry(): void {
    this.generation += 1;
    this.availability = undefined;
    this.hasLeftLocalMode = false;
  }

  leaveLocalMode(engine: LegendStudioLocalEngine = this.engine): void {
    if (this.hasLeftLocalMode) {
      return;
    }
    this.hasLeftLocalMode = true;
    this.applicationStore.notificationService.notifyWarning(
      this.engines.length > 1 || engine.renderDevToolSettings
        ? `${engine.label} can't answer a call Studio made: Studio uses the engine server until you choose a local engine, or change its settings, in the Developer Tools panel`
        : `${engine.label} can't answer a call Studio made: Studio uses the engine server for the rest of this session`,
    );
  }

  isLocalRoute(route: LocalEngineRoute): boolean {
    return (
      this.routes.has(route) &&
      !this.isTurnedOffInThisBrowser &&
      !this.hasLeftLocalMode
    );
  }

  private isAvailable(engine: LegendStudioLocalEngine): Promise<boolean> {
    let availability = this.availability;
    if (availability?.engine !== engine) {
      availability = { engine, isAvailable: this.checkAvailability(engine) };
      this.availability = availability;
    }
    return availability.isAvailable;
  }

  private async checkAvailability(
    engine: LegendStudioLocalEngine,
  ): Promise<boolean> {
    let reason: LOCAL_ENGINE_UNAVAILABLE_REASON | undefined;
    if (
      (engine.requiresWebAssemblyGC ?? true) &&
      !this.supportsWebAssemblyGC()
    ) {
      reason = LOCAL_ENGINE_UNAVAILABLE_REASON.NO_WEBASSEMBLY_GC;
    } else {
      try {
        if (engine.isAvailable && !(await engine.isAvailable())) {
          reason = LOCAL_ENGINE_UNAVAILABLE_REASON.ENGINE_UNAVAILABLE;
        }
      } catch (error) {
        assertErrorThrown(error);
        reason = LOCAL_ENGINE_UNAVAILABLE_REASON.ENGINE_UNAVAILABLE;
      }
    }
    if (reason) {
      this.applicationStore.logService.warn(
        LogEvent.create(LEGEND_STUDIO_APP_EVENT.LOCAL_ENGINE_UNAVAILABLE),
        `${engine.label} is not available in this browser (${reason}): using the engine server`,
      );
      LegendStudioTelemetryHelper.logEvent_LocalEngineUnavailable(
        this.applicationStore.telemetryService,
        {
          sourceInfo: this.getSourceInfo(),
          engineKey: engine.key,
          reason,
        },
      );
      // NOTE: an engine with settings may only be waiting for the user, e.g.
      // for a credential: say where to give it
      if (engine.renderDevToolSettings && engine === this.engine) {
        this.applicationStore.notificationService.notifyWarning(
          `${engine.label} is not available: Studio uses the engine server until its settings in the Developer Tools panel make it available`,
        );
      }
      return false;
    }
    return true;
  }

  private logCall(
    engine: LegendStudioLocalEngine,
    route: LocalEngineRoute,
    startTime: number,
    outcome: LOCAL_ENGINE_CALL_OUTCOME,
    status: number | undefined,
  ): void {
    LegendStudioTelemetryHelper.logEvent_LocalEngineCall(
      this.applicationStore.telemetryService,
      {
        sourceInfo: this.getSourceInfo(),
        route,
        engineKey: engine.key,
        durationMs: Date.now() - startTime,
        outcome,
        status,
      },
    );
  }

  async answer(
    route: LocalEngineRoute,
    request: LocalEngineRequest,
  ): Promise<LocalEngineResponse | undefined> {
    const engine = this.engine;
    const generation = this.generation;
    // NOTE: the engine can be chosen anew, or local mode turned off, while its
    // availability is checked: the call then goes to the engine server
    if (
      !(await this.isAvailable(engine)) ||
      this.engine !== engine ||
      !this.isLocalRoute(route)
    ) {
      return undefined;
    }
    const startTime = Date.now();
    let response: LocalEngineResponse;
    try {
      response = await engine.answer(route, request);
    } catch (error) {
      // NOTE: a thrown error is not a refusal: it is shown as it is, and the
      // call is not rerun on the engine server
      this.logCall(
        engine,
        route,
        startTime,
        LOCAL_ENGINE_CALL_OUTCOME.FAILED,
        undefined,
      );
      throw error;
    }
    if (engine.isRefusal?.(response)) {
      this.logCall(
        engine,
        route,
        startTime,
        LOCAL_ENGINE_CALL_OUTCOME.REFUSED,
        response.status,
      );
      // NOTE: a refusal of a call made before a new choice or a retry is
      // still rerun on the engine server, but the session stays local
      if (this.engine === engine && this.generation === generation) {
        this.leaveLocalMode(engine);
      }
      return undefined;
    }
    this.logCall(
      engine,
      route,
      startTime,
      response.status >= 200 && response.status < 300
        ? LOCAL_ENGINE_CALL_OUTCOME.SUCCEEDED
        : LOCAL_ENGINE_CALL_OUTCOME.FAILED,
      response.status,
    );
    return response;
  }
}
