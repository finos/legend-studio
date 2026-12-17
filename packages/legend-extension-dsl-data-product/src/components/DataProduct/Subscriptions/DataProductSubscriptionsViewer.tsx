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

import { observer } from 'mobx-react-lite';
import {
  type SelectChangeEvent,
  type TextFieldProps,
  Alert,
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select,
  Switch,
  TextField,
  Tooltip,
} from '@mui/material';
import {
  type V1_DataSubscription,
  type V1_DataSubscriptionTarget,
  type V1_LiteDataContract,
  V1_AdhocTeam,
  V1_AWSSnowflakeIngestEnvironment,
  V1_ContractState,
  V1_DatabricksTarget,
  V1_DataContract,
  V1_DataRequest,
  V1_DataSubscriptionTargetType,
  V1_EnrichedUserApprovalStatus,
  V1_SnowflakeNetwork,
  V1_SnowflakeRegion,
  V1_SnowflakeTarget,
} from '@finos/legend-graph';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { guaranteeNonNullable, isNonNullable } from '@finos/legend-shared';
import { useAuth } from 'react-oidc-context';
import {
  CloseIcon,
  CopyIcon,
  CubesLoadingIndicator,
  CubesLoadingIndicatorIcon,
  InfoCircleIcon,
} from '@finos/legend-art';
import {
  DataGrid,
  type DataGridCellRendererParams,
  type DataGridColumnDefinition,
} from '@finos/legend-lego/data-grid';
import { flowResult } from 'mobx';
import { UserRenderer } from '../../UserRenderer/UserRenderer.js';
import { MultiUserRenderer } from '../../UserRenderer/MultiUserRenderer.js';
import {
  getOrganizationalScopeTypeDetails,
  getOrganizationalScopeTypeName,
  stringifyOrganizationalScope,
} from '../../../utils/LakehouseUtils.js';
import {
  type DataProductAPGState,
  SubscriptionSourceType,
} from '../../../stores/DataProduct/DataProductAPGState.js';
import type { DataProductDataAccessState } from '../../../stores/DataProduct/DataProductDataAccessState.js';
import type { DataProductDataAccess_LegendApplicationPlugin_Extension } from '../../../stores/DataProductDataAccess_LegendApplicationPlugin_Extension.js';
import { DataProductTelemetryHelper } from '../../../__lib__/DataProductTelemetryHelper.js';
import {
  DATA_SUBSCRIPTION_TARGET_HEADER_TOOLTIP,
  getDataSubscriptionTargetLabel,
  getDataSubscriptionTargetTooltip,
  getDataSubscriptionTargetTypeLabel,
} from '../../../utils/DataSubscriptionUtils.js';

const SUBSCRIPTION_TYPE_LABEL = `${SubscriptionSourceType.CONTRACT} / ${SubscriptionSourceType.DATA_REQUEST}`;

const CREATABLE_SUBSCRIPTION_TARGET_TYPES = [
  V1_DataSubscriptionTargetType.Snowflake,
  V1_DataSubscriptionTargetType.Databricks,
];

/**
 * Lakehouse refuses a subscription on a platform the access point group isn't
 * deployed to. One that declares no platform gets Snowflake, which Lakehouse
 * defaults a model access point group to.
 */
const getCreatableSubscriptionTargetTypes = (
  targetEnvironments: string[],
): V1_DataSubscriptionTargetType[] =>
  targetEnvironments.length
    ? CREATABLE_SUBSCRIPTION_TARGET_TYPES.filter((targetType) =>
        targetEnvironments.includes(targetType),
      )
    : [V1_DataSubscriptionTargetType.Snowflake];

