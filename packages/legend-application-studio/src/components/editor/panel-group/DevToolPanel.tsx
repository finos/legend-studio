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

import { Fragment } from 'react';
import { observer } from 'mobx-react-lite';
import {
  PanelFormBooleanField,
  Panel,
  PanelFormTextField,
  PanelForm,
  PanelFormSection,
  CloudDownloadIcon,
  CustomSelectorInput,
  PanelFormListItems,
  ServerIcon,
  clsx,
} from '@finos/legend-art';
import {
  ContentType,
  downloadFileUsingDataURI,
  getContentTypeFileExtension,
  isValidUrl,
} from '@finos/legend-shared';
import { useEditorStore } from '../EditorStoreProvider.js';
import { LEGEND_STUDIO_SETTING_KEY } from '../../../__lib__/LegendStudioSetting.js';
import { PARSER_SECTION_MARKER, PURE_PARSER } from '@finos/legend-graph';
import { ProjectDependencyCoordinates } from '@finos/legend-server-depot';
import type { LegendStudioLocalEngineRouter } from '../../../stores/local-engine/LegendStudioLocalEngineRouter.js';

/**
 * The backend servers Studio uses, and the way to the backend servers dialog,
 * which overrides them for the whole application from the next reload
 */
const DevToolBackendServers = observer(() => {
  const editorStore = useEditorStore();
  const backendOverrideService =
    editorStore.applicationStore.backendOverrideService;
  if (!backendOverrideService.isEnabled) {
    return null;
  }
  return (
    <PanelFormListItems
      title="Backend Servers"
      prompt="Servers used by the whole application; changing them reloads it"
    >
      {backendOverrideService.entries.map((entry) => (
        <div
          key={entry.entry.key}
          className="developer-tools__backend-server"
          data-testid={`dev-tool-backend-server-${entry.entry.key}`}
        >
          <div className="developer-tools__backend-server__label">
            {entry.entry.label}
          </div>
          <div
            className={clsx('developer-tools__backend-server__url', {
              'developer-tools__backend-server__url--overridden':
                entry.override,
            })}
            title={
              entry.override
                ? `Overridden; configured: ${entry.configuredUrl}`
                : undefined
            }
          >
            {entry.url}
            {entry.override && ' (overridden)'}
          </div>
        </div>
      ))}
      <div className="developer-tools__actions">
        <button
          className="btn btn--dark developer-tools__action-btn"
          onClick={() => backendOverrideService.open()}
          title="Override the backend servers this application uses"
        >
          <ServerIcon />
          Change Backend Servers...
        </button>
      </div>
    </PanelFormListItems>
  );
});

/**
 * The choice that turns local mode off, beside the engines
 */
const LOCAL_ENGINE_OFF = '';

type LocalEngineOption = { label: string; value: string };

/**
 * Local mode, where the deployment turns it on: with one local engine, a
 * switch that turns it off in this browser; with several, the choice of the
 * engine too. The chosen engine's own settings follow.
 */
const DevToolLocalEngine = observer(
  (props: { router: LegendStudioLocalEngineRouter }) => {
    const { router } = props;
    const editorStore = useEditorStore();
    const engine = router.engine;
    const isOn = !router.isTurnedOffInThisBrowser;
    const answers = `${engine.label} answers ${Array.from(router.routes).join(
      ', ',
    )}${
      router.hasLeftLocalMode
        ? '; this session uses the engine server after it refused a call'
        : ''
    }`;
    const settings =
      isOn && engine.renderDevToolSettings ? (
        // NOTE: keyed by engine, so that another engine's settings start afresh
        <Fragment key={engine.key}>
          {engine.renderDevToolSettings({
            retry: (): void => router.retry(),
          })}
        </Fragment>
      ) : null;

    if (router.engines.length === 1) {
      return (
        <>
          <PanelFormBooleanField
            name="Local engine: off for this browser"
            prompt={`${answers}. Turn it off to send these calls to the engine server in this browser`}
            value={router.isTurnedOffInThisBrowser}
            isReadOnly={false}
            update={(): void =>
              router.setTurnedOffInThisBrowser(!router.isTurnedOffInThisBrowser)
            }
          />
          {settings}
        </>
      );
    }
    const options: LocalEngineOption[] = [
      ...router.engines.map((candidate) => ({
        label: candidate.label,
        value: candidate.key,
      })),
      { label: 'Off: engine server', value: LOCAL_ENGINE_OFF },
    ];
    const chooseEngine = (option: LocalEngineOption | null): void => {
      if (option?.value === LOCAL_ENGINE_OFF) {
        router.setTurnedOffInThisBrowser(true);
      } else if (option) {
        router.setEngine(option.value);
      }
    };
    return (
      <>
        <PanelFormSection>
          <div className="panel__content__form__section__header__label">
            Local engine
          </div>
          <div className="panel__content__form__section__header__prompt">
            {isOn
              ? answers
              : 'Local mode is off: the engine server answers every call'}
            . The choice is kept in this browser
          </div>
          <CustomSelectorInput
            aria-label="Local engine"
            options={options}
            value={options.find(
              (option) =>
                option.value === (isOn ? engine.key : LOCAL_ENGINE_OFF),
            )}
            onChange={chooseEngine}
            isClearable={false}
            darkMode={
              !editorStore.applicationStore.layoutService
                .TEMPORARY__isLightColorThemeEnabled
            }
          />
        </PanelFormSection>
        {settings}
      </>
    );
  },
);

