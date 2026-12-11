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

import type {
  V1_ContractUserStatusResponse,
  V1_CreateContractPayload,
  V1_CreateDataAccessRequestPayload,
  V1_CreateDataRequestSubscriptionInput,
  V1_CreateContractSubscriptionInput,
  V1_DataContractApprovedUsersResponse,
  V1_DataContractsResponse,
  V1_DataProductLitePaginatedResponse,
  V1_DataRequestsWithWorkflowResponse,
  V1_DataRequestTasksResponse,
  V1_DataSubscriptionResponse,
  V1_DataSubscriptionsPaginatedResponse,
  V1_DataSubscriptionTargetsResponse,
  V1_EntitlementsDataProductDetailsResponse,
  V1_EntitlementsDataProductLiteResponse,
  V1_EntitlementsLakehouseEnvironmentType,
  V1_EntitlementsUserEnvResponse,
  V1_InvalidateDataContractResponse,
  V1_LastValuesMapRecord,
  V1_LiteDataContractsPaginatedResponse,
  V1_LiteDataContractsResponse,
  V1_LiteDataContractWithUserStatus,
  V1_ContractUserStatusesResponse,
  V1_LiteDataRequestsResponse,
  V1_PaginationMetadataRecord,
  V1_PendingDataRequestTasksResponse,
  V1_PendingTasksResponse,
  V1_TaskResponse,
  V1_TaskStatus,
  V1_TaskStatusChangeResponse,
  V1_User,
  V1_UserPendingContractsRecord,
  V1_UserPendingContractsResponse,
} from '@finos/legend-graph';
import {
  AbstractServerClient,
  isObject,
  isString,
  NetworkClientError,
  type PlainObject,
  type ServerClientConfig,
} from '@finos/legend-shared';
import type { LakehouseConsumerGrantResponse } from './models/ConsumerGrants.js';
import type {
  LakehouseAccessPointGroupComputes,
  LakehouseAccessPointGroupRef,
  LakehouseComputeResourceGrantRequest,
  LakehouseComputeResourceGrantResponse,
} from './models/ComputeResourceGrant.js';

export type LakehouseContractServerClientConfig = ServerClientConfig;

// the infrastructure server returns `{ error }`, which NetworkClientError doesn't read
const withInfrastructureErrorMessage = async <T>(
  request: Promise<T>,
): Promise<T> => {
  try {
    return await request;
  } catch (error) {
    if (
      error instanceof NetworkClientError &&
      isObject(error.payload) &&
      'error' in error.payload &&
      isString(error.payload.error)
    ) {
      error.message = error.payload.error;
    }
    throw error;
  }
};

export class LakehouseContractServerClient extends AbstractServerClient {
  // auth
  private _token = (token?: string) => this.buildAuthorizationHeader(token);

  // ------------------------------------------- Data Contracts -------------------------------------------

  private _dataContracts = (): string => `${this.baseUrl}/datacontracts`;
  private _dataContractsReader = (): string =>
    `${this.baseUrl}/datacontractsReader`;

