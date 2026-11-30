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

import { describe, test, expect } from '@jest/globals';
import { flowResult } from 'mobx';
import { createSpy } from '@finos/legend-shared/test';
import {
  V1_LiteDataContract,
  V1_LiteDataContractWithUserStatus,
  V1_ContractUserEventRecord,
  V1_DataRequestUserEventRecord,
  V1_EntitlementsLakehouseEnvironmentType,
  V1_UserApprovalStatus,
  V1_PermitTaskAction,
  V1_Workflow,
  V1_EnrichedUserApprovalStatus,
  V1_ResourceType,
  type V1_DataRequestWithWorkflow,
  type V1_EntitlementsDataProductDetailsResponse,
  type V1_PureGraphManager,
} from '@finos/legend-graph';
import { guaranteeNonNullable, type PlainObject } from '@finos/legend-shared';
import { TEST__provideMockLegendMarketplaceBaseStore } from '../../../../components/__test-utils__/LegendMarketplaceStoreTestUtils.js';
import {
  TEST_FULL_PATH,
  TEST_GAV,
  mockDataProductDetailsResponse_sdlc,
} from '../../../../components/__test-utils__/TEST_DATA__ContractErrors.js';
import {
  EntitlementsDashboardState,
  ContractCreatedByUserDetails,
  TaskApprovalAction,
  TASK_ACTION_BATCH_SIZE,
} from '../EntitlementsDashboardState.js';
import { LakehouseEntitlementsStore } from '../LakehouseEntitlementsStore.js';

const PROD_DEPLOYMENT_ID = 100;
const PROD_PAR_DEPLOYMENT_ID = 200;

const createMockLiteDataContract = (
  guid: string,
  deploymentId: number,
  resourceId: string,
): V1_LiteDataContract => {
  const contract = new V1_LiteDataContract();
  contract.guid = guid;
  contract.deploymentId = deploymentId;
  contract.resourceId = resourceId;
  return contract;
};

const createMockContractWithUserStatus = (
  contract: V1_LiteDataContract,
): V1_LiteDataContractWithUserStatus => {
  const result = new V1_LiteDataContractWithUserStatus();
  result.contractResultLite = contract;
  result.user = 'test-user';
  return result;
};

const createMockTask = (
  taskId: string,
  dataContractId: string,
): V1_ContractUserEventRecord => {
  const task = new V1_ContractUserEventRecord();
  task.taskId = taskId;
  task.dataContractId = dataContractId;
  return task;
};

const callFilterByUserEnvironment = (
  dashboardState: EntitlementsDashboardState,
  pendingData: {
    tasks: V1_ContractUserEventRecord[];
    taskContractMap: Map<string, V1_LiteDataContract>;
  },
  contractsForUser: V1_LiteDataContractWithUserStatus[],
  contractsCreatedByUserMap: Map<string, ContractCreatedByUserDetails>,
  envMap: Map<number, string>,
  dataRequests: V1_DataRequestWithWorkflow[] = [],
): {
  filteredTasks: V1_ContractUserEventRecord[];
  filteredContractsForUser: V1_LiteDataContractWithUserStatus[];
  filteredCreatedByUserMap: Map<string, ContractCreatedByUserDetails>;
  filteredDataRequests: V1_DataRequestWithWorkflow[];
} =>
  (
    dashboardState as unknown as {
      filterByUserEnvironment: (
        pendingData: {
          tasks: V1_ContractUserEventRecord[];
          taskContractMap: Map<string, V1_LiteDataContract>;
        },
        contractsForUser: V1_LiteDataContractWithUserStatus[],
        contractsCreatedByUserMap: Map<string, ContractCreatedByUserDetails>,
        dataRequests: V1_DataRequestWithWorkflow[],
        envMap: Map<number, string>,
      ) => {
        filteredTasks: V1_ContractUserEventRecord[];
        filteredContractsForUser: V1_LiteDataContractWithUserStatus[];
        filteredCreatedByUserMap: Map<string, ContractCreatedByUserDetails>;
        filteredDataRequests: V1_DataRequestWithWorkflow[];
      };
    }
  ).filterByUserEnvironment(
    pendingData,
    contractsForUser,
    contractsCreatedByUserMap,
    dataRequests,
    envMap,
  );

