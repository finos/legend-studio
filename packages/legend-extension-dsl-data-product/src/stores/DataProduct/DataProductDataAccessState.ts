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
  type GraphManagerState,
  type V1_AccessPointGroup,
  type V1_CreateContractPayload,
  type V1_CreateDataAccessRequestPayload,
  type V1_DataContractsResponse,
  type V1_DataContract,
  type V1_DataContractSubscriptions,
  type V1_DataProduct,
  type V1_DataProductArtifact,
  type V1_DataRequest,
  type V1_User,
  type V1_DataRequestsWithWorkflowResponse,
  type V1_EngineServerClient,
  type V1_EntitlementsDataProductDetails,
  type V1_EntitlementsUserEnv,
  type V1_DataSubscriptionTarget,
  type V1_IngestEnvironment,
  type V1_LiteDataContract,
  type V1_OrganizationalScope,
  V1_AdhocTeam,
  V1_AppDirLevel,
  V1_AppDirNode,
  V1_RequestState,
  V1_createContractPayloadModelSchema,
  V1_createDataAccessRequestPayloadModelSchema,
  V1_deserializeDataContractResponse,
  V1_deserializeDataRequestsResponse,
  V1_deserializeDataRequestsWithWorkflowResponse,
  V1_deserializeDataSubscriptionTargetsResponse,
  V1_deserializeIngestEnvironment,
  V1_isIngestEnvsCompatibleWithEntitlements,
  V1_liteDataContractsResponseModelSchemaToContracts,
  V1_liteDataContractWithUserStatusModelSchema,
  V1_ResourceType,
  V1_AdHocDeploymentDataProductOrigin,
  V1_DataProductOriginType,
  V1_SdlcDeploymentDataProductOrigin,
  EXECUTION_SERIALIZATION_FORMAT,
} from '@finos/legend-graph';
import type { DataProductViewerState } from './DataProductViewerState.js';
import {
  type GeneratorFn,
  type PlainObject,
  ActionState,
  assertErrorThrown,
  guaranteeNonNullable,
  isNonNullable,
  LogEvent,
  UnsupportedOperationError,
} from '@finos/legend-shared';
import {
  action,
  computed,
  flow,
  flowResult,
  makeObservable,
  observable,
} from 'mobx';
import { deserialize, serialize } from 'serializr';
import {
  type LakehouseIngestServerClient,
  type LakehouseContractServerClient,
  type LakehousePlatformServerClient,
  type PermitWorkflowServerClient,
  IngestDeploymentServerConfig,
} from '@finos/legend-server-lakehouse';
import type { GenericLegendApplicationStore } from '@finos/legend-application';
import {
  DSL_DATAPRODUCT_EVENT,
  DSL_DATAPRODUCT_EVENT_STATUS,
} from '../../__lib__/DSL_DataProduct_Event.js';
import type { DataProductAPGState } from './DataProductAPGState.js';
import { contractContainsSystemAccount } from '../../utils/DataContractUtils.js';
import type { DataProductDataAccess_LegendApplicationPlugin_Extension } from '../DataProductDataAccess_LegendApplicationPlugin_Extension.js';
import type { DataProductAccessPointState } from './DataProductAccessPointState.js';
import { PermitDataAccessRequestState } from './DataAccess/PermitDataAccessRequestState.js';
import { type DataAccessRequestState } from './DataAccess/DataAccessRequestState.js';
import {
  type MissingIngestsInput,
  type ResolvedMissingIngestsContext,
  runMissingIngestsCheckForArtifact,
  openOperationUrlLink,
} from '../../utils/DataProductIngestUtils.js';
import {
  DATAPRODUCT_TYPE,
  DataProductTelemetryHelper,
  PRODUCT_INTEGRATION_TYPE,
} from '../../__lib__/DataProductTelemetryHelper.js';

const LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE = 'lakehouseConsumer';
const DEFAULT_CONSUMER_WAREHOUSE = 'LAKEHOUSE_CONSUMER_DEFAULT_WH';

export enum DataAccessRequestType {
  CONTRACT = 'CONTRACT',
  WORKFLOW = 'WORKFLOW',
  PERMIT = 'PERMIT',
}
export type DeploymentNameResponse = {
  'Deployment Id': number;
  'Deployment Name': string;
};

export type ContractCreationRendererResult = {
  component: React.ReactNode;
  requestType: DataAccessRequestType;
};

export type ContractConsumerTypeRendererConfig = {
  type: string;
  createContractRenderer: (
    apgState: DataProductAPGState,
    handleOrganizationalScopeChange: (consumer: V1_OrganizationalScope) => void,
    handleDescriptionChange: (description: string | undefined) => void,
    handleIsValidChange: (isValid: boolean) => void,
  ) => ContractCreationRendererResult;
  organizationalScopeTypeName?: (
    consumer: V1_OrganizationalScope,
  ) => string | undefined;
  organizationalScopeTypeDetailsRenderer?: (
    consumer: V1_OrganizationalScope,
  ) => React.ReactNode | undefined;
  stringifyOrganizationalScope?: (
    consumer: V1_OrganizationalScope,
  ) => string | undefined;
  renderOrganizationalScope?: (
    consumer: V1_OrganizationalScope,
  ) => React.ReactNode | undefined;
  enableForEnterpriseAPGs?: boolean;
};

export type DataProductDataAccessStateOptions = {
  enableManageComputes?: boolean | undefined;
};

export type DataProductDataAccessStateActions = {
  getContractTaskUrl: (contractId: string, taskId: string) => string;
  getDataProductUrl: (dataProductId: string, deploymentId: number) => string;
  getTaskPageUrl?: (dataAccessRequestId: string) => string;
};

export type DataProductAccessPointCodeConfiguration = {
  key: string;
  label: string;
  icon: React.ReactNode | null;
  renderer: (
    accessPointState: DataProductAccessPointState,
    dataAccessState: DataProductDataAccessState | undefined,
  ) => React.ReactNode;
};

