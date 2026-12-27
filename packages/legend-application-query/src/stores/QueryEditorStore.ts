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
  action,
  computed,
  flow,
  flowResult,
  makeObservable,
  observable,
  override,
} from 'mobx';
import {
  type GeneratorFn,
  type PlainObject,
  LogEvent,
  assertErrorThrown,
  uuid,
  assertType,
  guaranteeNonNullable,
  ActionState,
  StopWatch,
  guaranteeType,
  quantifyList,
  assertNonNullable,
  returnUndefOnError,
  UnsupportedOperationError,
  filterByType,
  buildTelemetryErrorFields,
} from '@finos/legend-shared';
import {
  type LightQuery,
  type RawLambda,
  type Runtime,
  type Service,
  type QueryGridConfig,
  type ValueSpecification,
  type GraphInitializationReport,
  PackageableRuntime,
  createPath,
  type QueryInfo,
  GraphManagerState,
  Query,
  PureExecution,
  PackageableElementExplicitReference,
  RuntimePointer,
  GRAPH_MANAGER_EVENT,
  extractElementNameFromPath,
  Mapping,
  createGraphBuilderReport,
  LegendSDLC,
  QuerySearchSpecification,
  toLightQuery,
  QueryParameterValue,
  reportGraphAnalytics,
  cloneQueryStereotype,
  cloneQueryTaggedValue,
  QueryProjectCoordinates,
  CORE_PURE_PATH,
  INTERNAL_ELEMENT_PATH,
  isValidFullPath,
  QUERY_PROFILE_PATH,
  QueryDataSpaceExecutionContextInfo,
  QueryExplicitExecutionContextInfo,
  QueryDataProductModelAccessExecutionContextInfo,
  QueryDataProductLakehouseExecutionContextInfo,
  QueryIngestExecutionContextInfo,
  ModelAccessPointGroup,
  type DataProduct,
  IngestDefinition,
  LakehouseRuntime,
  V1_DATA_PRODUCT_ELEMENT_PROTOCOL_TYPE,
  V1_DataProductArtifact,
  V1_ModelAccessPointGroupInfo,
  DataProductAccessType,
  type DataProductAnalysisQueryResult,
  LakehouseAccessPoint,
  type Accessor,
} from '@finos/legend-graph';
import {
  generateExistingQueryEditorRoute,
  generateMappingQueryCreatorRoute,
  generateServiceQueryCreatorRoute,
} from '../__lib__/LegendQueryNavigation.js';
import { LEGEND_QUERY_APP_EVENT } from '../__lib__/LegendQueryEvent.js';
import {
  type Entity,
  type ProjectGAVCoordinates,
  type EntitiesWithOrigin,
  type DepotEntityWithOrigin,
  parseGACoordinates,
  StoredFileGeneration,
} from '@finos/legend-storage';
import {
  type DepotServerClient,
  resolveVersion,
  StoreProjectData,
  LATEST_VERSION_ALIAS,
  VersionedProjectData,
  retrieveProjectEntitiesWithClassifier,
  isSnapshotVersion,
  SNAPSHOT_VERSION_ALIAS,
} from '@finos/legend-server-depot';
import {
  ActionAlertActionType,
  ActionAlertType,
  DEFAULT_TAB_SIZE,
  DEFAULT_TYPEAHEAD_SEARCH_MINIMUM_SEARCH_LENGTH,
} from '@finos/legend-application';
import type { LegendQueryPluginManager } from '../application/LegendQueryPluginManager.js';
import { LegendQueryEventHelper } from '../__lib__/LegendQueryEventHelper.js';
import type { LegendQueryApplicationStore } from './LegendQueryBaseStore.js';
import {
  type QueryBuilderState,
  type ServiceExecutionContext,
  type QueryBuilderDiffViewState,
  ClassQueryBuilderState,
  MappingQueryBuilderState,
  ServiceQueryBuilderState,
  QueryLoaderState,
  QueryBuilderDataBrowserWorkflow,
  QueryBuilderActionConfig,
  QUERY_LOADER_DEFAULT_QUERY_SEARCH_LIMIT,
  ModelAccessPointDataProductExecutionState,
  LakehouseDataProductExecutionState,
  resolveDataProductAccessor,
  QUERY_BUILDER_OPENED_FROM,
} from '@finos/legend-query-builder';
import { LegendQueryUserDataHelper } from '../__lib__/LegendQueryUserDataHelper.js';
import {
  buildQueryAttributeAliasEnrichmentFailureData,
  buildQueryCreateFailureData,
  buildQueryIdentity,
  buildQueryLifecycleFailureData,
  buildQueryLoaderLifecycleTelemetryHandlers,
} from '../__lib__/LegendQueryLifecycleTelemetry.js';
import {
  LegendQueryTelemetryHelper,
  type InitializeTelemetrySource,
} from '../__lib__/LegendQueryTelemetryHelper.js';
import {
  type LegendQueryDataProductSampleSourceInfo,
  type LegendQueryDataProductSourceInfo,
  type LegendQueryDataSpaceSourceInfo,
  type LegendQueryIngestSourceInfo,
  type LegendQueryMappingSourceInfo,
  type LegendQueryServiceSourceInfo,
  type LegendQuerySourceInfo,
  LegendQuerySourceType,
} from '../__lib__/LegendQuerySourceInfo.js';
import { type ResolvedDataSpaceEntityWithOrigin } from '@finos/legend-extension-dsl-data-space/application';
import {
  type DataSpace,
  type DataSpaceExecutionContext,
  type DataSpaceAnalysisResult,
  DSL_DataSpace_getGraphManagerExtension,
  getOwnDataSpace,
  QUERY_PROFILE_TAG_DATA_SPACE,
  resolveExecutionContextMapping,
  retrieveAnalyticsResultCache,
  retrieveDataspaceArtifactsCache,
} from '@finos/legend-extension-dsl-data-space/graph';
import { generateDataSpaceQueryCreatorRoute } from '../__lib__/DSL_DataSpace_LegendQueryNavigation.js';
import { hasDataSpaceInfoBeenVisited } from '../__lib__/LegendQueryUserDataSpaceHelper.js';
import { LegendQueryDataSpaceQueryBuilderState } from './data-space/query-builder/LegendQueryDataSpaceQueryBuilderState.js';
import { LegendQueryDataProductQueryBuilderState } from './data-product/query-builder/LegendQueryDataProductQueryBuilderState.js';
import { IngestLegendQueryBuilderState } from './ingest/IngestLegendQueryBuilderState.js';
import {
  fetchIngestEntitiesByClassifier,
  swapIngestInGraph,
} from './ingest/IngestQueryGraphHelper.js';
import { DataProductSelectorState } from './data-space/DataProductSelectorState.js';
import {
  decorateEnvWithRealm,
  LakehouseContractServerClient,
  LakehouseEnvironmentType,
} from '@finos/legend-server-lakehouse';
import {
  buildQueryParamsFromParameterValues,
  processQueryParameters,
} from '../components/utils/QueryParameterUtils.js';

export interface QueryPersistConfiguration {
  defaultName?: string | undefined;
  allowUpdate?: boolean | undefined;
  onQueryUpdate?: ((query: Query) => void) | undefined;
  decorator: ((query: Query) => void) | undefined;
}

export class QueryCreatorState {
  readonly editorStore: QueryEditorStore;
  readonly createQueryState = ActionState.create();
  queryName: string;
  queryDescription: string | undefined;
  showCreateModal = false;
  originalQuery: Query | undefined;

  constructor(editorStore: QueryEditorStore, queryName: string | undefined) {
    makeObservable(this, {
      queryName: observable,
      queryDescription: observable,
      showCreateModal: observable,
      createQueryState: observable,
      originalQuery: observable,
      open: action,
      setQueryName: action,
      close: action,
      createQuery: flow,
    });
    this.editorStore = editorStore;
    this.queryName = queryName ?? '';
  }

  setQueryName(val: string): void {
    this.queryName = val;
  }

  setQueryDescription(val: string | undefined): void {
    this.queryDescription = val;
  }

  open(originalQuery?: Query | undefined): void {
    this.showCreateModal = true;
    this.originalQuery = originalQuery;
  }

  close(): void {
    this.showCreateModal = false;
    this.originalQuery = undefined;
    this.editorStore.setExistingQueryName(undefined);
  }

  *createQuery(): GeneratorFn<void> {
    try {
      const queryBuilderState = guaranteeNonNullable(
        this.editorStore.queryBuilderState,
        'Query builder state required to build query to edit',
      );
      this.createQueryState.inProgress();
      const rawLambda = queryBuilderState.buildQueryForPersistence();
      const config = this.editorStore.getPersistConfiguration(rawLambda, {
        update: true,
      });
      const query = (yield this.editorStore.buildQueryForPersistence(
        new Query(),
        rawLambda,
        queryBuilderState.getCurrentParameterValues(),
        config,
        queryBuilderState.getGridConfig(),
      )) as Query;
      query.name = this.queryName;
      query.description = this.queryDescription;
      query.id = uuid();
      query.originalVersionId =
        query.versionId === LATEST_VERSION_ALIAS
          ? VersionedProjectData.serialization.fromJson(
              (yield this.editorStore.depotServerClient.getLatestVersion(
                query.groupId,
                query.artifactId,
              )) as PlainObject<VersionedProjectData>,
            ).versionId
          : query.versionId;
      if (this.originalQuery) {
        query.stereotypes =
          this.originalQuery.stereotypes?.map(cloneQueryStereotype);
        query.taggedValues = this.originalQuery.taggedValues?.map(
          cloneQueryTaggedValue,
        );
      }
      const newQuery =
        (yield this.editorStore.graphManagerState.graphManager.createQuery(
          query,
          this.editorStore.graphManagerState.graph,
        )) as Query;
      this.editorStore.applicationStore.notificationService.notifySuccess(
        `Successfully created query!`,
      );
      this.editorStore.enrichQueryAttributeAliases(newQuery);
      LegendQueryEventHelper.notify_QueryCreateSucceeded(
        this.editorStore.applicationStore.eventService,
        { queryId: newQuery.id },
      );

      LegendQueryTelemetryHelper.logEvent_CreateQuerySucceeded(
        this.editorStore.applicationStore.telemetryService,
        {
          ...buildQueryIdentity(query),
          ...queryBuilderState.getExtraTelemetryMetadata(),
        },
      );
      queryBuilderState.changeDetectionState.initialize(rawLambda);
      // turn off change detection at this point
      // TODO: to make performance better, refrain from refreshing like this
      this.editorStore.applicationStore.navigationService.navigator.goToLocation(
        generateExistingQueryEditorRoute(newQuery.id),
      );
      this.createQueryState.complete();
    } catch (error) {
      assertErrorThrown(error);
      this.editorStore.applicationStore.logService.error(
        LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
        error,
      );
      this.editorStore.applicationStore.notificationService.notifyError(error);
      LegendQueryTelemetryHelper.logEvent_CreateQueryFailed(
        this.editorStore.applicationStore.telemetryService,
        buildQueryCreateFailureData(this.queryName, error),
      );
    } finally {
      this.createQueryState.reset();
    }
  }
}

export class LegendQueryLakehouseState {
  readonly contractServerClient: LakehouseContractServerClient;

  constructor(contractServerClient: LakehouseContractServerClient) {
    this.contractServerClient = contractServerClient;
  }
}

export abstract class QueryEditorStore {
  readonly applicationStore: LegendQueryApplicationStore;
  readonly depotServerClient: DepotServerClient;
  readonly pluginManager: LegendQueryPluginManager;
  readonly graphManagerState: GraphManagerState;
  readonly queryLoaderState: QueryLoaderState;
  readonly lakehouseState?: LegendQueryLakehouseState | undefined;

