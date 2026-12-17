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

import type { GenericLegendApplicationStore } from '@finos/legend-application';
import {
  type V1_AccessPointGroup,
  type V1_ContractUserStatusResponse,
  type V1_DataSubScriptionBaseResponse,
  type V1_DataRequest,
  type V1_DataSubscription,
  type V1_DataSubscriptionResponse,
  type V1_DataSubscriptionTarget,
  type V1_LiteDataContract,
  type V1_LiteDataContractWithUserStatus,
  type V1_User,
  V1_AccessPointGroupReference,
  V1_ContractUserStatusResponseModelSchema,
  V1_CreateDataRequestSubscriptionInput,
  V1_CreateDataRequestSubscriptionInputModelSchema,
  V1_CreateContractSubscriptionInput,
  V1_CreateContractSubscriptionInputModelSchema,
  V1_DataContract,
  V1_DataContractApprovedUsersResponseModelSchema,
  V1_UserModelSchema,
  V1_dataSubscriptionModelSchema,
  V1_DataSubscriptionResponseModelSchema,
  V1_deserializeDataContractResponse,
  V1_deserializeDataRequestsResponse,
  V1_deserializeDataRequestsWithWorkflowResponse,
  V1_EnrichedUserApprovalStatus,
  V1_deserializeOrgMembersResponse,
  V1_RequestState,
} from '@finos/legend-graph';
import {
  type GeneratorFn,
  type PlainObject,
  ActionState,
  assertErrorThrown,
  guaranteeNonNullable,
  isNonNullable,
  NetworkClientError,
  HttpStatus,
  uuid,
} from '@finos/legend-shared';
import { makeAutoObservable, action, observable, flow, computed } from 'mobx';
import { deserialize, serialize } from 'serializr';
import {
  dataContractContainsAccessGroup,
  contractContainsSystemAccount,
} from '../../utils/DataContractUtils.js';
import type { DataProductDataAccess_LegendApplicationPlugin_Extension } from '../DataProductDataAccess_LegendApplicationPlugin_Extension.js';
import type { DataProductDataAccessState } from './DataProductDataAccessState.js';
import type { DataProductViewerState } from './DataProductViewerState.js';
import {
  type LakehouseContractServerClient,
  LakehouseComputeResourceGrantResponse,
  LakehouseAccessPointGroupComputes,
  LakehouseCompute,
  LakehouseConsumerGrantResponse,
} from '@finos/legend-server-lakehouse';
import {
  DSL_DATAPRODUCT_EVENT,
  DSL_DATAPRODUCT_EVENT_STATUS,
} from '../../__lib__/DSL_DataProduct_Event.js';
import { DataProductAccessPointState } from './DataProductAccessPointState.js';
import { PermitDataAccessRequestState } from './DataAccess/PermitDataAccessRequestState.js';
import type { DataAccessRequestState } from './DataAccess/DataAccessRequestState.js';
import {
  DATA_PRODUCT_VIEWER_SECTION,
  generateAnchorForAccessPointGroup,
  generateAnchorForSection,
} from '../ProductViewerNavigation.js';

export enum AccessPointGroupAccess {
  // can be used to indicate fetching or resyncing of group access
  UNKNOWN = 'UNKNOWN',

  SUBMITTED_FOR_APPROVALS = 'SUBMITTED_FOR_APPROVALS',
  PENDING_MANAGER_APPROVAL = 'PENDING_MANAGER_APPROVAL',
  PENDING_DATA_OWNER_APPROVAL = 'PENDING_DATA_OWNER_APPROVAL',
  APPROVED = 'APPROVED',
  DENIED = 'DENIED',
  NO_ACCESS = 'NO_ACCESS',
  ENTERPRISE = 'ENTERPRISE', // Used to indicate that the group is available for all users in the organization
}

// What a subscription can be created against: an approved contract or data request
export enum SubscriptionSourceType {
  CONTRACT = 'Contract',
  DATA_REQUEST = 'Data Request',
}

export enum V1_UserApprovalPriority {
  NO_PRIORITY = 0,
  SUBMITTED_FOR_APPROVALS_PRIORITY = 1,
  PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL_PRIORITY = 2,
  PENDING_DATA_OWNER_APPROVAL_PRIORITY = 3,
  APPROVED_PRIORITY = 4,
}

// Ranks a user's approval status by how far along the approval process it is, so that
// when a user has multiple contracts for the same access point group (e.g. a duplicate
// request submitted by someone else on their behalf), the most advanced one (e.g. an
// approved contract) is never masked by a less advanced one (e.g. a pending duplicate).
export const V1_USER_APPROVAL_STAGE_PRIORITY: Record<
  V1_EnrichedUserApprovalStatus,
  number
> = {
  [V1_EnrichedUserApprovalStatus.UNKNOWN]: V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.REVOKED]: V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.CLOSED]: V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.DENIED]: V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.NO_ACCESS]:
    V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.ENTERPRISE]:
    V1_UserApprovalPriority.NO_PRIORITY,
  [V1_EnrichedUserApprovalStatus.SUBMITTED_FOR_APPROVALS]:
    V1_UserApprovalPriority.SUBMITTED_FOR_APPROVALS_PRIORITY,
  [V1_EnrichedUserApprovalStatus.PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL]:
    V1_UserApprovalPriority.PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL_PRIORITY,
  [V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL]:
    V1_UserApprovalPriority.PENDING_DATA_OWNER_APPROVAL_PRIORITY,
  [V1_EnrichedUserApprovalStatus.APPROVED]:
    V1_UserApprovalPriority.APPROVED_PRIORITY,
};

