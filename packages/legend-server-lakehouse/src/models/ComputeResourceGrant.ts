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

import {
  SerializationFactory,
  optionalCustom,
  optionalCustomListWithSchema,
  usingModelSchema,
} from '@finos/legend-shared';
import { createModelSchema, primitive } from 'serializr';

export class LakehouseCompute {
  computeUrn!: string;
  computeResourceName?: string | undefined;
  engine!: string;
  /** Already linked to the access point group */
  linked!: boolean;
  /** Owned by the current user, who can link it. Always true when not linked */
  canLink!: boolean;
  /** Absent when the server could not resolve the compute's ingest environment */
  ingestServerUrl?: string | undefined;

  static readonly serialization = new SerializationFactory(
    createModelSchema(LakehouseCompute, {
      computeUrn: primitive(),
      computeResourceName: primitive(),
      engine: primitive(),
      linked: primitive(),
      canLink: primitive(),
      ingestServerUrl: optionalCustom(
        (value) => value,
        (value) => value,
      ),
    }),
  );
}

export class LakehouseAccessPointGroupRef {
  dataProductName!: string;
  deploymentId!: number;
  accessPointGroupName!: string;

  static readonly serialization = new SerializationFactory(
    createModelSchema(LakehouseAccessPointGroupRef, {
      dataProductName: primitive(),
      deploymentId: primitive(),
      accessPointGroupName: primitive(),
    }),
  );
}

export class LakehouseAccessPointGroupComputes {
  accessPointGroup!: LakehouseAccessPointGroupRef;
  /** Absent when the access point group is invalid or not found */
  computeResources?: LakehouseCompute[] | undefined;
  error?: string | undefined;

  static readonly serialization = new SerializationFactory(
    createModelSchema(LakehouseAccessPointGroupComputes, {
      accessPointGroup: usingModelSchema(
        LakehouseAccessPointGroupRef.serialization.schema,
      ),
      computeResources: optionalCustomListWithSchema(
        LakehouseCompute.serialization.schema,
      ),
      error: primitive(),
    }),
  );
}

export interface LakehouseComputeResourceAPGGrantee {
  _type: 'APGGrantee';
  dataProductId: string;
  deploymentId: number;
  accessPointGroup: string;
}

export interface LakehouseComputeResourceGrantRequest {
  computeUrn: string;
  engine: string;
  grantee: LakehouseComputeResourceAPGGrantee;
}

export class LakehouseComputeResourceGrantResponse {
  sql?: string | undefined;
  exceptionAsString?: string | undefined;
  success!: boolean;

  static readonly serialization = new SerializationFactory(
    createModelSchema(LakehouseComputeResourceGrantResponse, {
      sql: primitive(),
      exceptionAsString: primitive(),
      success: primitive(),
    }),
  );
}
