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

import type { TelemetryService } from '@finos/legend-application';
import type { V1_EntitlementsLakehouseEnvironmentType } from '@finos/legend-graph';

export enum DATA_PRODUCT_EVENT {
  REQUEST_DATA_CONTRACT = 'marketplace.request.data.contract',
  OPEN_INTEGRATED_PRODUCT = 'marketplace.open.integrated.product',
  ESCALATE_DATA_ACCESS_REQUEST = 'marketplace.escalate.data-access-request',
  INVALIDATE_DATA_ACCESS_REQUEST = 'marketplace.invalidate.data-access-request',
  REFRESH_DATA_ACCESS_REQUEST = 'marketplace.refresh.data-access-request',
  COPY_DATA_ACCESS_REQUEST_FIELD = 'marketplace.copy.data-access-request-field',
  OPEN_SUBSCRIPTIONS_MODAL = 'marketplace.open.subscriptions-modal',
  OPEN_CREATE_SUBSCRIPTION_DIALOG = 'marketplace.open.create-subscription-dialog',
  CHANGE_CONTRACT_CONSUMER_TYPE = 'marketplace.change.contract-consumer-type',
  SHOW_ACCESS_POINT_DEFINITION_FLOW = 'marketplace.show.access-point-definition-flow',
  REFUSE_ACCESS_POINT_DEFINITION_FLOW = 'marketplace.refuse.access-point-definition-flow',
  FAIL_ACCESS_POINT_DEFINITION_FLOW = 'marketplace.fail.access-point-definition-flow',
  SHOW_INGEST_VIEW_FLOW = 'marketplace.show.ingest-view-flow',
  REFUSE_INGEST_VIEW_FLOW = 'marketplace.refuse.ingest-view-flow',
  FAIL_INGEST_VIEW_FLOW = 'marketplace.fail.ingest-view-flow',
  OPEN_MANAGE_COMPUTES_MODAL = 'marketplace.open.manage-computes-modal',
}

export enum PRODUCT_INTEGRATION_TYPE {
  DATA_CUBE = 'dataCube',
  LEGEND_QUERY = 'legendQuery',
  POWER_BI = 'powerBI',
  REGISTRY_LINEAGE = 'registryLineage',
  REGISTRY_GOVERNANCE = 'registryGovernance',
  SQL = 'sql',
}

export enum DATAPRODUCT_TYPE {
  ADHOC = 'adhoc',
  SDLC = 'sdlc',
}

export enum TELEMETRY_EVENT_STATUS {
  SUCCESS = 'success',
  FAILURE = 'failure',
}

type MarketplaceDataProductOrigin_TelemetryData = {
  type: DATAPRODUCT_TYPE;
  groupId?: string | undefined;
  artifactId?: string | undefined;
  versionId?: string | undefined;
};

type MarketplaceDataProduct_TelemetryData = {
  origin?: MarketplaceDataProductOrigin_TelemetryData | undefined;
  dataProductId?: string | undefined;
  deploymentId?: number | undefined;
  path?: string | undefined;
  name?: string | undefined;
  environmentClassification?:
    | V1_EntitlementsLakehouseEnvironmentType
    | undefined;
};

type MarketPlaceDataProductIntegration_TelemetryData =
  MarketplaceDataProduct_TelemetryData & {
    productIntegrationType?: PRODUCT_INTEGRATION_TYPE | string | undefined;
    accessPointGroup?: string | undefined;
    accessPointPath?: string | undefined;
  };

/** The access point whose definition's flow an event is about */
export type AccessPointDefinitionFlow_TelemetryData = {
  dataProduct: string;
  accessPointGroup: string;
  accessPoint: string;
  /** The data product's version; none in Studio's preview, or for an ad-hoc deployment */
  origin?:
    | {
        groupId: string;
        artifactId: string;
        versionId: string;
      }
    | undefined;
};

/** The materialized view in Producer Info whose flow an event is about */
export type IngestViewFlow_TelemetryData = {
  dataProduct: string;
  ingestDefinition: string;
  dataSet: string;
  /** The data product's version; none for an ad-hoc deployment */
  origin?:
    | {
        groupId: string;
        artifactId: string;
        versionId: string;
      }
    | undefined;
};

/** A definition's flow, once read by Legend Cube */
export type DefinitionFlow_TelemetryData = {
  steps: number;
  unknownDataSets: string[];
  /** The materialized views it reads, which Cube doesn't type yet */
  materializedViews: string[];
  durationMs: number;
  functionCallsOpened: number;
  functionCallsClosed: Record<string, number>;
  scalarFunctionSteps: number;
  functionsUnloaded: boolean;
  /** How many SQL, `#SQL{…}#`, it holds */
  sqlSteps: number;
  /** How many of its SQL are drawn as the steps of their SQL, not one box */
  sqlOpened: number;
  /**
   * The functions it calls that take relations and give one, which Cube has
   * no step of its own for, each once, as the calls name them: those of
   * Cube's list of relation functions, e.g. `union`
   */
  relationFunctions: string[];
  /** As `relationFunctions`, those not in Cube's list, drawn with no columns known, e.g. `latest` */
  unknownRelationFunctions: string[];
};