  readonly initState = ActionState.create();

  queryBuilderState?: QueryBuilderState | undefined;
  queryCreatorState: QueryCreatorState;
  existingQueryName: string | undefined;
  showRegisterServiceModal = false;
  showAppInfo = false;
  showDataspaceInfo = false;
  showDataProductInfo = false;
  showIngestInfo = false;
  enableMinialGraphForDataSpaceLoadingPerformance = true;

  constructor(
    applicationStore: LegendQueryApplicationStore,
    depotServerClient: DepotServerClient,
  ) {
    makeObservable(this, {
      queryCreatorState: observable,
      queryLoaderState: observable,
      existingQueryName: observable,
      showRegisterServiceModal: observable,
      showAppInfo: observable,
      showDataspaceInfo: observable,
      showDataProductInfo: observable,
      showIngestInfo: observable,
      queryBuilderState: observable,
      enableMinialGraphForDataSpaceLoadingPerformance: observable,
      isPerformingBlockingAction: computed,
      setExistingQueryName: action,
      setShowRegisterServiceModal: action,
      setShowAppInfo: action,
      setShowDataspaceInfo: action,
      setShowDataProductInfo: action,
      setShowIngestInfo: action,
      setEnableMinialGraphForDataSpaceLoadingPerformance: action,
      initialize: flow,
      buildGraph: flow,
      buildFullGraph: flow,
      searchExistingQueryName: flow,
    });

    this.applicationStore = applicationStore;
    this.depotServerClient = depotServerClient;
    this.pluginManager = applicationStore.pluginManager;
    this.graphManagerState = new GraphManagerState(
      applicationStore.pluginManager,
      applicationStore.logService,
    );

    // lakehouse
    if (applicationStore.config.lakehouseContractUrl) {
      const contractServerClient = new LakehouseContractServerClient({
        baseUrl: applicationStore.config.lakehouseContractUrl,
      });
      contractServerClient.setTracerService(applicationStore.tracerService);
      this.lakehouseState = new LegendQueryLakehouseState(contractServerClient);
    }
    this.queryLoaderState = new QueryLoaderState(
      applicationStore,
      this.graphManagerState.graphManager,
      {
        loadQuery: (
          query: LightQuery,
          revisionId?: string | undefined,
        ): void => {
          // carry any active parameter-value overrides across the navigation so
          // a revert/load-revision keeps the values the user currently has set
          const extraQueryParams = buildQueryParamsFromParameterValues(
            this.getPreservedParameterOverrides(),
          );
          this.queryBuilderState?.changeDetectionState.alertUnsavedChanges(
            () => {
              this.queryLoaderState.setQueryLoaderDialogOpen(false);
              applicationStore.navigationService.navigator.goToLocation(
                generateExistingQueryEditorRoute(
                  query.id,
                  revisionId,
                  this.getProjectVersionIdOverride(query),
                  extraQueryParams,
                ),
                { ignoreBlocking: true },
              );
            },
          );
        },
        fetchDefaultQueries: async (): Promise<LightQuery[]> => {
          const recentQueries =
            await this.graphManagerState.graphManager.getQueries(
              LegendQueryUserDataHelper.getRecentlyViewedQueries(
                this.applicationStore.userDataService,
              ),
            );
          if (!recentQueries.length) {
            const searchSpecification = new QuerySearchSpecification();
            searchSpecification.limit = QUERY_LOADER_DEFAULT_QUERY_SEARCH_LIMIT;
            return this.graphManagerState.graphManager.searchQueries(
              this.decorateSearchSpecification(searchSpecification),
            );
          }
          return recentQueries;
        },
        generateDefaultQueriesSummaryText: (queries) =>
          queries.length
            ? `Showing ${quantifyList(
                queries,
                'recently viewed query',
                'recently viewed queries',
              )}`
            : `No recently viewed queries`,
        ...buildQueryLoaderLifecycleTelemetryHandlers(this.applicationStore, {
          onQueryDeleted: (queryId): void =>
            LegendQueryUserDataHelper.removeRecentlyViewedQuery(
              this.applicationStore.userDataService,
              queryId,
            ),
        }),
        handleFetchDefaultQueriesFailure: (): void =>
          LegendQueryUserDataHelper.removeRecentlyViewedQueries(
            this.applicationStore.userDataService,
          ),
      },
    );
    this.queryCreatorState = new QueryCreatorState(this, undefined);
  }

  get isViewProjectActionDisabled(): boolean {
    return false;
  }

  get canPersistToSavedQuery(): boolean {
    return true;
  }

  /**
   * Parameter-value overrides (raw `p:` values, keyed by parameter name) that
   * should be carried across a revert/load-revision navigation so the values
   * the user currently has set are preserved. Only existing-query editors have
   * these; other editor kinds return `undefined`.
   */
  getPreservedParameterOverrides(): Record<string, string> | undefined {
    return undefined;
  }

  /**
   * The project version override (e.g. a dev/snapshot version) the graph is
   * currently being built from, if any, so it can be carried across a
   * revert/load-revision navigation to `targetQuery`. It only applies to the
   * query being edited: a different query may belong to another project, where
   * the override version would not exist. Only existing-query editors have
   * this; other editor kinds return `undefined`.
   */
  getProjectVersionIdOverride(targetQuery: LightQuery): string | undefined {
    return undefined;
  }

  setExistingQueryName(val: string | undefined): void {
    this.existingQueryName = val;
  }

  setShowAppInfo(val: boolean): void {
    this.showAppInfo = val;
  }

  setShowDataspaceInfo(val: boolean): void {
    this.showDataspaceInfo = val;
  }

  setShowDataProductInfo(val: boolean): void {
    this.showDataProductInfo = val;
  }

  setShowIngestInfo(val: boolean): void {
    this.showIngestInfo = val;
  }

  setShowRegisterServiceModal(val: boolean): void {
    this.showRegisterServiceModal = val;
  }

  setEnableMinialGraphForDataSpaceLoadingPerformance(val: boolean): void {
    this.enableMinialGraphForDataSpaceLoadingPerformance = val;
  }

  get isPerformingBlockingAction(): boolean {
    return this.queryCreatorState.createQueryState.isInProgress;
  }

  decorateSearchSpecification(
    val: QuerySearchSpecification,
  ): QuerySearchSpecification {
    return val;
  }

  abstract getProjectInfo(): ProjectGAVCoordinates | undefined;

  getEditorRoute(): string | undefined {
    return undefined;
  }

  /**
   * Set up the editor state before building the graph
   */

  protected async setUpEditorState(): Promise<void> {
    // do nothing
  }

  async buildQueryForPersistence(
    query: Query,
    rawLambda: RawLambda,
    parameters: Map<string, ValueSpecification> | undefined,
    config: QueryPersistConfiguration | undefined,
    gridConfigConfig?: QueryGridConfig,
  ): Promise<Query> {
    try {
      assertNonNullable(
        this.queryBuilderState,
        'Query builder state required to build query to edit',
      );
      if (this.queryBuilderState.requiresMappingForExecution) {
        assertNonNullable(
          this.queryBuilderState.executionContextState.mapping,
          'Query required mapping to update',
        );
      }
      query.executionContext =
        this.queryBuilderState.getQueryExecutionContext();
      query.content =
        await this.graphManagerState.graphManager.lambdaToPureCode(rawLambda);
      config?.decorator?.(query);
      // any error in default parameters we will ignore and only log
      query.defaultParameterValues = undefined;
      try {
        if (parameters?.size) {
          const defaultParameterValues =
            await this.graphManagerState.graphManager.valueSpecificationsToPureCode(
              parameters,
            );
          query.defaultParameterValues = Array.from(
            defaultParameterValues.entries(),
          ).map(([key, val]) => {
            const queryParam = new QueryParameterValue();
            queryParam.name = key;
            queryParam.content = val;
            return queryParam;
          });
        }
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.logService.error(
          LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
          error,
        );
      }
      query.gridConfig = gridConfigConfig ?? undefined;
      return query;
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.error(
        LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
        error,
      );
      this.applicationStore.notificationService.notifyError(error);
      throw error;
    }
  }

  /**
   * Set up the query builder state after building the graph
   */
  protected abstract initializeQueryBuilderState(
    stopWatch?: StopWatch | undefined,
  ): Promise<QueryBuilderState>;

  abstract getPersistConfiguration(
    lambda: RawLambda,
    options?: { update?: boolean | undefined },
  ): QueryPersistConfiguration | undefined;

  *initialize(): GeneratorFn<void> {
    if (
      !this.initState.isInInitialState &&
      this.enableMinialGraphForDataSpaceLoadingPerformance
    ) {
      return;
    }

    const stopWatch = new StopWatch();
    try {
      this.initState.inProgress();

      // TODO: when we genericize the way to initialize an application page
      this.applicationStore.assistantService.setIsHidden(true);

      // initialize the graph manager
      yield this.graphManagerState.graphManager.initialize(
        {
          env: this.applicationStore.config.env,
          tabSize: DEFAULT_TAB_SIZE,
          clientConfig: {
            baseUrl: this.applicationStore.config.engineServerUrl,
            queryBaseUrl: this.applicationStore.config.engineQueryServerUrl,
            queryClientName: this.applicationStore.config.engineQueryClientName,
            enableCompression: true,
            useCookieAuthOnly:
              this.applicationStore.config.engineUseCookieAuthOnly,
          },
        },
        {
          tracerService: this.applicationStore.tracerService,
        },
      );

      yield this.setUpEditorState();
      try {
        yield flowResult(this.buildGraph());
      } catch (error) {
        assertErrorThrown(error);
        this.logBuildGraphFailure(error);
        throw error;
      }
      try {
        this.queryBuilderState = (yield this.initializeQueryBuilderState(
          stopWatch,
        )) as QueryBuilderState;
      } catch (error) {
        assertErrorThrown(error);
        this.logInitializeQueryBuilderStateFailure(error);
        throw error;
      }
      this.queryLoaderState.initialize(this.queryBuilderState);
      this.initState.pass();
      // the canonical "a query builder is loaded" signal, emitted for every
      // route — creator and saved alike. Reported here rather than from each
      // route's own load event so that counting opens does not require a union
      // of differently shaped, half-covering events.
      this.queryBuilderState.logOpened(this.getOpenedFrom(), {
        ...this.getInitializeTelemetrySource(),
        timings:
          this.applicationStore.timeService.finalizeTimingsRecord(stopWatch),
      });
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.error(
        LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
        error,
      );
      this.applicationStore.notificationService.notifyError(error);
      // NOTE: log before handling the failure, which may reset the editor
      // state that the telemetry source is derived from
      this.logInitializeFailureMetrics(stopWatch, error);
      this.onInitializeFailure();
      this.initState.fail();
    }
  }

  onInitializeFailure(): void {
    // Do Nothing
  }

  /**
   * Where the query was started from, used as the source info of the query
   * builder state. Since this is derived from the editor state (e.g. the
   * route) rather than the query builder state, it is also available when
   * the editor fails to initialize.
   */
  getSourceInfo(): LegendQuerySourceInfo | undefined {
    return undefined;
  }

  /**
   * Which surface opened the query builder, reported as `openedFrom` on
   * `query-builder.opened`. Creator routes inherit this; only
   * `ExistingQueryEditorStore` overrides it.
   *
   * Note this names the surface only — what is being queried is already carried
   * by `getSourceInfo()` on the same payload.
   */
  getOpenedFrom(): QUERY_BUILDER_OPENED_FROM {
    return QUERY_BUILDER_OPENED_FROM.QUERY_CREATOR;
  }

