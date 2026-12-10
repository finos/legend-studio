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

import { observer } from 'mobx-react-lite';
import { flowResult } from 'mobx';
import { useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from '@mui/material';
import {
  CloseIcon,
  CubesLoadingIndicator,
  CubesLoadingIndicatorIcon,
} from '@finos/legend-art';
import {
  DataGrid,
  type DataGridApi,
  type DataGridColumnDefinition,
  type DataGridRowSelectionOptions,
} from '@finos/legend-lego/data-grid';
import {
  type LakehouseCompute,
  getIngestServerUrlEnvironmentName,
} from '@finos/legend-server-lakehouse';
import { returnUndefOnError } from '@finos/legend-shared';
import type { DataProductAPGState } from '../../stores/DataProduct/DataProductAPGState.js';
import type { DataProductDataAccessState } from '../../stores/DataProduct/DataProductDataAccessState.js';

const NO_LINKABLE_COMPUTES_TEXT =
  'You have no computes to link to this access point group';
const NO_COMPUTES_TEXT = `${NO_LINKABLE_COMPUTES_TEXT}. Computes already linked to this access point group may not be visible to you.`;

const getComputeName = (compute: LakehouseCompute): string =>
  compute.computeResourceName ?? compute.computeUrn;

const getComputeEnvironmentName = (
  compute: LakehouseCompute,
): string | undefined => {
  const ingestServerUrl = compute.ingestServerUrl;
  return ingestServerUrl
    ? returnUndefOnError(() =>
        getIngestServerUrlEnvironmentName(ingestServerUrl),
      )
    : undefined;
};

// a grant is made per compute URN and engine
const getComputeRowId = (compute: LakehouseCompute): string =>
  `${compute.computeUrn}:${compute.engine}`;

const isComputeLinkable = (compute: LakehouseCompute): boolean =>
  compute.canLink && !compute.linked;

const LinkComputeConfirmationDialog = observer(
  (props: {
    compute: LakehouseCompute;
    apgName: string;
    productName: string;
    isLinking: boolean;
    onCancel: () => void;
    onConfirm: () => void;
  }) => {
    const { compute, apgName, productName, isLinking, onCancel, onConfirm } =
      props;

    return (
      <Dialog
        open={true}
        onClose={isLinking ? undefined : onCancel}
        fullWidth={true}
        maxWidth="sm"
      >
        <DialogTitle>Link Compute</DialogTitle>
        <DialogContent>
          <DialogContentText className="data-product-manage-computes__confirmation">
            Anyone with access to{' '}
            <span className="marketplace-lakehouse-text__emphasis">
              {apgName}
            </span>{' '}
            on{' '}
            <span className="marketplace-lakehouse-text__emphasis">
              {productName}
            </span>{' '}
            will be able to run queries on{' '}
            <span className="marketplace-lakehouse-text__emphasis">
              {getComputeName(compute)}
            </span>
            .
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onCancel} variant="outlined" disabled={isLinking}>
            Cancel
          </Button>
          <Button variant="contained" loading={isLinking} onClick={onConfirm}>
            Link
          </Button>
        </DialogActions>
      </Dialog>
    );
  },
);