const setupDashboardState = async (
  dataProductEnv: string,
): Promise<EntitlementsDashboardState> => {
  const baseStore = await TEST__provideMockLegendMarketplaceBaseStore({
    dataProductEnv,
  });
  const entitlementsStore = new LakehouseEntitlementsStore(baseStore);
  return new EntitlementsDashboardState(entitlementsStore);
};

const buildStandardTestData = () => {
  const prodContract1 = createMockLiteDataContract(
    'prod-1',
    PROD_DEPLOYMENT_ID,
    'dp-prod-1',
  );
  const prodContract2 = createMockLiteDataContract(
    'prod-2',
    PROD_DEPLOYMENT_ID,
    'dp-prod-2',
  );
  const prodParContract1 = createMockLiteDataContract(
    'pp-1',
    PROD_PAR_DEPLOYMENT_ID,
    'dp-pp-1',
  );
  const prodParContract2 = createMockLiteDataContract(
    'pp-2',
    PROD_PAR_DEPLOYMENT_ID,
    'dp-pp-2',
  );

  const envMap = new Map<number, string>();
  envMap.set(
    PROD_DEPLOYMENT_ID,
    V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
  );
  envMap.set(
    PROD_PAR_DEPLOYMENT_ID,
    V1_EntitlementsLakehouseEnvironmentType.PRODUCTION_PARALLEL,
  );

  const taskContractMap = new Map<string, V1_LiteDataContract>();
  taskContractMap.set('prod-1', prodContract1);
  taskContractMap.set('prod-2', prodContract2);
  taskContractMap.set('pp-1', prodParContract1);
  taskContractMap.set('pp-2', prodParContract2);
  const pendingData = {
    tasks: [
      createMockTask('task-prod-1', 'prod-1'),
      createMockTask('task-prod-2', 'prod-2'),
      createMockTask('task-pp-1', 'pp-1'),
      createMockTask('task-pp-2', 'pp-2'),
    ],
    taskContractMap,
  };

  const contractsForUser = [
    createMockContractWithUserStatus(prodContract1),
    createMockContractWithUserStatus(prodContract2),
    createMockContractWithUserStatus(prodParContract1),
    createMockContractWithUserStatus(prodParContract2),
  ];

  const contractsCreatedByUserMap = new Map<
    string,
    ContractCreatedByUserDetails
  >();
  contractsCreatedByUserMap.set(
    'prod-1',
    new ContractCreatedByUserDetails(prodContract1),
  );
  contractsCreatedByUserMap.set(
    'prod-2',
    new ContractCreatedByUserDetails(prodContract2),
  );
  contractsCreatedByUserMap.set(
    'pp-1',
    new ContractCreatedByUserDetails(prodParContract1),
  );
  contractsCreatedByUserMap.set(
    'pp-2',
    new ContractCreatedByUserDetails(prodParContract2),
  );

  return {
    prodContract1,
    prodContract2,
    prodParContract1,
    prodParContract2,
    envMap,
    pendingData,
    contractsForUser,
    contractsCreatedByUserMap,
  };
};