  /**
   * Where the query was started from, reported when the query creator is
   * initialized
   */
  getInitializeTelemetrySource(): InitializeTelemetrySource {
    return {
      // spread flat, matching how `sourceInfo` is reported on every other query
      // telemetry event — see `QueryBuilderTelemetryContext`
      ...this.getSourceInfo(),
      restoredFromRecent: false,
    };
  }

  logInitializeFailureMetrics(stopWatch: StopWatch, error: Error): void {
    LegendQueryTelemetryHelper.logEvent_InitializeQueryCreatorFailed(
      this.applicationStore.telemetryService,
      {
        ...this.getInitializeTelemetrySource(),
        ...buildTelemetryErrorFields(error),
        timings:
          this.applicationStore.timeService.finalizeTimingsRecord(stopWatch),
      },
    );
  }

  *searchExistingQueryName(searchText: string): GeneratorFn<void> {
    const isValidSearchString =
      searchText.length >= DEFAULT_TYPEAHEAD_SEARCH_MINIMUM_SEARCH_LENGTH;
    try {
      const searchSpecification = QuerySearchSpecification.createDefault(
        isValidSearchString ? searchText : undefined,
      );
      searchSpecification.showCurrentUserQueriesOnly = true;
      searchSpecification.limit = 1;
      const queries = (yield this.graphManagerState.graphManager.searchQueries(
        searchSpecification,
      )) as LightQuery[];

      if (queries.length > 0 && queries[0]?.name === searchText) {
        this.setExistingQueryName(queries[0]?.name);
      } else {
        this.setExistingQueryName(undefined);
      }
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(error);
    }
  }

  logBuildGraphMetrics(
    graphBuilderReportData: GraphInitializationReport,
  ): void {
    LegendQueryTelemetryHelper.logEvent_GraphInitializationSucceeded(
      this.applicationStore.telemetryService,
      graphBuilderReportData,
    );
  }

  /**
   * Failure counterpart of {@link logBuildGraphMetrics}. Fires when the graph
   * build stage of `initialize()` throws. Base emits with only the error
   * dimensions — {@link ExistingQueryEditorStore} overrides to attach the
   * loaded query's identity, mirroring how its success override attaches
   * identity too.
   */
  logBuildGraphFailure(error: Error): void {
    LegendQueryTelemetryHelper.logEvent_GraphInitializationFailed(
      this.applicationStore.telemetryService,
      buildTelemetryErrorFields(error),
    );
  }

  /**
   * Sends a created/updated query to the exec server, which adds the query's
   * column names as aliases to the semantic context in Unified Search.
   *
   * Fire-and-forget: the call is not awaited, so neither the save nor the page
   * waits on it. A failure is logged and reported as telemetry, and never
   * affects the save.
   */
  enrichQueryAttributeAliases(query: Query): void {
    // NOTE: emitted synchronously, before the call, so the attempt is reported
    // even when the page navigates away right after a query is created
    LegendQueryTelemetryHelper.logEvent_QueryAttributeAliasEnrichmentLaunched(
      this.applicationStore.telemetryService,
      buildQueryIdentity(query),
    );
    this.graphManagerState.graphManager
      .ingestQueryAttributeAlias(
        query,
        resolveVersion(query.originalVersionId ?? query.versionId),
      )
      .then(() =>
        LegendQueryTelemetryHelper.logEvent_QueryAttributeAliasEnrichmentSucceeded(
          this.applicationStore.telemetryService,
          buildQueryIdentity(query),
        ),
      )
      .catch((error) => {
        assertErrorThrown(error);
        this.applicationStore.logService.warn(
          LogEvent.create(
            LEGEND_QUERY_APP_EVENT.QUERY_ATTRIBUTE_ALIAS_ENRICHMENT__FAILURE,
          ),
          'Failed to enrich semantic context with query attribute aliases',
          error,
        );
        LegendQueryTelemetryHelper.logEvent_QueryAttributeAliasEnrichmentFailed(
          this.applicationStore.telemetryService,
          buildQueryAttributeAliasEnrichmentFailureData(query, error),
        );
      });
  }

  /**
   * Failure hook for the query builder state initialization stage of
   * `initialize()`. Default is a no-op: creator routes already report a
   * failure here through `INITIALIZE_QUERY_CREATOR__FAILURE`, so emitting a
   * second event would double-count. {@link ExistingQueryEditorStore}
   * overrides this to emit `VIEW_QUERY__FAILURE`, the counterpart of the
   * `VIEW_QUERY__SUCCESS` its `initializeQueryBuilderState` fires on the
   * happy path.
   */
  logInitializeQueryBuilderStateFailure(_error: Error): void {
    // no-op by default; overrides on saved-query stores emit failure telemetry
  }

  *buildFullGraph(): GeneratorFn<void> {
    const stopWatch = new StopWatch();

    const projectInfo = this.getProjectInfo();

    if (projectInfo) {
      const { groupId, artifactId, versionId } = projectInfo;

      // fetch project data
      const project = StoreProjectData.serialization.fromJson(
        (yield this.depotServerClient.getProject(
          groupId,
          artifactId,
        )) as PlainObject<StoreProjectData>,
      );

      // initialize system
      stopWatch.record();
      yield this.graphManagerState.initializeSystem();
      stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH_SYSTEM__SUCCESS);

      // fetch entities
      stopWatch.record();
      this.initState.setMessage(`Fetching entities...`);
      const entities = (yield this.depotServerClient.getEntities(
        project,
        versionId,
      )) as Entity[];
      this.initState.setMessage(undefined);
      stopWatch.record(GRAPH_MANAGER_EVENT.FETCH_GRAPH_ENTITIES__SUCCESS);

      // fetch and build dependencies
      stopWatch.record();
      const dependencyManager =
        this.graphManagerState.graphManager.createDependencyManager();
      this.graphManagerState.graph.dependencyManager = dependencyManager;
      this.graphManagerState.dependenciesBuildState.setMessage(
        `Fetching dependencies...`,
      );
      const dependencyEntitiesIndex = (yield flowResult(
        this.depotServerClient.getIndexedDependencyEntities(project, versionId),
      )) as Map<string, EntitiesWithOrigin>;
      stopWatch.record(GRAPH_MANAGER_EVENT.FETCH_GRAPH_DEPENDENCIES__SUCCESS);

      const dependency_buildReport = createGraphBuilderReport();
      yield this.graphManagerState.graphManager.buildDependencies(
        this.graphManagerState.coreModel,
        this.graphManagerState.systemModel,
        dependencyManager,
        dependencyEntitiesIndex,
        this.graphManagerState.dependenciesBuildState,
        {},
        dependency_buildReport,
      );
      dependency_buildReport.timings[
        GRAPH_MANAGER_EVENT.FETCH_GRAPH_DEPENDENCIES__SUCCESS
      ] = stopWatch.getRecord(
        GRAPH_MANAGER_EVENT.FETCH_GRAPH_DEPENDENCIES__SUCCESS,
      );

      // build graph
      const graph_buildReport = createGraphBuilderReport();
      yield this.graphManagerState.graphManager.buildGraph(
        this.graphManagerState.graph,
        entities,
        this.graphManagerState.graphBuildState,
        {
          origin: new LegendSDLC(
            groupId,
            artifactId,
            resolveVersion(versionId),
          ),
        },
        graph_buildReport,
      );
      graph_buildReport.timings[
        GRAPH_MANAGER_EVENT.FETCH_GRAPH_ENTITIES__SUCCESS
      ] = stopWatch.getRecord(
        GRAPH_MANAGER_EVENT.FETCH_GRAPH_ENTITIES__SUCCESS,
      );

      // report
      stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS);
      const graphBuilderReportData = {
        timings:
          this.applicationStore.timeService.finalizeTimingsRecord(stopWatch),
        dependencies: dependency_buildReport,
        dependenciesCount:
          this.graphManagerState.graph.dependencyManager.numberOfDependencies,
        graph: graph_buildReport,
        isLightGraphEnabled: false,
      };
      this.logBuildGraphMetrics(graphBuilderReportData);

