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
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Tooltip } from '@mui/material';
import { DownloadIcon } from '@finos/legend-art';
import { isString } from '@finos/legend-shared';
import { resolveSDLCProjectId } from '@finos/legend-server-depot';
import {
  LakehouseDataProductSearchResultDetails,
  LegacyDataProductSearchResultDetails,
} from '@finos/legend-server-marketplace';
import {
  DataGrid,
  type DataGridApi,
  type DataGridCellRendererParams,
  type DataGridColumnDefinition,
} from '@finos/legend-lego/data-grid';
import type { ProductCardState } from '../../stores/lakehouse/dataProducts/ProductCardState.js';
import { EXTERNAL_APPLICATION_NAVIGATION__generateStudioSDLCProjectViewUrl } from '../../__lib__/LegendMarketplaceNavigation.js';
import { generatePathForDataProductSearchResult } from '../../utils/SearchUtils.js';
import { getDataProductLicenseDisplayLabel } from '../../stores/lakehouse/LegendMarketplaceSearchResultsStore.js';

/**
 * Which results the grid shows: Lakehouse data products are identified by their
 * data product ID and deployment ID, DataSpaces by their Maven coordinates.
 */
export enum LakehouseProductGridVariant {
  LAKEHOUSE = 'lakehouse',
  DATASPACE = 'dataspace',
}

/**
 * The product's name, as a link to its page. A plain click goes through `onClick` (so
 * the page can log it); a modified or middle click is left to the browser, which opens
 * the link as usual.
 */
const ProductNameCellRenderer = (
  params: DataGridCellRendererParams<ProductCardState> & {
    onClick: (productCardState: ProductCardState) => void;
  },
): React.ReactNode => {
  const { data, onClick } = params;
  if (!data) {
    return null;
  }
  const path = generatePathForDataProductSearchResult(data.searchResult);
  if (!path) {
    return data.title;
  }
  const navigator =
    data.marketplaceBaseStore.applicationStore.navigationService.navigator;
  const pageName =
    data.searchResult.dataProductDetails instanceof
    LegacyDataProductSearchResultDetails
      ? 'Data Space'
      : 'data product';
  return (
    <Tooltip title={`Open ${pageName} page`} placement="top" arrow={true}>
      <a
        className="marketplace-legend-service-grid__link"
        href={navigator.generateAddress(path)}
        onClick={(event) => {
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          event.preventDefault();
          onClick(data);
        }}
      >
        {data.title}
      </a>
    </Tooltip>
  );
};

// Depot lookups by `groupId:artifactId`, shared across rows and re-renders.
const projectIdCache = new Map<string, Promise<string | undefined>>();

const getProjectId = async (
  product: ProductCardState,
): Promise<string | undefined> => {
  const details = product.searchResult.dataProductDetails;
  if (!(details instanceof LegacyDataProductSearchResultDetails)) {
    return undefined;
  }
  const key = `${details.groupId}:${details.artifactId}`;
  let promise = projectIdCache.get(key);
  if (!promise) {
    promise = resolveSDLCProjectId(
      product.marketplaceBaseStore.depotServerClient,
      details.groupId,
      details.artifactId,
    ).catch(() => {
      projectIdCache.delete(key);
      return undefined;
    });
    projectIdCache.set(key, promise);
  }
  return promise;
};

const getStudioProjectUrl = async (
  product: ProductCardState,
): Promise<string | undefined> => {
  const projectId = await getProjectId(product);
  if (!projectId) {
    return undefined;
  }
  const studioUrl =
    product.marketplaceBaseStore.applicationStore.config.getStudioInstanceUrl(
      projectId,
    );
  return studioUrl
    ? EXTERNAL_APPLICATION_NAVIGATION__generateStudioSDLCProjectViewUrl(
        studioUrl,
        projectId,
        undefined,
      )
    : undefined;
};

