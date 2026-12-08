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
  TracerService,
  LogService,
  LogEvent,
  uuid,
  ActionState,
  assertErrorThrown,
  IllegalStateError,
  type Writable,
  isNonNullable,
  AbstractServerClient,
} from '@finos/legend-shared';
import { APPLICATION_EVENT } from '../__lib__/LegendApplicationEvent.js';
import type { LegendApplicationConfig } from '../application/LegendApplicationConfig.js';
import type { LegendApplicationPluginManager } from '../application/LegendApplicationPluginManager.js';
import { DocumentationService } from './DocumentationService.js';
import { AssistantService } from './AssistantService.js';
import { EventService } from './event/EventService.js';
import { ApplicationNavigationContextService } from './ApplicationNavigationContextService.js';
import type { LegendApplicationPlugin } from './LegendApplicationPlugin.js';
import { CommandService } from './CommandService.js';
import { KeyboardShortcutsService } from './KeyboardShortcutsService.js';
import { TerminalService } from './TerminalService.js';
import { AlertService } from './AlertService.js';
import { NotificationService } from './NotificationService.js';
import { IdentityService } from './IdentityService.js';
import { StorageService } from './storage/StorageService.js';
import { TelemetryService } from './TelemetryService.js';
import { TimeService } from './TimeService.js';
import { LayoutService } from './LayoutService.js';
import { ClipboardService } from './ClipboardService.js';
import { NavigationService } from './navigation/NavigationService.js';
import { SettingService } from './SettingService.js';
import { DefaultNavigator } from './navigation/DefaultNavigator.js';
import type { ApplicationPlatform } from './platform/ApplicationPlatform.js';
import { UserDataService } from './UserDataService.js';
import { ReleaseNotesService } from './ReleaseNotesService.js';
import { BackendOverrideService } from './BackendOverrideService.js';

export type GenericLegendApplicationStore = ApplicationStore<
  LegendApplicationConfig,
  LegendApplicationPluginManager<LegendApplicationPlugin>
>;

export abstract class ApplicationExtensionState {
  /**
   * This helps to better type-check for this empty abtract type
   * See https://github.com/finos/legend-studio/blob/master/docs/technical/typescript-usage.md#understand-typescript-structual-type-system
   */
  private readonly _$nominalTypeBrand!: 'ApplicationExtensionState';

  abstract get INTERNAL__identifierKey(): string;
}

const LEGEND_ACCESS_TOKEN_COOKIE_NAME = 'legend-access-token';

export class ApplicationStore<
  T extends LegendApplicationConfig,
  V extends LegendApplicationPluginManager<LegendApplicationPlugin>,