      this.applicationStore.logService.info(
        LogEvent.create(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS),
        graphBuilderReportData,
      );
    }
  }

  *buildGraph(): GeneratorFn<void> {
    yield flowResult(this.buildFullGraph());
  }

  async buildGraphAndDataspaceAnalyticsResult(
    groupId: string,
    artifactId: string,
    versionId: string,
    executionContext: string | undefined,
    dataSpacePath: string,
    templateQueryId?: string | undefined,
  ): Promise<{
    dataSpaceAnalysisResult: DataSpaceAnalysisResult | undefined;
    isLightGraphEnabled: boolean;
  }> {
    let dataSpaceAnalysisResult;
    let buildFullGraph = false;
    let isLightGraphEnabled = true;
    const supportBuildMinimalGraph =
      this.applicationStore.config.options.TEMPORARY__enableMinimalGraph;
    if (
      this.enableMinialGraphForDataSpaceLoadingPerformance &&
      supportBuildMinimalGraph
    ) {
      try {
        this.initState.setMessage('Fetching data space analysis result...');
        const project = StoreProjectData.serialization.fromJson(
          await this.depotServerClient.getProject(groupId, artifactId),
        );
        const graph_buildReport = createGraphBuilderReport();
        const stopWatch = new StopWatch();
        // initialize system
        stopWatch.record();
        await this.graphManagerState.initializeSystem();
        stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH_SYSTEM__SUCCESS);
        const dependency_buildReport = createGraphBuilderReport();
        dataSpaceAnalysisResult = await DSL_DataSpace_getGraphManagerExtension(
          this.graphManagerState.graphManager,
        ).analyzeDataSpaceCoverage(
          dataSpacePath,
          () =>
            retrieveProjectEntitiesWithClassifier(
              project,
              versionId,
              CORE_PURE_PATH.FUNCTION,
              this.depotServerClient,
            ),
          () =>
            retrieveProjectEntitiesWithClassifier(
              project,
              versionId,
              CORE_PURE_PATH.RUNTIME,
              this.depotServerClient,
            ),
          () =>
            retrieveDataspaceArtifactsCache(
              project,
              versionId,
              dataSpacePath,
              this.depotServerClient,
            ),
          undefined,
          graph_buildReport,
          this.graphManagerState.graph,
          executionContext,
          undefined,
          this.getProjectInfo(),
          templateQueryId,
        );
        const mappingPath = executionContext
          ? dataSpaceAnalysisResult.executionContextsIndex.get(executionContext)
              ?.mapping.path
          : undefined;
        if (mappingPath) {
          const pmcd =
            dataSpaceAnalysisResult.mappingToMappingCoverageResult?.get(
              mappingPath,
            )?.entities;
          if (pmcd) {
            // report
            stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS);
            const graphBuilderReportData = {
              timings:
                this.applicationStore.timeService.finalizeTimingsRecord(
                  stopWatch,
                ),
              dependencies: dependency_buildReport,
              dependenciesCount:
                this.graphManagerState.graph.dependencyManager
                  .numberOfDependencies,
              graph: graph_buildReport,
              isLightGraphEnabled: true,
            };
            this.logBuildGraphMetrics(graphBuilderReportData);
            this.applicationStore.logService.info(
              LogEvent.create(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS),
              graphBuilderReportData,
            );
          } else {
            buildFullGraph = true;
          }
        }
      } catch (error) {
        buildFullGraph = true;
        this.applicationStore.logService.error(
          LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
          error,
        );
      }
    }
    if (
      !this.enableMinialGraphForDataSpaceLoadingPerformance ||
      buildFullGraph ||
      !supportBuildMinimalGraph
    ) {
      this.graphManagerState.graph = this.graphManagerState.createNewGraph();
      await flowResult(this.buildFullGraph());
      try {
        const project = StoreProjectData.serialization.fromJson(
          await this.depotServerClient.getProject(groupId, artifactId),
        );
        dataSpaceAnalysisResult = await DSL_DataSpace_getGraphManagerExtension(
          this.graphManagerState.graphManager,
        ).retrieveDataSpaceAnalysisFromCache(() =>
          retrieveAnalyticsResultCache(
            project,
            versionId,
            dataSpacePath,
            this.depotServerClient,
          ),
        );
      } catch {
        // do nothing
      }
      isLightGraphEnabled = false;
    }
    return {
      dataSpaceAnalysisResult,
      isLightGraphEnabled,
    };
  }

  async fetchDataProductArtifact(
    groupId: string,
    artifactId: string,
    versionId: string,
    dataProductPath: string,
  ): Promise<V1_DataProductArtifact> {
    const project = StoreProjectData.serialization.fromJson(
      await this.depotServerClient.getProject(groupId, artifactId),
    );
    const files = (
      await this.depotServerClient.getGenerationFilesByType(
        project,
        versionId,
        V1_DATA_PRODUCT_ELEMENT_PROTOCOL_TYPE,
      )
    ).map((rawFile) => StoredFileGeneration.serialization.fromJson(rawFile));
    const fileContent = guaranteeNonNullable(
      files.find((e) => e.path === dataProductPath)?.file.content,
      `Artifact generation not found for data product: ${groupId}:${artifactId}:${versionId}/${dataProductPath}`,
    );
    const result = V1_DataProductArtifact.serialization.fromJson(
      JSON.parse(fileContent) as PlainObject,
    );
    return result;
  }

  resolveDataProductMappingPath(
    artifact: V1_DataProductArtifact,
    executionContextId: string | undefined,
  ): string {
    // Try model access point groups
    const modelGroups = artifact.accessPointGroups.filter(
      (g): g is V1_ModelAccessPointGroupInfo =>
        g instanceof V1_ModelAccessPointGroupInfo,
    );
    if (executionContextId) {
      const matchingGroup = modelGroups.find(
        (g) => g.id === executionContextId,
      );
      if (matchingGroup) {
        return matchingGroup.mappingGeneration.path;
      }
    }
    // Fall back to first model access point group
    const firstGroup = modelGroups[0];
    if (firstGroup) {
      return firstGroup.mappingGeneration.path;
    }

    throw new UnsupportedOperationError(
      `Can't resolve mapping path for data product artifact`,
    );
  }

  async buildGraphAndDataproductAnalyticsResult(
    groupId: string,
    artifactId: string,
    versionId: string,
    dataProductPath: string,
    dataProductAccessType: DataProductAccessType,
    accessPointId: string,
    preFetchedArtifact?: V1_DataProductArtifact | undefined,
  ): Promise<DataProductAnalysisQueryResult> {
    this.initState.setMessage('Fetching data product analysis result...');
    const project = StoreProjectData.serialization.fromJson(
      await this.depotServerClient.getProject(groupId, artifactId),
    );
    const graph_buildReport = createGraphBuilderReport();
    const stopWatch = new StopWatch();

    // initialize system
    stopWatch.record();
    await this.graphManagerState.initializeSystem();
    stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH_SYSTEM__SUCCESS);

    const dependency_buildReport = createGraphBuilderReport();
    const dataProductAnalysisResult = preFetchedArtifact
      ? await this.graphManagerState.graphManager.buildDataProductAnalysis(
          preFetchedArtifact,
          dataProductPath,
          this.graphManagerState.graph,
          accessPointId,
          dataProductAccessType,
          { groupId, artifactId, versionId },
          graph_buildReport,
        )
      : await this.graphManagerState.graphManager.analyzeDataProductAndBuildMinimalGraph(
          dataProductPath,
          async () => {
            const files = (
              await this.depotServerClient.getGenerationFilesByType(
                project,
                versionId,
                V1_DATA_PRODUCT_ELEMENT_PROTOCOL_TYPE,
              )
            ).map((rawFile) =>
              StoredFileGeneration.serialization.fromJson(rawFile),
            );
            const fileContent = guaranteeNonNullable(
              files.find((e) => e.path === dataProductPath)?.file.content,
              `Artifact generation not found for data product: ${groupId}:${artifactId}:${versionId}/${dataProductPath}`,
            );
            return JSON.parse(fileContent) as PlainObject;
          },
          this.graphManagerState.graph,
          accessPointId,
          dataProductAccessType,
          { groupId, artifactId, versionId },
          undefined,
          graph_buildReport,
        );

    // report
    stopWatch.record(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS);
    const graphBuilderReportData = {
      timings:
        this.applicationStore.timeService.finalizeTimingsRecord(stopWatch),
      dependencies: dependency_buildReport,
      dependenciesCount:
        this.graphManagerState.graph.dependencyManager.numberOfDependencies,
      graph: graph_buildReport,
      isLightGraphEnabled: true,
    };
    this.logBuildGraphMetrics(graphBuilderReportData);
    this.applicationStore.logService.info(
      LogEvent.create(GRAPH_MANAGER_EVENT.INITIALIZE_GRAPH__SUCCESS),
      graphBuilderReportData,
    );

    return dataProductAnalysisResult;
  }

  /**
   * Resolves the execution state for a data product by looking up `accessId`
   * in both model access point groups (by `id`) and lakehouse access points
   * (by `id`). Throws if no matching state is found.
   */
  resolveDataProductExecutionState(
    dataProduct: DataProduct,
    accessId: string | undefined,
  ): ModelAccessPointGroup | LakehouseAccessPoint {
    const modelGroups = dataProduct.accessPointGroups.filter(
      filterByType(ModelAccessPointGroup),
    );
    const lakehouseAccessPoints = dataProduct.accessPointGroups
      .flatMap((group) => group.accessPoints)
      .filter(filterByType(LakehouseAccessPoint));

    if (accessId) {
      const matchingGroup = modelGroups.find((g) => g.id === accessId);
      if (matchingGroup) {
        return matchingGroup;
      }
      const matchingLakehouseAP = lakehouseAccessPoints.find(
        (ap) => ap.id === accessId,
      );
      if (matchingLakehouseAP) {
        return matchingLakehouseAP;
      }
    }

    return guaranteeNonNullable(
      modelGroups[0] ?? lakehouseAccessPoints[0],
      `Can't resolve execution state for data product '${dataProduct.path}'${accessId ? ` with access ID '${accessId}'` : ''}. Data product must have model access point groups or lakehouse access points.`,
    );
  }

  async resolveLakehouseEnvAndWarehouse(
    isSnapshot: boolean,
  ): Promise<{ env: string; warehouse: string }> {
    const persistedInfo = LegendQueryUserDataHelper.getLakehouseUserInfo(
      this.applicationStore.userDataService,
    );

    let userEnvironment: string | undefined = persistedInfo?.env;
    const userWarehouse: string =
      persistedInfo?.snowflakeWarehouse ?? 'LAKEHOUSE_CONSUMER_DEFAULT_WH';
    if (userEnvironment === undefined && this.lakehouseState) {
      try {
        const entitlementEnvs =
          await this.lakehouseState.contractServerClient.getUserEntitlementEnvs(
            this.applicationStore.identityService.currentUser,
            this.applicationStore.getAccessToken(),
          );
        userEnvironment = entitlementEnvs.users
          .map((e) => e.lakehouseEnvironment)
          .at(0);
        LegendQueryUserDataHelper.persistLakehouseUserInfo(
          this.applicationStore.userDataService,
          {
            env: userEnvironment,
            snowflakeWarehouse: userWarehouse,
          },
        );
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.logService.warn(
          LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
          `Unable to fetch user lakehouse environment: ${error.message}`,
        );
      }
    }

    if (userEnvironment === undefined) {
      throw new Error(
        `Unable to resolve lakehouse user environment. Please ensure your lakehouse entitlements are configured.`,
      );
    }
    if (isSnapshot) {
      userEnvironment = decorateEnvWithRealm(
        userEnvironment,
        LakehouseEnvironmentType.PRODUCTION_PARALLEL,
      );
    }
    return { env: userEnvironment, warehouse: userWarehouse };
  }

  async createLakehousePackageableRuntime(
    dataProductPath: string,
    gav: {
      groupId: string;
      artifactId: string;
      versionId: string;
    },
  ): Promise<PackageableRuntime> {
    const isSnapshot =
      isSnapshotVersion(gav.versionId) ||
      gav.versionId === SNAPSHOT_VERSION_ALIAS;
    const { env, warehouse } =
      await this.resolveLakehouseEnvAndWarehouse(isSnapshot);
    const packageableRuntime = new PackageableRuntime(
      `${dataProductPath}_LakehouseRuntime`,
    );
    packageableRuntime.runtimeValue = new LakehouseRuntime(env, warehouse);
    return packageableRuntime;
  }

  async createOrGetDataSpaceLakehouseFallbackRuntime(
    isSnapshot: boolean,
  ): Promise<PackageableRuntime> {
    const runtimePath = createPath(INTERNAL_ELEMENT_PATH, 'LakehouseRuntime');
    const existing =
      this.graphManagerState.graph.getNullableRuntime(runtimePath);
    if (existing) {
      return existing;
    }
    const { env, warehouse } =
      await this.resolveLakehouseEnvAndWarehouse(isSnapshot);
    const created = new PackageableRuntime('LakehouseRuntime');
    created.runtimeValue = new LakehouseRuntime(env, warehouse);
    this.graphManagerState.graph.addElement(created, INTERNAL_ELEMENT_PATH);
    return created;
  }

  async attachDataSpaceFallbackRuntimes(
    dataSpace: DataSpace,
    dataSpaceAnalysisResult: DataSpaceAnalysisResult | undefined,
    isSnapshot: boolean,
  ): Promise<void> {
    const contexts = dataSpace.executionContexts ?? [];
    let sharedRuntime: PackageableRuntime | undefined;
    for (const context of contexts) {
      const analyticsContext =
        dataSpaceAnalysisResult?.executionContextsIndex.get(context.name);

      if (
        context.mappingProvider === undefined ||
        context.defaultRuntime !== undefined ||
        (analyticsContext?.compatibleRuntimes.length ?? 0) !== 0
      ) {
        continue;
      }
      if (!sharedRuntime) {
        sharedRuntime =
          await this.createOrGetDataSpaceLakehouseFallbackRuntime(isSnapshot);
      }
      context.defaultRuntime =
        PackageableElementExplicitReference.create(sharedRuntime);
    }
  }

  /**
   * Centralized method to build a data product query builder state.
   * Used by both the creator flow (new query from data product route/picker)
   * and the existing query flow (loading a saved data product query).
   *
   * This fetches the data product artifact, resolves the mapping path,
   * builds the minimal graph via `buildGraphAndDataproductAnalyticsResult`,
   * creates `LegendQueryDataProductQueryBuilderState`, and wires in
   * mapping coverage results.
   */
  async buildDataProductQueryBuilderState(
    groupId: string,
    artifactId: string,
    versionId: string,
    dataProductPath: string,
    artifact: V1_DataProductArtifact,
    accessId: string,
    dataProductAccessType: DataProductAccessType,
    onDataProductChange: (val: DepotEntityWithOrigin) => Promise<void>,
    onLegacyDataSpaceChange?:
      | ((val: ResolvedDataSpaceEntityWithOrigin) => void)
      | undefined,
    productSelectorState?: DataProductSelectorState | undefined,
    sourceInfo?:
      | LegendQueryDataProductSourceInfo
      | LegendQueryDataProductSampleSourceInfo
      | undefined,
  ): Promise<LegendQueryDataProductQueryBuilderState> {
    // 3. Build minimal graph and get analysis result
    const dataProductAnalysisResult =
      await this.buildGraphAndDataproductAnalyticsResult(
        groupId,
        artifactId,
        versionId,
        dataProductPath,
        dataProductAccessType,
        accessId,
        artifact,
      );
    // 4. Get the data product from the built graph
    const dataProduct =
      this.graphManagerState.graph.getDataProduct(dataProductPath);
    // 5. Resolve execution state from accessId
    const resolvedState = this.resolveDataProductExecutionState(
      dataProduct,
      accessId,
    );

    // 5.5. Create LakehouseRuntime if the resolved state is a model access
    // point group or a lakehouse access point
    let packageableRuntime: PackageableRuntime | undefined;
    if (
      resolvedState instanceof ModelAccessPointGroup ||
      resolvedState instanceof LakehouseAccessPoint
    ) {
      packageableRuntime = await this.createLakehousePackageableRuntime(
        dataProductPath,
        {
          groupId,
          artifactId,
          versionId,
        },
      );
      this.graphManagerState.graph.addElement(
        packageableRuntime,
        INTERNAL_ELEMENT_PATH,
      );
    }
    // 6. Create query builder state
    const projectInfo = { groupId, artifactId, versionId };
    const queryBuilderState = new LegendQueryDataProductQueryBuilderState(
      this.applicationStore,
      this.graphManagerState,
      QueryBuilderDataBrowserWorkflow.INSTANCE,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      new QueryBuilderActionConfig_QueryApplication(this),
      dataProduct,
      artifact,
      resolvedState,
      this.depotServerClient,
      projectInfo,
      onDataProductChange,
      (path, gav) => this.createLakehousePackageableRuntime(path, gav),
      productSelectorState ??
        new DataProductSelectorState(
          this.depotServerClient,
          this.applicationStore,
          this.lakehouseState?.contractServerClient,
        ),
      onLegacyDataSpaceChange,
      undefined,
      this.applicationStore.config.options.queryBuilderConfig,
      sourceInfo ?? {
        sourceType: LegendQuerySourceType.DATA_PRODUCT,
        groupId,
        artifactId,
        versionId,
        dataProduct: dataProductPath,
        accessType: dataProductAccessType,
        accessId,
      },
    );

    if (
      dataProductAnalysisResult.dataProductAnalysis
        .mappingToMappingCoverageResult
    ) {
      queryBuilderState.mappingToMappingCoverageResult =
        dataProductAnalysisResult.dataProductAnalysis.mappingToMappingCoverageResult;
    }

    let accessor: Accessor | undefined;
    if (resolvedState instanceof LakehouseAccessPoint) {
      accessor = resolveDataProductAccessor(
        dataProduct,
        resolvedState,
        this.graphManagerState.graph,
        artifact,
        undefined,
      );
    }
    // Pass pre-resolved state to avoid double-resolution
    queryBuilderState.initWithDataProduct(dataProduct, accessor, resolvedState);

    // 8. Wire in lakehouse runtime and adhoc-runtime flag for MODEL or LAKEHOUSE mode
    if (
      queryBuilderState.executionState instanceof
      ModelAccessPointDataProductExecutionState
    ) {
      queryBuilderState.executionState.withAdhocRuntime();
      if (packageableRuntime) {
        queryBuilderState.changeRuntime(
          new RuntimePointer(
            PackageableElementExplicitReference.create(packageableRuntime),
          ),
        );
      }
    } else if (
      queryBuilderState.executionState instanceof
      LakehouseDataProductExecutionState
    ) {
      queryBuilderState.executionState.withAdhocRuntime();
      if (packageableRuntime) {
        queryBuilderState.executionState.selectedRuntime = packageableRuntime;
        queryBuilderState.changeRuntime(
          new RuntimePointer(
            PackageableElementExplicitReference.create(packageableRuntime),
          ),
        );
      }
    }
    return queryBuilderState;
  }
}