const LakehouseSubscriptionsCreateDialogContractRenderer = observer(
  (props: {
    contract: V1_LiteDataContract | V1_DataRequest;
    dataAccessState: DataProductDataAccessState;
  }) => {
    const { contract, dataAccessState } = props;
    const consumer = contract.consumer;
    let consumerComponent = null;

    const copyContractId = (id: string): void => {
      dataAccessState.applicationStore.clipboardService
        .copyTextToClipboard(id)
        .then(() =>
          dataAccessState.applicationStore.notificationService.notifySuccess(
            'ID Copied to Clipboard',
            undefined,
            2500,
          ),
        )
        .catch(dataAccessState.applicationStore.alertUnhandledError);
    };

    if (consumer instanceof V1_AdhocTeam) {
      consumerComponent = (
        <MultiUserRenderer
          userIds={consumer.users.map((_user) => _user.name)}
          applicationStore={dataAccessState.applicationStore}
          userSearchService={
            dataAccessState.dataProductViewerState.userSearchService
          }
        />
      );
    } else {
      const typeDetails = getOrganizationalScopeTypeDetails(
        consumer,
        dataAccessState.applicationStore.pluginManager.getApplicationPlugins(),
      );
      const orgCode = dataAccessState.dataAccessPlugins
        .map((plugin) => plugin.getOrganizationalNodeCode?.(consumer))
        .find(isNonNullable);
      consumerComponent = (
        <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__users__details">
          {orgCode ??
            getOrganizationalScopeTypeName(
              consumer,
              dataAccessState.applicationStore.pluginManager.getApplicationPlugins(),
            )}
          {typeDetails !== undefined && (
            <Tooltip
              className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__users__tooltip__icon"
              title={typeDetails}
            >
              <InfoCircleIcon />
            </Tooltip>
          )}
        </Box>
      );
    }

    return (
      <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details">
        <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__footer">
          <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__users">
            User(s): {consumerComponent}
          </Box>
          <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__id">
            {contract instanceof V1_DataRequest
              ? SubscriptionSourceType.DATA_REQUEST
              : SubscriptionSourceType.CONTRACT}{' '}
            ID: {contract.guid}
            <IconButton
              onClick={(event) => {
                event.stopPropagation();
                copyContractId(contract.guid);
              }}
              onMouseDown={(event) => {
                event.stopPropagation();
              }}
            >
              <CopyIcon />
            </IconButton>
          </Box>
        </Box>
        <Box className="marketplace-lakehouse-subscriptions__subscription-creator__contract-details__description">
          Description:{' '}
          {contract instanceof V1_DataRequest
            ? contract.businessJustification
            : contract.description}
        </Box>
      </Box>
    );
  },
);

const contractMatchesSearch = (
  contract: V1_LiteDataContract | V1_DataRequest,
  searchText: string,
  plugins: DataProductDataAccess_LegendApplicationPlugin_Extension[],
): boolean => {
  const normalizedSearch = searchText.trim().toLowerCase();
  if (!normalizedSearch) {
    return true;
  }
  const searchableFields = [
    contract instanceof V1_DataRequest
      ? contract.businessJustification
      : contract.description,
    contract.guid,
    contract.createdBy,
    stringifyOrganizationalScope(contract.consumer, plugins),
    contract.members.map((member) => member.user.name).join(' '),
  ];
  return searchableFields.some((field) =>
    field.toLowerCase().includes(normalizedSearch),
  );
};