const ProjectIdCellRenderer = (
  params: DataGridCellRendererParams<ProductCardState>,
): React.ReactNode => {
  const { data } = params;
  const [projectId, setProjectId] = useState<string | undefined>();
  const [url, setUrl] = useState<string | undefined>();
  useEffect(() => {
    if (!data) {
      return undefined;
    }
    let cancelled = false;
    getProjectId(data)
      .then(async (id) => {
        const studioUrl = await getStudioProjectUrl(data);
        if (!cancelled) {
          setProjectId(id);
          setUrl(studioUrl);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [data]);
  if (!projectId) {
    return '';
  }
  return url ? (
    <a
      className="marketplace-legend-service-grid__link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {projectId}
    </a>
  ) : (
    projectId
  );
};

const column = (
  headerName: string,
  colId: string,
  getValue: (product: ProductCardState) => string | undefined,
  flex: number,
  minWidth: number,
): DataGridColumnDefinition<ProductCardState> => ({
  headerName,
  colId,
  valueGetter: (p) => (p.data ? getValue(p.data) : undefined),
  minWidth,
  flex,
  filter: true,
  resizable: true,
});

const getColumnDefs = (
  variant: LakehouseProductGridVariant,
  onNameClick: (productCardState: ProductCardState) => void,
): DataGridColumnDefinition<ProductCardState>[] => {
  const title: DataGridColumnDefinition<ProductCardState> = {
    ...column(
      variant === LakehouseProductGridVariant.DATASPACE
        ? 'Data Space Name'
        : 'Data Product Name',
      'title',
      (p) => p.title,
      2,
      180,
    ),
    cellRenderer: ProductNameCellRenderer,
    cellRendererParams: { onClick: onNameClick },
  };
  const description = column(
    'Description',
    'description',
    (p) => p.description,
    4,
    200,
  );
  const license = column(
    'License',
    'license',
    (p) => {
      const licenseTo = p.searchResult.licenseTo;
      return licenseTo ? getDataProductLicenseDisplayLabel(licenseTo) : '';
    },
    1,
    120,
  );
  const source = column(
    'Source',
    'source',
    (p) => p.searchResult.dataProductSource ?? '',
    1,
    110,
  );
  if (variant === LakehouseProductGridVariant.DATASPACE) {
    return [
      title,
      {
        headerName: 'Studio Project ID',
        colId: 'projectId',
        cellRenderer: ProjectIdCellRenderer,
        minWidth: 130,
        flex: 1,
        resizable: true,
      },
      description,
      license,
      source,
    ];
  }
  return [
    title,
    column('Data Product ID', 'dataProductId', (p) => p.dataProductId, 2, 180),
    column(
      'Deployment ID',
      'deploymentId',
      (p) => p.deploymentId?.toString() ?? '',
      1,
      120,
    ),
    column(
      'Producer Environment',
      'producerEnvironment',
      (p) => {
        const details = p.searchResult.dataProductDetails;
        return details instanceof LakehouseDataProductSearchResultDetails
          ? details.producerEnvironmentName
          : '';
      },
      2,
      240,
    ),
    description,
    license,
    source,
  ];
};

/**
 * AG Grid view of search results, mirroring the Data APIs grid. One row per data
 * product.
 */
export const LakehouseProductGridView = observer(
  (props: {
    products: ProductCardState[];
    onRowClick: (productCardState: ProductCardState) => void;
    variant?: LakehouseProductGridVariant | undefined;
  }): React.ReactNode => {
    const {
      products,
      onRowClick,
      variant = LakehouseProductGridVariant.LAKEHOUSE,
    } = props;
    const gridApiRef = useRef<DataGridApi<ProductCardState> | null>(null);

    const columnDefs = useMemo(
      () => getColumnDefs(variant, onRowClick),
      [variant, onRowClick],
    );

    const exportToCSV = useCallback(async (): Promise<void> => {
      const api = gridApiRef.current;
      if (!api) {
        return;
      }
      // project IDs are looked up asynchronously, so resolve them for the rows
      // being exported before building the CSV
      const projectIds = new Map<ProductCardState, string>();
      const rows: ProductCardState[] = [];
      api.forEachNodeAfterFilterAndSort((node) => {
        if (node.data) {
          rows.push(node.data);
        }
      });
      await Promise.all(
        rows.map(async (row) => {
          projectIds.set(row, (await getProjectId(row)) ?? '');
        }),
      );
      api.exportDataAsCsv({
        fileName:
          variant === LakehouseProductGridVariant.DATASPACE
            ? 'dataspaces.csv'
            : 'lakehouse-data-products.csv',
        columnKeys: columnDefs.flatMap((def) => def.colId ?? []),
        processCellCallback: (params) => {
          const value: unknown =
            params.column.getColId() === 'projectId' && params.node?.data
              ? projectIds.get(params.node.data)
              : params.value;
          return isString(value) ? value.replaceAll(/[\r\n]+/g, ' ') : '';
        },
      });
    }, [variant, columnDefs]);

    return (
      <div className="marketplace-legend-service-grid">
        <div className="marketplace-legend-service-grid__toolbar">
          <span className="marketplace-legend-service-grid__toolbar__count">
            {`${products.length} result${products.length === 1 ? '' : 's'}`}
          </span>
          <Tooltip title="Export visible rows to CSV" placement="left">
            <button
              className="marketplace-legend-service-grid__toolbar__export-btn"
              onClick={() => {
                exportToCSV().catch(() => undefined);
              }}
            >
              <DownloadIcon />
              Export to CSV
            </button>
          </Tooltip>
        </div>
        <div className="marketplace-legend-service-grid__ag-grid ag-theme-balham">
          <DataGrid
            rowData={products}
            columnDefs={columnDefs}
            onGridReady={(params) => {
              gridApiRef.current = params.api;
            }}
            onCellClicked={(event) => {
              // the name is a link, which handles its own click
              if (event.data && event.column.getColId() !== 'title') {
                onRowClick(event.data);
              }
            }}
            suppressCellFocus={true}
            overlayNoRowsTemplate="No data products match the filters."
          />
        </div>
      </div>
    );
  },
);