export class DataProductAPGState {
  readonly dataProductViewerState: DataProductViewerState;
  readonly applicationStore: GenericLegendApplicationStore;
  readonly apg: V1_AccessPointGroup;
  readonly accessPointStates: DataProductAccessPointState[];
  readonly id = uuid();

  subscriptions: V1_DataSubscription[] = [];
  // Completed (approved) data requests for this access point group
  approvedDataRequests: V1_DataRequest[] = [];

  apgContracts: V1_LiteDataContract[] = [];
  // ASSUMPTION: one contract per user per group;
  // false here mentions contracts have not been fetched
  associatedUserContract: V1_DataContract | undefined | false = false;
  userAccessStatus: V1_EnrichedUserApprovalStatus | undefined = undefined;
  consumerGrant: LakehouseConsumerGrantResponse | undefined = undefined;
  consumerGrantNotFound = false;
  private consumerGrantPollingTimer: ReturnType<typeof setTimeout> | undefined =
    undefined;

  associatedSystemAccountContractsAndApprovedUsers: {
    contract: V1_LiteDataContract;
    approvedUsers: V1_User[];
  }[] = [];

  approvedWorkforceUsers: V1_User[] = [];

  computes: LakehouseCompute[] = [];
  readonly fetchingApprovedWorkforceUsersState = ActionState.create();

  // Fallback: access derived from data requests when no contract exists
  dataRequestAccess: V1_EnrichedUserApprovalStatus | undefined = undefined;
  dataRequestGuid: string | undefined = undefined;
  dataAccessRequestViewerState: DataAccessRequestState | undefined = undefined;
  readonly fetchingDataRequestAccessState = ActionState.create();

  readonly fetchingAccessState = ActionState.create();
  readonly pollingConsumerGrantState = ActionState.create();
  readonly handlingContractsState = ActionState.create();
  readonly fetchingUserAccessState = ActionState.create();
  readonly fetchingApprovedContractsState = ActionState.create();
  readonly fetchingSubscriptionsState = ActionState.create();
  readonly creatingSubscriptionState = ActionState.create();
  readonly fetchingComputesState = ActionState.create();
  readonly linkingComputeState = ActionState.create();

  constructor(
    group: V1_AccessPointGroup,
    dataProductViewerState: DataProductViewerState,
  ) {
    makeAutoObservable(this, {
      handleContractClick: action,
      handleDataProductContracts: action,
      apgContracts: observable,
      associatedUserContract: observable,
      userAccessStatus: observable,
      associatedSystemAccountContractsAndApprovedUsers: observable,
      approvedWorkforceUsers: observable,
      setApprovedWorkforceUsers: action,
      fetchApprovedWorkforceUsers: flow,
      computes: observable,
      setComputes: action,
      fetchComputes: flow,
      linkCompute: flow,
      setApgContracts: action,
      setAssociatedUserContract: action,
      fetchAndSetAssociatedSystemAccountContracts: flow,
      subscriptions: observable,
      approvedDataRequests: observable,
      setApprovedDataRequests: action,
      createDataRequestSubscription: flow,
      isCollapsed: computed,
      fetchingSubscriptionsState: observable,
      creatingSubscriptionState: observable,
      createSubscription: flow,
      setSubscriptions: action,
      fetchUserAccessStatus: flow,
      setUserAccessStatus: action,
      canCreateSubscription: computed,
      lakehouseTargetEnvironments: computed,
      allApprovedUsers: computed,
      consumerGrant: observable,
      consumerGrantNotFound: observable,
      setConsumerGrant: action,
      setConsumerGrantNotFound: action,
      pollConsumerGrant: flow,
      isEntitlementsSyncing: computed,
      dataRequestAccess: observable,
      dataRequestGuid: observable,
      dataAccessRequestViewerState: observable,
      setDataRequestAccess: action,
    });

    this.apg = group;
    this.dataProductViewerState = dataProductViewerState;
    this.applicationStore = dataProductViewerState.applicationStore;
    this.dataProductViewerState.layoutState.sectionCollapseState.registerChild(
      generateAnchorForSection(DATA_PRODUCT_VIEWER_SECTION.DATA_ACCESS),
      this.anchor,
    );
    this.accessPointStates = this.apg.accessPoints.map(
      (ap) => new DataProductAccessPointState(this, ap),
    );
  }

  get anchor(): string {
    return generateAnchorForAccessPointGroup(this.apg.id);
  }

  get isCollapsed(): boolean {
    return this.dataProductViewerState.layoutState.sectionCollapseState.isSectionCollapsed(
      this.anchor,
    );
  }

  setIsCollapsed(isCollapsed: boolean): void {
    this.dataProductViewerState.layoutState.sectionCollapseState.setSectionsCollapsed(
      this.anchor,
      isCollapsed,
    );
  }