export class QueryBuilderActionConfig_QueryApplication extends QueryBuilderActionConfig {
  editorStore: QueryEditorStore;

  constructor(editorStore: QueryEditorStore) {
    super();
    this.editorStore = editorStore;
  }
}

export class MappingQueryCreatorStore extends QueryEditorStore {
  readonly groupId: string;
  readonly artifactId: string;
  readonly versionId: string;
  readonly mappingPath: string;
  readonly runtimePath: string;

  constructor(
    applicationStore: LegendQueryApplicationStore,
    depotServerClient: DepotServerClient,
    groupId: string,
    artifactId: string,
    versionId: string,
    mappingPath: string,
    runtimePath: string,
  ) {
    super(applicationStore, depotServerClient);

    this.groupId = groupId;
    this.artifactId = artifactId;
    this.versionId = versionId;
    this.mappingPath = mappingPath;
    this.runtimePath = runtimePath;
  }

  getProjectInfo(): ProjectGAVCoordinates {
    return {
      groupId: this.groupId,
      artifactId: this.artifactId,
      versionId: this.versionId,
    };
  }

  override getSourceInfo(): LegendQueryMappingSourceInfo {
    return {
      sourceType: LegendQuerySourceType.MAPPING,
      groupId: this.groupId,
      artifactId: this.artifactId,
      versionId: this.versionId,
      mapping: this.mappingPath,
      runtime: this.runtimePath,
    };
  }

  async initializeQueryBuilderState(): Promise<QueryBuilderState> {
    const sourceInfo = this.getSourceInfo();
    const queryBuilderState = new MappingQueryBuilderState(
      this.applicationStore,
      this.graphManagerState,
      QueryBuilderDataBrowserWorkflow.INSTANCE,
      new QueryBuilderActionConfig_QueryApplication(this),
      (val: Mapping) => {
        this.applicationStore.navigationService.navigator.updateCurrentLocation(
          generateMappingQueryCreatorRoute(
            this.groupId,
            this.artifactId,
            this.versionId,
            val.path,
            guaranteeType(
              queryBuilderState.executionContextState.runtimeValue,
              RuntimePointer,
            ).packageableRuntime.value.path,
          ),
        );
      },
      (val: Runtime) => {
        this.applicationStore.navigationService.navigator.updateCurrentLocation(
          generateMappingQueryCreatorRoute(
            this.groupId,
            this.artifactId,
            this.versionId,
            guaranteeType(
              queryBuilderState.executionContextState.mapping,
              Mapping,
            ).path,
            guaranteeType(val, RuntimePointer).packageableRuntime.value.path,
          ),
        );
      },
      undefined,
      sourceInfo,
    );

    const mapping = this.graphManagerState.graph.getMapping(this.mappingPath);
    queryBuilderState.changeMapping(mapping);
    queryBuilderState.propagateMappingChange(mapping);
    queryBuilderState.changeRuntime(
      new RuntimePointer(
        PackageableElementExplicitReference.create(
          this.graphManagerState.graph.getRuntime(this.runtimePath),
        ),
      ),
    );
    return queryBuilderState;
  }

  getPersistConfiguration(): QueryPersistConfiguration {
    return {
      decorator: (query: Query): void => {
        query.id = uuid();
        query.groupId = this.groupId;
        query.artifactId = this.artifactId;
        query.versionId = this.versionId;
      },
    };
  }

  override decorateSearchSpecification(
    val: QuerySearchSpecification,
  ): QuerySearchSpecification {
    const currentProjectCoordinates = new QueryProjectCoordinates();
    currentProjectCoordinates.groupId = this.groupId;
    currentProjectCoordinates.artifactId = this.artifactId;
    val.projectCoordinates = [
      // either get queries for the current project
      currentProjectCoordinates,
      // or any of its dependencies
      ...Array.from(
        this.graphManagerState.graph.dependencyManager.projectDependencyModelsIndex.keys(),
      ).map((dependencyKey) => {
        const { groupId, artifactId } = parseGACoordinates(dependencyKey);
        const coordinates = new QueryProjectCoordinates();
        coordinates.groupId = groupId;
        coordinates.artifactId = artifactId;
        return coordinates;
      }),
    ];
    return val;
  }
}

export class ServiceQueryCreatorStore extends QueryEditorStore {
  readonly groupId: string;
  readonly artifactId: string;
  readonly versionId: string;
  readonly servicePath: string;
  readonly executionKey: string | undefined;

  constructor(
    applicationStore: LegendQueryApplicationStore,
    depotServerClient: DepotServerClient,
    groupId: string,
    artifactId: string,
    versionId: string,
    servicePath: string,
    executionKey: string | undefined,
  ) {
    super(applicationStore, depotServerClient);

    this.groupId = groupId;
    this.artifactId = artifactId;
    this.versionId = versionId;
    this.servicePath = servicePath;
    this.executionKey = executionKey;
  }

  getProjectInfo(): ProjectGAVCoordinates {
    return {
      groupId: this.groupId,
      artifactId: this.artifactId,
      versionId: this.versionId,
    };
  }

  override getSourceInfo(): LegendQueryServiceSourceInfo {
    return {
      sourceType: LegendQuerySourceType.SERVICE,
      groupId: this.groupId,
      artifactId: this.artifactId,
      versionId: this.versionId,
      service: this.servicePath,
    };
  }

  async initializeQueryBuilderState(): Promise<QueryBuilderState> {
    const service = this.graphManagerState.graph.getService(this.servicePath);
    assertType(
      service.execution,
      PureExecution,
      `Can't process service execution: only Pure execution is supported`,
    );

    const sourceInfo = this.getSourceInfo();
    const queryBuilderState = new ServiceQueryBuilderState(
      this.applicationStore,
      this.graphManagerState,
      QueryBuilderDataBrowserWorkflow.INSTANCE,
      new QueryBuilderActionConfig_QueryApplication(this),
      service,
      this.graphManagerState.usableServices,
      this.executionKey,
      (val: Service): void => {
        this.applicationStore.navigationService.navigator.goToLocation(
          generateServiceQueryCreatorRoute(
            this.groupId,
            this.artifactId,
            this.versionId,
            val.path,
          ),
        );
      },
      (val: ServiceExecutionContext): void => {
        this.applicationStore.navigationService.navigator.updateCurrentLocation(
          generateServiceQueryCreatorRoute(
            this.groupId,
            this.artifactId,
            this.versionId,
            service.path,
            val.key,
          ),
        );
      },
      this.applicationStore.config.options.queryBuilderConfig,
      sourceInfo,
    );

    // leverage initialization of query builder state to ensure we handle unsupported queries
    queryBuilderState.initializeWithQuery(service.execution.func);

    return queryBuilderState;
  }

  getPersistConfiguration(
    lambda: RawLambda,
    options?: { update?: boolean | undefined },
  ): QueryPersistConfiguration {
    return {
      defaultName: options?.update
        ? `${extractElementNameFromPath(this.servicePath)}`
        : `New Query for ${extractElementNameFromPath(this.servicePath)}${
            this.executionKey ? `[${this.executionKey}]` : ''
          }`,
      decorator: (query: Query): void => {
        query.id = uuid();
        query.groupId = this.groupId;
        query.artifactId = this.artifactId;
        query.versionId = this.versionId;
      },
    };
  }

