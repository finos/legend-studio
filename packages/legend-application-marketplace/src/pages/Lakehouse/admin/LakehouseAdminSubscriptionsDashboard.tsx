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
import { clsx } from '@finos/legend-art';
import { DataGrid } from '@finos/legend-lego/data-grid';
import { Box } from '@mui/material';
import type { V1_DataSubscription } from '@finos/legend-graph';
import {
  DATA_SUBSCRIPTION_TARGET_HEADER_TOOLTIP,
  getDataSubscriptionTargetLabel,
  getDataSubscriptionTargetTooltip,
  getDataSubscriptionTargetTypeLabel,
} from '@finos/legend-extension-dsl-data-product';
import type { LakehouseAdminStore } from '../../../stores/lakehouse/admin/LakehouseAdminStore.js';
import { useMemo, useRef } from 'react';
import { useAuth } from 'react-oidc-context';

export const LakehouseAdminSubscriptionsDashboard = observer(
  (props: { adminStore: LakehouseAdminStore }) => {
    const { adminStore } = props;
    const auth = useAuth();
    // Keep the latest access token in a ref so the grid datasource always reads
    // the freshest token without being recreated on every token rotation
    // (which would otherwise cause the grid to reset and refetch).
    const tokenRef = useRef(auth.user?.access_token);
    tokenRef.current = auth.user?.access_token;

    const datasource = useMemo(
      () =>
        adminStore.createSubscriptionsServerSideDatasource(
          () => tokenRef.current,
        ),
      [adminStore],
    );

    return (
      <>
        <Box
          className={clsx('marketplace-lakehouse-admin__subscriptions__grid', {
            'ag-theme-balham': true,
          })}
        >
          <DataGrid<V1_DataSubscription>
            rowModelType="serverSide"
            serverSideDatasource={datasource}
            suppressFieldDotNotation={true}
            suppressContextMenu={false}
            tooltipShowDelay={500}
            onGridReady={(params) => {
              adminStore.setSubscriptionsGridApi(params.api);
            }}
            columnDefs={[
              {
                minWidth: 50,
                resizable: true,
                headerName: 'Subscription Id',
                valueGetter: (p) => p.data?.guid,
                flex: 1,
              },
              {
                minWidth: 50,
                resizable: true,
                headerName: 'Contract ID',
                valueGetter: (p) => p.data?.dataContractId,
                flex: 1,
              },
              {
                minWidth: 50,
                resizable: true,
                headerName: 'Target Type',
                valueGetter: (p) =>
                  getDataSubscriptionTargetTypeLabel(p.data?.target),
                flex: 1,
              },
              {
                minWidth: 50,
                resizable: true,
                headerName: 'Target',
                headerTooltip: DATA_SUBSCRIPTION_TARGET_HEADER_TOOLTIP,
                valueGetter: (p) =>
                  getDataSubscriptionTargetLabel(p.data?.target),
                tooltipValueGetter: (p) =>
                  getDataSubscriptionTargetTooltip(p.data?.target),
                flex: 2,
              },
              {
                minWidth: 50,
                resizable: true,
                headerName: 'Created By',
                valueGetter: (p) => p.data?.createdBy,
                flex: 1,
              },
            ]}
          />
        </Box>
      </>
    );
  },
);