export class DataProductDataAccessState {
  readonly entitlementsDataProductDetails: V1_EntitlementsDataProductDetails;
  readonly dataProductViewerState: DataProductViewerState;
  readonly applicationStore: GenericLegendApplicationStore;
  readonly engineServerClient: V1_EngineServerClient;
  readonly lakehouseContractServerClient: LakehouseContractServerClient;
  readonly lakehousePlatformServerClient: LakehousePlatformServerClient;
  readonly lakehouseIngestServerClient: LakehouseIngestServerClient;
  readonly permitWorkflowServerClient: PermitWorkflowServerClient | undefined;
  readonly enableManageComputes: boolean;
  readonly graphManagerState: GraphManagerState;
  readonly dataAccessPlugins: DataProductDataAccess_LegendApplicationPlugin_Extension[];
  private dataRequestsPromise: Promise<V1_DataRequest[]> | undefined;
  private systemAccountContractApprovedUsersPromise:
    | Promise<Record<string, PlainObject<V1_User>[]>>
    | undefined;
  private completedDataRequestApprovedUsersPromise:
    | Promise<Record<string, PlainObject<V1_User>[]>>
    | undefined;
  private approvedWorkforceUsersPromise:
    | Promise<Record<string, PlainObject<V1_User>[]>>
    | undefined;
  private userContractIds: string[] = [];
  private userDataContractsPromise:
    | Promise<Map<string, V1_DataContract>>
    | undefined;

  // actions/data callbacks
  readonly getContractTaskUrl: (contractId: string, taskId: string) => string;
  readonly getDataProductUrl: (
    dataProductId: string,
    deploymentId: number,
  ) => string;
  readonly getTaskPageUrl:
    | ((dataAccessRequestId: string) => string)
    | undefined;

  // state
  associatedContracts: V1_LiteDataContract[] | undefined = undefined;
  contractCreatorAPG: V1_AccessPointGroup | undefined = undefined;
  contractViewerContractAndSubscription:
    | V1_DataContractSubscriptions
    | undefined = undefined;
  dataAccessRequestViewerState: DataAccessRequestState | undefined = undefined;
  lakehouseIngestEnvironmentSummaries: IngestDeploymentServerConfig[] = [];
  lakehouseIngestEnv: IngestDeploymentServerConfig | undefined;
  lakehouseIngestEnvDetails: V1_IngestEnvironment | undefined;
  userEntitlementsEnv: V1_EntitlementsUserEnv[] | undefined;
  dataProductOwners: string[] = [];
  subscriptionTargets: V1_DataSubscriptionTarget[] = [];
  producerIngestUrns: string[] = [];
  missingIngests: string[] = [];
  deploymentNameResponse: DeploymentNameResponse | undefined = undefined;

  readonly creatingContractState = ActionState.create();
  readonly creatingWorkflowRequestState = ActionState.create();
  readonly ingestEnvironmentFetchState = ActionState.create();
  readonly fetchingDataProductOwnersState = ActionState.create();
  readonly fetchingProducerIngestUrnsState = ActionState.create();
  readonly fetchingSubscriptionTargetsState = ActionState.create();
  readonly fetchingDeploymentNameState = ActionState.create();

  constructor(
    entitlementsDataProductDetails: V1_EntitlementsDataProductDetails,
    dataProductViewerState: DataProductViewerState,
    lakehouseContractServerClient: LakehouseContractServerClient,
    lakehousePlatformServerClient: LakehousePlatformServerClient,
    lakehouseIngestServerClient: LakehouseIngestServerClient,
    dataAccessPlugins: DataProductDataAccess_LegendApplicationPlugin_Extension[],
    actions: DataProductDataAccessStateActions,
    permitWorkflowServerClient?: PermitWorkflowServerClient | undefined,
    options?: DataProductDataAccessStateOptions,
  ) {
    makeObservable(this, {
      associatedContracts: observable,
      contractCreatorAPG: observable,
      contractViewerContractAndSubscription: observable,
      dataAccessRequestViewerState: observable,
      lakehouseIngestEnvironmentSummaries: observable,
      lakehouseIngestEnv: observable,
      lakehouseIngestEnvDetails: observable,
      userEntitlementsEnv: observable,
      dataProductOwners: observable,
      subscriptionTargets: observable,
      producerIngestUrns: observable,
      setProducerIngestUrns: action,
      deploymentNameResponse: observable,
      setDeploymentName: action,
      setContractViewerContractAndSubscription: action,
      setDataAccessRequestViewerState: action,
      setAssociatedContracts: action,
      filteredDataProductQueryEnvs: computed,
      resolvedUserEnv: computed,
      isCurrentUserOwner: computed,
      setContractCreatorAPG: action,
      setLakehouseIngestEnvironmentSummaries: action,
      setEntitlementsEnv: action,
      setLakehouseIngestEnv: action,
      setLakehouseIngestEnvDetails: action,
      missingIngests: observable,
      setMissingIngests: action,
      fetchMissingIngests: flow,
      createContract: flow,
      createContractsForAPGs: flow,
      createWorkflowRequest: flow,
      createWorkflowRequestsForAPGs: flow,
      fetchContracts: action,
      fetchIngestEnvironmentDetails: action,
      setDataProductOwners: action,
      setSubscriptionTargets: action,
      fetchSubscriptionTargets: action,
      init: flow,
    });

    this.entitlementsDataProductDetails = entitlementsDataProductDetails;
    this.dataProductViewerState = dataProductViewerState;
    this.applicationStore = this.dataProductViewerState.applicationStore;
    this.engineServerClient = this.dataProductViewerState.engineServerClient;
    this.lakehouseContractServerClient = lakehouseContractServerClient;
    this.lakehousePlatformServerClient = lakehousePlatformServerClient;
    this.lakehouseIngestServerClient = lakehouseIngestServerClient;
    this.permitWorkflowServerClient = permitWorkflowServerClient;
    this.enableManageComputes = options?.enableManageComputes ?? false;
    this.graphManagerState = this.dataProductViewerState.graphManagerState;
    this.dataAccessPlugins = dataAccessPlugins;

    // actions
    this.getContractTaskUrl = actions.getContractTaskUrl;
    this.getDataProductUrl = actions.getDataProductUrl;
    this.getTaskPageUrl = actions.getTaskPageUrl;

    this.dataProductViewerState.setDataProductDataAccessState(this);
  }

  get product(): V1_DataProduct {
    return this.dataProductViewerState.product;
  }

