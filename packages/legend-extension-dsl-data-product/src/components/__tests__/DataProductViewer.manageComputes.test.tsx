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

import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import {
  type PlainObject,
  NetworkClientError,
  HttpStatus,
  guaranteeNonNullable,
} from '@finos/legend-shared';
import type * as LegendApplication from '@finos/legend-application';
import {
  mockEnterpriseDataProduct,
  mockEntitlementsEnterpriseDataProduct,
} from '../__test-utils__/TEST_DATA__LakehouseDataProducts.js';
import { createSpy } from '@finos/legend-shared/test';
import { setupLakehouseDataProductTest } from './DataProductViewerTestUtils.js';

jest.mock('react-oidc-context', () => {
  const { MOCK__reactOIDCContext } = jest.requireActual<{
    MOCK__reactOIDCContext: Record<PropertyKey, unknown>;
  }>('@finos/legend-shared/test');
  return MOCK__reactOIDCContext;
});

jest.mock('swiper/react', () => ({
  Swiper: ({}) => <div></div>,
  SwiperSlide: ({}) => <div></div>,
}));

jest.mock('swiper/modules', () => ({
  Navigation: ({}) => <div></div>,
  Pagination: ({}) => <div></div>,
  Autoplay: ({}) => <div></div>,
}));

jest.mock('react-dnd', () => ({
  useDrop: () => [{ isOver: false }, jest.fn()],
  useDrag: () => [{}, jest.fn()],
}));

jest.mock('@finos/legend-application', () => ({
  ...jest.requireActual<typeof LegendApplication>('@finos/legend-application'),
  useApplicationStore: jest.fn().mockReturnValue({
    layoutService: {
      TEMPORARY__isLightColorThemeEnabled: true,
    },
    pluginManager: {
      getApplicationPlugins: jest.fn().mockReturnValue([]),
    },
  }),
}));