> {
  readonly uuid = uuid();
  accessToken: string | undefined = undefined;
  /**
   * Flag-driven switch for server clients to authenticate via an OAuth
   * Bearer token (`getAccessToken()`) instead of the default session cookie.
   * Driven entirely by `LegendApplicationConfig.enableTokenClient` — config
   * is the source of truth, read directly from the shared base config class
   * in the constructor below, uniformly across every app. Not a
   * user-facing runtime toggle; `setEnableTokenClient()` exists mainly for
   * tests.
   */
  enableTokenClient: boolean;

  /**
   * This is a mechanism to have the store holds references to extension states
   * so that we can refer back to these states when needed or do cross-extensions
   * operations
   */
  readonly extensionStates: ApplicationExtensionState[] = [];

  readonly config: T;
  readonly pluginManager: V;
  readonly initState = ActionState.create();
  readonly platform?: ApplicationPlatform | undefined;

  // core
  readonly timeService: TimeService;
  readonly logService: LogService;
  readonly storageService: StorageService;
  readonly userDataService: UserDataService;
  readonly settingService: SettingService;
  readonly backendOverrideService: BackendOverrideService;
  readonly alertService: AlertService;
  readonly notificationService: NotificationService;

  readonly identityService: IdentityService;
  readonly commandService: CommandService;
  readonly keyboardShortcutsService: KeyboardShortcutsService;
  readonly layoutService: LayoutService;
  readonly clipboardService: ClipboardService;
  readonly terminalService: TerminalService;
  readonly navigationService: NavigationService;
  readonly navigationContextService: ApplicationNavigationContextService;

  // support
  readonly documentationService: DocumentationService;
  readonly assistantService: AssistantService;

  // release
  readonly releaseNotesService: ReleaseNotesService;

  // event
  readonly eventService: EventService;
  readonly telemetryService: TelemetryService;
  readonly tracerService: TracerService;

  constructor(config: T, pluginManager: V) {
    this.config = config;
    this.pluginManager = pluginManager;
    this.enableTokenClient = config.enableTokenClient;
    // registered once here rather than duplicated in every app's base store -
    // see AbstractServerClient.setDefaultAuthenticationTokenProvider
    AbstractServerClient.setDefaultAuthenticationTokenProvider(
      this.resolveRequestToken,
    );

    this.timeService = new TimeService();
    // NOTE: set the logger first so other loading could use the configured logger
    this.logService = new LogService();
    this.logService.registerPlugins(pluginManager.getLoggerPlugins());
    this.storageService = new StorageService(this);
    this.settingService = new SettingService(this);
    this.userDataService = new UserDataService(this);
    this.backendOverrideService = new BackendOverrideService(this);
    this.alertService = new AlertService(this);
    this.notificationService = new NotificationService();

    this.identityService = new IdentityService(this);
    this.layoutService = new LayoutService(this);
    this.clipboardService = new ClipboardService(this);
    this.terminalService = new TerminalService(this);
    this.commandService = new CommandService(this);
    this.keyboardShortcutsService = new KeyboardShortcutsService(this);

    this.navigationService = new NavigationService(new DefaultNavigator());
    this.navigationContextService = new ApplicationNavigationContextService(
      this,
    );

    this.documentationService = new DocumentationService(this);
    this.assistantService = new AssistantService(this);
    this.releaseNotesService = new ReleaseNotesService(this);

    this.eventService = new EventService();
    this.eventService.registerEventNotifierPlugins(
      pluginManager.getEventNotifierPlugins(),
    );
    this.telemetryService = new TelemetryService(this);
    this.telemetryService.registerPlugins(
      pluginManager.getTelemetryServicePlugins(),
    );
    this.telemetryService.setup();
    this.tracerService = new TracerService();
    this.tracerService.registerPlugins(pluginManager.getTracerServicePlugins());

    // extensions
    this.extensionStates = this.pluginManager
      .getApplicationPlugins()
      .flatMap(
        (plugin) => plugin.getExtraApplicationExtensionStateBuilders?.() ?? [],
      )
      .map((creator) => creator(this))
      .filter(isNonNullable);
  }

  async initialize(platform: ApplicationPlatform): Promise<void> {
    if (!this.initState.isInInitialState) {
      // eslint-disable-next-line no-process-env
      if (process.env.NODE_ENV === 'production') {
        this.notificationService.notifyIllegalState(
          'Application store is re-initialized',
        );
      } else {
        this.logService.debug(
          LogEvent.create(APPLICATION_EVENT.DEBUG),
          'Application store is re-initialized',
        );
      }
      return;
    }
    this.initState.inProgress();

    try {
      if (this.platform) {
        throw new IllegalStateError(`Platform is already configured`);
      }
      (this as Writable<ApplicationStore<T, V>>).platform = platform;
      (this as Writable<ApplicationStore<T, V>>).navigationService =
        new NavigationService(platform.getNavigator());

      await platform.initialize();

      this.initState.pass();
    } catch (error) {
      assertErrorThrown(error);
      this.notificationService.notifyError(error);
      this.logService.error(
        LogEvent.create(APPLICATION_EVENT.APPLICATION_LOAD__FAILURE),
        'Failed to load Legend application',
      );
      this.initState.fail();
    }
  }

  /**
   * When we call store/state functions from the component, we should handle error thrown at these functions instead
   * of throwing them to the UI. This enforces that by throwing `IllegalStateError`
   */
  alertUnhandledError = (error: Error): void => {
    this.logUnhandledError(error);
    this.notificationService.notifyIllegalState(error.message);
  };

  logUnhandledError = (error: Error): void => {
    this.logService.error(
      LogEvent.create(APPLICATION_EVENT.ILLEGAL_APPLICATION_STATE_OCCURRED),
      'Encountered unhandled error in component tree',
      error,
    );
  };

  /**
   * Stores the OIDC access token in memory and syncs it to a browser cookie
   * (`legend-access-token`) so that HTTP clients using `credentials: 'include'`
   * automatically send it with every request.
   *
   * A token whose `maxAge` has already run out (e.g. an expired user restored
   * from storage before the app signs in again) is treated as no token: the
   * cookie is expired rather than written without `max-age`, which would make
   * it a session cookie that keeps sending the dead token after this tab is gone.
   */
  setAccessToken(token: string | undefined, maxAge?: number): void {
    this.accessToken = maxAge === undefined || maxAge > 0 ? token : undefined;
    this._syncAccessTokenCookie(maxAge);
  }

  getAccessToken(): string | undefined {
    return this.accessToken;
  }

  setEnableTokenClient(value: boolean): void {
    this.enableTokenClient = value;
  }

  /**
   * Returns the token to use for the current request, or `undefined` when
   * `enableTokenClient` is off (i.e. the caller should fall back to
   * cookie-based session auth).
   */
  resolveRequestToken = (): string | undefined =>
    this.enableTokenClient ? this.getAccessToken() : undefined;

  private _syncAccessTokenCookie(maxAge?: number): void {
    const domainAttr = this.config.legendCookieDomain
      ? `; Domain=${this.config.legendCookieDomain}`
      : '';
    if (this.accessToken) {
      let cookie = `${LEGEND_ACCESS_TOKEN_COOKIE_NAME}=${encodeURIComponent(this.accessToken)}; path=/${domainAttr}; Secure; SameSite=Strict`;
      if (maxAge !== undefined && maxAge > 0) {
        cookie += `; max-age=${Math.floor(maxAge)}`;
      }
      document.cookie = cookie;
    } else {
      // expire the cookie
      document.cookie = `${LEGEND_ACCESS_TOKEN_COOKIE_NAME}=; path=/${domainAttr}; Secure; SameSite=Strict; max-age=0`;
    }
  }

  /**
   * Guarantee that the action being used by the component does not throw unhandled errors
   */
  guardUnhandledError =
    (actionFn: () => Promise<void>): (() => void) =>
    (): void => {
      actionFn().catch(this.alertUnhandledError);
    };
}