  override decorateSearchSpecification(
    val: QuerySearchSpecification,
  ): QuerySearchSpecification {
    const currentProjectCoordinates = new QueryProjectCoordinates();
    currentProjectCoordinates.groupId = this.groupId;
    currentProjectCoordinates.artifactId = this.artifactId;
    val.projectCoordinates = [
      // either get queries for the current project
      currentProjectCoordinates,
      // or any of its dependencies
      ...Array.from(
        this.graphManagerState.graph.dependencyManager.projectDependencyModelsIndex.keys(),
      ).map((dependencyKey) => {
        const { groupId, artifactId } = parseGACoordinates(dependencyKey);
        const coordinates = new QueryProjectCoordinates();
        coordinates.groupId = groupId;
        coordinates.artifactId = artifactId;
        return coordinates;
      }),
    ];
    return val;
  }
}

export class ExistingQueryUpdateState {
  readonly editorStore: ExistingQueryEditorStore;
  readonly updateQueryState = ActionState.create();
  fetchProjectVersionState = ActionState.create();
  isQueryRenameDialogOpen = false;
  saveModal = false;
  showQueryInfo = false;
  queryVersionId: string | undefined;
  projectVersions: string[] = [];
  updateDiffState: QueryBuilderDiffViewState | undefined;

  constructor(editorState: ExistingQueryEditorStore) {
    this.editorStore = editorState;

    makeObservable(this, {
      isQueryRenameDialogOpen: observable,
      saveModal: observable,
      showQueryInfo: observable,
      queryVersionId: observable,
      projectVersions: observable,
      updateDiffState: observable,
      updateQueryState: observable,
      fetchProjectVersionState: observable,
      showSaveModal: action,
      setShowQueryInfo: action,
      setProjectVersions: action,
      setQueryVersionId: action,
      closeSaveModal: action,
      setIsQueryRenameDialogOpen: action,
      updateQuery: flow,
      fetchProjectVersions: flow,
      updateQueryVersionId: flow,
    });
    this.queryVersionId = this.editorStore.query?.versionId;
  }

  setIsQueryRenameDialogOpen(val: boolean): void {
    this.isQueryRenameDialogOpen = val;
  }

  setShowQueryInfo(val: boolean): void {
    this.showQueryInfo = val;
  }

  setProjectVersions(val: string[]): void {
    this.projectVersions = val;
  }

  setQueryVersionId(val: string): void {
    this.queryVersionId = val;
  }

  showSaveModal(): void {
    this.saveModal = true;
    const queryBuilderState = this.editorStore.queryBuilderState;
    if (queryBuilderState) {
      this.updateDiffState = returnUndefOnError(() =>
        queryBuilderState.changeDetectionState.buildQueryBuilderDiffViewState(),
      );
    }
  }

  closeSaveModal(): void {
    this.saveModal = false;
    this.updateDiffState = undefined;
  }

  *fetchProjectVersions(
    groupId: string,
    artifactId: string,
  ): GeneratorFn<void> {
    try {
      this.fetchProjectVersionState.inProgress();
      const versions = (yield this.editorStore.depotServerClient.getVersions(
        groupId,
        artifactId,
        true,
      )) as string[];
      this.setProjectVersions(versions);
    } catch (error) {
      assertErrorThrown(error);
      this.editorStore.applicationStore.notificationService.notifyError(error);
    } finally {
      this.fetchProjectVersionState.complete();
    }
  }

  *updateQuery(
    queryName: string | undefined,
    queryVersionId: string | undefined,
    queryDescription?: string | undefined,
  ): GeneratorFn<void> {
    try {
      this.updateQueryState.inProgress();
      const queryBuilderState = guaranteeNonNullable(
        this.editorStore.queryBuilderState,
        'Query builder state required to build query to edit',
      );
      const rawLambda = queryBuilderState.buildQueryForPersistence();
      const config = this.editorStore.getPersistConfiguration(rawLambda, {
        update: true,
      });
      const query = (yield this.editorStore.buildQueryForPersistence(
        this.editorStore.query ?? new Query(),
        rawLambda,
        queryBuilderState.getCurrentParameterValues(),
        config,
        queryBuilderState.getGridConfig(),
      )) as Query;

      query.name = queryName ?? query.name;
      query.versionId = queryVersionId ?? query.versionId;

      query.description =
        queryDescription ??
        this.editorStore.query?.description ??
        query.description;
      const updatedQuery =
        (yield this.editorStore.graphManagerState.graphManager.updateQuery(
          query,
          this.editorStore.graphManagerState.graph,
        )) as Query;
      this.editorStore.applicationStore.notificationService.notifySuccess(
        `Successfully updated query!`,
      );
      this.editorStore.enrichQueryAttributeAliases(updatedQuery);
      LegendQueryTelemetryHelper.logEvent_UpdateQuerySucceeded(
        this.editorStore.applicationStore.telemetryService,
        {
          ...buildQueryIdentity(query),
          ...queryBuilderState.getExtraTelemetryMetadata(),
        },
      );
      config.onQueryUpdate?.(updatedQuery);
      queryBuilderState.changeDetectionState.initialize(rawLambda);
      this.closeSaveModal();
    } catch (error) {
      assertErrorThrown(error);
      this.editorStore.applicationStore.logService.error(
        LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
        error,
      );
      this.editorStore.applicationStore.notificationService.notifyError(error);
      LegendQueryTelemetryHelper.logEvent_UpdateQueryFailed(
        this.editorStore.applicationStore.telemetryService,
        buildQueryLifecycleFailureData(this.editorStore.id, error),
      );
    } finally {
      this.updateQueryState.complete();
    }
  }

  *updateQueryVersionId(
    queryId: string,
    queryVersionId: string,
  ): GeneratorFn<void> {
    try {
      this.updateQueryState.inProgress();
      const newQuery = new Query();
      // since we only need to update version id, we just need to provide value for version id and keep others undefined/null
      newQuery.id = queryId;
      newQuery.versionId = queryVersionId;
      const updatedQuery =
        (yield this.editorStore.graphManagerState.graphManager.patchQuery(
          newQuery,
          this.editorStore.graphManagerState.graph,
        )) as Query;
      this.editorStore.applicationStore.notificationService.notifySuccess(
        `Successfully updated query!`,
      );

      const extraTelemetryMetadata =
        this.editorStore.queryBuilderState?.getExtraTelemetryMetadata() ?? {};
      LegendQueryTelemetryHelper.logEvent_UpdateQuerySucceeded(
        this.editorStore.applicationStore.telemetryService,
        {
          ...buildQueryIdentity(updatedQuery),
          ...extraTelemetryMetadata,
        },
      );
    } catch (error) {
      assertErrorThrown(error);
      this.editorStore.applicationStore.logService.error(
        LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
        error,
      );
      this.editorStore.applicationStore.notificationService.notifyError(error);
      LegendQueryTelemetryHelper.logEvent_UpdateQueryFailed(
        this.editorStore.applicationStore.telemetryService,
        buildQueryLifecycleFailureData(queryId, error),
      );
    } finally {
      this.updateQueryState.complete();
    }
  }
}

/**
 * Manages the query's version history: fetching the list of revisions and
 * navigating to a chosen revision. A revision is keyed by its `version`
 * identifier, which is passed as the `revisionId` route param.
 */
export const resolveExecutionContext = (
  dataSpace: DataSpace,
  ex: string | undefined,
  queryMapping: Mapping | undefined,
  queryRuntime: PackageableRuntime | undefined,
): DataSpaceExecutionContext | undefined => {
  const executionContexts = dataSpace.executionContexts ?? [];
  if (ex) {
    return executionContexts.find((ec) => ec.name === ex);
  }
  const defaultExecutionContext = dataSpace.defaultExecutionContext;
  if (!defaultExecutionContext) {
    return executionContexts[0];
  }
  if (queryMapping && queryRuntime) {
    const defaultExecutionContextMapping = resolveExecutionContextMapping(
      defaultExecutionContext,
    );
    const defaultExecutionContextRuntime =
      defaultExecutionContext.defaultRuntime;
    if (
      defaultExecutionContextMapping &&
      defaultExecutionContextRuntime &&
      defaultExecutionContextMapping !== queryMapping &&
      defaultExecutionContextRuntime.value.path !== queryRuntime.path
    ) {
      const matchingExecContexts = executionContexts.filter(
        (ec) => resolveExecutionContextMapping(ec) === queryMapping,
      );
      if (matchingExecContexts.length > 1) {
        const matchRuntime = matchingExecContexts.find(
          (exec) => exec.defaultRuntime?.value.path === queryRuntime.path,
        );
        return matchRuntime ?? matchingExecContexts[0];
      }
      return matchingExecContexts[0];
    }
  }
  return defaultExecutionContext;
};

export class ExistingQueryEditorStore extends QueryEditorStore {
  private queryId: string;
  // A specific revision from the query's version history to load, keyed by the
  // revision's `version` identifier. When undefined, the latest is loaded.
  readonly revisionId: string | undefined;
  // Overrides the project version the graph is built from (e.g. a dev/snapshot
  // version).
  readonly projectVersionId: string | undefined;
  private _lightQuery?: LightQuery | undefined;
  query: Query | undefined;
  queryInfo: QueryInfo | undefined;
  urlQueryParamValues: Record<string, string> | undefined;
  updateState: ExistingQueryUpdateState;

  constructor(
    applicationStore: LegendQueryApplicationStore,
    depotServerClient: DepotServerClient,
    queryId: string,
    urlQueryParamValues: Record<string, string> | undefined,
    revisionId?: string | undefined,
    projectVersionId?: string | undefined,
  ) {
    super(applicationStore, depotServerClient);

    makeObservable<ExistingQueryEditorStore, '_lightQuery'>(this, {
      query: observable,
      queryInfo: observable,
      updateState: observable,
      _lightQuery: observable,
      lightQuery: computed,
      setLightQuery: action,
      setQuery: action,
      setQueryInfo: action,
      isPerformingBlockingAction: override,
    });

    this.queryId = queryId;
    this.revisionId = revisionId;
    this.projectVersionId = projectVersionId;
    this.urlQueryParamValues = urlQueryParamValues;
    this.updateState = new ExistingQueryUpdateState(this);
  }

  get id(): string {
    return this.queryId;
  }

  // Open the query version history in the query loader (the same viewer used by
  // "load query"), loading this query's revisions.
  showQueryVersionHistory(): void {
    if (this.query) {
      this.queryLoaderState.setQueryLoaderDialogOpen(true);
      // opened directly into history (not drilled in from the query list), so
      // there is no list to go back to
      this.queryLoaderState.setHistoryViewerStandalone(true);
      flowResult(this.queryLoaderState.getQueryHistory(this.lightQuery)).catch(
        this.applicationStore.alertUnhandledError,
      );
    }
  }

  get lightQuery(): LightQuery {
    return guaranteeNonNullable(this._lightQuery, `Query has not been loaded`);
  }

  override getEditorRoute(): string {
    return generateExistingQueryEditorRoute(this.queryId);
  }

  override getPreservedParameterOverrides():
    | Record<string, string>
    | undefined {
    return this.urlQueryParamValues;
  }

  override getProjectVersionIdOverride(
    targetQuery: LightQuery,
  ): string | undefined {
    return targetQuery.id === this.queryId ? this.projectVersionId : undefined;
  }

  override get isPerformingBlockingAction(): boolean {
    return (
      super.isPerformingBlockingAction ||
      this.updateState.updateQueryState.isInProgress
    );
  }