  get filteredDataProductQueryEnvs(): IngestDeploymentServerConfig[] {
    const dataProductEnv =
      this.entitlementsDataProductDetails.lakehouseEnvironment?.type;
    const filteredByClassification =
      this.lakehouseIngestEnvironmentSummaries.filter(
        (env) =>
          dataProductEnv === undefined ||
          V1_isIngestEnvsCompatibleWithEntitlements(
            env.environmentClassification,
            dataProductEnv,
          ),
      );
    if (this.userEntitlementsEnv?.length) {
      const userEnvs = this.userEntitlementsEnv.map(
        (e) => e.lakehouseEnvironment,
      );
      return filteredByClassification.filter((e) =>
        userEnvs.includes(e.environmentName),
      );
    }
    return filteredByClassification;
  }

  get resolvedUserEnv(): IngestDeploymentServerConfig | undefined {
    if (this.filteredDataProductQueryEnvs.length === 1) {
      return this.filteredDataProductQueryEnvs[0];
    }
    return undefined;
  }

  /** Whether the current user is one of the data product's owners */
  get isCurrentUserOwner(): boolean {
    const currentUser = this.applicationStore.identityService.currentUser;
    return Boolean(currentUser && this.dataProductOwners.includes(currentUser));
  }

  /**
   * Builds the lakehouse-consumer DataCube `sourceData` for an access point;
   * query-string handling is the caller's concern, not the store's.
   */
  buildDataCubeSourceData(
    accessPointName: string,
    environmentName: string,
  ): Record<string, unknown> {
    const details = this.entitlementsDataProductDetails;
    const origin = details.origin;
    const sourceData: Record<string, unknown> = {
      _type: LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE,
      warehouse: DEFAULT_CONSUMER_WAREHOUSE,
      environment: environmentName,
      paths: [this.dataProductViewerState.product.path, accessPointName],
      deploymentId: details.deploymentId,
    };
    if (origin instanceof V1_SdlcDeploymentDataProductOrigin) {
      sourceData.origin = {
        _type: V1_DataProductOriginType.SDLC_DEPLOYMENT,
        dpCoordinates: {
          groupId: origin.group,
          artifactId: origin.artifact,
          versionId: origin.version,
        },
      };
    } else if (origin instanceof V1_AdHocDeploymentDataProductOrigin) {
      sourceData.origin = {
        _type: V1_DataProductOriginType.AD_HOC_DEPLOYMENT,
      };
    } else {
      throw new UnsupportedOperationError(
        `Can't open DataCube: unsupported data product origin`,
      );
    }
    return sourceData;
  }