describe('DataProductViewer', () => {
  describe('Manage Computes', () => {
    const LINKED_COMPUTE = {
      computeUrn:
        'urn:lakehouse:prod:compute:definition:12345:my::compute::RefinerWarehouse',
      computeResourceName:
        'LAKEHOUSE_COMPUTE_12345_MY_COMPUTE_REFINERWAREHOUSE',
      engine: 'Snowflake',
      linked: true,
      canLink: false,
    };
    const LINKABLE_COMPUTE = {
      computeUrn:
        'urn:lakehouse:prod:compute:definition:12345:my::compute::ReportingWarehouse',
      computeResourceName:
        'LAKEHOUSE_COMPUTE_12345_MY_COMPUTE_REPORTINGWAREHOUSE',
      engine: 'Snowflake',
      linked: false,
      canLink: true,
    };
    const LINKED_OWNED_COMPUTE = {
      computeUrn:
        'urn:lakehouse:prod:compute:definition:12345:my::compute::AdhocWarehouse',
      computeResourceName: 'LAKEHOUSE_COMPUTE_12345_MY_COMPUTE_ADHOCWAREHOUSE',
      engine: 'Snowflake',
      linked: true,
      canLink: true,
    };

    const ENTERPRISE_GROUP_REF = {
      dataProductName: mockEntitlementsEnterpriseDataProduct.dataProduct.name,
      deploymentId: mockEntitlementsEnterpriseDataProduct.deploymentId,
      accessPointGroupName: 'ENTERPRISE_GROUP',
    };

    afterEach(() => {
      jest.restoreAllMocks();
    });

    const setupManageComputesTest = async (computes: PlainObject[]) => {
      const { dataProductDataAccessState } =
        await setupLakehouseDataProductTest(
          mockEnterpriseDataProduct,
          mockEntitlementsEnterpriseDataProduct,
          [],
          [],
        );
      const dataAccessState = guaranteeNonNullable(dataProductDataAccessState);
      const contractServerClient =
        dataAccessState.lakehouseContractServerClient;
      const getComputesSpy = createSpy(
        contractServerClient,
        'getAccessPointGroupComputes',
      ).mockResolvedValue([
        {
          accessPointGroup: ENTERPRISE_GROUP_REF,
          computeResources: computes,
        },
      ]);
      await screen.findByText('ENTERPRISE_GROUP');
      return { dataAccessState, contractServerClient, getComputesSpy };
    };

    const openManageComputesDialog = async (): Promise<HTMLElement> => {
      fireEvent.click(await screen.findByTitle('More options'));
      fireEvent.click(await screen.findByText('Manage Computes'));
      await screen.findByText('Access Point Group Computes');
      return screen.getByRole('dialog');
    };

    const getLinkComputeButton = (dialog: HTMLElement): HTMLElement =>
      within(dialog).getByRole('button', { name: 'Link Compute' });

    const confirmLink = async (): Promise<void> => {
      await screen.findByText(/will be able to run queries on/);
      const confirmationDialog = screen
        .getAllByRole('dialog')
        .find((element) =>
          within(element).queryByText(/will be able to run queries on/),
        );
      fireEvent.click(
        within(guaranteeNonNullable(confirmationDialog)).getByRole('button', {
          name: 'Link',
        }),
      );
    };

    test('only a compute the user can link and that is not linked yet can be selected', async () => {
      const { getComputesSpy } = await setupManageComputesTest([
        LINKED_COMPUTE,
        LINKED_OWNED_COMPUTE,
        LINKABLE_COMPUTE,
      ]);

      const dialog = await openManageComputesDialog();
      await within(dialog).findByText(LINKABLE_COMPUTE.computeResourceName);
      within(dialog).getByText('Linked');
      within(dialog).getByText('Linked (yours)');
      within(dialog).getByText('Not linked (yours)');
      expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', true);
      expect(getComputesSpy).toHaveBeenCalledWith(
        [ENTERPRISE_GROUP_REF],
        'mock-access-token',
      );

      fireEvent.click(
        within(dialog).getByText(LINKABLE_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', false);
      });

      fireEvent.click(
        within(dialog).getByText(LINKED_OWNED_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', true);
      });

      fireEvent.click(
        within(dialog).getByText(LINKABLE_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', false);
      });
      fireEvent.click(
        within(dialog).getByText(LINKED_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', true);
      });
    });

    test("shows each compute's environment, and leaves it blank when the server could not resolve it", async () => {
      await setupManageComputesTest([
        {
          ...LINKABLE_COMPUTE,
          ingestServerUrl: 'https://prod-env-lakehouse.cft.gs',
        },
        { ...LINKED_COMPUTE, ingestServerUrl: null },
      ]);

      const dialog = await openManageComputesDialog();
      await within(dialog).findByText(LINKABLE_COMPUTE.computeResourceName);
      within(dialog).getByText('Environment');
      within(dialog).getByText('prod-env');
      const unresolvedRow = guaranteeNonNullable(
        within(dialog)
          .getByText(LINKED_COMPUTE.computeResourceName)
          .closest('[role="row"]'),
      ) as HTMLElement;
      expect(
        within(unresolvedRow)
          .getAllByRole('gridcell')
          .map((cell) => cell.textContent),
      ).toEqual([
        LINKED_COMPUTE.computeResourceName,
        'Snowflake',
        '',
        'Linked',
        LINKED_COMPUTE.computeUrn,
      ]);
    });

    test("leaves a compute's environment blank when its ingest server URL can't be parsed", async () => {
      await setupManageComputesTest([
        { ...LINKED_COMPUTE, ingestServerUrl: 'prod-env-lakehouse.cft.gs' },
      ]);

      const dialog = await openManageComputesDialog();
      const row = guaranteeNonNullable(
        (
          await within(dialog).findByText(LINKED_COMPUTE.computeResourceName)
        ).closest('[role="row"]'),
      ) as HTMLElement;
      expect(
        within(row)
          .getAllByRole('gridcell')
          .map((cell) => cell.textContent),
      ).toEqual([
        LINKED_COMPUTE.computeResourceName,
        'Snowflake',
        '',
        'Linked',
        LINKED_COMPUTE.computeUrn,
      ]);
    });

    test('shows a row for each engine of a compute', async () => {
      await setupManageComputesTest([
        LINKED_COMPUTE,
        { ...LINKED_COMPUTE, engine: 'Databricks' },
      ]);

      const dialog = await openManageComputesDialog();
      await within(dialog).findByText('Databricks');
      expect(
        within(dialog).getAllByText(LINKED_COMPUTE.computeResourceName),
      ).toHaveLength(2);
      const rowIds = Array.from(
        dialog.querySelectorAll('.ag-center-cols-container [row-id]'),
      ).map((row) => row.getAttribute('row-id'));
      expect(new Set(rowIds).size).toBe(2);
    });

    test('a failed refetch hides the computes from the previous open and shows the error in the dialog', async () => {
      const { dataAccessState, getComputesSpy } = await setupManageComputesTest(
        [LINKABLE_COMPUTE],
      );
      const notifyErrorSpy = jest.spyOn(
        dataAccessState.applicationStore.notificationService,
        'notifyError',
      );

      const firstDialog = await openManageComputesDialog();
      await within(firstDialog).findByText(
        LINKABLE_COMPUTE.computeResourceName,
      );
      fireEvent.keyDown(firstDialog, { key: 'Escape' });
      await waitFor(() => {
        expect(screen.queryByText('Access Point Group Computes')).toBeNull();
      });

      getComputesSpy.mockRejectedValue(new Error('Service unavailable'));
      const secondDialog = await openManageComputesDialog();

      await within(secondDialog).findByText(
        'Unable to fetch computes: Service unavailable',
      );
      expect(
        within(secondDialog).queryByText(LINKABLE_COMPUTE.computeResourceName),
      ).toBeNull();
      expect(notifyErrorSpy).not.toHaveBeenCalled();
    });

    test('linking a compute asks for confirmation, grants it to the access point group and marks it linked', async () => {
      const { contractServerClient } = await setupManageComputesTest([
        LINKED_COMPUTE,
        LINKABLE_COMPUTE,
      ]);
      const createGrantSpy = createSpy(
        contractServerClient,
        'createComputeResourceGrant',
      ).mockResolvedValue({ success: true });

      const dialog = await openManageComputesDialog();
      fireEvent.click(
        await within(dialog).findByText(LINKABLE_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', false);
      });
      fireEvent.click(getLinkComputeButton(dialog));
      await confirmLink();

      await waitFor(() => {
        expect(createGrantSpy).toHaveBeenCalledWith(
          {
            computeUrn: LINKABLE_COMPUTE.computeUrn,
            engine: 'Snowflake',
            grantee: {
              _type: 'APGGrantee',
              dataProductId:
                mockEntitlementsEnterpriseDataProduct.dataProduct.name,
              deploymentId: mockEntitlementsEnterpriseDataProduct.deploymentId,
              accessPointGroup: 'ENTERPRISE_GROUP',
            },
          },
          'mock-access-token',
        );
      });
      await waitFor(() => {
        expect(screen.queryByText(/will be able to run queries on/)).toBeNull();
      });
      await waitFor(() => {
        within(dialog).getByText('Linked (yours)');
      });
      within(dialog).getByText('Linked');
      expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', true);
    });

    test('a failed link keeps the compute unlinked and notifies', async () => {
      const { dataAccessState, contractServerClient } =
        await setupManageComputesTest([LINKABLE_COMPUTE]);
      createSpy(
        contractServerClient,
        'createComputeResourceGrant',
      ).mockResolvedValue({
        success: false,
        exceptionAsString: 'Insufficient privileges',
      });
      const notifyErrorSpy = jest.spyOn(
        dataAccessState.applicationStore.notificationService,
        'notifyError',
      );

      const dialog = await openManageComputesDialog();
      fireEvent.click(
        await within(dialog).findByText(LINKABLE_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', false);
      });
      fireEvent.click(getLinkComputeButton(dialog));
      await confirmLink();

      await waitFor(() => {
        expect(notifyErrorSpy).toHaveBeenCalledWith(
          'Unable to link compute: Insufficient privileges',
        );
      });
      within(dialog).getByText('Not linked (yours)');
    });

    test('a rejected link notifies with the error from the server response body', async () => {
      const { dataAccessState, contractServerClient } =
        await setupManageComputesTest([LINKABLE_COMPUTE]);
      createSpy(contractServerClient, 'post').mockRejectedValue(
        new NetworkClientError(
          {
            status: HttpStatus.UNAUTHORIZED,
            statusText: 'Unauthorized',
          } as Response,
          { error: 'User is not a data owner of the compute' },
        ),
      );
      const notifyErrorSpy = jest.spyOn(
        dataAccessState.applicationStore.notificationService,
        'notifyError',
      );

      const dialog = await openManageComputesDialog();
      fireEvent.click(
        await within(dialog).findByText(LINKABLE_COMPUTE.computeResourceName),
      );
      await waitFor(() => {
        expect(getLinkComputeButton(dialog)).toHaveProperty('disabled', false);
      });
      fireEvent.click(getLinkComputeButton(dialog));
      await confirmLink();

      await waitFor(() => {
        expect(notifyErrorSpy).toHaveBeenCalledWith(
          'Unable to link compute: User is not a data owner of the compute',
        );
      });
      within(dialog).getByText('Not linked (yours)');
    });
  });
});