  override logBuildGraphMetrics(
    graphBuilderReportData: GraphInitializationReport,
  ): void {
    const currentQuery = guaranteeNonNullable(this._lightQuery);
    LegendQueryTelemetryHelper.logEvent_GraphInitializationSucceeded(
      this.applicationStore.telemetryService,
      {
        graph: graphBuilderReportData,
        ...buildQueryIdentity(currentQuery),
      },
    );
  }

  override logBuildGraphFailure(error: Error): void {
    // attach whatever identity is already known — `_lightQuery` is only
    // populated once the query resolves, which may not have happened yet, so
    // the route id is the only guaranteed field
    const currentQuery = this._lightQuery;
    LegendQueryTelemetryHelper.logEvent_GraphInitializationFailed(
      this.applicationStore.telemetryService,
      {
        ...buildTelemetryErrorFields(error),
        ...(currentQuery ? buildQueryIdentity(currentQuery) : {}),
      },
    );
  }

  override logInitializeQueryBuilderStateFailure(error: Error): void {
    const currentQuery = this._lightQuery;
    LegendQueryTelemetryHelper.logEvent_ViewQueryFailed(
      this.applicationStore.telemetryService,
      {
        queryId: this.queryId,
        ...(currentQuery ? buildQueryIdentity(currentQuery) : {}),
        ...buildTelemetryErrorFields(error),
      },
    );
  }

  override getOpenedFrom(): QUERY_BUILDER_OPENED_FROM {
    return QUERY_BUILDER_OPENED_FROM.QUERY_SAVED;
  }

  override logInitializeFailureMetrics(): void {
    // Do nothing: an existing query is not a query creator
  }

  setLightQuery(val: LightQuery): void {
    this._lightQuery = val;
  }

  setQuery(val: Query): void {
    this.query = val;
  }

  setQueryInfo(val: QueryInfo): void {
    this.queryInfo = val;
  }

  getProjectInfo(): ProjectGAVCoordinates {
    return {
      groupId: this.lightQuery.groupId,
      artifactId: this.lightQuery.artifactId,
      versionId: this.projectVersionId ?? this.lightQuery.versionId,
    };
  }

  /**
   * The project version a query revision is built from: the `projectVersionId`
   * override if there is one, otherwise the version the revision was saved with.
   */
  private getEffectiveVersionId(queryInfo: QueryInfo): string {
    return this.projectVersionId ?? queryInfo.versionId;
  }

  override *buildGraph(): GeneratorFn<void> {
    const queryInfo = this.queryInfo;
    const dataSpaceTaggedValue = queryInfo?.taggedValues?.find(
      (taggedValue) =>
        taggedValue.profile === QUERY_PROFILE_PATH &&
        taggedValue.tag === QUERY_PROFILE_TAG_DATA_SPACE &&
        isValidFullPath(taggedValue.value),
    );
    if (
      !(
        dataSpaceTaggedValue !== undefined ||
        queryInfo?.executionContext instanceof
          QueryDataSpaceExecutionContextInfo ||
        queryInfo?.executionContext instanceof
          QueryDataProductModelAccessExecutionContextInfo ||
        queryInfo?.executionContext instanceof
          QueryDataProductLakehouseExecutionContextInfo ||
        queryInfo?.executionContext instanceof QueryIngestExecutionContextInfo
      )
    ) {
      yield flowResult(this.buildFullGraph());
    } else if (
      queryInfo?.executionContext instanceof QueryIngestExecutionContextInfo
    ) {
      // Mirror the creator-store flow: build a graph containing only the
      // referenced ingest definition. The full project entity fetch is
      // skipped, but we still list every ingest in the project so the source
      // dropdown can show them and `swapIngestDefinition` can build a
      // different one on demand.
      const versionId = this.getEffectiveVersionId(queryInfo);
      yield* this.buildIngestGraph(
        queryInfo.groupId,
        queryInfo.artifactId,
        versionId,
        queryInfo.executionContext.ingestDefinitionPath,
      );
    }
  }

  /**
   * Cached ingest entities for the existing-query flow. Populated by
   * {@link buildIngestGraph} (called from {@link buildGraph}) and consumed by
   * {@link initQueryBuildStateFromQuery} to back the source dropdown +
   * {@link IngestLegendQueryBuilderState.swapIngest} callback.
   */
  private _ingestEntitiesByPath: Map<string, Entity> = new Map();

  private *buildIngestGraph(
    groupId: string,
    artifactId: string,
    versionId: string,
    ingestDefinitionPath: string,
  ): GeneratorFn<void> {
    yield this.graphManagerState.initializeSystem();

    this._ingestEntitiesByPath = (yield fetchIngestEntitiesByClassifier(
      this.depotServerClient,
      groupId,
      artifactId,
      versionId,
    )) as Map<string, Entity>;

    const target = this._ingestEntitiesByPath.get(ingestDefinitionPath);
    if (!target) {
      throw new Error(
        `Can't find ingest definition '${ingestDefinitionPath}' in project ${groupId}:${artifactId}:${versionId}`,
      );
    }
    yield swapIngestInGraph(this.graphManagerState, target, {
      groupId,
      artifactId,
      versionId,
    });
  }

  override async setUpEditorState(): Promise<void> {
    const queryInfo = await this.graphManagerState.graphManager.getQueryInfo(
      this.queryId,
      this.revisionId,
    );
    this.setLightQuery(
      await this.graphManagerState.graphManager.getLightQuery(this.queryId),
    );

    this.setQueryInfo(queryInfo);

    LegendQueryUserDataHelper.addRecentlyViewedQuery(
      this.applicationStore.userDataService,
      queryInfo.id,
    );
  }

