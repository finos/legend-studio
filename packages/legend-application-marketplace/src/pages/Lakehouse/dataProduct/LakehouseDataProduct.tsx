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
  useLegendMarketplaceProductViewerStore,
  withLegendMarketplaceProductViewerStore,
} from '../../../application/providers/LegendMarketplaceProductViewerStoreProvider.js';
import { useEffect } from 'react';
import {
  CubesLoadingIndicator,
  CubesLoadingIndicatorIcon,
} from '@finos/legend-art';
import {
  LEGEND_MARKETPLACE_ROUTE_PATTERN_TOKEN,
  type LakehouseDataProductPathParams,
} from '../../../__lib__/LegendMarketplaceNavigation.js';
import { useParams } from '@finos/legend-application/browser';
import { guaranteeNonNullable } from '@finos/legend-shared';
import { useAuth } from 'react-oidc-context';
import { LegendMarketplacePage } from '../../LegendMarketplacePage.js';
import { LegendMarketplaceNotFoundScreen } from '../../LegendMarketplaceNotFoundScreen.js';
import { ProductViewer } from '@finos/legend-extension-dsl-data-product';

export const LakehouseDataProduct = withLegendMarketplaceProductViewerStore(
  observer(() => {
    const productViewerStore = useLegendMarketplaceProductViewerStore();
    const params = useParams<LakehouseDataProductPathParams>();
    const auth = useAuth();
    const dataProductId = guaranteeNonNullable(
      params[LEGEND_MARKETPLACE_ROUTE_PATTERN_TOKEN.DATA_PRODUCT_ID],
    );
    const deploymentId = parseInt(
      guaranteeNonNullable(
        params[LEGEND_MARKETPLACE_ROUTE_PATTERN_TOKEN.DEPLOYMENT_ID],
      ),
    );

    useEffect(() => {
      if (!productViewerStore.loadingProductState.hasCompleted) {
        productViewerStore.initWithProduct(
          dataProductId,
          deploymentId,
          () => auth.user?.access_token,
        );
      }
    }, [auth, dataProductId, productViewerStore, deploymentId]);

    return (
      <LegendMarketplacePage className="legend-marketplace-lakehouse-data-product">
        <CubesLoadingIndicator
          isLoading={productViewerStore.loadingProductState.isInProgress}
        >
          <CubesLoadingIndicatorIcon />
        </CubesLoadingIndicator>
        {productViewerStore.environmentMismatch && (
          <LegendMarketplaceNotFoundScreen title="Data Product not found">
            This data product is not available in the{' '}
            {productViewerStore.environmentMismatch.currentEnvLabel} Marketplace
            {productViewerStore.environmentMismatch.adjacentEnv && (
              <>
                . It is live in the{' '}
                {productViewerStore.environmentMismatch.adjacentEnv.label}{' '}
                Marketplace.{' '}
                <a
                  className="not-found-screen__text-content__detail__url"
                  href={productViewerStore.environmentMismatch.adjacentEnv.url}
                >
                  Open it in{' '}
                  {productViewerStore.environmentMismatch.adjacentEnv.label}
                </a>
              </>
            )}
          </LegendMarketplaceNotFoundScreen>
        )}
        {productViewerStore.dataProductViewer && (
          <ProductViewer
            productViewerState={productViewerStore.dataProductViewer}
            productDataAccessState={productViewerStore.dataProductDataAccess}
          />
        )}
      </LegendMarketplacePage>
    );
  }),
);