/** Why Legend Cube can't read a definition, so it shows as Pure */
export type DefinitionFlowRefusal_TelemetryData = {
  reason: string;
  functionName: string | undefined;
};

/** Why a definition's flow couldn't be shown, though Cube didn't refuse it */
export type DefinitionFlowFailure_TelemetryData = {
  kind: string;
  error: string;
};

export type MarketplaceUserSession = {
  eventId: number;
  searchSessionId: string | undefined;
};

export const SEARCH_SESSION_KEY = 'marketplace_user_session';

export class DataProductTelemetryHelper {
  private static getOrCreateUserSession(): MarketplaceUserSession {
    const stored = localStorage.getItem(SEARCH_SESSION_KEY);

    if (stored) {
      const session = JSON.parse(stored) as MarketplaceUserSession;
      return session;
    } else {
      const initialSession: MarketplaceUserSession = {
        eventId: 0,
        searchSessionId: undefined,
      };
      localStorage.setItem(SEARCH_SESSION_KEY, JSON.stringify(initialSession));
      return initialSession;
    }
  }

  private static updateEventId() {
    const currentSession = this.getOrCreateUserSession();
    const updatedSession: MarketplaceUserSession = {
      ...currentSession,
      eventId: currentSession.eventId + 1,
    };

    localStorage.setItem(SEARCH_SESSION_KEY, JSON.stringify(updatedSession));
    return updatedSession;
  }

  private static logAccessPointGroupEvent(
    telemetryService: TelemetryService,
    event: DATA_PRODUCT_EVENT,
    dataProduct: string,
    accessPointGroup: string,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(event, {
      dataProduct,
      accessPointGroup,
      ...session,
    });
  }

  static logEvent_requestContract(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string,
    origin?:
      | {
          groupId?: string | undefined;
          artifactId?: string | undefined;
          versionId?: string | undefined;
        }
      | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(DATA_PRODUCT_EVENT.REQUEST_DATA_CONTRACT, {
      status: TELEMETRY_EVENT_STATUS.SUCCESS,
      dataProduct: dataProduct,
      accessPointGroup: accessPointGroup,
      ...origin,
      ...session,
    });
  }