  async initQueryBuildStateFromQuery(
    queryInfo: QueryInfo,
  ): Promise<QueryBuilderState> {
    const exec = queryInfo.executionContext;
    if (exec instanceof QueryDataSpaceExecutionContextInfo) {
      const versionId = this.getEffectiveVersionId(queryInfo);
      const { dataSpaceAnalysisResult, isLightGraphEnabled } =
        await this.buildGraphAndDataspaceAnalyticsResult(
          queryInfo.groupId,
          queryInfo.artifactId,
          versionId,
          exec.executionKey,
          exec.dataSpacePath,
        );
      const dataSpace = getOwnDataSpace(
        exec.dataSpacePath,
        this.graphManagerState.graph,
      );
      await this.attachDataSpaceFallbackRuntimes(
        dataSpace,
        dataSpaceAnalysisResult,
        isSnapshotVersion(versionId) || versionId === SNAPSHOT_VERSION_ALIAS,
      );
      const mapping = queryInfo.mapping
        ? this.graphManagerState.graph.getMapping(queryInfo.mapping)
        : undefined;
      const runtime = queryInfo.runtime
        ? this.graphManagerState.graph.getRuntime(queryInfo.runtime)
        : undefined;
      const matchingExecutionContext = resolveExecutionContext(
        dataSpace,
        exec.executionKey,
        mapping,
        runtime,
      );
      if (matchingExecutionContext) {
        const sourceInfo: LegendQueryDataSpaceSourceInfo = {
          sourceType: LegendQuerySourceType.DATA_SPACE,
          groupId: queryInfo.groupId,
          artifactId: queryInfo.artifactId,
          versionId,
          queryId: queryInfo.id,
          dataSpace: dataSpace.path,
          executionContext: exec.executionKey,
        };
        const visitedDataSpaces =
          LegendQueryUserDataHelper.getRecentlyVisitedDataSpaces(
            this.applicationStore.userDataService,
          );
        const dataSpaceQueryBuilderState =
          new LegendQueryDataSpaceQueryBuilderState(
            this.applicationStore,
            this.graphManagerState,
            QueryBuilderDataBrowserWorkflow.INSTANCE,
            new QueryBuilderActionConfig_QueryApplication(this),
            dataSpace,
            matchingExecutionContext,
            isLightGraphEnabled,
            this.depotServerClient,
            {
              groupId: queryInfo.groupId,
              artifactId: queryInfo.artifactId,
              versionId,
            },
            (dataSpaceInfo: ResolvedDataSpaceEntityWithOrigin) =>
              hasDataSpaceInfoBeenVisited(dataSpaceInfo, visitedDataSpaces),
            async (dataSpaceInfo: ResolvedDataSpaceEntityWithOrigin) => {
              if (
                dataSpaceInfo.defaultExecutionContext &&
                dataSpaceInfo.origin
              ) {
                const origin = dataSpaceInfo.origin;
                const proceed = (): void =>
                  this.applicationStore.navigationService.navigator.goToLocation(
                    generateDataSpaceQueryCreatorRoute(
                      origin.groupId,
                      origin.artifactId,
                      LATEST_VERSION_ALIAS, //always default to latest
                      dataSpaceInfo.path,
                      guaranteeNonNullable(
                        dataSpaceInfo.defaultExecutionContext,
                      ),
                      undefined,
                      undefined,
                    ),
                  );
                const updateQueryAndProceed = async (): Promise<void> => {
                  try {
                    await flowResult(
                      this.updateState.updateQuery(undefined, undefined),
                    );
                    proceed();
                  } catch (error) {
                    assertErrorThrown(error);
                    this.applicationStore.logService.error(
                      LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
                      error,
                    );
                    this.applicationStore.notificationService.notifyError(
                      error,
                    );
                  }
                };
                if (
                  !queryInfo.isCurrentUserQuery ||
                  !this.queryBuilderState?.changeDetectionState.hasChanged
                ) {
                  proceed();
                } else {
                  this.applicationStore.alertService.setActionAlertInfo({
                    message: `To change the data product, you need to save the current query
                     to proceed`,
                    type: ActionAlertType.CAUTION,
                    actions: [
                      {
                        label: 'Save query and Proceed',
                        type: ActionAlertActionType.PROCEED_WITH_CAUTION,
                        handler: () => {
                          updateQueryAndProceed().catch(
                            this.applicationStore.alertUnhandledError,
                          );
                        },
                      },
                      {
                        label: 'Abort',
                        type: ActionAlertActionType.PROCEED,
                        default: true,
                      },
                    ],
                  });
                }
              } else {
                this.applicationStore.notificationService.notifyWarning(
                  `Can't switch data product: default execution context not specified`,
                );
              }
            },
            new DataProductSelectorState(
              this.depotServerClient,
              this.applicationStore,
              this.lakehouseState?.contractServerClient,
            ),
            () => {
              this.applicationStore.notificationService.notifyWarning(
                'Switching data products is not supported from the existing query editor. Please open a new query instead.',
              );
            },
            dataSpaceAnalysisResult,
            undefined,
            undefined,
            undefined,
            this.applicationStore.config.options.queryBuilderConfig,
            sourceInfo,
          );
        const matchingExecutionContextMapping = resolveExecutionContextMapping(
          matchingExecutionContext,
        );
        if (
          matchingExecutionContext.mappingProvider &&
          !matchingExecutionContextMapping
        ) {
          throw new Error(
            `Execution context '${matchingExecutionContext.name}' in data space '${dataSpace.path}' sources its mapping from a data product access point group that does not exist.`,
          );
        }
        const mappingModelCoverageAnalysisResult =
          matchingExecutionContextMapping
            ? dataSpaceAnalysisResult?.mappingToMappingCoverageResult?.get(
                matchingExecutionContextMapping.path,
              )
            : undefined;
        if (mappingModelCoverageAnalysisResult) {
          dataSpaceQueryBuilderState.explorerState.mappingModelCoverageAnalysisResult =
            mappingModelCoverageAnalysisResult;
        }
        if (matchingExecutionContextMapping) {
          dataSpaceQueryBuilderState.executionContextState.setMapping(
            matchingExecutionContextMapping,
          );
        }
        const matchingExecutionContextRuntime =
          matchingExecutionContext.defaultRuntime
            ? new RuntimePointer(matchingExecutionContext.defaultRuntime)
            : undefined;
        dataSpaceQueryBuilderState.executionContextState.setRuntimeValue(
          matchingExecutionContextRuntime,
        );
        // a saved query keeps no runtime, so each user gets the one they picked
        dataSpaceQueryBuilderState.applySavedRuntime();
        return dataSpaceQueryBuilderState;
      } else {
        throw new Error(
          `Execution context '${exec.executionKey}' does not exist in data space '${dataSpace.path}'.`,
        );
      }
    } else if (exec instanceof QueryExplicitExecutionContextInfo) {
      const projectInfo = this.getProjectInfo();
      const sourceInfo: LegendQueryMappingSourceInfo = {
        sourceType: LegendQuerySourceType.MAPPING,
        groupId: projectInfo.groupId,
        artifactId: projectInfo.artifactId,
        versionId: projectInfo.versionId,
        queryId: queryInfo.id,
        mapping: exec.mapping,
        runtime: exec.runtime,
      };
      const classQueryBuilderState = new ClassQueryBuilderState(
        this.applicationStore,
        this.graphManagerState,
        QueryBuilderDataBrowserWorkflow.INSTANCE,
        this.applicationStore.config.options.queryBuilderConfig,
        sourceInfo,
      );
      classQueryBuilderState.workflowState.updateActionConfig(
        new QueryBuilderActionConfig_QueryApplication(this),
      );
      classQueryBuilderState.executionContextState.setMapping(
        exec.mapping
          ? this.graphManagerState.graph.getMapping(exec.mapping)
          : undefined,
      );
      classQueryBuilderState.executionContextState.setRuntimeValue(
        exec.runtime
          ? new RuntimePointer(
              PackageableElementExplicitReference.create(
                this.graphManagerState.graph.getRuntime(exec.runtime),
              ),
            )
          : undefined,
      );
      return classQueryBuilderState;
    } else if (
      exec instanceof QueryDataProductModelAccessExecutionContextInfo ||
      exec instanceof QueryDataProductLakehouseExecutionContextInfo
    ) {
      const versionId = this.getEffectiveVersionId(queryInfo);
      let executionContextId: string;
      let accessType: DataProductAccessType;
      if (exec instanceof QueryDataProductModelAccessExecutionContextInfo) {
        executionContextId = exec.accessPointGroupId;
        accessType = DataProductAccessType.MODEL;
      } else {
        executionContextId = exec.accessPointId;
        accessType = DataProductAccessType.LAKEHOUSE;
      }
      const artifact = await this.fetchDataProductArtifact(
        queryInfo.groupId,
        queryInfo.artifactId,
        versionId,
        exec.dataProductPath,
      );
      const queryBuilderState = await this.buildDataProductQueryBuilderState(
        queryInfo.groupId,
        queryInfo.artifactId,
        versionId,
        exec.dataProductPath,
        artifact,
        executionContextId,
        accessType,
        async () => {
          this.applicationStore.notificationService.notifyWarning(
            'Switching data products is not supported from the existing query editor. Please open a new query instead.',
          );
        },
        undefined,
        undefined,
        {
          sourceType: LegendQuerySourceType.DATA_PRODUCT,
          groupId: queryInfo.groupId,
          artifactId: queryInfo.artifactId,
          versionId,
          queryId: queryInfo.id,
          dataProduct: exec.dataProductPath,
          accessType,
          accessId: executionContextId,
        },
      );
      return queryBuilderState;
    } else if (exec instanceof QueryIngestExecutionContextInfo) {
      // The graph was already populated by `buildIngestGraph` (above) with
      // just the referenced ingest definition. Resolve it, build the adhoc
      // lakehouse runtime, and stand up the ingest query builder state.
      const ingestDefinition = guaranteeType(
        this.graphManagerState.graph.getElement(exec.ingestDefinitionPath),
        IngestDefinition,
        `Can't find ingest definition '${exec.ingestDefinitionPath}'`,
      );
      const projectInfo = this.getProjectInfo();
      const adhocRuntime = await this.createLakehousePackageableRuntime(
        exec.ingestDefinitionPath,
        projectInfo,
      );
      this.graphManagerState.graph.addElement(
        adhocRuntime,
        INTERNAL_ELEMENT_PATH,
      );

      // Tracked separately from the closure on `ingestQueryBuilderState` so
      // the swap callback can capture it directly without forming a self-
      // reference (which trips the `no-unsafe-assignment` rule).
      let currentIngestPath = exec.ingestDefinitionPath;
      const swapIngest = async (path: string): Promise<IngestDefinition> => {
        // Mirror `IngestQueryCreatorStore.swapIngestDefinition`: rebuild
        // the requested ingest in place of the current one. The entity
        // cache was populated up front by `buildIngestGraph`.
        const entity = this._ingestEntitiesByPath.get(path);
        if (!entity) {
          throw new Error(
            `Can't find ingest definition '${path}' in project ${projectInfo.groupId}:${projectInfo.artifactId}:${projectInfo.versionId}`,
          );
        }
        const next = await swapIngestInGraph(this.graphManagerState, entity, {
          currentPath: currentIngestPath,
          groupId: projectInfo.groupId,
          artifactId: projectInfo.artifactId,
          versionId: projectInfo.versionId,
        });
        currentIngestPath = next.path;
        return next;
      };

      const ingestQueryBuilderState = new IngestLegendQueryBuilderState(
        this.applicationStore,
        undefined,
        this.graphManagerState,
        QueryBuilderDataBrowserWorkflow.INSTANCE,
        new QueryBuilderActionConfig_QueryApplication(this),
        ingestDefinition,
        Array.from(this._ingestEntitiesByPath.keys()),
        swapIngest,
        adhocRuntime,
        projectInfo,
        this.applicationStore.config.options.queryBuilderConfig,
        {
          sourceType: LegendQuerySourceType.INGEST,
          groupId: projectInfo.groupId,
          artifactId: projectInfo.artifactId,
          versionId: projectInfo.versionId,
          queryId: queryInfo.id,
          ingestDefinitionPath: exec.ingestDefinitionPath,
          dataSet: exec.dataSet,
        } satisfies LegendQueryIngestSourceInfo,
      );
      await ingestQueryBuilderState.changeAccessorOwner(ingestDefinition);
      await ingestQueryBuilderState.changeAccessor({
        tableName: exec.dataSet,
      });
      ingestQueryBuilderState.changeSelectedRuntime(adhocRuntime);
      return ingestQueryBuilderState;
    }
    throw new UnsupportedOperationError(`Unsupported query execution context`);
  }

  async initializeQueryBuilderState(
    stopWatch: StopWatch,
  ): Promise<QueryBuilderState> {
    // if no extension found, fall back to basic `class -> mapping -> runtime` mode
    let queryInfo = this.queryInfo;
    if (!queryInfo) {
      queryInfo = await this.graphManagerState.graphManager.getQueryInfo(
        this.queryId,
        this.revisionId,
      );
    }
    const queryBuilderState =
      await this.initQueryBuildStateFromQuery(queryInfo);
    const initailizeQueryStateStopWatch = new StopWatch();
    const initailizeQueryStateReport = reportGraphAnalytics(
      this.graphManagerState.graph,
    );
    const query = await this.graphManagerState.graphManager.getQuery(
      this.queryId,
      this.graphManagerState.graph,
      this.revisionId,
    );
    this.setQuery(query);
    LegendQueryUserDataHelper.addRecentlyViewedQuery(
      this.applicationStore.userDataService,
      query.id,
    );
    const existingQueryLambda =
      await this.graphManagerState.graphManager.pureCodeToLambda(query.content);

    // leverage initialization of query builder state to ensure we handle unsupported queries
    let defaultParameters: Map<string, ValueSpecification> | undefined =
      undefined;
    const processedQueryParamValues = processQueryParameters(
      existingQueryLambda,
      query.defaultParameterValues,
      this.urlQueryParamValues,
      this.graphManagerState,
    );
    if (processedQueryParamValues?.size) {
      try {
        defaultParameters =
          await this.graphManagerState.graphManager.pureCodeToValueSpecifications(
            processedQueryParamValues,
            this.graphManagerState.graph,
          );
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.logService.error(
          LogEvent.create(LEGEND_QUERY_APP_EVENT.GENERIC_FAILURE),
          `Error resolving preset query param values: ${error.message}`,
        );
      }
    }

    try {
      queryBuilderState.initializeWithQuery(
        existingQueryLambda,
        defaultParameters,
        query.gridConfig,
      );
    } catch (error) {
      assertErrorThrown(error);
      // pair with `INITIALIZE_QUERY_STATE__SUCCESS` below — this is the tight
      // boundary that success wraps, so failure is reported here rather than
      // in the outer catch (which owns `VIEW_QUERY__FAILURE`)
      LegendQueryTelemetryHelper.logEvent_InitializeQueryStateFailed(
        this.applicationStore.telemetryService,
        {
          queryId: this.queryId,
          ...buildQueryIdentity(query),
          ...buildTelemetryErrorFields(error),
        },
      );
      throw error;
    }
    initailizeQueryStateReport.timings =
      this.applicationStore.timeService.finalizeTimingsRecord(
        initailizeQueryStateStopWatch,
        initailizeQueryStateReport.timings,
      );
    const report = reportGraphAnalytics(this.graphManagerState.graph);
    report.timings = this.applicationStore.timeService.finalizeTimingsRecord(
      stopWatch,
      report.timings,
    );

    // send analytics
    LegendQueryTelemetryHelper.logEvent_InitializeQueryStateSucceeded(
      this.applicationStore.telemetryService,
      {
        ...initailizeQueryStateReport,
        ...buildQueryIdentity(query),
      },
    );
    LegendQueryTelemetryHelper.logEvent_ViewQuerySucceeded(
      this.applicationStore.telemetryService,
      {
        ...report,
        ...buildQueryIdentity(query),
      },
    );
    return queryBuilderState;
  }

  getPersistConfiguration(
    lambda: RawLambda,
    options?: { update?: boolean | undefined },
  ): QueryPersistConfiguration {
    return {
      defaultName: options?.update
        ? `${this.lightQuery.name}`
        : `Copy of ${this.lightQuery.name}`,
      allowUpdate: this.lightQuery.isCurrentUserQuery,
      decorator: (query: Query): void => {
        query.id = this.lightQuery.id;
        query.groupId = this.lightQuery.groupId;
        query.artifactId = this.lightQuery.artifactId;
        query.versionId = this.getProjectInfo().versionId;
      },
      onQueryUpdate: (query: Query): void => {
        this.setLightQuery(toLightQuery(query));
        this.setQuery(query);
      },
    };
  }

  override decorateSearchSpecification(
    val: QuerySearchSpecification,
  ): QuerySearchSpecification {
    const currentProjectCoordinates = new QueryProjectCoordinates();
    if (this.query) {
      currentProjectCoordinates.groupId = this.query.groupId;
      currentProjectCoordinates.artifactId = this.query.artifactId;
    }
    val.projectCoordinates = [
      // either get queries for the current project
      currentProjectCoordinates,
      // or any of its dependencies
      ...Array.from(
        this.graphManagerState.graph.dependencyManager.projectDependencyModelsIndex.keys(),
      ).map((dependencyKey) => {
        const { groupId, artifactId } = parseGACoordinates(dependencyKey);
        const coordinates = new QueryProjectCoordinates();
        coordinates.groupId = groupId;
        coordinates.artifactId = artifactId;
        return coordinates;
      }),
    ];
    return val;
  }
}