export const DevToolPanel = observer(() => {
  const editorStore = useEditorStore();
  // Engine
  const engineConfig =
    editorStore.graphManagerState.graphManager.TEMPORARY__getEngineConfig();
  const toggleEngineClientRequestPayloadCompression = (): void =>
    engineConfig.setUseClientRequestPayloadCompression(
      !engineConfig.useClientRequestPayloadCompression,
    );
  const toggleEngineClientRequestPayloadDebugging = (): void =>
    engineConfig.setEnableDebuggingPayload(
      !engineConfig.enableDebuggingPayload,
    );
  const toggleEngineClientDataURLEncoding = (): void =>
    engineConfig.setUseBase64ForAdhocConnectionDataUrls(
      !engineConfig.useBase64ForAdhocConnectionDataUrls,
    );

  // NOTE: shown only where the deployment turns local mode on: it can turn it
  // off in this browser, or choose another engine, never turn it on
  const localEngineRouter = editorStore.localEngineRouter;

  const toggleSetUseDevClientProtocol = (): void =>
    engineConfig.setUseDevClientProtocol(!engineConfig.useDevClientProtocol);

  // Graph Manager
  const toggleStrictMode = (): void => {
    editorStore.graphState.setEnableStrictMode(
      !editorStore.graphState.enableStrictMode,
    );
    editorStore.applicationStore.settingService.persistValue(
      LEGEND_STUDIO_SETTING_KEY.EDITOR_STRICT_MODE,
      editorStore.graphState.enableStrictMode,
    );
  };
  const toggleArtifactGeneration = (): void => {
    editorStore.graphState.graphGenerationState.setEnableArtifactGeneration(
      !editorStore.graphState.graphGenerationState.enableArtifactGeneration,
    );
  };

  const downloadProjectGrammar = async (
    withDependency: boolean,
  ): Promise<void> => {
    const graphManager = editorStore.graphManagerState.graphManager;
    const graphGrammar = await graphManager.graphToPureCode(
      editorStore.graphManagerState.graph,
      { pretty: true },
    );
    let dependencyGrammar: string | undefined;
    if (withDependency) {
      // Fetch the dependency graph directly from Depot as a
      // `V1_PureModelContextData` payload and hand it straight to the engine
      // grammar transform. This skips building a `PureModel` for dependencies
      // and collapses the whole dependency graph into a single engine call.
      const projectDependencies =
        editorStore.projectConfigurationEditorState.currentProjectConfiguration
          .projectDependencies;
      if (projectDependencies.length) {
        const dependencyCoordinates =
          await editorStore.graphState.buildProjectDependencyCoordinates(
            projectDependencies,
          );
        const dependencyProtocolGraph =
          await editorStore.depotServerClient.collectDependencyEntitiesAsPureModelContextData(
            dependencyCoordinates.map((e) =>
              ProjectDependencyCoordinates.serialization.toJson(e),
            ),
            true,
            true,
          );
        dependencyGrammar = await graphManager.protocolToPureCode(
          dependencyProtocolGraph,
          { pretty: true },
        );
      }
    }
    const fullGrammar =
      dependencyGrammar === undefined
        ? graphGrammar
        : `${graphGrammar}\n${PARSER_SECTION_MARKER}${PURE_PARSER.PURE}\n// ------------------------------------------------------------\n// Dependency grammar starts here\n// ------------------------------------------------------------\n${dependencyGrammar}`;
    const fileName = `grammar.${getContentTypeFileExtension(
      ContentType.TEXT_PLAIN,
    )}`;
    downloadFileUsingDataURI(fileName, fullGrammar, ContentType.TEXT_PLAIN);
  };

  return (
    <Panel>
      <PanelForm>
        <DevToolBackendServers />
        <PanelFormBooleanField
          name="Engine client request payload compression"
          prompt="Specifies if request payload should be compressed"
          value={engineConfig.useClientRequestPayloadCompression}
          isReadOnly={false}
          update={toggleEngineClientRequestPayloadCompression}
        />
        <PanelFormBooleanField
          name="Engine client request payload debug"
          prompt="Specifies if request payload should be downloaded for debugging purpose"
          value={engineConfig.enableDebuggingPayload}
          isReadOnly={false}
          update={toggleEngineClientRequestPayloadDebugging}
        />
        <PanelFormTextField
          name="Engine client base URL"
          prompt="Used by this editor until the next reload; to change it for the whole application, change the backend servers"
          value={engineConfig.baseUrl ?? ''}
          isReadOnly={false}
          update={(value: string | undefined): void =>
            engineConfig.setBaseUrl(value === '' ? undefined : value)
          }
          errorMessage={
            !isValidUrl(engineConfig.baseUrl ?? '') ? 'Invalid URL' : ''
          }
        />
        {localEngineRouter && <DevToolLocalEngine router={localEngineRouter} />}
        <PanelFormBooleanField
          name="Use Dev client protocol version"
          prompt="Specifies if development client protocol (v_X_X_X) version should be used for execution"
          value={engineConfig.useDevClientProtocol}
          isReadOnly={false}
          update={toggleSetUseDevClientProtocol}
        />
        {Boolean(
          editorStore.applicationStore.config.options
            .TEMPORARY__serviceRegistrationConfig.length,
        ) && (
          <PanelFormTextField
            name="Engine client service registration base URL"
            value={engineConfig.baseUrlForServiceRegistration ?? ''}
            isReadOnly={false}
            update={(value: string | undefined): void =>
              engineConfig.setBaseUrlForServiceRegistration(
                value === '' ? undefined : value,
              )
            }
            errorMessage={
              Boolean(engineConfig.baseUrlForServiceRegistration) &&
              !isValidUrl(engineConfig.baseUrlForServiceRegistration ?? '')
                ? 'Invalid URL'
                : ''
            }
          />
        )}
        <PanelFormBooleanField
          name="Engine execution runner"
          prompt="Use Base64 encoding for adhoc connection data URLs"
          value={engineConfig.useBase64ForAdhocConnectionDataUrls}
          isReadOnly={false}
          update={toggleEngineClientDataURLEncoding}
        />
        <PanelFormBooleanField
          name="Graph builder strict mode"
          prompt="Use strict-mode when building the graph (some warnings will be treated as errors)"
          value={editorStore.graphState.enableStrictMode}
          isReadOnly={false}
          update={toggleStrictMode}
        />
        <PanelFormBooleanField
          name="Generate Artifact Generations"
          prompt="Include generation of artifact extensions during generation action (F10)"
          value={
            editorStore.graphState.graphGenerationState.enableArtifactGeneration
          }
          isReadOnly={false}
          update={toggleArtifactGeneration}
        />
        <PanelFormListItems title="Download Project Grammar">
          <div className="developer-tools__actions">
            <button
              className="btn btn--dark developer-tools__action-btn"
              onClick={() => {
                downloadProjectGrammar(false).catch(
                  editorStore.applicationStore.alertUnhandledError,
                );
              }}
              title="Download the project's grammar, without its dependencies"
            >
              <CloudDownloadIcon />
              Download Without Dependencies
            </button>
            <button
              className="btn btn--dark developer-tools__action-btn"
              onClick={() => {
                downloadProjectGrammar(true).catch(
                  editorStore.applicationStore.alertUnhandledError,
                );
              }}
              title="Download the project's grammar, with its dependencies"
            >
              <CloudDownloadIcon />
              Download With Dependencies
            </button>
          </div>
        </PanelFormListItems>
      </PanelForm>
    </Panel>
  );
});