const LakehouseSubscriptionsCreateDialog = observer(
  (props: {
    open: boolean;
    onClose: () => void;
    apgState: DataProductAPGState;
    dataAccessState: DataProductDataAccessState;
    onSubmit: (
      source: V1_LiteDataContract | V1_DataRequest,
      target: V1_DataSubscriptionTarget,
    ) => Promise<void>;
  }) => {
    const { open, onClose, apgState, dataAccessState, onSubmit } = props;

    const auth = useAuth();
    useEffect(() => {
      // eslint-disable-next-line no-void
      void dataAccessState.fetchSubscriptionTargets(
        () => auth.user?.access_token,
      );
    }, [auth, dataAccessState]);

    const plugins =
      dataAccessState.applicationStore.pluginManager.getApplicationPlugins();

    // All completed (approved) contracts for this access point group, from every
    // consumer -- not just the current user's -- sourced from the single "lite"
    // all-contracts fetch already cached on apgState.apgContracts.
    const selectableContracts: (V1_LiteDataContract | V1_DataRequest)[] = [
      ...apgState.apgContracts.filter(
        (_contract) => _contract.state === V1_ContractState.COMPLETED,
      ),
      // Approved (completed) data requests
      ...apgState.approvedDataRequests,
    ];

    // Used only to derive the default selection below; the priority logic that
    // ranks a user's contracts (see V1_USER_APPROVAL_STAGE_PRIORITY) still lives
    // upstream in DataProductAPGState and is left untouched.
    const approvedUserContract =
      apgState.userAccessStatus === V1_EnrichedUserApprovalStatus.APPROVED &&
      apgState.associatedUserContract instanceof V1_DataContract
        ? apgState.associatedUserContract
        : undefined;
    const approvedSystemAccountContracts =
      apgState.associatedSystemAccountContractsAndApprovedUsers
        .filter((_contract) => _contract.approvedUsers.length > 0)
        .map((_contract) => _contract.contract);

    const defaultContract = (() => {
      const defaultUserContract = selectableContracts.find(
        (_contract) => _contract.guid === approvedUserContract?.guid,
      );
      if (defaultUserContract) {
        return defaultUserContract;
      }
      if (approvedSystemAccountContracts.length === 1) {
        return selectableContracts.find(
          (_contract) =>
            _contract.guid === approvedSystemAccountContracts[0]?.guid,
        );
      }
      return undefined;
    })();

    const [contract, setContract] = useState<
      V1_LiteDataContract | V1_DataRequest | undefined
    >(defaultContract);
    const [contractSearchText, setContractSearchText] = useState<string>('');
    const filteredSelectableContracts = selectableContracts.filter(
      (_contract) =>
        contractMatchesSearch(_contract, contractSearchText, plugins),
    );
    // MUI's Select re-asserts DOM focus onto the (re-rendered) MenuList/option
    // items whenever the option list changes -- which happens on every
    // keystroke here, since it drives the filter -- stealing focus away from
    // this search input. Forcibly reclaim it after each render.
    const contractSearchInputRef = useRef<HTMLInputElement | null>(null);
    useEffect(() => {
      contractSearchInputRef.current?.focus();
    }, [contractSearchText, filteredSelectableContracts.length]);
    const contractFieldRef = useRef<HTMLDivElement>(null);
    const targetEnvironments = apgState.lakehouseTargetEnvironments;
    const targetTypes = getCreatableSubscriptionTargetTypes(targetEnvironments);
    const [targetType, setTargetType] = useState<
      V1_DataSubscriptionTargetType | undefined
    >(targetTypes[0]);
    const [snowflakeAccountId, setSnowflakeAccountId] = useState<string>('');
    const [snowflakeRegion] = useState<V1_SnowflakeRegion>(
      V1_SnowflakeRegion.AWS_US_EAST_1,
    );
    const [snowflakeNetwork] = useState<V1_SnowflakeNetwork>(
      V1_SnowflakeNetwork.GOLDMAN,
    );
    const [databricksAccountId, setDatabricksAccountId] = useState<string>('');
    const [databricksWorkspaceName, setDatabricksWorkspaceName] =
      useState<string>('');

    const handleClose = (): void => {
      setSnowflakeAccountId('');
      setDatabricksAccountId('');
      setDatabricksWorkspaceName('');
      onClose();
    };

    const trimmedSnowflakeAccountId = snowflakeAccountId.trim();
    const trimmedDatabricksAccountId = databricksAccountId.trim();
    const trimmedDatabricksWorkspaceName = databricksWorkspaceName.trim();
    // `required` lets a field of only spaces through
    const isTargetComplete =
      (targetType === V1_DataSubscriptionTargetType.Snowflake &&
        trimmedSnowflakeAccountId !== '') ||
      (targetType === V1_DataSubscriptionTargetType.Databricks &&
        trimmedDatabricksAccountId !== '' &&
        trimmedDatabricksWorkspaceName !== '');

    const buildTarget = (): V1_DataSubscriptionTarget | undefined => {
      if (!isTargetComplete) {
        return undefined;
      }
      if (targetType === V1_DataSubscriptionTargetType.Snowflake) {
        const snowflakeTarget = new V1_SnowflakeTarget();
        snowflakeTarget.snowflakeAccountId = trimmedSnowflakeAccountId;
        snowflakeTarget.snowflakeRegion = snowflakeRegion;
        snowflakeTarget.snowflakeNetwork = snowflakeNetwork;
        return snowflakeTarget;
      }
      const databricksTarget = new V1_DatabricksTarget();
      databricksTarget.accountId = trimmedDatabricksAccountId;
      databricksTarget.workspaceName = trimmedDatabricksWorkspaceName;
      return databricksTarget;
    };

    const databricksTargets = dataAccessState.subscriptionTargets.filter(
      (target): target is V1_DatabricksTarget =>
        target instanceof V1_DatabricksTarget,
    );
    const databricksAccountOptions = Array.from(
      new Set(databricksTargets.map((target) => target.accountId)),
    );
    const databricksWorkspaceOptions = Array.from(
      new Set(
        databricksTargets
          .filter(
            (target) =>
              !databricksAccountId || target.accountId === databricksAccountId,
          )
          .map((target) => target.workspaceName),
      ),
    );

    const snowflakeAccountOptions = (() => {
      const allAccounts = Array.from(
        new Set(
          dataAccessState.subscriptionTargets
            .filter(
              (target): target is V1_SnowflakeTarget =>
                target instanceof V1_SnowflakeTarget,
            )
            .map((target) => target.snowflakeAccountId),
        ),
      );
      const ingestEnv = dataAccessState.lakehouseIngestEnvDetails;
      const preferredAccount =
        ingestEnv instanceof V1_AWSSnowflakeIngestEnvironment
          ? ingestEnv.snowflakeAccount.toLowerCase()
          : undefined;
      return preferredAccount
        ? [...allAccounts].sort((a, b) => {
            const aMatch = a.toLowerCase() === preferredAccount;
            const bMatch = b.toLowerCase() === preferredAccount;
            if (aMatch && !bMatch) {
              return -1;
            }
            if (!aMatch && bMatch) {
              return 1;
            }
            return 0;
          })
        : allAccounts;
    })();

    return (
      <Dialog
        open={open}
        onClose={onClose}
        className="marketplace-lakehouse-subscriptions__subscription-creator"
        fullWidth={true}
        maxWidth="md"
        slotProps={{
          paper: {
            component: 'form',
            onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              const target = buildTarget();
              if (!target) {
                return;
              }
              // eslint-disable-next-line no-void
              void onSubmit(guaranteeNonNullable(contract), target);
              handleClose();
            },
          },
        }}
      >
        <DialogTitle>Create New Subscription</DialogTitle>
        <DialogContent
          classes={{
            root: 'marketplace-lakehouse-subscriptions__subscription-creator__content',
          }}
        >
          <FormControl fullWidth={true} margin="dense">
            <InputLabel id="contract-select-label">
              {SUBSCRIPTION_TYPE_LABEL}
            </InputLabel>
            <Select
              ref={contractFieldRef}
              required={true}
              labelId="contract-select-label"
              id="contract-select"
              name="contract"
              value={contract?.guid ?? ''}
              label={SUBSCRIPTION_TYPE_LABEL}
              autoFocus={contract === undefined}
              onClose={() => setContractSearchText('')}
              renderValue={() =>
                contract ? (
                  <LakehouseSubscriptionsCreateDialogContractRenderer
                    contract={contract}
                    dataAccessState={dataAccessState}
                  />
                ) : (
                  ''
                )
              }
              onChange={(event: SelectChangeEvent<string>) => {
                setContract(
                  selectableContracts.find(
                    (_contract) => _contract.guid === event.target.value,
                  ),
                );
              }}
              MenuProps={{
                autoFocus: false,
                disableAutoFocusItem: true,
                anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                transformOrigin: { vertical: 'top', horizontal: 'left' },
                slotProps: {
                  paper: {
                    className:
                      'marketplace-lakehouse-subscriptions__subscription-creator__contract-select-menu',
                    style: { width: contractFieldRef.current?.offsetWidth },
                  },
                },
              }}
            >
              <ListSubheader className="marketplace-lakehouse-subscriptions__subscription-creator__contract-search">
                <TextField
                  inputRef={contractSearchInputRef}
                  autoFocus={true}
                  fullWidth={true}
                  placeholder="Search by user, description, or creator"
                  value={contractSearchText}
                  onChange={(event) =>
                    setContractSearchText(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape') {
                      event.stopPropagation();
                    }
                  }}
                />
              </ListSubheader>
              {filteredSelectableContracts.map((_contract) => (
                <MenuItem key={_contract.guid} value={_contract.guid}>
                  <LakehouseSubscriptionsCreateDialogContractRenderer
                    contract={_contract}
                    dataAccessState={dataAccessState}
                  />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {targetType === undefined ? (
            <Alert severity="info">
              Subscriptions cannot be created for an access point group deployed
              to {targetEnvironments.join(', ')}.
            </Alert>
          ) : (
            <FormControl fullWidth={true} margin="dense">
              <InputLabel id="target-type-select-label">Target Type</InputLabel>
              <Select
                required={true}
                labelId="target-type-select-label"
                id="target-type-select"
                value={targetType}
                label="Target Type"
                disabled={targetTypes.length < 2}
                onChange={(
                  event: SelectChangeEvent<V1_DataSubscriptionTargetType>,
                ) =>
                  setTargetType(
                    event.target.value as V1_DataSubscriptionTargetType,
                  )
                }
              >
                {targetTypes.map((_targetType) => (
                  <MenuItem key={_targetType} value={_targetType}>
                    {_targetType}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          {targetType === V1_DataSubscriptionTargetType.Snowflake && (
            <>
              <FormControl fullWidth={true} margin="dense">
                <Autocomplete
                  fullWidth={true}
                  freeSolo={true}
                  options={snowflakeAccountOptions}
                  getOptionLabel={(option) => option}
                  inputValue={snowflakeAccountId}
                  renderInput={(params) => (
                    <TextField
                      {...(params as TextFieldProps)}
                      label="Snowflake Account ID"
                      required={true}
                      autoFocus={contract !== undefined}
                    />
                  )}
                  onInputChange={(_, value) => setSnowflakeAccountId(value)}
                  slotProps={{
                    listbox: {
                      className:
                        'marketplace-lakehouse-subscriptions__subscription-creator__autocomplete__listbox',
                    },
                  }}
                />
              </FormControl>
              <FormControl fullWidth={true} margin="dense">
                <InputLabel id="snowflake-region-select-label">
                  Snowflake Region
                </InputLabel>
                <Select
                  required={true}
                  labelId="snowflake-region-select-label"
                  id="snowflake-region-select"
                  value={snowflakeRegion}
                  label="Snowflake Region"
                  disabled={true}
                >
                  {Object.values(V1_SnowflakeRegion).map((region) => (
                    <MenuItem key={region} value={region}>
                      {region}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth={true} margin="dense">
                <InputLabel id="snowflake-network-select-label">
                  Snowflake Network
                </InputLabel>
                <Select
                  required={true}
                  labelId="snowflake-network-select-label"
                  id="snowflake-network-select"
                  value={snowflakeNetwork}
                  label="Snowflake Network"
                  disabled={true}
                >
                  {Object.values(V1_SnowflakeNetwork).map(
                    (_snowflakeNetwork) => (
                      <MenuItem
                        key={_snowflakeNetwork}
                        value={_snowflakeNetwork}
                      >
                        {_snowflakeNetwork}
                      </MenuItem>
                    ),
                  )}
                </Select>
              </FormControl>
            </>
          )}
          {targetType === V1_DataSubscriptionTargetType.Databricks && (
            <>
              <FormControl fullWidth={true} margin="dense">
                <Autocomplete
                  fullWidth={true}
                  freeSolo={true}
                  options={databricksAccountOptions}
                  getOptionLabel={(option) => option}
                  inputValue={databricksAccountId}
                  renderInput={(params) => (
                    <TextField
                      {...(params as TextFieldProps)}
                      label="Databricks Account ID"
                      required={true}
                      autoFocus={contract !== undefined}
                    />
                  )}
                  onInputChange={(_, value) => setDatabricksAccountId(value)}
                  slotProps={{
                    listbox: {
                      className:
                        'marketplace-lakehouse-subscriptions__subscription-creator__autocomplete__listbox',
                    },
                  }}
                />
              </FormControl>
              <FormControl fullWidth={true} margin="dense">
                <Autocomplete
                  fullWidth={true}
                  freeSolo={true}
                  options={databricksWorkspaceOptions}
                  getOptionLabel={(option) => option}
                  inputValue={databricksWorkspaceName}
                  renderInput={(params) => (
                    <TextField
                      {...(params as TextFieldProps)}
                      label="Databricks Workspace Name"
                      required={true}
                    />
                  )}
                  onInputChange={(_, value) =>
                    setDatabricksWorkspaceName(value)
                  }
                  slotProps={{
                    listbox: {
                      className:
                        'marketplace-lakehouse-subscriptions__subscription-creator__autocomplete__listbox',
                    },
                  }}
                />
              </FormControl>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant="outlined">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!isTargetComplete}
          >
            Create Subscription
          </Button>
        </DialogActions>
      </Dialog>
    );
  },
);

export const DataProductSubscriptionViewer = observer(
  (props: {
    open: boolean;
    apgState: DataProductAPGState;
    dataAccessState: DataProductDataAccessState;
    onClose: () => void;
  }) => {
    const { open, apgState, dataAccessState, onClose } = props;
    const auth = useAuth();
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [mineOnly, setMineOnly] = useState(true);

    const subscriptions = apgState.subscriptions;
    const isLoading = apgState.fetchingSubscriptionsState.isInProgress;

    const subscriptionsToShow = useMemo(
      () =>
        mineOnly
          ? subscriptions.filter(
              (sub) =>
                sub.createdBy ===
                apgState.applicationStore.identityService.currentUser,
            )
          : subscriptions,
      [
        apgState.applicationStore.identityService.currentUser,
        mineOnly,
        subscriptions,
      ],
    );

    const createDialogHandleSubmit = async (
      source: V1_LiteDataContract | V1_DataRequest,
      target: V1_DataSubscriptionTarget,
    ): Promise<void> => {
      await flowResult(
        source instanceof V1_DataRequest
          ? apgState.createDataRequestSubscription(
              source.guid,
              target,
              dataAccessState.lakehouseContractServerClient,
              auth.user?.access_token,
            )
          : apgState.createSubscription(
              source.guid,
              target,
              dataAccessState.lakehouseContractServerClient,
              auth.user?.access_token,
            ),
      );
    };

    const colDefs: DataGridColumnDefinition<V1_DataSubscription>[] = useMemo(
      () => [
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Target Type',
          valueGetter: (p) =>
            getDataSubscriptionTargetTypeLabel(p.data?.target),
          flex: 1,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Target',
          headerTooltip: DATA_SUBSCRIPTION_TARGET_HEADER_TOOLTIP,
          valueGetter: (p) => getDataSubscriptionTargetLabel(p.data?.target),
          tooltipValueGetter: (p) =>
            getDataSubscriptionTargetTooltip(p.data?.target),
          flex: 2,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Created By',
          cellRenderer: (
            params: DataGridCellRendererParams<V1_DataSubscription>,
          ) => {
            const createdBy = params.data?.createdBy;
            return createdBy ? (
              <UserRenderer
                userId={createdBy}
                applicationStore={apgState.applicationStore}
                userSearchService={
                  apgState.dataProductViewerState.userSearchService
                }
              />
            ) : (
              <>Unknown</>
            );
          },
          flex: 2,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Subscription Id',
          valueGetter: (p) => p.data?.guid,
          flex: 1,
          hide: true,
        },
        {
          minWidth: 275,
          sortable: true,
          resizable: true,
          headerName: 'Contract / Request ID',
          valueGetter: (p) => p.data?.dataContractId,
          flex: 1,
        },
      ],
      [
        apgState.applicationStore,
        apgState.dataProductViewerState.userSearchService,
      ],
    );

    useEffect(() => {
      if (
        open &&
        apgState.handlingContractsState.hasCompleted &&
        apgState.fetchingSubscriptionsState.isInInitialState
      ) {
        //ensure subscription loading screen appears before fetching subscriptions
        const rafId = requestAnimationFrame(() => {
          apgState.fetchSubscriptions(
            apgState.apgContracts,
            dataAccessState.lakehouseContractServerClient,
            auth.user?.access_token,
          );
        });
        return () => cancelAnimationFrame(rafId);
      }
      return undefined;
    }, [
      apgState,
      apgState.fetchingSubscriptionsState,
      apgState.apgContracts,
      apgState.handlingContractsState.hasCompleted,
      auth.user?.access_token,
      dataAccessState.lakehouseContractServerClient,
      open,
    ]);

    return (
      <>
        <Dialog open={open} onClose={onClose} fullWidth={true} maxWidth="lg">
          <DialogTitle>Data Product Subscriptions</DialogTitle>
          <IconButton
            onClick={onClose}
            className="marketplace-dialog-close-btn"
          >
            <CloseIcon />
          </IconButton>
          <DialogContent className="marketplace-lakehouse-subscriptions__subscriptions-viewer__content">
            <CubesLoadingIndicator isLoading={isLoading}>
              <CubesLoadingIndicatorIcon />
            </CubesLoadingIndicator>
            {!isLoading && (
              <>
                <div className="marketplace-lakehouse-subscriptions__subscriptions-viewer__description">
                  Subscriptions for{' '}
                  <span className="marketplace-lakehouse-text__emphasis">
                    {apgState.apg.id}
                  </span>{' '}
                  Access Point Group in{' '}
                  <span className="marketplace-lakehouse-text__emphasis">
                    {apgState.dataProductViewerState.product.name}
                  </span>{' '}
                  Data Product
                </div>
                <Box className="marketplace-lakehouse-subscriptions__subscriptions-viewer__actions">
                  <FormControlLabel
                    control={
                      <Switch
                        checked={mineOnly}
                        onChange={(event) => setMineOnly(event.target.checked)}
                      />
                    }
                    label="Mine Only"
                  />
                  <span
                    className="marketplace-lakehouse-subscriptions__subscriptions-viewer__create-btn"
                    title={
                      !apgState.canCreateSubscription
                        ? 'Cannot create subscription. No approved contracts or data requests found for this Access Point Group.'
                        : undefined
                    }
                  >
                    <Button
                      onClick={() => {
                        DataProductTelemetryHelper.logEvent_OpenCreateSubscriptionDialog(
                          apgState.applicationStore.telemetryService,
                          apgState.dataProductViewerState.product.path,
                          apgState.apg.id,
                        );
                        setShowCreateDialog(true);
                      }}
                      variant="contained"
                      disabled={!apgState.canCreateSubscription}
                      loading={
                        apgState.fetchingAccessState.isInProgress ||
                        apgState.fetchingApprovedContractsState.isInProgress
                      }
                    >
                      Create New Subscription
                    </Button>
                  </span>
                </Box>
                <Box className="marketplace-lakehouse-subscriptions__subscriptions-viewer__grid ag-theme-balham">
                  <DataGrid
                    rowData={subscriptionsToShow}
                    onRowDataUpdated={(params) => {
                      params.api.refreshCells({ force: true });
                    }}
                    suppressFieldDotNotation={true}
                    suppressContextMenu={false}
                    tooltipShowDelay={500}
                    rowHeight={45}
                    columnDefs={colDefs}
                  />
                </Box>
              </>
            )}
          </DialogContent>
        </Dialog>
        {showCreateDialog && (
          <LakehouseSubscriptionsCreateDialog
            open={showCreateDialog}
            onClose={() => setShowCreateDialog(false)}
            apgState={apgState}
            dataAccessState={dataAccessState}
            onSubmit={createDialogHandleSubmit}
          />
        )}
      </>
    );
  },
);