  get access(): AccessPointGroupAccess {
    const publicStereotype =
      this.dataProductViewerState.dataProductConfig?.publicStereotype;
    if (
      publicStereotype &&
      this.apg.stereotypes.filter(
        (stereotype) =>
          stereotype.profile === publicStereotype.profile &&
          stereotype.value === publicStereotype.stereotype,
      ).length > 0
    ) {
      return AccessPointGroupAccess.ENTERPRISE;
    }
    if (
      this.associatedUserContract === false ||
      this.fetchingDataRequestAccessState.isInProgress
    ) {
      return AccessPointGroupAccess.UNKNOWN;
    } else if (
      this.userAccessStatus ===
        V1_EnrichedUserApprovalStatus.SUBMITTED_FOR_APPROVALS ||
      this.dataRequestAccess ===
        V1_EnrichedUserApprovalStatus.SUBMITTED_FOR_APPROVALS
    ) {
      return AccessPointGroupAccess.SUBMITTED_FOR_APPROVALS;
    } else if (
      this.userAccessStatus ===
        V1_EnrichedUserApprovalStatus.PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL ||
      this.dataRequestAccess ===
        V1_EnrichedUserApprovalStatus.PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL
    ) {
      return AccessPointGroupAccess.PENDING_MANAGER_APPROVAL;
    } else if (
      this.userAccessStatus ===
        V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL ||
      this.dataRequestAccess ===
        V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL
    ) {
      return AccessPointGroupAccess.PENDING_DATA_OWNER_APPROVAL;
    } else if (
      this.userAccessStatus === V1_EnrichedUserApprovalStatus.APPROVED ||
      this.dataRequestAccess === V1_EnrichedUserApprovalStatus.APPROVED
    ) {
      return AccessPointGroupAccess.APPROVED;
    } else if (
      this.userAccessStatus === V1_EnrichedUserApprovalStatus.DENIED ||
      this.dataRequestAccess === V1_EnrichedUserApprovalStatus.DENIED
    ) {
      return AccessPointGroupAccess.DENIED;
    } else {
      return AccessPointGroupAccess.NO_ACCESS;
    }
  }

  setDataRequestAccess(
    val: V1_EnrichedUserApprovalStatus | undefined,
    guid?: string,
  ): void {
    this.dataRequestAccess = val;
    this.dataRequestGuid = guid;
  }

  get canCreateSubscription(): boolean {
    return (
      (this.associatedUserContract instanceof V1_DataContract &&
        this.userAccessStatus === V1_EnrichedUserApprovalStatus.APPROVED) ||
      this.associatedSystemAccountContractsAndApprovedUsers.some(
        (contract) => contract.approvedUsers.length > 0,
      ) ||
      this.approvedDataRequests.length > 0
    );
  }

  /**
   * The compute platforms it is deployed to. A model access point group can
   * declare targets with no Lakehouse access point to carry them.
   */
  get lakehouseTargetEnvironments(): string[] {
    return Array.from(
      new Set([
        ...(this.apg.targets ?? []),
        ...this.accessPointStates.flatMap(
          (accessPointState) => accessPointState.lakehouseTargetEnvironments,
        ),
      ]),
    );
  }

  setApgContracts(val: V1_LiteDataContract[]): void {
    this.apgContracts = val;
  }

  setAssociatedUserContract(
    val: V1_DataContract | undefined,
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
    userAccessStatus?: V1_EnrichedUserApprovalStatus,
  ): void {
    this.associatedUserContract = val;

    if (this.associatedUserContract) {
      if (userAccessStatus) {
        this.applyUserAccessStatus(
          this.associatedUserContract.guid,
          userAccessStatus,
          lakehouseContractServerClient,
          tokenProvider,
        );
      } else {
        this.fetchUserAccessStatus(
          this.associatedUserContract.guid,
          lakehouseContractServerClient,
          tokenProvider,
        );
      }
    }
  }