  getLiteDataContractsPaginated = (
    size: number,
    lastContractId: string | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataContractsPaginatedResponse>> =>
    this.get(
      `${this._dataContractsReader()}/litePaginated?size=${size}${lastContractId ? `&lastContractId=${lastContractId}` : ''}`,
      {},
      this._token(token),
    );

  getDataContract = (
    id: string,
    withMembers: boolean,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataContractsResponse>> =>
    this.get(
      `${this._dataContractsReader()}/${encodeURIComponent(id)}?withMembers=${withMembers}`,
      {},
      this._token(token),
    );

  getApprovedUsersForDataContract = (
    id: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataContractApprovedUsersResponse>> =>
    this.get(
      `${this._dataContractsReader()}/${encodeURIComponent(id)}/approvedUsers`,
      {},
      this._token(token),
    );

  getApprovedUsersForDataContracts = (
    ids: string[],
    token: string | undefined,
  ): Promise<Record<string, PlainObject<V1_User>[]>> =>
    this.post(
      `${this._dataContracts()}/approvedUsers`,
      ids,
      undefined,
      this._token(token),
    );

  getDataContractsByIds = (
    ids: string[],
    withMembers: boolean,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataContractsResponse>> =>
    this.post(
      `${this._dataContractsReader()}/query/byIds?withMembers=${withMembers}`,
      ids,
      undefined,
      this._token(token),
    );

  getApprovedWorkforceUsersForDataProduct = (
    resource: string,
    did: number,
    token: string | undefined,
  ): Promise<Record<string, PlainObject<V1_User>[]>> =>
    this.get(
      `${this._dataContractsReader()}/approvedWorkforceUsers/resource/${encodeURIComponent(resource)}/did/${encodeURIComponent(did)}`,
      {},
      this._token(token),
    );

  getApprovedWorkforceUsersForAPG = (
    resource: string,
    did: number,
    apg: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataContractApprovedUsersResponse>> =>
    this.get(
      `${this._dataContractsReader()}/approvedWorkforceUsers/resource/${encodeURIComponent(resource)}/did/${encodeURIComponent(did)}/apg/${encodeURIComponent(apg)}`,
      {},
      this._token(token),
    );

  getContractUserStatus = (
    contractId: string,
    userId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_ContractUserStatusResponse>> =>
    this.get(
      `${this._dataContractsReader()}/${encodeURIComponent(contractId)}/user/${encodeURIComponent(userId)}`,
      {},
      this._token(token),
    );

  getDataContractsFromDID = (
    body: PlainObject<AppendMode>[],
    token: string | undefined,
  ): Promise<PlainObject<V1_DataContractsResponse>> => {
    return this.post(
      `${this._dataContracts()}/query/accessPointsOwnedByDeployments`,
      body,
      undefined,
      this._token(token),
    );
  };

  getDataContractsForDataProduct = (
    resourceType: string,
    resourceId: string,
    did: number,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataContractsResponse>> => {
    return this.get(
      `${this._dataContracts()}/lite/resourceType/${encodeURIComponent(resourceType)}/resourceId/${encodeURIComponent(resourceId)}/did/${encodeURIComponent(did)}`,
      {},
      this._token(token),
    );
  };

  getContractsForUser = (
    user: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataContractWithUserStatus>[]> => {
    return this.get(
      `${this._dataContractsReader()}/user/${user}`,
      {},
      this._token(token),
    );
  };

  getContractsForUserOnDataProduct = (
    user: string,
    dataProductId: string,
    deploymentId: number,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataContractWithUserStatus>[]> =>
    this.get(
      `${this._dataContractsReader()}/user/${encodeURIComponent(user)}/resource/${encodeURIComponent(dataProductId)}/did/${encodeURIComponent(deploymentId)}`,
      {},
      this._token(token),
    );

  getContractsCreatedByUser = (
    user: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataContractWithUserStatus>[]> => {
    return this.get(
      `${this._dataContractsReader()}/createdBy/${user}`,
      {},
      this._token(token),
    );
  };

  getContractUserStatuses = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_ContractUserStatusesResponse>> =>
    this.get(
      `${this._dataContractsReader()}/${encodeURIComponent(contractId)}/userStatuses`,
      {},
      this._token(token),
    );

  getPendingContracts = (
    user: string | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_UserPendingContractsResponse>> => {
    return this.get(
      `${this._dataContractsReader()}/pendingContractsForUser`,
      {},
      this._token(token),
      { user },
    );
  };

  createContract = (
    contractRequest: PlainObject<V1_CreateContractPayload>,
    token: string | undefined,
  ): Promise<V1_DataContractsResponse> =>
    this.post(
      `${this._dataContracts()}`,
      contractRequest,
      undefined,
      this._token(token),
    );

  escalateUserOnContract = (
    contractId: string,
    user: string,
    forSystemAccount: boolean,
    token: string | undefined,
  ): Promise<PlainObject<V1_UserPendingContractsRecord>> =>
    this.post(
      `${this._dataContracts()}/escalate/${encodeURIComponent(contractId)}/user/${encodeURIComponent(user)}?forSystemAccount=${forSystemAccount}`,
      {},
      {},
      this._token(token),
    );

  invalidateContract = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_InvalidateDataContractResponse>> =>
    this.delete(
      `${this._dataContracts()}/invalidate/${encodeURIComponent(contractId)}`,
      {},
      {},
      this._token(token),
    );

  // ------------------------------------------- Tasks -------------------------------------------

  private _tasks = (): string => `${this.baseUrl}/datacontracts/tasks`;
  private _tasksReader = (): string => `${this._dataContractsReader()}/tasks`;
  private _contract_tasks = (): string =>
    `${this._tasksReader()}/query/contract`;

  getPendingTasks = (
    user: string | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_PendingTasksResponse>> => {
    return this.get(`${this._tasksReader()}/pending`, {}, this._token(token), {
      user,
    });
  };

  getTask = (
    taskId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_PendingTasksResponse>> => {
    return this.get(
      `${this._tasksReader()}/${encodeURIComponent(taskId)}`,
      {},
      this._token(token),
      undefined,
    );
  };

  getContractTasks = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_TaskResponse>> => {
    return this.get(
      `${this._contract_tasks()}/${encodeURIComponent(contractId)}`,
      {},
      this._token(token),
      {
        user: contractId,
      },
    );
  };

  approveTask = (
    id: string,
    token: string | undefined,
    justification: string | undefined,
  ): Promise<PlainObject<V1_TaskStatus>> =>
    this.post(
      `${this._tasks()}/${encodeURIComponent(id)}/approve`,
      {},
      {},
      this._token(token),
      { justification },
    );

  denyTask = (
    id: string,
    token: string | undefined,
    justification: string,
  ): Promise<PlainObject<V1_TaskStatus>> =>
    this.post(
      `${this._tasks()}/${encodeURIComponent(id)}/deny`,
      {},
      {},
      this._token(token),
      { justification },
    );

  approveTasks = (
    ids: string[],
    token: string | undefined,
    justification: string | undefined,
  ): Promise<Record<string, PlainObject<V1_TaskStatusChangeResponse>>> =>
    this.post(`${this._tasks()}/approve`, ids, undefined, this._token(token), {
      justification,
    });

  denyTasks = (
    ids: string[],
    token: string | undefined,
    justification: string,
  ): Promise<Record<string, PlainObject<V1_TaskStatusChangeResponse>>> =>
    this.post(`${this._tasks()}/deny`, ids, undefined, this._token(token), {
      justification,
    });

  // --------------------------------- Data Access Requests --------------------------------------

  private _dataAccessRequests = (): string => `${this.baseUrl}/datarequests`;

  getDataRequestsForDataProduct = (
    resourceId: string,
    did: number,
    token: string | undefined,
  ): Promise<PlainObject<V1_LiteDataRequestsResponse>> =>
    this.get(
      `${this._dataAccessRequests()}/lite/resourceType/${encodeURIComponent('ACCESS_POINT_GROUP')}/resourceId/${encodeURIComponent(resourceId)}/did/${encodeURIComponent(did)}`,
      {},
      this._token(token),
    );

  createDataAccessRequest = (
    requestPayload: PlainObject<V1_CreateDataAccessRequestPayload>,
    token: string | undefined,
  ): Promise<V1_DataRequestsWithWorkflowResponse> =>
    this.post(
      `${this._dataAccessRequests()}`,
      requestPayload,
      undefined,
      this._token(token),
    );

  getDataAccessRequestsCreatedBy = (
    userId: string,
    token: string | undefined,
  ): Promise<V1_DataRequestsWithWorkflowResponse> =>
    this.get(
      `${this._dataAccessRequests()}/withWorkflow/createdBy/${userId}`,
      {},
      this._token(token),
    );

  getDataAccessRequestWithWorkflow = (
    accessRequestId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataRequestsWithWorkflowResponse>> =>
    this.get(
      `${this._dataAccessRequests()}/${encodeURIComponent(accessRequestId)}/withWorkflow`,
      {},
      this._token(token),
    );

  getDataAccessRequestsWithWorkflow = (
    accessRequestIds: string[],
    token: string | undefined,
  ): Promise<PlainObject<V1_DataRequestsWithWorkflowResponse>> =>
    this.post(
      `${this._dataAccessRequests()}/withWorkflow/query/byIds`,
      accessRequestIds,
      undefined,
      this._token(token),
    );

  getDataAccessRequestTasks = (
    accessRequestId: string,
    token: string | undefined,
  ): Promise<V1_DataRequestTasksResponse> =>
    this.get(
      `${this.baseUrl}/datarequests/${encodeURIComponent(accessRequestId)}/tasks`,
      {},
      this._token(token),
    );

  getDataRequestWorkflows = (
    accessRequestId: string,
    token: string | undefined,
  ): Promise<PlainObject> =>
    this.get(
      `${this._dataAccessRequests()}/${encodeURIComponent(accessRequestId)}/workflows`,
      {},
      this._token(token),
    );

  escalateDataRequest = (
    requestId: string,
    taskId: string,
    justification: string,
    token: string | undefined,
  ): Promise<PlainObject> =>
    this.post(
      `${this._dataAccessRequests()}/${encodeURIComponent(requestId)}/tasks/${encodeURIComponent(taskId)}/escalate?justification=${encodeURIComponent(justification)}`,
      {},
      undefined,
      this._token(token),
    );

  getPendingDataRequestTasks = (
    user: string | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_PendingDataRequestTasksResponse>> =>
    this.get(
      `${this._dataAccessRequests()}/tasks/pending`,
      {},
      this._token(token),
      { user },
    );

  getApprovedUsersForCompletedDataRequests = (
    requestIds: string[],
    token: string | undefined,
  ): Promise<PlainObject<Record<string, PlainObject<V1_User>[]>>> =>
    this.post(
      `${this._dataAccessRequests()}/completed/approvedUsers/query/byIds`,
      requestIds,
      undefined,
      this._token(token),
    );

  // TODO: add implementations
  approveRequest = (
    _requestId: string,
    _taskId: string,
    _token: string | undefined,
  ): Promise<PlainObject> =>
    Promise.reject(new Error('approveRequest not yet implemented'));

  // TODO: add implementations
  denyRequest = (
    _requestId: string,
    _taskId: string,
    _token: string | undefined,
  ): Promise<PlainObject> =>
    Promise.reject(new Error('denyRequest not yet implemented'));

  // --------------------------------------- Subscriptions ---------------------------------------

  private _subscriptions = (): string => `${this.baseUrl}/subscriptions`;

  getAllSubscriptionsPaginated = (
    size: number,
    lastSubscriptionId: string | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionsPaginatedResponse>> =>
    this.get(
      `${this._subscriptions()}/paginated?size=${size}${lastSubscriptionId ? `&lastSubscriptionId=${encodeURIComponent(lastSubscriptionId)}` : ''}`,
      {},
      this._token(token),
    );

  getSubscriptionsForContract = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionResponse>[]> =>
    this.get(
      `${this._subscriptions()}/query/contract/${contractId}`,
      {},
      this._token(token),
    );

  createSubscription = (
    input: PlainObject<V1_CreateContractSubscriptionInput>,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionResponse>> =>
    this.post(this._subscriptions(), input, {}, this._token(token));

  getSubscriptionsForDataRequest = (
    dataRequestId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionResponse>> =>
    this.get(
      `${this._dataAccessRequests()}/subscriptions/query/${encodeURIComponent(dataRequestId)}`,
      {},
      this._token(token),
    );

  createDataRequestSubscription = (
    input: PlainObject<V1_CreateDataRequestSubscriptionInput>,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionResponse>> =>
    this.post(
      `${this._dataAccessRequests()}/subscription`,
      input,
      {},
      this._token(token),
    );

  getSubscriptionTargets = (
    token: string | undefined,
  ): Promise<PlainObject<V1_DataSubscriptionTargetsResponse>> =>
    this.get(`${this._subscriptions()}/targets`, {}, this._token(token));

  // --------------------------------------- Data Products ---------------------------------------

  private _dataProductsReader = (): string =>
    `${this.baseUrl}/dataproductsReader`;

  getDataProductsLitePaginated = (
    size: number = 1000,
    environmentType: V1_EntitlementsLakehouseEnvironmentType,
    lastDataProductId: string | undefined,
    lastDataProductDeploymentId: number | undefined,
    token: string | undefined,
  ): Promise<PlainObject<V1_DataProductLitePaginatedResponse>> =>
    this.get(
      `${this._dataProductsReader()}/lite/paginated`,
      {},
      this._token(token),
      {
        size,
        environmentType,
        lastDataProductId,
        lastDataProductDeploymentId,
      },
    );

  getAllLiteDataProducts = async (
    environmentType: V1_EntitlementsLakehouseEnvironmentType,
    size: number = 1000,
    token: string | undefined,
  ): Promise<PlainObject<V1_EntitlementsDataProductLiteResponse>> => {
    const allDataProducts: PlainObject[] = [];
    let lastDataProductId: string | undefined;
    let lastDataProductDeploymentId: number | undefined;
    let hasNextPage = true;

    while (hasNextPage) {
      const response: PlainObject<V1_DataProductLitePaginatedResponse> =
        await this.getDataProductsLitePaginated(
          size,
          environmentType,
          lastDataProductId,
          lastDataProductDeploymentId,
          token,
        );
      const products =
        (
          response.liteDataProductsResponse as
            | PlainObject<V1_EntitlementsDataProductLiteResponse>
            | undefined
        )?.dataProducts ?? [];
      allDataProducts.push(...(products as PlainObject[]));

      const metadata = response.paginationMetadataRecord as
        | PlainObject<V1_PaginationMetadataRecord>
        | undefined;
      hasNextPage = metadata?.hasNextPage === true;
      if (hasNextPage && metadata?.lastValuesMap) {
        const lastValues =
          metadata.lastValuesMap as PlainObject<V1_LastValuesMapRecord>;
        lastDataProductId = lastValues.id as string;
        lastDataProductDeploymentId = lastValues.deployment_id as number;
      }
    }

    return {
      dataProducts: allDataProducts,
    } as PlainObject<V1_EntitlementsDataProductLiteResponse>;
  };

  getDataProduct = (
    dataProductId: string,
    token: string | undefined,
  ): Promise<PlainObject<V1_EntitlementsDataProductDetailsResponse>> =>
    this.get(
      `${this._dataProductsReader()}/${dataProductId}`,
      {},
      this._token(token),
    );

  getDataProductByIdAndDID = (
    dataProductId: string,
    deploymentId: number,
    token: string | undefined,
  ): Promise<PlainObject<V1_EntitlementsDataProductDetailsResponse>> =>
    this.get(
      `${this._dataProductsReader()}/${dataProductId}/deployments/${deploymentId}`,
      {},
      this._token(token),
    );

  getDataProductsByIdsAndDIDs = (
    dataProductRefs: { id: string; deploymentId: number }[],
    token: string | undefined,
  ): Promise<PlainObject<V1_EntitlementsDataProductDetailsResponse>> =>
    this.post(
      `${this._dataProductsReader()}/query/byKeys`,
      dataProductRefs,
      undefined,
      this._token(token),
    );

  // --------------------------------------- Org Resolver  ---------------------------------------

  private _orgResolver = (): string => `${this.baseUrl}/orgResolver`;

  getUserEntitlementEnvs = (
    userId: string,
    token: string | undefined,
  ): Promise<V1_EntitlementsUserEnvResponse> =>
    this.get(
      `${this._orgResolver()}/${userId}/lakehouse/environment`,
      {},
      this._token(token),
    );

  // ------------------------------------- Consumer Entitlements-------------------------------------

  private _consumerEntitlements = (): string =>
    `${this.baseUrl}/entitle/consumer`;

  getConsumerGrantsByContractId = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject<LakehouseConsumerGrantResponse>> =>
    this.get(
      `${this._consumerEntitlements()}/sync/audit/grants/contracts/${contractId}`,
      {},
      this._token(token),
    );

  getContractSyncStatus = (
    contractId: string,
    token: string | undefined,
  ): Promise<PlainObject> =>
    this.get(
      `${this._consumerEntitlements()}/sync/status/contracts/${encodeURIComponent(contractId)}`,
      {},
      this._token(token),
    );

  // ------------------------------------------- Ref Data -------------------------------------------

  getOwnersForDid = (
    deploymentId: number,
    token: string | undefined,
  ): Promise<PlainObject> =>
    this.get(
      `${this.baseUrl}/referenceData/dataOwner/deploymentId/${deploymentId}`,
      {},
      this._token(token),
    );

  // ------------------------------------------- Compute Resources -------------------------------------------

  private _computeResource = (): string =>
    `${this.baseUrl}/infrastructure/computeResource`;

  /**
   * For each access point group: the user's linkable computes, plus the
   * computes already linked to it if the user is a member of it
   */
  getAccessPointGroupComputes = (
    accessPointGroups: LakehouseAccessPointGroupRef[],
    token: string | undefined,
  ): Promise<PlainObject<LakehouseAccessPointGroupComputes>[]> =>
    withInfrastructureErrorMessage(
      this.post(
        `${this._computeResource()}/fetchApgComputeResources`,
        accessPointGroups,
        {},
        this._token(token),
      ),
    );

  createComputeResourceGrant = (
    input: LakehouseComputeResourceGrantRequest,
    token: string | undefined,
  ): Promise<PlainObject<LakehouseComputeResourceGrantResponse>> =>
    withInfrastructureErrorMessage(
      this.post(
        `${this._computeResource()}/createGrant`,
        input,
        {},
        this._token(token),
      ),
    );
}
