/**
 * Copyright (c) 2025-present, Goldman Sachs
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
  reaction,
} from 'mobx';
import {
  LegendDataCubeSourceBuilderState,
  LegendDataCubeSourceBuilderType,
} from './LegendDataCubeSourceBuilderState.js';
import {
  ActionState,
  assertErrorThrown,
  guaranteeNonNullable,
  guaranteeType,
  LogEvent,
  type GeneratorFn,
  type PlainObject,
} from '@finos/legend-shared';
import type { DataCubeAlertService } from '@finos/legend-data-cube';
import type { LegendDataCubeApplicationStore } from '../../LegendDataCubeBaseStore.js';
import type { LegendDataCubeDataCubeEngine } from '../../LegendDataCubeDataCubeEngine.js';
import { type LakehouseContractServerClient } from '@finos/legend-server-lakehouse';
import {
  resolveVersion,
  VersionedProjectData,
  type DepotServerClient,
} from '@finos/legend-server-depot';
import {
  V1_SdlcDeploymentDataProductOrigin,
  type V1_EntitlementsDataProductLite,
  type V1_EntitlementsDataProductLiteResponse,
  type V1_PureModelContextData,
  type V1_RawLambda,
  type V1_ValueSpecification,
  type V1_Variable,
  V1_EntitlementsLakehouseEnvironmentType,
  V1_DataProductOriginType,
  V1_AdHocDeploymentDataProductOrigin,
  V1_LakehouseAccessPoint,
  V1_LegendSDLC,
  V1_serializePureModelContext,
  V1_PureModelContextPointer,
  V1_ClassInstance,
  V1_ClassInstanceType,
  V1_DataProductAccessor,
  V1_Protocol,
  V1_PureGraphManager,
  PureClientVersion,
  V1_DataProduct,
  V1_dataProductModelSchema,
  V1_deserializePureModelContextData,
  V1_EntitlementsDataProductLiteModelSchema,
  V1_entitlementsDataProductDetailsResponseToDataProductDetails,
  V1_entitlementsDataProductLiteResponseToDataProductLite,
} from '@finos/legend-graph';
import { APPLICATION_EVENT } from '@finos/legend-application';
import {
  LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE,
  RawLakehouseAdhocOrigin,
  RawLakehouseConsumerDataCubeSource,
  RawLakehouseSdlcOrigin,
} from '../../model/LakehouseConsumerDataCubeSource.js';
import { LegendDataCubeCodeEditorState } from '../LegendDataCubeCodeEditorState.js';
import type { Entity } from '@finos/legend-storage';
import { deserialize } from 'serializr';
import {
  DataProductSearchResponse,
  LakehouseDataProductSearchResultDetails,
  SearchType,
  type DataProductSearchResult,
  type MarketplaceServerClient,
} from '@finos/legend-server-marketplace';
import {
  getLambdaParameters,
  LambdaParameterValuesState,
} from './DataCubeLambdaParameterValuesState.js';
import { fetchLambdaParameterEnumerations } from './LegendQueryDataCubeSourceBuilderStateHelper.js';

const DATA_PRODUCT_SEARCH_PAGE_SIZE = 100;

export class LakehouseConsumerDataCubeSourceBuilderState extends LegendDataCubeSourceBuilderState {
  warehouse: string | undefined;
  selectedDataProduct: V1_EntitlementsDataProductLite | undefined;
  // accesspoint is an array of id and title
  selectedAccessPoint: [string, string] | undefined;
  paths: string[] = [];
  dataProducts: V1_EntitlementsDataProductLite[] = [];
  searchResults: DataProductSearchResult[] = [];
  isSearchCutShort = false;
  accessPoints: Map<string, string | undefined> = new Map();
  accessPointFuncs: Map<string, V1_RawLambda | undefined> = new Map();
  readonly parametersState = new LambdaParameterValuesState();
  dpCoordinates: VersionedProjectData | undefined;
  origin: string | undefined;
  fullGraphGrammar: string | undefined;
  deploymentId: number | undefined;
  envMode: V1_EntitlementsLakehouseEnvironmentType;
  showQueryEditor = false;
  DEFAULT_CONSUMER_WAREHOUSE = 'LAKEHOUSE_CONSUMER_DEFAULT_WH';
  codeEditorState: LegendDataCubeCodeEditorState;

  private readonly _contractServerClient: LakehouseContractServerClient;
  private readonly _depotServerClient: DepotServerClient;
  // data products are searched when the marketplace is configured, else listed and filtered in the browser
  private readonly _marketplaceServerClient:
    | MarketplaceServerClient
    | undefined;
  private _searchAbortController: AbortController | undefined;
  private _regenerateQueryRequestId = 0;
  private _adHocModel: V1_PureModelContextData | undefined;
  readonly dataProductLoadingState = ActionState.create();
  readonly searchState = ActionState.create();
  readonly ingestEnvLoadingState = ActionState.create();
  readonly queryInitializationState = ActionState.create();
  readonly queryRegenerationState = ActionState.create();

  constructor(
    application: LegendDataCubeApplicationStore,
    engine: LegendDataCubeDataCubeEngine,
    depotServerClient: DepotServerClient,
    contractServerClient: LakehouseContractServerClient,
    alertService: DataCubeAlertService,
    marketplaceServerClient?: MarketplaceServerClient | undefined,
  ) {
    super(application, engine, alertService);
    this._contractServerClient = contractServerClient;
    this._depotServerClient = depotServerClient;
    this._marketplaceServerClient = marketplaceServerClient;

    makeObservable(this, {
      warehouse: observable,
      dataProducts: observable,
      searchResults: observable,
      isSearchCutShort: observable,
      setSearchResults: action,
      selectedDataProduct: observable,
      envMode: observable,
      accessPoints: observable,
      accessPointFuncs: observable,
      filteredDataProducts: computed,
      selectedAccessPoint: observable,
      showQueryEditor: observable,
      setShowQueryEditor: action,
      setEnvMode: action,
      loadDataProducts: flow,

      setWarehouse: action,
      setDataProducts: action,
      setSelectedDataProduct: action,
      setAccessPoints: action,
      setAccessPointFuncs: action,
      setSelectedAccessPoint: action,
      resetDataProduct: action,
    });

    this.codeEditorState = new LegendDataCubeCodeEditorState(
      engine,
      alertService,
      undefined,
    );

    this.envMode = V1_EntitlementsLakehouseEnvironmentType.PRODUCTION;

    reaction(
      () => this.selectedAccessPoint,
      (accessPoint) => {
        this.setShowQueryEditor(!!accessPoint);
      },
    );
  }

  setWarehouse(warehouse: string | undefined) {
    this.warehouse = warehouse;
  }

  setDataProducts(dataProducts: V1_EntitlementsDataProductLite[]) {
    this.dataProducts = dataProducts;
  }

  setSearchResults(
    searchResults: DataProductSearchResult[],
    isCutShort = false,
  ) {
    this.searchResults = searchResults;
    this.isSearchCutShort = isCutShort;
  }

  setSelectedDataProduct(
    dataProduct: V1_EntitlementsDataProductLite | undefined,
  ) {
    this.selectedDataProduct = deserialize(
      V1_EntitlementsDataProductLiteModelSchema,
      dataProduct,
    );
  }

  setAccessPoints(accessPoints: Map<string, string | undefined>) {
    this.accessPoints = accessPoints;
  }

  setAccessPointFuncs(accessPointFuncs: Map<string, V1_RawLambda | undefined>) {
    this.accessPointFuncs = accessPointFuncs;
  }

  setSelectedAccessPoint(accessPoint: [string, string] | undefined) {
    this.selectedAccessPoint = accessPoint;
  }

  setEnvMode(env: V1_EntitlementsLakehouseEnvironmentType): void {
    this.envMode = env;
  }

  get isSearchEnabled(): boolean {
    return this._marketplaceServerClient !== undefined;
  }

  get filteredDataProducts(): V1_EntitlementsDataProductLite[] {
    if (!this.dataProducts.length) {
      return [];
    }
    return this.dataProducts.filter(
      (dp) => dp.lakehouseEnvironment?.type === this.envMode,
    );
  }

  setShowQueryEditor(val: boolean): void {
    this.showQueryEditor = val;
  }

  *loadDataProducts(access_token?: string): GeneratorFn<void> {
    try {
      this.dataProductLoadingState.inProgress();
      const requestedEnvMode = this.envMode;
      const dataProducts =
        (yield this._contractServerClient.getAllLiteDataProducts(
          this.envMode,
          undefined,
          access_token,
        )) as PlainObject<V1_EntitlementsDataProductLiteResponse>;
      const dataProductLiteDetails =
        V1_entitlementsDataProductLiteResponseToDataProductLite(dataProducts);
      if (requestedEnvMode === this.envMode) {
        this.setDataProducts(dataProductLiteDetails);
      }
      this.dataProductLoadingState.complete();
    } catch (error) {
      assertErrorThrown(error);
      this.dataProductLoadingState.fail();
      throw error;
    }
  }

  async switchEnvMode(
    envMode: V1_EntitlementsLakehouseEnvironmentType,
    accessToken: string | undefined,
  ): Promise<void> {
    this.stopSearch();
    this.setEnvMode(envMode);
    this.resetDataProduct();
    if (!this.isSearchEnabled) {
      await flowResult(this.loadDataProducts(accessToken));
    }
  }

  async searchDataProducts(text: string): Promise<void> {
    this.stopSearch();
    const query = text.trim();
    if (!this._marketplaceServerClient || !query) {
      this.setSearchResults([]);
      return;
    }
    const abortController = new AbortController();
    this._searchAbortController = abortController;
    try {
      this.searchState.inProgress();
      const response = DataProductSearchResponse.serialization.fromJson(
        await this._marketplaceServerClient.lakehouseAccessSearch(
          query,
          this.envMode,
          {
            searchType: SearchType.FULL_TEXT,
            pageSize: DATA_PRODUCT_SEARCH_PAGE_SIZE,
            showAll: true,
            signal: abortController.signal,
          },
        ),
      );
      if (abortController.signal.aborted) {
        return;
      }
      this.setSearchResults(
        response.results.filter(
          (result) =>
            result.dataProductDetails instanceof
            LakehouseDataProductSearchResultDetails,
        ),
        response.metadata.total_count > response.results.length,
      );
      this.searchState.complete();
    } catch (error) {
      assertErrorThrown(error);
      if (abortController.signal.aborted) {
        return;
      }
      this.searchState.fail();
      this._application.notificationService.notifyError(
        `unable to search data products: ${error.message}`,
      );
    }
  }

  stopSearch(): void {
    this._searchAbortController?.abort();
    this._searchAbortController = undefined;
    this.searchState.reset();
  }

  async selectSearchResult(
    result: DataProductSearchResult,
    accessToken: string | undefined,
  ): Promise<void> {
    try {
      const details = guaranteeType(
        result.dataProductDetails,
        LakehouseDataProductSearchResultDetails,
      );
      this.setSelectedDataProduct(
        guaranteeNonNullable(
          V1_entitlementsDataProductDetailsResponseToDataProductDetails(
            await this._contractServerClient.getDataProductByIdAndDID(
              details.dataProductId,
              details.deploymentId,
              accessToken,
            ),
          )[0],
        ),
      );
    } catch (error) {
      assertErrorThrown(error);
      this._application.notificationService.notifyError(
        `unable to fetch data product: ${error.message}`,
      );
      return;
    }
    await this.fetchAccessPoints();
  }

  async fetchAccessPoints() {
    try {
      this.resetEnvironment();
      const selectedDp = guaranteeNonNullable(this.selectedDataProduct);
      let v1DataProduct: V1_DataProduct | undefined;
      if (selectedDp.origin instanceof V1_SdlcDeploymentDataProductOrigin) {
        const versionedData = new VersionedProjectData();
        versionedData.groupId = selectedDp.origin.group;
        versionedData.artifactId = selectedDp.origin.artifact;
        versionedData.versionId = selectedDp.origin.version;
        this.dpCoordinates = versionedData;
        this.origin = V1_DataProductOriginType.SDLC_DEPLOYMENT;

        const sdlc = new V1_LegendSDLC(
          versionedData.groupId,
          versionedData.artifactId,
          versionedData.versionId,
        );
        const model = V1_serializePureModelContext(
          new V1_PureModelContextPointer(
            // TODO: remove this when it is handled from backend
            new V1_Protocol(
              V1_PureGraphManager.PURE_PROTOCOL_NAME,
              PureClientVersion.VX_X_X,
            ),
            sdlc,
          ),
        );

        this.codeEditorState.setModel(model);

        v1DataProduct = deserialize(
          V1_dataProductModelSchema(
            this._application.pluginManager.getPureProtocolProcessorPlugins(),
          ),
          (
            (await this._depotServerClient.getVersionEntity(
              selectedDp.origin.group,
              selectedDp.origin.artifact,
              resolveVersion(selectedDp.origin.version),
              guaranteeNonNullable(selectedDp.fullPath),
            )) as unknown as Entity
          ).content,
        );
      } else if (
        selectedDp.origin instanceof V1_AdHocDeploymentDataProductOrigin
      ) {
        this.dpCoordinates = undefined;
        this.origin = V1_DataProductOriginType.AD_HOC_DEPLOYMENT;
        this.fullGraphGrammar = selectedDp.origin.definition;

        const model = await this._engine.parseCompatibleModel(
          this.fullGraphGrammar,
        );

        this.codeEditorState.setModel(model);

        const adHocModel = V1_deserializePureModelContextData(model);
        this._adHocModel = adHocModel;
        v1DataProduct = guaranteeNonNullable(
          adHocModel.elements
            .filter((ele) => ele instanceof V1_DataProduct)
            .map((ele) => ele)
            .at(0),
        );
      }
      this.deploymentId = selectedDp.deploymentId;

      const accessPointMap = new Map<string, string | undefined>();
      const accessPointFuncMap = new Map<string, V1_RawLambda | undefined>();
      guaranteeNonNullable(v1DataProduct).accessPointGroups.forEach((apg) => {
        apg.accessPoints.forEach((accessPoint) => {
          accessPointMap.set(accessPoint.id, accessPoint.title);
          accessPointFuncMap.set(
            accessPoint.id,
            accessPoint instanceof V1_LakehouseAccessPoint
              ? accessPoint.func
              : undefined,
          );
        });
      });

      this.setAccessPoints(accessPointMap);
      this.setAccessPointFuncs(accessPointFuncMap);
    } catch (error) {
      assertErrorThrown(error);
      this._application.notificationService.notifyError(
        `unable to fetch access points: ${error.message}`,
      );
    }
  }

  async initializeQuery() {
    this.queryInitializationState.inProgress();
    try {
      const selectedAccessPointId = guaranteeNonNullable(
        this.selectedAccessPoint,
      )[0];
      const parameters = getLambdaParameters(
        this.accessPointFuncs.get(selectedAccessPointId),
        this._application.pluginManager.getPureProtocolProcessorPlugins(),
      );
      this.parametersState.initialize(parameters);
      await this.regenerateQuery();
      this.queryInitializationState.complete();
      // eslint-disable-next-line no-void
      void this.populateParameterEnumerations(parameters);
    } catch (error) {
      assertErrorThrown(error);
      this.queryInitializationState.fail();
      this.setSelectedAccessPoint(undefined);
      this.parametersState.reset();
      this.codeEditorState.initialize('');
      throw error;
    }
  }

  private async populateParameterEnumerations(
    parameters: V1_Variable[],
  ): Promise<void> {
    const enumerations = await fetchLambdaParameterEnumerations(parameters, {
      sdlcCoordinates: this.dpCoordinates,
      localModel: this._adHocModel,
      depotServerClient: this._depotServerClient,
      plugins:
        this._application.pluginManager.getPureProtocolProcessorPlugins(),
      onResolutionFailure: (enumerationPath, error) => {
        this._application.logService.warn(
          LogEvent.create(APPLICATION_EVENT.GENERIC_FAILURE),
          `Can't resolve enumeration '${enumerationPath}' for access point parameter: ${error.message}`,
        );
      },
    });
    this.parametersState.setEnumerations(enumerations);
  }

  /**
   * Rebuild the access point accessor query from the current parameter
   * values. Called on initial selection and whenever the user edits a
   * parameter value, so the query code editor always reflects what will
   * actually be executed.
   */
  async regenerateQuery(): Promise<void> {
    const requestId = ++this._regenerateQueryRequestId;
    this.queryRegenerationState.inProgress();
    try {
      const selectedAccessPointId = guaranteeNonNullable(
        this.selectedAccessPoint,
      )[0];
      const query = new V1_ClassInstance();
      query.type = V1_ClassInstanceType.DATA_PRODUCT_ACCESSOR;
      const dataProductAccessor = new V1_DataProductAccessor();
      dataProductAccessor.path = [
        guaranteeNonNullable(this.selectedDataProduct?.fullPath),
        selectedAccessPointId,
      ];
      dataProductAccessor.parameters = this.parametersState.parameters.map(
        (variable) =>
          guaranteeNonNullable(
            this.parametersState.parameterValues[variable.name],
          ).valueSpec,
      );
      query.value = dataProductAccessor;
      const code = await this._engine.getValueSpecificationCode(query);
      if (requestId !== this._regenerateQueryRequestId) {
        return;
      }
      this.codeEditorState.initialize(code);
      this.queryRegenerationState.complete();
    } catch (error) {
      if (requestId === this._regenerateQueryRequestId) {
        this.queryRegenerationState.fail();
      }
      throw error;
    }
  }

  setParameterValue(name: string, value: V1_ValueSpecification) {
    this.parametersState.setParameterValue(name, value);
    // If the user has hand-edited the query text directly, regenerating it
    // now would silently discard that edit. Leave the displayed query as-is;
    // it still reflects the new value next time it's regenerated wholesale
    // (e.g. by reselecting the access point).
    if (this.codeEditorState.isQueryChanged) {
      this._application.notificationService.notifyWarning(
        `Query has been manually edited and will not be regenerated from the new parameter value.`,
      );
      return;
    }
    this.regenerateQuery().catch((error) => {
      assertErrorThrown(error);
      this._application.notificationService.notifyError(
        `Unable to update query with new parameter value: ${error.message}`,
      );
    });
  }

  reset() {
    this.setDataProducts([]);
    this.resetDataProduct();
  }

  resetDataProduct() {
    this.setSelectedDataProduct(undefined);
    this.setSearchResults([]);
    this.resetEnvironment();
  }

  resetEnvironment() {
    this.setWarehouse(undefined);
    this.setAccessPoints(new Map());
    this.setAccessPointFuncs(new Map());
    this.setSelectedAccessPoint(undefined);
    this.parametersState.reset();
    this.dpCoordinates = undefined;
    this._adHocModel = undefined;
  }

  override get label(): LegendDataCubeSourceBuilderType {
    return LegendDataCubeSourceBuilderType.LAKEHOUSE_CONSUMER;
  }

  override get sourceType(): string {
    return LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE;
  }

  override get isValid(): boolean {
    return (
      Boolean(this.warehouse) &&
      Boolean(this.selectedAccessPoint) &&
      Boolean(this.selectedDataProduct) &&
      Boolean(this.envMode) &&
      !this.codeEditorState.hasErrors &&
      !this.parametersState.hasInvalidParameters &&
      !this.queryRegenerationState.isInProgress
    );
  }

  override async generateSourceData(): Promise<PlainObject> {
    // build data cube source
    this.paths = [];
    this.paths.push(
      ...[
        guaranteeNonNullable(this.selectedDataProduct?.fullPath),
        guaranteeNonNullable(this.selectedAccessPoint)[0],
      ],
    );

    const rawSource = new RawLakehouseConsumerDataCubeSource();
    if (this.origin === V1_DataProductOriginType.SDLC_DEPLOYMENT) {
      const lakehouseOrigin = new RawLakehouseSdlcOrigin();
      lakehouseOrigin.dpCoordinates = guaranteeNonNullable(this.dpCoordinates);
      rawSource.origin = lakehouseOrigin;
    } else {
      rawSource.origin = new RawLakehouseAdhocOrigin();
    }
    rawSource.paths = this.paths;
    rawSource.environment = guaranteeNonNullable(this.envMode);
    rawSource.warehouse = guaranteeNonNullable(this.warehouse);
    rawSource.deploymentId = this.deploymentId;
    rawSource.query = this.codeEditorState.code;

    return Promise.resolve(
      RawLakehouseConsumerDataCubeSource.serialization.toJson(rawSource),
    );
  }
}