  *fetchAndSetAssociatedSystemAccountContracts(
    systemAccountContracts: V1_LiteDataContract[],
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    this.fetchingApprovedContractsState.inProgress();
    try {
      if (systemAccountContracts.length === 0) {
        this.associatedSystemAccountContractsAndApprovedUsers = [];
        return;
      }
      const dataAccessState =
        this.dataProductViewerState.dataProductDataAccessState;
      const rawApprovedUsersByContractId = (yield dataAccessState
        ? dataAccessState.getSystemAccountContractApprovedUsers(token)
        : lakehouseContractServerClient.getApprovedUsersForDataContracts(
            systemAccountContracts.map((contract) => contract.guid),
            token,
          )) as Record<string, PlainObject<V1_User>[]>;
      this.associatedSystemAccountContractsAndApprovedUsers =
        systemAccountContracts.map((contract) => ({
          contract,
          approvedUsers:
            deserialize(V1_DataContractApprovedUsersResponseModelSchema, {
              approvedUsers: rawApprovedUsersByContractId[contract.guid] ?? [],
            }).approvedUsers ?? [],
        }));
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Error fetching approved users for contract: ${error.message}`,
      );
    } finally {
      this.fetchingApprovedContractsState.complete();
    }
  }

  /**
   * Every approved user of the access point group, each with its type: the
   * users from the workforce users endpoint and completed data requests, plus
   * the users approved through system account contracts. Deduplicated by name.
   */
  get allApprovedUsers(): V1_User[] {
    const usersByName = new Map<string, V1_User>();
    [
      ...this.approvedWorkforceUsers,
      ...this.associatedSystemAccountContractsAndApprovedUsers.flatMap(
        (entry) => entry.approvedUsers,
      ),
    ].forEach((user) => {
      if (!usersByName.has(user.name)) {
        usersByName.set(user.name, user);
      }
    });
    return Array.from(usersByName.values());
  }

  setApprovedWorkforceUsers(users: V1_User[]): void {
    this.approvedWorkforceUsers = users;
  }

  setComputes(computes: LakehouseCompute[]): void {
    this.computes = computes;
  }

  // Not cached: every open of Manage Computes refetches. If this proves slow
  // and users reopen it often for the same user and APG, a cache keyed on that
  // pair (here or in lakehouse-entitlements) may be worth adding.
  *fetchComputes(
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    if (this.fetchingComputesState.isInProgress) {
      return;
    }
    this.fetchingComputesState.inProgress();
    this.fetchingComputesState.setMessage(undefined);
    this.setComputes([]);
    let succeeded = false;
    try {
      const details = guaranteeNonNullable(
        this.dataProductViewerState.entitlementsDataProductDetails,
        'Entitlements data product details are required to fetch computes',
      );
      const [apgComputes] =
        (yield lakehouseContractServerClient.getAccessPointGroupComputes(
          [
            {
              dataProductName: details.dataProduct.name,
              deploymentId: details.deploymentId,
              accessPointGroupName: this.apg.id,
            },
          ],
          token,
        )) as PlainObject<LakehouseAccessPointGroupComputes>[];
      const { computeResources, error } =
        LakehouseAccessPointGroupComputes.serialization.fromJson(
          guaranteeNonNullable(
            apgComputes,
            'No computes returned for the access point group',
          ),
        );
      if (error) {
        throw new Error(error);
      }
      this.setComputes(computeResources ?? []);
      succeeded = true;
    } catch (error) {
      assertErrorThrown(error);
      this.fetchingComputesState.setMessage(error.message);
    } finally {
      this.fetchingComputesState.complete(succeeded);
    }
  }

  logLinkingCompute(
    compute: LakehouseCompute,
    error: string | undefined,
  ): void {
    const data = {
      dataProduct: this.dataProductViewerState.product.path,
      accessPointGroup: this.apg.id,
      computeUrn: compute.computeUrn,
      engine: compute.engine,
      ...(error === undefined
        ? { status: DSL_DATAPRODUCT_EVENT_STATUS.SUCCESS }
        : { status: DSL_DATAPRODUCT_EVENT_STATUS.FAILURE, error }),
    };
    this.applicationStore.telemetryService.logEvent(
      DSL_DATAPRODUCT_EVENT.LINK_COMPUTE,
      data,
    );
  }

  *linkCompute(
    compute: LakehouseCompute,
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<boolean> {
    this.linkingComputeState.inProgress();
    let succeeded = false;
    try {
      const details = guaranteeNonNullable(
        this.dataProductViewerState.entitlementsDataProductDetails,
        'Entitlements data product details are required to link a compute',
      );
      const response =
        LakehouseComputeResourceGrantResponse.serialization.fromJson(
          (yield lakehouseContractServerClient.createComputeResourceGrant(
            {
              computeUrn: compute.computeUrn,
              engine: compute.engine,
              grantee: {
                _type: 'APGGrantee',
                dataProductId: details.dataProduct.name,
                deploymentId: details.deploymentId,
                accessPointGroup: this.apg.id,
              },
            },
            token,
          )) as PlainObject<LakehouseComputeResourceGrantResponse>,
        );
      if (!response.success) {
        throw new Error(
          response.exceptionAsString ??
            `Failed to link compute ${compute.computeUrn}`,
        );
      }
      // LakehouseCompute isn't observable, so replace it to re-render
      this.setComputes(
        this.computes.map((existing) =>
          existing.computeUrn === compute.computeUrn
            ? Object.assign(new LakehouseCompute(), existing, { linked: true })
            : existing,
        ),
      );
      this.applicationStore.notificationService.notifySuccess(
        `Linked compute ${compute.computeResourceName ?? compute.computeUrn} to ${this.apg.title ?? this.apg.id}`,
      );
      succeeded = true;
      this.logLinkingCompute(compute, undefined);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Unable to link compute: ${error.message}`,
      );
      this.logLinkingCompute(compute, error.message);
    } finally {
      this.linkingComputeState.complete(succeeded);
    }
    return succeeded;
  }

  *fetchApprovedWorkforceUsers(
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    this.fetchingApprovedWorkforceUsersState.inProgress();
    try {
      const details = guaranteeNonNullable(
        this.dataProductViewerState.entitlementsDataProductDetails,
        'Entitlements data product details are required to fetch approved workforce users',
      );
      const dataAccessState =
        this.dataProductViewerState.dataProductDataAccessState;
      const users = (yield dataAccessState
        ? dataAccessState
            .getApprovedWorkforceUsers(token)
            .then((approvedUsersByAccessPointGroup) =>
              (approvedUsersByAccessPointGroup[this.apg.id] ?? []).map((user) =>
                deserialize(V1_UserModelSchema, user),
              ),
            )
        : lakehouseContractServerClient
            .getApprovedWorkforceUsersForAPG(
              details.dataProduct.name,
              details.deploymentId,
              this.apg.id,
              token,
            )
            .then(
              (rawResponse) =>
                deserialize(
                  V1_DataContractApprovedUsersResponseModelSchema,
                  rawResponse,
                ).approvedUsers ?? [],
            )) as V1_User[];
      const approvedUsers = new Map(users.map((u) => [u.name, u]));

      // Also surface users whose access came from a completed data request
      // (rather than a data contract), via the completed-requests approved
      // users endpoint. Isolated in its own try/catch so a failure here
      // (e.g. these newer endpoints not yet deployed in an environment)
      // doesn't discard the contract-based approved users fetched above.
      try {
        const dataRequests = (yield this.fetchDataProductDataRequests(
          lakehouseContractServerClient,
          token,
        )) as V1_DataRequest[];
        const completedRequestIds = dataRequests
          .filter(
            (request) =>
              request.state === V1_RequestState.COMPLETED &&
              request.resource instanceof V1_AccessPointGroupReference &&
              request.resource.accessPointGroup === this.apg.id,
          )
          .map((request) => request.guid);

        if (completedRequestIds.length > 0) {
          const rawApprovedUsersByRequestId = (yield dataAccessState
            ? dataAccessState.getCompletedDataRequestApprovedUsers(token)
            : lakehouseContractServerClient.getApprovedUsersForCompletedDataRequests(
                completedRequestIds,
                token,
              )) as Record<string, PlainObject<V1_User>[]>;
          completedRequestIds
            .flatMap(
              (requestId) =>
                deserialize(V1_DataContractApprovedUsersResponseModelSchema, {
                  approvedUsers: rawApprovedUsersByRequestId[requestId] ?? [],
                }).approvedUsers ?? [],
            )
            .forEach((user) => {
              if (!approvedUsers.has(user.name)) {
                approvedUsers.set(user.name, user);
              }
            });
        }
      } catch (error) {
        assertErrorThrown(error);
        this.applicationStore.notificationService.notifyWarning(
          `Could not fetch approved users from completed data requests: ${error.message}`,
        );
      }

      this.setApprovedWorkforceUsers(Array.from(approvedUsers.values()));
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Error fetching approved users for access point group: ${error.message}`,
      );
    } finally {
      this.fetchingApprovedWorkforceUsersState.complete();
    }
  }

  setUserAccessStatus(val: V1_EnrichedUserApprovalStatus | undefined): void {
    this.userAccessStatus = val;
  }

  setConsumerGrant(val: LakehouseConsumerGrantResponse | undefined): void {
    this.consumerGrant = val;
  }

  setConsumerGrantNotFound(val: boolean): void {
    this.consumerGrantNotFound = val;
  }

  get isEntitlementsSyncing(): boolean {
    if (this.userAccessStatus !== V1_EnrichedUserApprovalStatus.APPROVED) {
      return false;
    }
    if (this.consumerGrantNotFound) {
      return false;
    }
    if (!this.consumerGrant) {
      return true;
    }
    const currentUser =
      this.applicationStore.identityService.currentUser.toLowerCase();
    return !(
      this.consumerGrant.users?.some(
        (user) => user.username.toLowerCase() === currentUser,
      ) ?? false
    );
  }

  stopPollingConsumerGrant(): void {
    if (this.consumerGrantPollingTimer) {
      clearTimeout(this.consumerGrantPollingTimer);
      this.consumerGrantPollingTimer = undefined;
    }
  }

  *pollConsumerGrant(
    contractId: string,
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
  ): GeneratorFn<void> {
    this.stopPollingConsumerGrant();
    this.pollingConsumerGrantState.inProgress();
    const poll = async (): Promise<void> => {
      try {
        const rawResponse =
          await lakehouseContractServerClient.getConsumerGrantsByContractId(
            contractId,
            tokenProvider(),
          );
        const response =
          LakehouseConsumerGrantResponse.serialization.fromJson(rawResponse);
        this.setConsumerGrant(response);
        const currentUser =
          this.applicationStore.identityService.currentUser.toLowerCase();
        const userFound =
          response.users?.some(
            (user) => user.username.toLowerCase() === currentUser,
          ) ?? false;
        if (!userFound) {
          this.consumerGrantPollingTimer = setTimeout(() => {
            poll().catch(() => {});
          }, 5000);
        } else {
          this.pollingConsumerGrantState.complete();
        }
      } catch (error) {
        assertErrorThrown(error);
        if (
          error instanceof NetworkClientError &&
          error.response.status === HttpStatus.NOT_FOUND
        ) {
          this.setConsumerGrantNotFound(true);
        } else {
          this.applicationStore.notificationService.notifyError(
            `Error fetching consumer grants: ${error.message}`,
          );
        }
        this.pollingConsumerGrantState.complete();
      }
    };
    yield poll();
  }

  setApprovedDataRequests(val: V1_DataRequest[]): void {
    this.approvedDataRequests = val;
  }

  setSubscriptions(val: V1_DataSubscription[]): void {
    this.subscriptions = val;
  }

  async handleDataProductContracts(
    contracts: V1_LiteDataContract[],
    userContracts: V1_LiteDataContractWithUserStatus[],
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
    dataAccessPlugins?: DataProductDataAccess_LegendApplicationPlugin_Extension[],
  ): Promise<void> {
    try {
      this.handlingContractsState.inProgress();

      const entitlementsDataProductDetails =
        this.dataProductViewerState.entitlementsDataProductDetails;
      const matchingUserContracts = userContracts.filter((contract) =>
        dataContractContainsAccessGroup(
          this.apg,
          contract.contractResultLite,
          entitlementsDataProductDetails?.dataProduct.name,
          entitlementsDataProductDetails?.deploymentId,
        ),
      );
      // A user can end up with more than one contract for the same access point group,
      // e.g. a duplicate request submitted by someone else on their behalf while an
      // earlier request of theirs is already approved. Always surface the contract
      // furthest along in the approval process so an approved contract is never masked
      // by a stale/duplicate pending one.
      const userLiteContract = matchingUserContracts.reduce<
        V1_LiteDataContractWithUserStatus | undefined
      >((best, candidate) => {
        if (
          !best ||
          V1_USER_APPROVAL_STAGE_PRIORITY[candidate.status] >
            V1_USER_APPROVAL_STAGE_PRIORITY[best.status]
        ) {
          return candidate;
        }
        return best;
      }, undefined);

      const dataAccessState =
        this.dataProductViewerState.dataProductDataAccessState;
      const userContract = !userLiteContract
        ? undefined
        : dataAccessState
          ? await dataAccessState.getUserDataContract(
              userLiteContract.contractResultLite.guid,
              tokenProvider(),
            )
          : V1_deserializeDataContractResponse(
              await lakehouseContractServerClient.getDataContract(
                userLiteContract.contractResultLite.guid,
                true,
                tokenProvider(),
              ),
              this.dataProductViewerState.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
            )[0]?.dataContract;

      this.setAssociatedUserContract(
        userContract,
        lakehouseContractServerClient,
        tokenProvider,
        userLiteContract?.status,
      );

      const isContractActive =
        userContract &&
        userLiteContract &&
        [
          V1_EnrichedUserApprovalStatus.APPROVED,
          V1_EnrichedUserApprovalStatus.SUBMITTED_FOR_APPROVALS,
          V1_EnrichedUserApprovalStatus.PENDING_CONSUMER_PRIVILEGE_MANAGER_APPROVAL,
          V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL,
        ].includes(userLiteContract.status);
      if (!isContractActive && dataAccessPlugins) {
        // eslint-disable-next-line no-void
        void this.fetchDataRequestAccessFallback(
          lakehouseContractServerClient,
          tokenProvider,
          dataAccessPlugins,
        );
      }

      const accessPointGroupContracts = contracts.filter((_contract) =>
        dataContractContainsAccessGroup(
          this.apg,
          _contract,
          entitlementsDataProductDetails?.dataProduct.name,
          entitlementsDataProductDetails?.deploymentId,
        ),
      );

      this.setApgContracts(accessPointGroupContracts);

      const systemAccountContracts = accessPointGroupContracts.filter(
        contractContainsSystemAccount,
      );
      this.fetchAndSetAssociatedSystemAccountContracts(
        systemAccountContracts,
        lakehouseContractServerClient,
        tokenProvider(),
      );
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Error fetching your access to access point group ${this.apg.id}: ${error.message}`,
      );
    } finally {
      this.handlingContractsState.complete();
    }
  }

  /**
   * Fallback: When no contract exists for the user, check data requests.
   * Fetches data requests for this data product + DID, checks if
   * current user is a member of the org for any matching request,
   * and updates button access state accordingly.
   */
  async fetchDataRequestAccessFallback(
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
    dataAccessPlugins: DataProductDataAccess_LegendApplicationPlugin_Extension[],
  ): Promise<void> {
    this.fetchingDataRequestAccessState.inProgress();
    try {
      const token = tokenProvider();
      const entitlementsDataProductDetails =
        this.dataProductViewerState.entitlementsDataProductDetails;
      if (!entitlementsDataProductDetails) {
        return;
      }

      const dataRequests = (
        await this.fetchDataProductDataRequests(
          lakehouseContractServerClient,
          token,
        )
      ).filter(
        (request) =>
          request.resource instanceof V1_AccessPointGroupReference &&
          request.resource.accessPointGroup === this.apg.id,
      );

      if (dataRequests.length === 0) {
        return;
      }

      const currentUser =
        this.applicationStore.identityService.currentUser.toLowerCase();
      const orgMembersPlugin = dataAccessPlugins.find(
        (p) => p.getOrgMembers !== undefined,
      );

      if (!orgMembersPlugin?.getOrgMembers) {
        return;
      }

      const getOrgMembers =
        orgMembersPlugin.getOrgMembers.bind(orgMembersPlugin);

      const candidates: {
        access: V1_EnrichedUserApprovalStatus;
        guid: string;
      }[] = [];
      for (const request of dataRequests) {
        const orgNodeCode = dataAccessPlugins
          .map((p) => p.getOrganizationalNodeCode?.(request.consumer))
          .find(isNonNullable);
        if (!orgNodeCode) {
          continue;
        }
        const matched = await this.checkOrgMembership(
          getOrgMembers,
          orgNodeCode,
          token,
          currentUser,
        );
        if (!matched) {
          continue;
        }
        const access = this.mapRequestStateToAccess(request.state);
        if (access) {
          candidates.push({ access, guid: request.guid });
        }
      }
      const best = candidates.reduce<(typeof candidates)[number] | undefined>(
        (bestSoFar, candidate) => {
          if (
            !bestSoFar ||
            V1_USER_APPROVAL_STAGE_PRIORITY[candidate.access] >
              V1_USER_APPROVAL_STAGE_PRIORITY[bestSoFar.access]
          ) {
            return candidate;
          }
          return bestSoFar;
        },
        undefined,
      );
      if (best) {
        this.setDataRequestAccess(best.access, best.guid);
      }
    } catch (error) {
      assertErrorThrown(error);
    } finally {
      this.fetchingDataRequestAccessState.complete();
    }
  }

  /**
   * Check if a given user is a member of the specified organizational node.
   */
  private async checkOrgMembership(
    getOrgMembers: NonNullable<
      DataProductDataAccess_LegendApplicationPlugin_Extension['getOrgMembers']
    >,
    orgNodeCode: string,
    token: string | undefined,
    currentUser: string,
  ): Promise<boolean> {
    try {
      const orgMembersResponse = await getOrgMembers(
        orgNodeCode,
        token,
        this.applicationStore,
      );
      const orgMembers = V1_deserializeOrgMembersResponse(orgMembersResponse);
      return orgMembers.some((m) => m.kerberos.toLowerCase() === currentUser);
    } catch {
      return false;
    }
  }

  /**
   * After creating an organizational data request, check if the current user
   * is a member of the request's org and update the access state accordingly.
   */
  async checkAndSetAccessForOrgRequest(
    orgNodeCode: string,
    requestGuid: string,
    requestState: V1_RequestState,
    dataAccessPlugins: DataProductDataAccess_LegendApplicationPlugin_Extension[],
    token: string | undefined,
  ): Promise<void> {
    // Skip if access already resolved or the initial fallback is still running
    if (
      this.dataRequestAccess ||
      this.fetchingDataRequestAccessState.isInProgress
    ) {
      return;
    }
    const orgMembersPlugin = dataAccessPlugins.find(
      (p) => p.getOrgMembers !== undefined,
    );
    if (!orgMembersPlugin?.getOrgMembers) {
      return;
    }
    const currentUser =
      this.applicationStore.identityService.currentUser.toLowerCase();
    const matched = await this.checkOrgMembership(
      orgMembersPlugin.getOrgMembers.bind(orgMembersPlugin),
      orgNodeCode,
      token,
      currentUser,
    );
    if (matched) {
      this.setAccessFromRequestState(requestState, requestGuid);
    }
  }

  private setAccessFromRequestState(
    state: V1_RequestState,
    guid: string,
  ): void {
    const access = this.mapRequestStateToAccess(state);
    if (access) {
      this.setDataRequestAccess(access, guid);
    }
  }

  private mapRequestStateToAccess(
    state: V1_RequestState,
  ): V1_EnrichedUserApprovalStatus | undefined {
    switch (state) {
      case V1_RequestState.SUBMITTED_FOR_APPROVALS:
        return V1_EnrichedUserApprovalStatus.SUBMITTED_FOR_APPROVALS;
      case V1_RequestState.PENDING_INVALIDATION:
        return V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL;
      case V1_RequestState.COMPLETED:
        return V1_EnrichedUserApprovalStatus.APPROVED;
      case V1_RequestState.REJECTED:
        return V1_EnrichedUserApprovalStatus.DENIED;
      default:
        return undefined;
    }
  }

  handleContractClick(dataAccessState: DataProductDataAccessState): void {
    switch (this.access) {
      case AccessPointGroupAccess.NO_ACCESS:
      case AccessPointGroupAccess.DENIED:
        dataAccessState.setContractCreatorAPG(this.apg);
        break;
      case AccessPointGroupAccess.SUBMITTED_FOR_APPROVALS:
      case AccessPointGroupAccess.PENDING_MANAGER_APPROVAL:
      case AccessPointGroupAccess.PENDING_DATA_OWNER_APPROVAL:
      case AccessPointGroupAccess.APPROVED: {
        const contractRank = this.userAccessStatus
          ? V1_USER_APPROVAL_STAGE_PRIORITY[this.userAccessStatus]
          : V1_UserApprovalPriority.NO_PRIORITY;
        const requestRank = this.dataRequestAccess
          ? V1_USER_APPROVAL_STAGE_PRIORITY[this.dataRequestAccess]
          : V1_UserApprovalPriority.NO_PRIORITY;
        if (this.dataRequestGuid && requestRank > contractRank) {
          this.handleDataRequestClick(dataAccessState);
        } else if (this.associatedUserContract) {
          dataAccessState.setContractViewerContractAndSubscription({
            dataContract: this.associatedUserContract,
          });
        } else if (this.dataRequestGuid) {
          this.handleDataRequestClick(dataAccessState);
        }
        break;
      }
      default:
        break;
    }
  }

  private handleDataRequestClick(
    dataAccessState: DataProductDataAccessState,
  ): void {
    if (!this.dataRequestGuid) {
      return;
    }
    if (!this.dataAccessRequestViewerState) {
      const guid = this.dataRequestGuid;
      const authClient = dataAccessState.lakehouseContractServerClient;
      const plugins =
        this.dataProductViewerState.graphManagerState.pluginManager.getPureProtocolProcessorPlugins();
      this.dataAccessRequestViewerState = new PermitDataAccessRequestState(
        guid,
        this.applicationStore,
        dataAccessState.permitWorkflowServerClient,
        this.dataProductViewerState.userSearchService,
        {
          authServerClient: authClient,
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
          ...(dataAccessState.getTaskPageUrl
            ? { getTaskPageUrl: dataAccessState.getTaskPageUrl }
            : {}),
        },
      );
    }
    dataAccessState.setDataAccessRequestViewerState(
      this.dataAccessRequestViewerState,
    );
  }

  *fetchUserAccessStatus(
    contractId: string,
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
  ): GeneratorFn<void> {
    try {
      this.fetchingUserAccessState.inProgress();
      const rawUserStatus =
        (yield lakehouseContractServerClient.getContractUserStatus(
          contractId,
          this.applicationStore.identityService.currentUser,
          tokenProvider(),
        )) as PlainObject<V1_ContractUserStatusResponse>;
      this.applyUserAccessStatus(
        contractId,
        deserialize(V1_ContractUserStatusResponseModelSchema, rawUserStatus)
          .status,
        lakehouseContractServerClient,
        tokenProvider,
      );
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Error fetching user access status: ${error.message}`,
      );
    } finally {
      this.fetchingUserAccessState.complete();
    }
  }

  private applyUserAccessStatus(
    contractId: string,
    userStatus: V1_EnrichedUserApprovalStatus,
    lakehouseContractServerClient: LakehouseContractServerClient,
    tokenProvider: () => string | undefined,
  ): void {
    this.setUserAccessStatus(userStatus);
    if (userStatus === V1_EnrichedUserApprovalStatus.APPROVED) {
      this.pollConsumerGrant(
        contractId,
        lakehouseContractServerClient,
        tokenProvider,
      );
    }
  }

  private async fetchDataProductDataRequests(
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): Promise<V1_DataRequest[]> {
    const dataAccessState =
      this.dataProductViewerState.dataProductDataAccessState;
    if (dataAccessState) {
      return dataAccessState.getDataRequests(token);
    }
    const details = guaranteeNonNullable(
      this.dataProductViewerState.entitlementsDataProductDetails,
    );
    return V1_deserializeDataRequestsResponse(
      await lakehouseContractServerClient.getDataRequestsForDataProduct(
        details.dataProduct.name,
        details.deploymentId,
        token,
      ),
      this.dataProductViewerState.graphManagerState.pluginManager.getPureProtocolProcessorPlugins(),
    );
  }

  private async fetchApprovedDataRequests(
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): Promise<V1_DataRequest[]> {
    const details = this.dataProductViewerState.entitlementsDataProductDetails;
    if (!details) {
      return [];
    }
    try {
      return (
        await this.fetchDataProductDataRequests(
          lakehouseContractServerClient,
          token,
        )
      ).filter(
        (request) =>
          request.state === V1_RequestState.COMPLETED &&
          request.resource instanceof V1_AccessPointGroupReference &&
          request.resource.accessPointGroup === this.apg.id,
      );
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(
        `Error fetching data requests: ${error.message}`,
      );
      return [];
    }
  }

  *fetchSubscriptions(
    contracts: V1_LiteDataContract[],
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    try {
      this.fetchingSubscriptionsState.inProgress();
      const approvedDataRequests = (yield this.fetchApprovedDataRequests(
        lakehouseContractServerClient,
        token,
      )) as V1_DataRequest[];
      this.setApprovedDataRequests(approvedDataRequests);
      const rawSubscriptions = (
        (yield Promise.all([
          ...contracts.map(async (contract) =>
            lakehouseContractServerClient.getSubscriptionsForContract(
              contract.guid,
              token,
            ),
          ),
          ...approvedDataRequests.map(async (dataRequest) =>
            lakehouseContractServerClient.getSubscriptionsForDataRequest(
              dataRequest.guid,
              token,
            ),
          ),
        ])) as V1_DataSubscriptionResponse[]
      ).flatMap((response) => response.subscriptions ?? []);
      const subscriptions = rawSubscriptions.map((rawSubscription) =>
        deserialize(V1_dataSubscriptionModelSchema, rawSubscription),
      );
      this.setSubscriptions(subscriptions);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
    } finally {
      this.fetchingSubscriptionsState.complete();
    }
  }

  logCreatingSubscription(
    request: PlainObject<V1_DataSubScriptionBaseResponse>,
    error: string | undefined,
  ): void {
    const projectGAV = this.dataProductViewerState.projectGAV;
    const context = {
      dataProduct: this.dataProductViewerState.product.path,
      accessPointGroup: this.apg.id,
      ...(projectGAV
        ? {
            groupId: projectGAV.groupId,
            artifactId: projectGAV.artifactId,
            versionId: projectGAV.versionId,
          }
        : {}),
    };
    const data =
      error === undefined
        ? {
            ...request,
            ...context,
            status: DSL_DATAPRODUCT_EVENT_STATUS.SUCCESS,
          }
        : {
            ...request,
            ...context,
            status: DSL_DATAPRODUCT_EVENT_STATUS.FAILURE,
            error: error,
          };
    this.applicationStore.telemetryService.logEvent(
      DSL_DATAPRODUCT_EVENT.CREATE_SUBSCRIPTION,
      data,
    );
  }

  private async submitSubscriptionRequest(
    buildRequest: () => PlainObject<V1_DataSubScriptionBaseResponse>,
    send: (
      request: PlainObject<V1_DataSubScriptionBaseResponse>,
    ) => Promise<PlainObject<V1_DataSubscriptionResponse>>,
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): Promise<void> {
    let request: PlainObject<V1_DataSubScriptionBaseResponse> | undefined;
    let succeeded = false;
    try {
      this.creatingSubscriptionState.inProgress();
      request = buildRequest();
      const response = await send(request);
      guaranteeNonNullable(
        deserialize(V1_DataSubscriptionResponseModelSchema, response)
          .subscriptions?.[0],
        'No subscription returned from server',
      );
      this.applicationStore.notificationService.notifySuccess(
        `Subscription created`,
      );
      // eslint-disable-next-line no-void
      void this.fetchSubscriptions(
        this.apgContracts,
        lakehouseContractServerClient,
        token,
      );
      succeeded = true;
      this.logCreatingSubscription(request, undefined);
    } catch (error) {
      assertErrorThrown(error);
      this.applicationStore.notificationService.notifyError(`${error.message}`);
      if (request) {
        this.logCreatingSubscription(request, error.message);
      }
    } finally {
      this.creatingSubscriptionState.complete(succeeded);
    }
  }

  *createSubscription(
    contractId: string,
    target: V1_DataSubscriptionTarget,
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    yield this.submitSubscriptionRequest(
      () => {
        const input = new V1_CreateContractSubscriptionInput();
        input.contractId = contractId;
        input.target = target;
        return serialize(V1_CreateContractSubscriptionInputModelSchema, input);
      },
      (request) =>
        lakehouseContractServerClient.createSubscription(request, token),
      lakehouseContractServerClient,
      token,
    );
  }

  *createDataRequestSubscription(
    dataRequestId: string,
    target: V1_DataSubscriptionTarget,
    lakehouseContractServerClient: LakehouseContractServerClient,
    token: string | undefined,
  ): GeneratorFn<void> {
    yield this.submitSubscriptionRequest(
      () => {
        const input = new V1_CreateDataRequestSubscriptionInput();
        input.dataRequestId = dataRequestId;
        input.target = target;
        return serialize(
          V1_CreateDataRequestSubscriptionInputModelSchema,
          input,
        );
      },
      (request) =>
        lakehouseContractServerClient.createDataRequestSubscription(
          request,
          token,
        ),
      lakehouseContractServerClient,
      token,
    );
  }
}