describe('EntitlementsDashboardState', () => {
  describe('filterByUserEnvironment', () => {
    test('filters out contracts from non-matching environment', async () => {
      const dashboardState = await setupDashboardState('prod');
      const {
        envMap,
        pendingData,
        contractsForUser,
        contractsCreatedByUserMap,
      } = buildStandardTestData();

      const result = callFilterByUserEnvironment(
        dashboardState,
        pendingData,
        contractsForUser,
        contractsCreatedByUserMap,
        envMap,
      );

      expect(result.filteredTasks).toHaveLength(2);
      expect(result.filteredTasks[0]?.dataContractId).toBe('prod-1');
      expect(result.filteredTasks[1]?.dataContractId).toBe('prod-2');

      expect(result.filteredContractsForUser).toHaveLength(2);
      expect(result.filteredContractsForUser[0]?.contractResultLite.guid).toBe(
        'prod-1',
      );
      expect(result.filteredContractsForUser[1]?.contractResultLite.guid).toBe(
        'prod-2',
      );

      expect(result.filteredCreatedByUserMap.size).toBe(2);
      expect(result.filteredCreatedByUserMap.has('prod-1')).toBe(true);
      expect(result.filteredCreatedByUserMap.has('prod-2')).toBe(true);
      expect(result.filteredCreatedByUserMap.has('pp-1')).toBe(false);
      expect(result.filteredCreatedByUserMap.has('pp-2')).toBe(false);
    });

    test('filters out prod contracts when user env is prod-par', async () => {
      const dashboardState = await setupDashboardState('prod-par');
      const {
        envMap,
        pendingData,
        contractsForUser,
        contractsCreatedByUserMap,
      } = buildStandardTestData();

      const result = callFilterByUserEnvironment(
        dashboardState,
        pendingData,
        contractsForUser,
        contractsCreatedByUserMap,
        envMap,
      );

      expect(result.filteredTasks).toHaveLength(2);
      expect(result.filteredTasks[0]?.dataContractId).toBe('pp-1');
      expect(result.filteredTasks[1]?.dataContractId).toBe('pp-2');

      expect(result.filteredContractsForUser).toHaveLength(2);
      expect(result.filteredContractsForUser[0]?.contractResultLite.guid).toBe(
        'pp-1',
      );
      expect(result.filteredContractsForUser[1]?.contractResultLite.guid).toBe(
        'pp-2',
      );

      expect(result.filteredCreatedByUserMap.size).toBe(2);
      expect(result.filteredCreatedByUserMap.has('pp-1')).toBe(true);
      expect(result.filteredCreatedByUserMap.has('pp-2')).toBe(true);
      expect(result.filteredCreatedByUserMap.has('prod-1')).toBe(false);
      expect(result.filteredCreatedByUserMap.has('prod-2')).toBe(false);
    });
  });

  describe('changeTaskStatuses', () => {
    test('approving a contract task sends the justification to approveTasks', async () => {
      const dashboardState = await setupDashboardState('prod');
      const task = createMockTask('task-1', 'contract-1');
      const approveTasksSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'approveTasks',
      ).mockResolvedValue({
        'task-1': { status: V1_UserApprovalStatus.APPROVED },
      });

      await flowResult(
        dashboardState.changeTaskStatuses(
          [task],
          () => 'token-1',
          TaskApprovalAction.APPROVE,
          'because I said so',
        ),
      );

      expect(approveTasksSpy).toHaveBeenCalledWith(
        ['task-1'],
        'token-1',
        'because I said so',
      );
      expect(task.status).toBe(V1_UserApprovalStatus.APPROVED);
    });

    test('denying a contract task sends the justification to denyTasks', async () => {
      const dashboardState = await setupDashboardState('prod');
      const task = createMockTask('task-2', 'contract-2');
      const denyTasksSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'denyTasks',
      ).mockResolvedValue({
        'task-2': { status: V1_UserApprovalStatus.DENIED },
      });

      await flowResult(
        dashboardState.changeTaskStatuses(
          [task],
          () => 'token-2',
          TaskApprovalAction.DENY,
          'does not meet policy',
        ),
      );

      expect(denyTasksSpy).toHaveBeenCalledWith(
        ['task-2'],
        'token-2',
        'does not meet policy',
      );
      expect(task.status).toBe(V1_UserApprovalStatus.DENIED);
    });

    test('approving a data request task sends the justification to performTaskAction', async () => {
      const dashboardState = await setupDashboardState('prod');

      const task = new V1_DataRequestUserEventRecord();
      task.taskId = 'task-3';
      task.dataRequestId = 'data-request-1';

      const workflow = new V1_Workflow();
      workflow.workflowId = 'workflow-1';
      const dataRequestWithWorkflow: V1_DataRequestWithWorkflow = {
        workflows: [workflow],
      } as V1_DataRequestWithWorkflow;
      dashboardState.pendingDataRequestDetailsMap.set(
        'data-request-1',
        dataRequestWithWorkflow,
      );

      const permitClient =
        dashboardState.lakehouseEntitlementsStore.marketplaceBaseStore
          .permitWorkflowServerClient;
      if (!permitClient) {
        throw new Error('Permit workflow client is not configured in tests');
      }
      const performTaskActionSpy = createSpy(
        permitClient,
        'performTaskAction',
      ).mockResolvedValue({});

      await flowResult(
        dashboardState.changeTaskStatuses(
          [task],
          () => 'token-3',
          TaskApprovalAction.APPROVE,
          'looks good to me',
        ),
      );

      expect(performTaskActionSpy).toHaveBeenCalledWith(
        'workflow-1',
        'task-3',
        V1_PermitTaskAction.APPROVE,
        'looks good to me',
        'token-3',
      );
      expect(task.status).toBe(V1_UserApprovalStatus.APPROVED);
    });

    test('denying a data request task sends the justification to performTaskAction', async () => {
      const dashboardState = await setupDashboardState('prod');

      const task = new V1_DataRequestUserEventRecord();
      task.taskId = 'task-4';
      task.dataRequestId = 'data-request-2';

      const workflow = new V1_Workflow();
      workflow.workflowId = 'workflow-2';
      const dataRequestWithWorkflow: V1_DataRequestWithWorkflow = {
        workflows: [workflow],
      } as V1_DataRequestWithWorkflow;
      dashboardState.pendingDataRequestDetailsMap.set(
        'data-request-2',
        dataRequestWithWorkflow,
      );

      const permitClient =
        dashboardState.lakehouseEntitlementsStore.marketplaceBaseStore
          .permitWorkflowServerClient;
      if (!permitClient) {
        throw new Error('Permit workflow client is not configured in tests');
      }
      const performTaskActionSpy = createSpy(
        permitClient,
        'performTaskAction',
      ).mockResolvedValue({});

      await flowResult(
        dashboardState.changeTaskStatuses(
          [task],
          () => 'token-4',
          TaskApprovalAction.DENY,
          'not authorized',
        ),
      );

      expect(performTaskActionSpy).toHaveBeenCalledWith(
        'workflow-2',
        'task-4',
        V1_PermitTaskAction.REJECT,
        'not authorized',
        'token-4',
      );
      expect(task.status).toBe(V1_UserApprovalStatus.DENIED);
    });

    test('collects failed tasks without stopping the others', async () => {
      const dashboardState = await setupDashboardState('prod');
      const failingTask = createMockTask('task-5', 'contract-5');
      const passingTask = createMockTask('task-6', 'contract-6');
      createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'approveTasks',
      ).mockResolvedValue({
        'task-5': {
          status: V1_UserApprovalStatus.PENDING,
          errorMessage: 'boom',
        },
        'task-6': { status: V1_UserApprovalStatus.APPROVED },
      });

      const result = await flowResult(
        dashboardState.changeTaskStatuses(
          [failingTask, passingTask],
          () => 'token-5',
          TaskApprovalAction.APPROVE,
          undefined,
        ),
      );

      expect(result.successCount).toBe(1);
      expect(result.errorMessages).toHaveLength(1);
      expect(result.errorMessages[0]?.[0]).toBe(failingTask);
      expect(result.errorMessages[0]?.[1]).toMatch(/boom/);
      expect(failingTask.status).toBeUndefined();
      expect(passingTask.status).toBe(V1_UserApprovalStatus.APPROVED);
    });

    test('sends one request per batch and reports progress instead of per-task notifications', async () => {
      const dashboardState = await setupDashboardState('prod');
      const tasks = Array.from({ length: TASK_ACTION_BATCH_SIZE + 1 }, (_, i) =>
        createMockTask(`task-${i}`, `contract-${i}`),
      );
      dashboardState.pendingTasks = tasks;
      const approveTasksSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'approveTasks',
      ).mockImplementation(async (taskIds) =>
        Object.fromEntries(
          taskIds.map((taskId) => [
            taskId,
            { status: V1_UserApprovalStatus.APPROVED },
          ]),
        ),
      );
      const { applicationStore } = dashboardState.lakehouseEntitlementsStore;
      const notifySuccessSpy = createSpy(
        applicationStore.notificationService,
        'notifySuccess',
      );
      const setBlockingAlertSpy = createSpy(
        applicationStore.alertService,
        'setBlockingAlert',
      );

      const result = await flowResult(
        dashboardState.changeTaskStatuses(
          tasks,
          () => 'token-6',
          TaskApprovalAction.APPROVE,
          undefined,
        ),
      );

      expect(result.successCount).toBe(tasks.length);
      expect(
        approveTasksSpy.mock.calls.map(([taskIds]) => taskIds.length),
      ).toEqual([TASK_ACTION_BATCH_SIZE, 1]);
      expect(notifySuccessSpy).not.toHaveBeenCalled();
      expect(setBlockingAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          prompt: `${TASK_ACTION_BATCH_SIZE} of ${tasks.length} processed`,
        }),
      );
      expect(setBlockingAlertSpy).toHaveBeenLastCalledWith(undefined);
      expect(dashboardState.pendingTasks).not.toBe(tasks);
    });
  });

  describe('fetchPendingTasks', () => {
    test('returns the tasks with their contracts from a single call', async () => {
      const dashboardState = await setupDashboardState('prod');
      const getPendingTasksSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'getPendingTasks',
      ).mockResolvedValue({
        dataOwner: [{ taskId: 'task-1', dataContractId: 'contract-1' }],
        privilegeManager: [{ taskId: 'task-2', dataContractId: 'contract-1' }],
        contracts: {
          'contract-1': {
            guid: 'contract-1',
            resourceId: 'dp-1',
            deploymentId: PROD_DEPLOYMENT_ID,
            consumer: { _type: 'AdHocTeam', users: [] },
          },
        },
      });

      const { tasks, taskContractMap } = await flowResult(
        dashboardState.fetchPendingTasks('token-1'),
      );

      expect(tasks.map((task) => task.taskId)).toEqual(['task-1', 'task-2']);
      expect(taskContractMap.get('contract-1')?.resourceId).toBe('dp-1');
      expect(getPendingTasksSpy).toHaveBeenCalledWith(
        dashboardState.lakehouseEntitlementsStore.applicationStore
          .identityService.currentUser,
        'token-1',
      );
    });

    test('a missing or null contracts map is read as no contracts', async () => {
      const dashboardState = await setupDashboardState('prod');
      const getPendingTasksSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'getPendingTasks',
      );

      for (const response of [{}, { contracts: null }]) {
        getPendingTasksSpy.mockResolvedValueOnce(response);
        const { tasks, taskContractMap } = await flowResult(
          dashboardState.fetchPendingTasks('token-1'),
        );
        expect(tasks).toHaveLength(0);
        expect(taskContractMap.size).toBe(0);
      }
    });
  });

  describe('fetchContractDeploymentEnvironments', () => {
    test('fetches the environment of all unique deployments in a single call', async () => {
      const dashboardState = await setupDashboardState('prod');
      const { prodContract1, prodContract2, prodParContract1 } =
        buildStandardTestData();
      const getDataProductsSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'getDataProductsByIdsAndDIDs',
      ).mockResolvedValue({
        dataProducts: [
          {
            id: 'dp-prod-2',
            deploymentId: PROD_DEPLOYMENT_ID,
            lakehouseEnvironment: {
              type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
            },
          },
          {
            id: 'dp-pp-1',
            deploymentId: PROD_PAR_DEPLOYMENT_ID,
            lakehouseEnvironment: {
              type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION_PARALLEL,
            },
          },
        ],
      });

      const envMap = await flowResult(
        dashboardState.fetchContractDeploymentEnvironments(
          [prodContract1, prodContract2, prodParContract1],
          'token-1',
        ),
      );

      expect(getDataProductsSpy).toHaveBeenCalledTimes(1);
      expect(getDataProductsSpy).toHaveBeenCalledWith(
        [
          { id: 'dp-prod-2', deploymentId: PROD_DEPLOYMENT_ID },
          { id: 'dp-pp-1', deploymentId: PROD_PAR_DEPLOYMENT_ID },
        ],
        'token-1',
      );
      expect(envMap).toEqual(
        new Map([
          [
            PROD_DEPLOYMENT_ID,
            V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
          ],
          [
            PROD_PAR_DEPLOYMENT_ID,
            V1_EntitlementsLakehouseEnvironmentType.PRODUCTION_PARALLEL,
          ],
        ]),
      );
    });
  });

  describe('updateContract', () => {
    test('refreshes the contract from a single call for its user statuses', async () => {
      const dashboardState = await setupDashboardState('prod');
      const applicationStore =
        dashboardState.lakehouseEntitlementsStore.applicationStore;
      applicationStore.identityService.setCurrentUser('me');
      const otherContract = createMockContractWithUserStatus(
        createMockLiteDataContract('contract-2', PROD_DEPLOYMENT_ID, 'dp-2'),
      );
      dashboardState.allContractsForUser = [
        createMockContractWithUserStatus(
          createMockLiteDataContract('contract-1', PROD_DEPLOYMENT_ID, 'dp-1'),
        ),
        otherContract,
      ];
      const getContractUserStatusesSpy = createSpy(
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient,
        'getContractUserStatuses',
      ).mockResolvedValue({
        contract: {
          guid: 'contract-1',
          createdBy: 'me',
          resourceId: 'dp-1',
          deploymentId: PROD_DEPLOYMENT_ID,
          consumer: { _type: 'AdHocTeam', users: [] },
        },
        userStatuses: [
          { user: 'me', status: V1_EnrichedUserApprovalStatus.APPROVED },
          {
            user: 'other-user',
            status: V1_EnrichedUserApprovalStatus.PENDING_DATA_OWNER_APPROVAL,
          },
        ],
      });

      await flowResult(dashboardState.updateContract('contract-1', 'token-1'));

      expect(getContractUserStatusesSpy).toHaveBeenCalledWith(
        'contract-1',
        'token-1',
      );
      expect(
        guaranteeNonNullable(dashboardState.allContractsForUser).map(
          (contract) => contract.status,
        ),
      ).toEqual([V1_EnrichedUserApprovalStatus.APPROVED, otherContract.status]);
      expect(
        Array.from(
          guaranteeNonNullable(
            dashboardState.allContractsCreatedByUserMap.get('contract-1'),
          ).members.keys(),
        ),
      ).toEqual(['me', 'other-user']);
    });
  });

  describe('getUnverifiedIngestDefinitions', () => {
    test('uses the given contract, fetches only its data product entity and reuses one graph manager', async () => {
      const dashboardState = await setupDashboardState('prod');
      const baseStore =
        dashboardState.lakehouseEntitlementsStore.marketplaceBaseStore;
      const contract = createMockLiteDataContract(
        'contract-1',
        PROD_DEPLOYMENT_ID,
        'dp-1',
      );
      contract.resourceType = V1_ResourceType.ACCESS_POINT_GROUP;
      contract.accessPointGroup = 'GROUP';
      const getDataContractSpy = createSpy(
        baseStore.lakehouseContractServerClient,
        'getDataContract',
      );
      const getDataProductByIdAndDIDSpy = createSpy(
        baseStore.lakehouseContractServerClient,
        'getDataProductByIdAndDID',
      ).mockResolvedValue(
        mockDataProductDetailsResponse_sdlc({
          deploymentId: PROD_DEPLOYMENT_ID,
          resourceId: 'dp-1',
          envType: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
        }) as unknown as PlainObject<V1_EntitlementsDataProductDetailsResponse>,
      );
      const getVersionEntitySpy = createSpy(
        baseStore.depotServerClient,
        'getVersionEntity',
      ).mockResolvedValue({
        path: TEST_FULL_PATH,
        content: {
          _type: 'dataProduct',
          name: 'dp-1',
          package: 'test',
          accessPointGroups: [{ id: 'GROUP', accessPoints: [] }],
        },
      });
      const createInitializedGraphManagerSpy = createSpy(
        baseStore,
        'createInitializedGraphManager',
      ).mockResolvedValue({
        pluginManager: baseStore.applicationStore.pluginManager,
      } as unknown as V1_PureGraphManager);

      await dashboardState.getUnverifiedIngestDefinitions(contract, 'token-1');
      await dashboardState.getUnverifiedIngestDefinitions(contract, 'token-1');

      expect(getDataContractSpy).not.toHaveBeenCalled();
      expect(getDataProductByIdAndDIDSpy).toHaveBeenCalledTimes(1);
      expect(createInitializedGraphManagerSpy).toHaveBeenCalledTimes(1);
      expect(getVersionEntitySpy).toHaveBeenCalledWith(
        TEST_GAV.groupId,
        TEST_GAV.artifactId,
        TEST_GAV.versionId,
        TEST_FULL_PATH,
      );
    });
  });

  describe('fetchPendingDataRequestTasks', () => {
    test('fetches details for all unique data requests in a single call', async () => {
      const dashboardState = await setupDashboardState('prod');
      const client =
        dashboardState.lakehouseEntitlementsStore.lakehouseContractServerClient;
      const createEntry = (taskId: string, dataRequestId: string) => ({
        workflowId: 'workflow-1',
        dataRequestId,
        workflowUrl: 'url',
        task: {
          _type: 'DataOwnerApprovalTask',
          taskId,
          status: 'OPEN',
          assignees: [],
          url: 'url',
          consumer: { _type: 'AdHocTeam', users: [] },
        },
      });
      createSpy(client, 'getPendingDataRequestTasks').mockResolvedValue({
        dataOwner: [
          createEntry('task-1', 'dr-1'),
          createEntry('task-2', 'dr-1'),
          createEntry('task-3', 'dr-2'),
        ],
        privilegeManager: [],
      });
      const getDataAccessRequestsWithWorkflowSpy = createSpy(
        client,
        'getDataAccessRequestsWithWorkflow',
      ).mockResolvedValue({ dataRequests: [] });

      const { tasks } = await flowResult(
        dashboardState.fetchPendingDataRequestTasks('token-1'),
      );

      expect(tasks).toHaveLength(3);
      expect(getDataAccessRequestsWithWorkflowSpy).toHaveBeenCalledTimes(1);
      expect(getDataAccessRequestsWithWorkflowSpy).toHaveBeenCalledWith(
        ['dr-1', 'dr-2'],
        'token-1',
      );
    });
  });
});

describe('TaskApprovalAction', () => {
  test('is a string enum of approve/deny', () => {
    expect(TaskApprovalAction.APPROVE).toBe('approve');
    expect(TaskApprovalAction.DENY).toBe('deny');
  });
});