  static logEvent_OpenIntegratedProduct(
    telemetryService: TelemetryService,
    intTelemetryData: MarketPlaceDataProductIntegration_TelemetryData,
    error: string | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    const telemetryData =
      error === undefined
        ? {
            ...intTelemetryData,
            status: TELEMETRY_EVENT_STATUS.SUCCESS,
            ...session,
          }
        : {
            ...intTelemetryData,
            status: TELEMETRY_EVENT_STATUS.FAILURE,
            error: error,
            ...session,
          };
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.OPEN_INTEGRATED_PRODUCT,
      telemetryData,
    );
  }

  static logEvent_EscalateDataAccessRequest(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string | undefined,
    error: string | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    const telemetryData =
      error === undefined
        ? {
            dataProduct,
            accessPointGroup,
            status: TELEMETRY_EVENT_STATUS.SUCCESS,
            ...session,
          }
        : {
            dataProduct,
            accessPointGroup,
            status: TELEMETRY_EVENT_STATUS.FAILURE,
            error,
            ...session,
          };
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.ESCALATE_DATA_ACCESS_REQUEST,
      telemetryData,
    );
  }

  static logEvent_InvalidateDataAccessRequest(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string | undefined,
    error: string | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    const telemetryData =
      error === undefined
        ? {
            dataProduct,
            accessPointGroup,
            status: TELEMETRY_EVENT_STATUS.SUCCESS,
            ...session,
          }
        : {
            dataProduct,
            accessPointGroup,
            status: TELEMETRY_EVENT_STATUS.FAILURE,
            error,
            ...session,
          };
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.INVALIDATE_DATA_ACCESS_REQUEST,
      telemetryData,
    );
  }

  static logEvent_RefreshDataAccessRequest(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(DATA_PRODUCT_EVENT.REFRESH_DATA_ACCESS_REQUEST, {
      dataProduct,
      accessPointGroup,
      ...session,
    });
  }

  static logEvent_CopyDataAccessRequestField(
    telemetryService: TelemetryService,
    field: string,
    dataProduct: string | undefined,
    accessPointGroup: string | undefined,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.COPY_DATA_ACCESS_REQUEST_FIELD,
      {
        field,
        dataProduct,
        accessPointGroup,
        ...session,
      },
    );
  }

  static logEvent_OpenSubscriptionsModal(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string,
  ): void {
    this.logAccessPointGroupEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.OPEN_SUBSCRIPTIONS_MODAL,
      dataProduct,
      accessPointGroup,
    );
  }

  static logEvent_OpenManageComputesModal(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string,
  ): void {
    this.logAccessPointGroupEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.OPEN_MANAGE_COMPUTES_MODAL,
      dataProduct,
      accessPointGroup,
    );
  }

  static logEvent_OpenCreateSubscriptionDialog(
    telemetryService: TelemetryService,
    dataProduct: string,
    accessPointGroup: string,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.OPEN_CREATE_SUBSCRIPTION_DIALOG,
      {
        dataProduct,
        accessPointGroup,
        ...session,
      },
    );
  }

  static logEvent_ChangeContractConsumerType(
    telemetryService: TelemetryService,
    consumerType: string,
    dataProduct: string,
    accessPointGroup: string,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(
      DATA_PRODUCT_EVENT.CHANGE_CONTRACT_CONSUMER_TYPE,
      {
        consumerType,
        dataProduct,
        accessPointGroup,
        ...session,
      },
    );
  }

  /** Logs an event about a definition's flow, in the user's session */
  private static logDefinitionFlowEvent(
    telemetryService: TelemetryService,
    event: DATA_PRODUCT_EVENT,
    data: object,
  ): void {
    this.updateEventId();
    const session = this.getOrCreateUserSession();
    telemetryService.logEvent(event, { ...data, ...session });
  }

  /**
   * An access point's definition, read by Legend Cube, opened as its flow:
   * how many steps it has, the data sets whose columns couldn't be loaded,
   * the materialized views it reads, which Cube doesn't type yet, how long
   * it took from opening the definition, and the calls of
   * user-defined functions in it (PLAN §11.33): how many Cube opened into
   * containers, how many it drew as one box, by why, how many steps call
   * one in an expression, and whether the functions couldn't be loaded;
   * and how many of its steps are SQL, `#SQL{…}#`, each drawn as one box
   */
  static logEvent_ShowAccessPointDefinitionFlow(
    telemetryService: TelemetryService,
    accessPoint: AccessPointDefinitionFlow_TelemetryData,
    flow: DefinitionFlow_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.SHOW_ACCESS_POINT_DEFINITION_FLOW,
      { ...accessPoint, ...flow },
    );
  }

  /**
   * Legend Cube can't read an access point's definition, so it shows as Pure:
   * why, as Cube counts it (e.g. `parameters`, `noStep`), and the function it
   * can't read, if any
   */
  static logEvent_RefuseAccessPointDefinitionFlow(
    telemetryService: TelemetryService,
    accessPoint: AccessPointDefinitionFlow_TelemetryData,
    refusal: DefinitionFlowRefusal_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.REFUSE_ACCESS_POINT_DEFINITION_FLOW,
      {
        ...accessPoint,
        reason: refusal.reason,
        functionName: refusal.functionName,
      },
    );
  }

  /**
   * An access point's definition's flow couldn't be shown, though Cube didn't
   * refuse it: its kind (e.g. `load`, `draw`) and the error
   */
  static logEvent_FailAccessPointDefinitionFlow(
    telemetryService: TelemetryService,
    accessPoint: AccessPointDefinitionFlow_TelemetryData,
    failure: DefinitionFlowFailure_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.FAIL_ACCESS_POINT_DEFINITION_FLOW,
      {
        ...accessPoint,
        failure: failure.kind,
        error: failure.error,
        status: TELEMETRY_EVENT_STATUS.FAILURE,
      },
    );
  }

  /**
   * A materialized view's function, read by Legend Cube, opened as its flow
   * in Producer Info: as for an access point's definition
   */
  static logEvent_ShowIngestViewFlow(
    telemetryService: TelemetryService,
    view: IngestViewFlow_TelemetryData,
    flow: DefinitionFlow_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.SHOW_INGEST_VIEW_FLOW,
      { ...view, ...flow },
    );
  }

  /** Legend Cube can't read a materialized view's function, so it shows as Pure */
  static logEvent_RefuseIngestViewFlow(
    telemetryService: TelemetryService,
    view: IngestViewFlow_TelemetryData,
    refusal: DefinitionFlowRefusal_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.REFUSE_INGEST_VIEW_FLOW,
      {
        ...view,
        reason: refusal.reason,
        functionName: refusal.functionName,
      },
    );
  }

  /** A materialized view's flow couldn't be shown, though Cube didn't refuse it */
  static logEvent_FailIngestViewFlow(
    telemetryService: TelemetryService,
    view: IngestViewFlow_TelemetryData,
    failure: DefinitionFlowFailure_TelemetryData,
  ): void {
    this.logDefinitionFlowEvent(
      telemetryService,
      DATA_PRODUCT_EVENT.FAIL_INGEST_VIEW_FLOW,
      {
        ...view,
        failure: failure.kind,
        error: failure.error,
        status: TELEMETRY_EVENT_STATUS.FAILURE,
      },
    );
  }
}