export const DataProductManageComputesDialog = observer(
  (props: {
    open: boolean;
    onClose: () => void;
    apgState: DataProductAPGState;
    dataAccessState: DataProductDataAccessState;
    tokenProvider: () => string | undefined;
  }) => {
    const { open, onClose, apgState, dataAccessState, tokenProvider } = props;
    const [selectedCompute, setSelectedCompute] = useState<
      LakehouseCompute | undefined
    >();
    const [showConfirmation, setShowConfirmation] = useState(false);
    const gridApiRef = useRef<DataGridApi<LakehouseCompute> | undefined>(
      undefined,
    );

    const apgName = apgState.apg.title ?? apgState.apg.id;
    const product = dataAccessState.dataProductViewerState.product;
    const productName = product.title ?? product.name;
    const fetchingComputesState = apgState.fetchingComputesState;
    const isLinking = apgState.linkingComputeState.isInProgress;

    const handleClose = (): void => {
      setSelectedCompute(undefined);
      onClose();
    };

    const handleLink = async (): Promise<void> => {
      if (!selectedCompute) {
        return;
      }
      const succeeded = await flowResult(
        apgState.linkCompute(
          selectedCompute,
          dataAccessState.lakehouseContractServerClient,
          tokenProvider(),
        ),
      );
      if (succeeded) {
        setShowConfirmation(false);
        gridApiRef.current?.deselectAll();
        setSelectedCompute(undefined);
      }
    };

    const rowSelection = useMemo<DataGridRowSelectionOptions<LakehouseCompute>>(
      () => ({
        mode: 'singleRow',
        checkboxes: false,
        enableClickSelection: true,
        isRowSelectable: (node) =>
          node.data !== undefined && isComputeLinkable(node.data),
      }),
      [],
    );

    const linkButtonTitle = !apgState.computes.some(isComputeLinkable)
      ? NO_LINKABLE_COMPUTES_TEXT
      : !selectedCompute
        ? 'Select a compute that is not linked'
        : undefined;

    const colDefs: DataGridColumnDefinition<LakehouseCompute>[] = useMemo(
      () => [
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Compute',
          valueGetter: (p) => (p.data ? getComputeName(p.data) : ''),
          flex: 2,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Engine',
          valueGetter: (p) => p.data?.engine,
          flex: 1,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Environment',
          valueGetter: (p) =>
            p.data ? getComputeEnvironmentName(p.data) : undefined,
          flex: 1,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Status',
          valueGetter: (p) =>
            p.data === undefined
              ? undefined
              : !p.data.linked
                ? 'Not linked (yours)'
                : p.data.canLink
                  ? 'Linked (yours)'
                  : 'Linked',
          flex: 1,
        },
        {
          minWidth: 50,
          sortable: true,
          resizable: true,
          headerName: 'Compute URN',
          valueGetter: (p) => p.data?.computeUrn,
          flex: 3,
        },
      ],
      [],
    );

    return (
      <>
        <Dialog
          open={open}
          onClose={handleClose}
          fullWidth={true}
          maxWidth="lg"
        >
          <DialogTitle>Access Point Group Computes</DialogTitle>
          <IconButton
            onClick={handleClose}
            className="marketplace-dialog-close-btn"
          >
            <CloseIcon />
          </IconButton>
          <DialogContent className="data-product-manage-computes__content">
            <CubesLoadingIndicator
              isLoading={fetchingComputesState.isInProgress}
            >
              <CubesLoadingIndicatorIcon />
            </CubesLoadingIndicator>
            {fetchingComputesState.hasFailed && (
              <div className="data-product-manage-computes__description">
                {fetchingComputesState.message
                  ? `Unable to fetch computes: ${fetchingComputesState.message}`
                  : 'Unable to fetch computes'}
              </div>
            )}
            {fetchingComputesState.hasSucceeded && (
              <>
                <div className="data-product-manage-computes__description">
                  Computes for{' '}
                  <span className="marketplace-lakehouse-text__emphasis">
                    {apgName}
                  </span>{' '}
                  Access Point Group in{' '}
                  <span className="marketplace-lakehouse-text__emphasis">
                    {productName}
                  </span>{' '}
                  Data Product
                </div>
                <Box className="data-product-manage-computes__actions">
                  <span title={linkButtonTitle}>
                    <Button
                      variant="contained"
                      disabled={!selectedCompute}
                      onClick={() => setShowConfirmation(true)}
                    >
                      Link Compute
                    </Button>
                  </span>
                </Box>
                <Box className="data-product-manage-computes__grid ag-theme-balham">
                  <DataGrid
                    rowData={apgState.computes}
                    getRowId={(params) => getComputeRowId(params.data)}
                    onGridReady={(params) => {
                      gridApiRef.current = params.api;
                    }}
                    rowSelection={rowSelection}
                    onSelectionChanged={(event) => {
                      setSelectedCompute(event.api.getSelectedRows()[0]);
                    }}
                    onRowClicked={(event) => {
                      // ag-grid 35.0.0 keeps the old selection when an unselectable row is clicked
                      if (event.data && !isComputeLinkable(event.data)) {
                        event.api.deselectAll();
                      }
                    }}
                    suppressFieldDotNotation={true}
                    rowHeight={45}
                    columnDefs={colDefs}
                    overlayNoRowsTemplate={NO_COMPUTES_TEXT}
                  />
                </Box>
              </>
            )}
          </DialogContent>
        </Dialog>
        {showConfirmation && selectedCompute && (
          <LinkComputeConfirmationDialog
            compute={selectedCompute}
            apgName={apgName}
            productName={productName}
            isLinking={isLinking}
            onCancel={() => setShowConfirmation(false)}
            onConfirm={() => {
              // eslint-disable-next-line no-void
              void handleLink();
            }}
          />
        )}
      </>
    );
  },
);