  /**
   * Opens an access point in DataCube via the configured launcher, logging the
   * integration-open telemetry. Throws if no launcher or origin is available.
   */
  openAccessPointInDataCube(
    accessPointName: string,
    environmentName: string,
    extraSourceData?: Record<string, unknown>,
  ): void {
    const openDataCube = guaranteeNonNullable(
      this.dataProductViewerState.openDataCube,
      `Can't open DataCube: no launcher is configured for this data product`,
    );
    const details = this.entitlementsDataProductDetails;
    const sourceData = {
      ...this.buildDataCubeSourceData(accessPointName, environmentName),
      ...extraSourceData,
    };
    try {
      DataProductTelemetryHelper.logEvent_OpenIntegratedProduct(
        this.applicationStore.telemetryService,
        {
          origin:
            details.origin instanceof V1_SdlcDeploymentDataProductOrigin
              ? {
                  type: DATAPRODUCT_TYPE.SDLC,
                  groupId: details.origin.group,
                  artifactId: details.origin.artifact,
                  versionId: details.origin.version,
                }
              : { type: DATAPRODUCT_TYPE.ADHOC },
          deploymentId: details.deploymentId,
          name: details.dataProduct.name,
          productIntegrationType: PRODUCT_INTEGRATION_TYPE.DATA_CUBE,
          accessPointPath: accessPointName,
          environmentClassification: details.lakehouseEnvironment?.type,
        },
        undefined,
      );
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create(
          DSL_DATAPRODUCT_EVENT.ERROR_LOG_OPEN_DATACUBE_FROM_AI_CHAT,
        ),
        error,
      );
    }
    openDataCube(sourceData);
  }

  generateOperationalUrlForIngestUrn(
    producerUrn?: string,
    ingestDefinitionUrn?: string,
  ): string | undefined {
    const baseUrl =
      this.dataProductViewerState.dataProductConfig?.producer?.operationalUrl;
    const ingestEnvironmentUrn = this.lakehouseIngestEnv?.ingestEnvironmentUrn;
    if (!baseUrl || !ingestEnvironmentUrn) {
      return undefined;
    }
    return openOperationUrlLink(
      baseUrl,
      ingestEnvironmentUrn,
      producerUrn,
      ingestDefinitionUrn,
    );
  }

  setAssociatedContracts(val: V1_LiteDataContract[] | undefined): void {
    this.associatedContracts = val;
  }

  setContractCreatorAPG(val: V1_AccessPointGroup | undefined) {
    this.contractCreatorAPG = val;
  }

  setContractViewerContractAndSubscription(
    val: V1_DataContractSubscriptions | undefined,
  ) {
    this.contractViewerContractAndSubscription = val;
  }

  setDataAccessRequestViewerState(
    val: DataAccessRequestState | undefined,
  ): void {
    this.dataAccessRequestViewerState = val;
  }

  setLakehouseIngestEnvironmentSummaries(
    summaries: IngestDeploymentServerConfig[],
  ): void {
    this.lakehouseIngestEnvironmentSummaries = summaries;
  }

  setLakehouseIngestEnv(env: IngestDeploymentServerConfig | undefined): void {
    this.lakehouseIngestEnv = env;
  }

  setLakehouseIngestEnvDetails(env: V1_IngestEnvironment | undefined): void {
    this.lakehouseIngestEnvDetails = env;
  }

  setEntitlementsEnv(envs: V1_EntitlementsUserEnv[] | undefined): void {
    this.userEntitlementsEnv = envs;
  }

  setDataProductOwners(owners: string[]): void {
    this.dataProductOwners = owners;
  }

  setProducerIngestUrns(urns: string[]): void {
    this.producerIngestUrns = urns;
  }

  setMissingIngests(val: string[]): void {
    this.missingIngests = val;
  }

  *fetchMissingIngests(
    tokenProvider: () => string | undefined,
  ): GeneratorFn<void> {
    try {
      yield this.fetchProducerURNList(tokenProvider);
      const artifact = (yield this.dataProductViewerState
        .dataProductArtifactPromise ?? Promise.resolve(undefined)) as
        | V1_DataProductArtifact
        | undefined;
      const perApg = (yield Promise.all(
        this.dataProductViewerState.apgStates.map((apgState) =>
          this.computeMissingIngestsForApg(apgState.apg.id, artifact),
        ),
      )) as string[][];
      this.setMissingIngests(Array.from(new Set(perApg.flat())));
    } catch (error) {
      assertErrorThrown(error);
      this.setMissingIngests([]);
    }
  }

  async fetchIngestEnvironmentDetails(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    if (!this.ingestEnvironmentFetchState.isInInitialState) {
      this.applicationStore.notificationService.notifyIllegalState(
        'Base store ingest environment details are re-initialized',
      );
      return;
    }

    this.ingestEnvironmentFetchState.inProgress();
    await Promise.all([
      this.fetchLakehouseIngestEnvironmentSummaries(tokenProvider),
      this.fetchLakehouseIngestEnv(tokenProvider),
      this.fetchEntitlementsEnvs(tokenProvider),
    ]);
    this.ingestEnvironmentFetchState.complete();
  }

  getDataRequests(token: string | undefined): Promise<V1_DataRequest[]> {
    if (!this.dataRequestsPromise) {
      this.dataRequestsPromise = this.lakehouseContractServerClient
        .getDataRequestsForDataProduct(
          this.entitlementsDataProductDetails.dataProduct.name,
          this.entitlementsDataProductDetails.deploymentId,
          token,
        )
        .then((rawResponse) =>
          V1_deserializeDataRequestsResponse(
            rawResponse,
            this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
          ),
        )
        .catch((error: unknown) => {
          this.dataRequestsPromise = undefined;
          throw error;
        });
    }
    return this.dataRequestsPromise;
  }

  getSystemAccountContractApprovedUsers(
    token: string | undefined,
  ): Promise<Record<string, PlainObject<V1_User>[]>> {
    if (!this.systemAccountContractApprovedUsersPromise) {
      const contractIds = (this.associatedContracts ?? [])
        .filter(contractContainsSystemAccount)
        .map((contract) => contract.guid);
      this.systemAccountContractApprovedUsersPromise = (
        contractIds.length === 0
          ? Promise.resolve({})
          : this.lakehouseContractServerClient.getApprovedUsersForDataContracts(
              contractIds,
              token,
            )
      ).catch((error: unknown) => {
        this.systemAccountContractApprovedUsersPromise = undefined;
        throw error;
      });
    }
    return this.systemAccountContractApprovedUsersPromise;
  }

  getCompletedDataRequestApprovedUsers(
    token: string | undefined,
  ): Promise<Record<string, PlainObject<V1_User>[]>> {
    if (!this.completedDataRequestApprovedUsersPromise) {
      this.completedDataRequestApprovedUsersPromise = this.getDataRequests(
        token,
      )
        .then((dataRequests) => {
          const completedRequestIds = dataRequests
            .filter((request) => request.state === V1_RequestState.COMPLETED)
            .map((request) => request.guid);
          return completedRequestIds.length === 0
            ? {}
            : (this.lakehouseContractServerClient.getApprovedUsersForCompletedDataRequests(
                completedRequestIds,
                token,
              ) as Promise<Record<string, PlainObject<V1_User>[]>>);
        })
        .catch((error: unknown) => {
          this.completedDataRequestApprovedUsersPromise = undefined;
          throw error;
        });
    }
    return this.completedDataRequestApprovedUsersPromise;
  }

  getApprovedWorkforceUsers(
    token: string | undefined,
  ): Promise<Record<string, PlainObject<V1_User>[]>> {
    if (!this.approvedWorkforceUsersPromise) {
      this.approvedWorkforceUsersPromise = this.lakehouseContractServerClient
        .getApprovedWorkforceUsersForDataProduct(
          this.entitlementsDataProductDetails.dataProduct.name,
          this.entitlementsDataProductDetails.deploymentId,
          token,
        )
        .catch((error: unknown) => {
          this.approvedWorkforceUsersPromise = undefined;
          throw error;
        });
    }
    return this.approvedWorkforceUsersPromise;
  }

  getUserDataContract(
    contractId: string,
    token: string | undefined,
  ): Promise<V1_DataContract | undefined> {
    if (!this.userDataContractsPromise) {
      this.userDataContractsPromise = this.lakehouseContractServerClient
        .getDataContractsByIds(this.userContractIds, false, token)
        .then(
          (rawResponse) =>
            new Map(
              V1_deserializeDataContractResponse(
                rawResponse,
                this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
              ).map((contract) => [
                contract.dataContract.guid,
                contract.dataContract,
              ]),
            ),
        )
        .catch((error: unknown) => {
          this.userDataContractsPromise = undefined;
          throw error;
        });
    }
    return this.userDataContractsPromise.then((dataContracts) =>
      dataContracts.get(contractId),
    );
  }

  async fetchContracts(tokenProvider: () => string | undefined): Promise<void> {
    this.dataRequestsPromise = undefined;
    this.systemAccountContractApprovedUsersPromise = undefined;
    this.completedDataRequestApprovedUsersPromise = undefined;
    this.approvedWorkforceUsersPromise = undefined;
    this.userDataContractsPromise = undefined;
    try {
      this.dataProductViewerState.apgStates.forEach((e) =>
        e.fetchingAccessState.inProgress(),
      );
      const didNode = new V1_AppDirNode();
      didNode.appDirId = this.entitlementsDataProductDetails.deploymentId;
      didNode.level = V1_AppDirLevel.DEPLOYMENT;

      // Fetch data product contracts and current user's contracts in parallel.
      // The user contracts call is fetched ONCE per data product (rather than
      // once per APG) for performance reasons. The result is shared across all
      // APG states.
      const [_contracts, rawUserContracts] = await Promise.all([
        this.lakehouseContractServerClient.getDataContractsForDataProduct(
          V1_ResourceType.ACCESS_POINT_GROUP,
          this.entitlementsDataProductDetails.dataProduct.name,
          this.entitlementsDataProductDetails.deploymentId,
          tokenProvider(),
        ),
        this.lakehouseContractServerClient.getContractsForUserOnDataProduct(
          this.applicationStore.identityService.currentUser,
          this.entitlementsDataProductDetails.dataProduct.name,
          this.entitlementsDataProductDetails.deploymentId,
          tokenProvider(),
        ),
      ]);

      const dataProductContracts =
        V1_liteDataContractsResponseModelSchemaToContracts(
          _contracts,
          this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
        );

      const userContracts = rawUserContracts.map((rawContract) =>
        deserialize(
          V1_liteDataContractWithUserStatusModelSchema(
            this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
          ),
          rawContract,
        ),
      );

      this.userContractIds = userContracts.map(
        (contract) => contract.contractResultLite.guid,
      );

      this.setAssociatedContracts(dataProductContracts);
      this.dataProductViewerState.apgStates.forEach((e) => {
        // eslint-disable-next-line no-void
        void e.handleDataProductContracts(
          dataProductContracts,
          userContracts,
          this.lakehouseContractServerClient,
          tokenProvider,
          this.dataAccessPlugins,
        );
      });
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.dataProductViewerState.apgStates.forEach((e) =>
        e.fetchingAccessState.complete(),
      );
    }
  }

  *init(tokenProvider: () => string | undefined): GeneratorFn<void> {
    yield Promise.all([
      this.fetchContracts(tokenProvider),
      this.fetchIngestEnvironmentDetails(tokenProvider),
      this.fetchDataProductOwners(tokenProvider),
      this.fetchDataProductDeploymentName(),
    ]);
    yield flowResult(this.fetchMissingIngests(tokenProvider));
  }

  /**
   * SDLC project coordinates for the data product this contract/request is
   * against, when available (`undefined` for adhoc data products).
   */
  private get originTelemetryContext(): Record<string, unknown> {
    const projectGAV = this.dataProductViewerState.projectGAV;
    return projectGAV
      ? {
          groupId: projectGAV.groupId,
          artifactId: projectGAV.artifactId,
          versionId: projectGAV.versionId,
        }
      : {};
  }

  logCreatingContract(
    request: PlainObject<V1_CreateContractPayload>,
    consumerType: string,
    error: string | undefined,
  ): void {
    const data =
      error === undefined
        ? {
            ...request,
            ...this.originTelemetryContext,
            consumerType: consumerType,
            status: DSL_DATAPRODUCT_EVENT_STATUS.SUCCESS,
          }
        : {
            ...request,
            ...this.originTelemetryContext,
            consumerType: consumerType,
            status: DSL_DATAPRODUCT_EVENT_STATUS.FAILURE,
            error: error,
          };
    this.applicationStore.telemetryService.logEvent(
      DSL_DATAPRODUCT_EVENT.CREATE_CONTRACT,
      data,
    );
  }

  *createContract(
    consumer: V1_OrganizationalScope,
    description: string,
    group: V1_AccessPointGroup,
    tokenProvider: () => string | undefined,
    consumerType: string,
  ): GeneratorFn<void> {
    try {
      this.creatingContractState.inProgress();
      const request = serialize(
        V1_createContractPayloadModelSchema(
          this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
        ),
        {
          description,
          resourceId: this.product.name,
          resourceType: V1_ResourceType.ACCESS_POINT_GROUP,
          deploymentId: this.entitlementsDataProductDetails.deploymentId,
          accessPointGroup: group.id,
          consumer,
        } satisfies V1_CreateContractPayload,
      ) as PlainObject<V1_CreateContractPayload>;
      try {
        const contractsAndSubscriptions = V1_deserializeDataContractResponse(
          (yield this.lakehouseContractServerClient.createContract(
            request,
            tokenProvider(),
          )) as PlainObject<V1_DataContractsResponse>,
          this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
        );
        const associatedContractAndSubscription = contractsAndSubscriptions[0];
        // Only if the user has requested a contract for themself do we update the associated contract.
        if (
          associatedContractAndSubscription?.dataContract.consumer instanceof
            V1_AdhocTeam &&
          associatedContractAndSubscription.dataContract.consumer.users.some(
            (u) => u.name === this.applicationStore.identityService.currentUser,
          )
        ) {
          const apgState = this.dataProductViewerState.apgStates.find(
            (e) => e.apg === group,
          );
          apgState?.setAssociatedUserContract(
            associatedContractAndSubscription.dataContract,
            this.lakehouseContractServerClient,
            tokenProvider,
          );
        }

        this.setContractCreatorAPG(undefined);
        this.setContractViewerContractAndSubscription(
          associatedContractAndSubscription,
        );
        this.applicationStore.notificationService.notifySuccess(
          `Contract created, please go to contract view for pending tasks`,
        );
        this.logCreatingContract(request, consumerType, undefined);
        yield this.fetchContracts(tokenProvider);
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.notificationService.notifyError(
          `${error.message}`,
        );
        this.logCreatingContract(request, consumerType, error.message);
      }
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.creatingContractState.complete();
    }
  }

  *createWorkflowRequest(
    consumer: V1_OrganizationalScope,
    description: string,
    group: V1_AccessPointGroup,
    tokenProvider: () => string | undefined,
    consumerType: string,
  ): GeneratorFn<void> {
    try {
      this.creatingWorkflowRequestState.inProgress();
      const request = serialize(
        V1_createDataAccessRequestPayloadModelSchema(
          this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
        ),
        {
          description,
          resourceId: this.product.name,
          deploymentId: this.entitlementsDataProductDetails.deploymentId,
          accessPointGroup: group.id,
          consumer,
        } satisfies V1_CreateDataAccessRequestPayload,
      ) as PlainObject<V1_CreateDataAccessRequestPayload>;
      try {
        const response = V1_deserializeDataRequestsWithWorkflowResponse(
          (yield this.lakehouseContractServerClient.createDataAccessRequest(
            request,
            tokenProvider(),
          )) as PlainObject<V1_DataRequestsWithWorkflowResponse>,
          this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
        );
        if (response.length > 0) {
          const dataRequestWithWorkflow = guaranteeNonNullable(response[0]);
          const guid = dataRequestWithWorkflow.dataRequest.guid;
          this.setContractCreatorAPG(undefined);
          this.applicationStore.notificationService.notifySuccess(
            `Data access request created successfully`,
          );
          const authClient = this.lakehouseContractServerClient;
          const plugins =
            this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins();
          const viewerState = new PermitDataAccessRequestState(
            guid,
            this.applicationStore,
            this.permitWorkflowServerClient,
            this.dataProductViewerState.userSearchService,
            {
              authServerClient: authClient,
              initialData: dataRequestWithWorkflow,
              fetchFresh: async (token) => {
                const raw = await authClient.getDataAccessRequestWithWorkflow(
                  guid,
                  token,
                );
                return V1_deserializeDataRequestsWithWorkflowResponse(
                  raw,
                  plugins,
                )[0];
              },
              ...(this.getTaskPageUrl
                ? { getTaskPageUrl: this.getTaskPageUrl }
                : {}),
            },
          );
          this.setDataAccessRequestViewerState(viewerState);

          // Update the APG button state if the current user belongs to the consumer's org
          const orgNodeCode = this.dataAccessPlugins
            .map((p) => p.getOrganizationalNodeCode?.(consumer))
            .find(isNonNullable);
          if (orgNodeCode) {
            const apgState = this.dataProductViewerState.apgStates.find(
              (s) => s.apg.id === group.id,
            );
            if (apgState) {
              // eslint-disable-next-line no-void
              void apgState.checkAndSetAccessForOrgRequest(
                orgNodeCode,
                guid,
                V1_RequestState.SUBMITTED_FOR_APPROVALS,
                this.dataAccessPlugins,
                tokenProvider(),
              );
            }
          }
        }
        this.applicationStore.telemetryService.logEvent(
          DSL_DATAPRODUCT_EVENT.CREATE_CONTRACT,
          {
            ...request,
            ...this.originTelemetryContext,
            consumerType,
            status: DSL_DATAPRODUCT_EVENT_STATUS.SUCCESS,
            requestType: 'workflow',
          },
        );
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.notificationService.notifyError(
          `${error.message}`,
        );
        this.applicationStore.telemetryService.logEvent(
          DSL_DATAPRODUCT_EVENT.CREATE_CONTRACT,
          {
            ...request,
            ...this.originTelemetryContext,
            consumerType,
            status: DSL_DATAPRODUCT_EVENT_STATUS.FAILURE,
            error: error.message,
            requestType: 'workflow',
          },
        );
      }
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.creatingWorkflowRequestState.complete();
    }
  }

  *createContractsForAPGs(
    consumer: V1_OrganizationalScope,
    description: string,
    groups: V1_AccessPointGroup[],
    tokenProvider: () => string | undefined,
    consumerType: string,
  ): GeneratorFn<void> {
    if (groups.length === 0) {
      return;
    }
    try {
      this.creatingContractState.inProgress();
      const results = (yield Promise.all(
        groups.map(async (group) => {
          const request = serialize(
            V1_createContractPayloadModelSchema(
              this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
            ),
            {
              description,
              resourceId: this.product.name,
              resourceType: V1_ResourceType.ACCESS_POINT_GROUP,
              deploymentId: this.entitlementsDataProductDetails.deploymentId,
              accessPointGroup: group.id,
              consumer,
            } satisfies V1_CreateContractPayload,
          ) as PlainObject<V1_CreateContractPayload>;
          try {
            const contractsAndSubscriptions =
              V1_deserializeDataContractResponse(
                (await this.lakehouseContractServerClient.createContract(
                  request,
                  tokenProvider(),
                )) as unknown as PlainObject<V1_DataContractsResponse>,
                this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
              );
            const associatedContractAndSubscription =
              contractsAndSubscriptions[0];
            if (
              associatedContractAndSubscription?.dataContract
                .consumer instanceof V1_AdhocTeam &&
              associatedContractAndSubscription.dataContract.consumer.users.some(
                (u) =>
                  u.name === this.applicationStore.identityService.currentUser,
              )
            ) {
              const apgState = this.dataProductViewerState.apgStates.find(
                (e) => e.apg === group,
              );
              apgState?.setAssociatedUserContract(
                associatedContractAndSubscription.dataContract,
                this.lakehouseContractServerClient,
                tokenProvider,
              );
            }
            this.logCreatingContract(request, consumerType, undefined);
            return { kind: 'success' as const, groupId: group.id };
          } catch (error) {
            assertErrorThrown(error);
            this.logCreatingContract(request, consumerType, error.message);
            return {
              kind: 'failure' as const,
              groupId: group.id,
              error: error.message,
            };
          }
        }),
      )) as Array<
        | { kind: 'success'; groupId: string }
        | { kind: 'failure'; groupId: string; error: string }
      >;

      const succeededGroupIds = results
        .filter((r) => r.kind === 'success')
        .map((r) => r.groupId);
      const failures = results
        .filter(
          (r): r is { kind: 'failure'; groupId: string; error: string } =>
            r.kind === 'failure',
        )
        .map((r) => ({ groupId: r.groupId, error: r.error }));

      this.setContractCreatorAPG(undefined);

      if (succeededGroupIds.length > 0 && failures.length === 0) {
        this.applicationStore.notificationService.notifySuccess(
          `Contracts created for ${succeededGroupIds.length} access point group(s), please review pending tasks from each contract view`,
        );
      } else if (succeededGroupIds.length > 0 && failures.length > 0) {
        this.applicationStore.notificationService.notifyWarning(
          `Contracts created for ${succeededGroupIds.length} of ${groups.length} access point group(s). Failed: ${failures
            .map((f) => `${f.groupId} (${f.error})`)
            .join(', ')}`,
        );
      } else {
        this.applicationStore.notificationService.notifyError(
          `Failed to create contracts for all ${groups.length} access point group(s). Errors: ${failures
            .map((f) => `${f.groupId} (${f.error})`)
            .join(', ')}`,
        );
      }
      yield this.fetchContracts(tokenProvider);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.creatingContractState.complete();
    }
  }

  *createWorkflowRequestsForAPGs(
    consumer: V1_OrganizationalScope,
    description: string,
    groups: V1_AccessPointGroup[],
    tokenProvider: () => string | undefined,
    consumerType: string,
  ): GeneratorFn<void> {
    if (groups.length === 0) {
      return;
    }
    try {
      this.creatingWorkflowRequestState.inProgress();
      const orgNodeCode = this.dataAccessPlugins
        .map((p) => p.getOrganizationalNodeCode?.(consumer))
        .find(isNonNullable);
      const results = (yield Promise.all(
        groups.map(async (group) => {
          const request = serialize(
            V1_createDataAccessRequestPayloadModelSchema(
              this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
            ),
            {
              description,
              resourceId: this.product.name,
              deploymentId: this.entitlementsDataProductDetails.deploymentId,
              accessPointGroup: group.id,
              consumer,
            } satisfies V1_CreateDataAccessRequestPayload,
          ) as PlainObject<V1_CreateDataAccessRequestPayload>;
          try {
            const response = V1_deserializeDataRequestsWithWorkflowResponse(
              (await this.lakehouseContractServerClient.createDataAccessRequest(
                request,
                tokenProvider(),
              )) as unknown as PlainObject<V1_DataRequestsWithWorkflowResponse>,
              this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
            );
            if (response.length > 0) {
              const dataRequestWithWorkflow = guaranteeNonNullable(response[0]);
              const guid = dataRequestWithWorkflow.dataRequest.guid;
              if (orgNodeCode) {
                const apgState = this.dataProductViewerState.apgStates.find(
                  (s) => s.apg.id === group.id,
                );
                if (apgState) {
                  // eslint-disable-next-line no-void
                  void apgState.checkAndSetAccessForOrgRequest(
                    orgNodeCode,
                    guid,
                    V1_RequestState.SUBMITTED_FOR_APPROVALS,
                    this.dataAccessPlugins,
                    tokenProvider(),
                  );
                }
              }
            }
            this.applicationStore.telemetryService.logEvent(
              DSL_DATAPRODUCT_EVENT.CREATE_CONTRACT,
              {
                ...request,
                consumerType,
                status: DSL_DATAPRODUCT_EVENT_STATUS.SUCCESS,
                requestType: 'workflow',
              },
            );
            return { kind: 'success' as const, groupId: group.id };
          } catch (error) {
            assertErrorThrown(error);
            this.applicationStore.telemetryService.logEvent(
              DSL_DATAPRODUCT_EVENT.CREATE_CONTRACT,
              {
                ...request,
                consumerType,
                status: DSL_DATAPRODUCT_EVENT_STATUS.FAILURE,
                error: error.message,
                requestType: 'workflow',
              },
            );
            return {
              kind: 'failure' as const,
              groupId: group.id,
              error: error.message,
            };
          }
        }),
      )) as Array<
        | { kind: 'success'; groupId: string }
        | { kind: 'failure'; groupId: string; error: string }
      >;

      const succeededGroupIds = results
        .filter((r) => r.kind === 'success')
        .map((r) => r.groupId);
      const failures = results
        .filter(
          (r): r is { kind: 'failure'; groupId: string; error: string } =>
            r.kind === 'failure',
        )
        .map((r) => ({ groupId: r.groupId, error: r.error }));

      this.setContractCreatorAPG(undefined);

      if (succeededGroupIds.length > 0 && failures.length === 0) {
        this.applicationStore.notificationService.notifySuccess(
          `Data access requests created for ${succeededGroupIds.length} access point group(s)`,
        );
      } else if (succeededGroupIds.length > 0 && failures.length > 0) {
        this.applicationStore.notificationService.notifyWarning(
          `Data access requests created for ${succeededGroupIds.length} of ${groups.length} access point group(s). Failed: ${failures
            .map((f) => `${f.groupId} (${f.error})`)
            .join(', ')}`,
        );
      } else {
        this.applicationStore.notificationService.notifyError(
          `Failed to create data access requests for all ${groups.length} access point group(s). Errors: ${failures
            .map((f) => `${f.groupId} (${f.error})`)
            .join(', ')}`,
        );
      }
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.creatingWorkflowRequestState.complete();
    }
  }

  async fetchLakehouseIngestEnvironmentSummaries(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    try {
      const discoveryEnvironments = (
        await this.lakehousePlatformServerClient.getIngestEnvironmentSummaries(
          tokenProvider(),
        )
      ).map((e: PlainObject<IngestDeploymentServerConfig>) =>
        IngestDeploymentServerConfig.serialization.fromJson(e),
      );
      this.setLakehouseIngestEnvironmentSummaries(discoveryEnvironments);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create(DSL_DATAPRODUCT_EVENT.FETCH_INGEST_ENV_FAILURE),
        `Unable to load lakehouse environment summaries: ${error.message}`,
      );
    }
  }

  async fetchLakehouseIngestEnv(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    try {
      const did = this.entitlementsDataProductDetails.deploymentId;
      const ingestEnv =
        await this.lakehousePlatformServerClient.findProducerServer(
          did,
          undefined,
          tokenProvider(),
        );
      const ingestServerUrl =
        IngestDeploymentServerConfig.serialization.fromJson(ingestEnv);
      this.setLakehouseIngestEnv(ingestServerUrl);
      try {
        const rawIngestEnvDetails =
          await this.lakehouseIngestServerClient.getIngestEnvironment(
            ingestServerUrl.ingestServerUrl,
            tokenProvider(),
          );
        this.setLakehouseIngestEnvDetails(
          V1_deserializeIngestEnvironment(rawIngestEnvDetails),
        );
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.logService.warn(
          LogEvent.create(DSL_DATAPRODUCT_EVENT.FETCH_INGEST_ENV_FAILURE),
          `Unable to load lakehouse ingest env details for ${ingestServerUrl.ingestEnvironmentUrn}: ${error.message}`,
        );
      }
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create(DSL_DATAPRODUCT_EVENT.FETCH_INGEST_ENV_FAILURE),
        `Unable to find lakehouse ingest env with did: ${this.entitlementsDataProductDetails.deploymentId}, error: ${error.message}`,
      );
    }
  }

  async fetchProducerURNList(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    if (!this.lakehouseIngestEnv) {
      this.fetchingProducerIngestUrnsState.fail();
      return;
    }
    this.fetchingProducerIngestUrnsState.inProgress();
    const token = tokenProvider();
    try {
      const ingestEnv = this.lakehouseIngestEnv;
      const producerEnv = guaranteeNonNullable(
        this.entitlementsDataProductDetails.lakehouseEnvironment
          ?.producerEnvironmentName,
      );
      const urns = await this.lakehouseIngestServerClient.getIngestDefinitions(
        producerEnv,
        ingestEnv.ingestServerUrl,
        token,
      );
      this.setProducerIngestUrns(urns);
      this.fetchingProducerIngestUrnsState.pass();
    } catch (error) {
      assertErrorThrown(error);
      this.fetchingProducerIngestUrnsState.fail();
      this.applicationStore.logService.warn(
        LogEvent.create(DSL_DATAPRODUCT_EVENT.FETCH_INGEST_ENV_FAILURE),
        `Unable to load producer ingest definitions for did ${this.entitlementsDataProductDetails.deploymentId}: ${error.message}`,
      );
    }
  }

  async computeMissingIngestsForApg(
    accessPointGroupId: string,
    artifact: V1_DataProductArtifact | undefined,
  ): Promise<string[]> {
    const origin = this.entitlementsDataProductDetails.origin;
    if (
      !this.fetchingProducerIngestUrnsState.hasSucceeded ||
      !(origin instanceof V1_SdlcDeploymentDataProductOrigin) ||
      !artifact ||
      !this.lakehouseIngestEnv
    ) {
      return [];
    }
    const context: ResolvedMissingIngestsContext = {
      accessPointGroupId,
      deploymentId: this.entitlementsDataProductDetails.deploymentId,
      dataProductName: this.entitlementsDataProductDetails.dataProduct.name,
      gavCoordinates: {
        groupId: origin.group,
        artifactId: origin.artifact,
        versionId: origin.version,
      },
      artifact,
      v1DataProduct: this.product,
    };
    const input: MissingIngestsInput = {
      producerUrns: this.producerIngestUrns,
      ingestEnvironment: this.lakehouseIngestEnv.environmentClassification,
      plugins:
        this.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
      graphManager: this.graphManagerState.graphManager,
    };
    return runMissingIngestsCheckForArtifact(context, input);
  }

  async fetchEntitlementsEnvs(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    try {
      const envs =
        await this.lakehouseContractServerClient.getUserEntitlementEnvs(
          this.applicationStore.identityService.currentUser,
          tokenProvider(),
        );
      this.setEntitlementsEnv(envs.users);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create(DSL_DATAPRODUCT_EVENT.FETCH_INGEST_ENV_FAILURE),
        `Unable to load entitlements envs: ${error.message}`,
      );
    }
  }

  async fetchDataProductOwners(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    this.fetchingDataProductOwnersState.inProgress();
    try {
      const rawOwnershipResponse =
        await this.lakehouseContractServerClient.getOwnersForDid(
          this.entitlementsDataProductDetails.deploymentId,
          tokenProvider(),
        );
      const owners = this.dataAccessPlugins.flatMap(
        (plugin) =>
          plugin.handleDataProductOwnersResponse?.(rawOwnershipResponse) ?? [],
      );
      this.setDataProductOwners(owners);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create('data-product.fetchDataProductOwners.failure'),
        `Unable to fetch data product owners: ${error.message}`,
      );
    } finally {
      this.fetchingDataProductOwnersState.complete();
    }
  }

  setSubscriptionTargets(targets: V1_DataSubscriptionTarget[]): void {
    this.subscriptionTargets = targets;
  }

  /**
   * Fetches the available subscription targets once per store instance.
   * Subsequent calls are no-ops while a fetch is in-flight or has completed.
   */
  async fetchSubscriptionTargets(
    tokenProvider: () => string | undefined,
  ): Promise<void> {
    if (!this.fetchingSubscriptionTargetsState.isInInitialState) {
      return;
    }
    this.fetchingSubscriptionTargetsState.inProgress();
    try {
      const rawResponse =
        await this.lakehouseContractServerClient.getSubscriptionTargets(
          tokenProvider(),
        );
      const targets =
        V1_deserializeDataSubscriptionTargetsResponse(rawResponse).targets;
      this.setSubscriptionTargets(targets);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create('data-product.fetchSubscriptionTargets.failure'),
        `Unable to fetch subscription targets: ${error.message}`,
      );
    } finally {
      this.fetchingSubscriptionTargetsState.complete();
    }
  }

  async fetchDeploymentNames(
    deploymentIds: number[],
  ): Promise<DeploymentNameResponse[]> {
    const deploymentLegendServiceUrl =
      this.dataProductViewerState.dataProductConfig?.producer
        ?.deploymentLegendServiceUrl;
    if (!deploymentLegendServiceUrl || !deploymentIds.length) {
      return [];
    }
    try {
      const result =
        (await this.graphManagerState.graphManager.executeLegendUserService(
          deploymentLegendServiceUrl,
          { env: 'PROD', deploymentIds },
          EXECUTION_SERIALIZATION_FORMAT.PURE_TDSOBJECT,
        )) as DeploymentNameResponse[];
      return result;
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create('data-product.fetchDeploymentNames.failure'),
        `Unable to fetch deployment names: ${error.message}`,
      );
      return [];
    }
  }

  setDeploymentName(val: DeploymentNameResponse | undefined): void {
    this.deploymentNameResponse = val;
  }

  async fetchDataProductDeploymentName(): Promise<void> {
    if (this.fetchingDeploymentNameState.isInProgress) {
      return;
    }
    this.fetchingDeploymentNameState.inProgress();
    try {
      const deploymentId = this.entitlementsDataProductDetails.deploymentId;
      const result = await this.fetchDeploymentNames([deploymentId]);
      const match = result.find(
        (appDir) => appDir['Deployment Id'] === deploymentId,
      );
      this.setDeploymentName(match);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.logService.warn(
        LogEvent.create('data-product.fetchDataProductDeploymentName.failure'),
        `Unable to fetch data product deployment name: ${error.message}`,
      );
    } finally {
      this.fetchingDeploymentNameState.complete();
    }
  }
}
