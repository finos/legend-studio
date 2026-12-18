/**
 * Copyright (c) 2025-present, Goldman Sachs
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

import { DataCubeSource } from '@finos/legend-data-cube';
import {
  V1_DataProductOriginType,
  type V1_Enumeration,
  type V1_PureModelContextData,
  type V1_ValueSpecification,
  type V1_Variable,
} from '@finos/legend-graph';
import { VersionedProjectData } from '@finos/legend-server-depot';
import {
  optionalCustom,
  SerializationFactory,
  UnsupportedOperationError,
  usingConstantValueSchema,
  usingModelSchema,
  type PlainObject,
} from '@finos/legend-shared';
import {
  createModelSchema,
  deserialize,
  list,
  optional,
  primitive,
  serialize,
} from 'serializr';

export const LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE = 'lakehouseConsumer';

export class LakehouseConsumerDataCubeSource extends DataCubeSource {
  model!: PlainObject<V1_PureModelContextData>;
  dpCoordinates?: VersionedProjectData;
  runtime!: string;
  warehouse!: string;
  userEnvironment!: string;
  paths!: string[];
  deploymentId?: number | undefined;
  parameterValues: {
    variable: V1_Variable;
    valueSpec: V1_ValueSpecification;
  }[] = [];
  /**
   * Resolved `V1_Enumeration` definitions behind any enum-typed entries in
   * `parameterValues`, keyed by parameter name. See
   * `fetchLambdaParameterEnumerations`.
   */
  parameterEnumerations: { [varName: string]: V1_Enumeration } = {};
  /**
   * True iff `query` is a direct/bare access point accessor call (as opposed
   * to e.g. a hand-edited query like `accessor(...)->filter(...)`). Used to
   * gate "Edit Parameters": rebuilding the query from parameter values alone
   * would silently discard anything else in a non-direct query.
   */
  isDirectAccessorQuery = false;

  override getTelemetryData(dataProductDetails?: PlainObject): PlainObject {
    return {
      dataProduct: {
        path: this.paths[0],
        accessPoint: this.paths[1],
        deploymentId: this.deploymentId,
        origin: this.dpCoordinates
          ? V1_DataProductOriginType.SDLC_DEPLOYMENT
          : V1_DataProductOriginType.AD_HOC_DEPLOYMENT,
        project: this.dpCoordinates
          ? {
              groupId: this.dpCoordinates.groupId,
              artifactId: this.dpCoordinates.artifactId,
              versionId: this.dpCoordinates.versionId,
            }
          : undefined,
        ...(dataProductDetails ?? {}),
      },
      environment: this.userEnvironment,
      warehouse: this.warehouse,
      sourceType: LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE,
    };
  }
}

export abstract class RawLakehouseOrigin {}

export class RawLakehouseAdhocOrigin extends RawLakehouseOrigin {
  static readonly serialization = new SerializationFactory(
    createModelSchema(RawLakehouseAdhocOrigin, {
      _type: usingConstantValueSchema(
        V1_DataProductOriginType.AD_HOC_DEPLOYMENT,
      ),
    }),
  );
}

export class RawLakehouseSdlcOrigin extends RawLakehouseOrigin {
  dpCoordinates!: VersionedProjectData;

  static readonly serialization = new SerializationFactory(
    createModelSchema(RawLakehouseSdlcOrigin, {
      _type: usingConstantValueSchema(V1_DataProductOriginType.SDLC_DEPLOYMENT),
      dpCoordinates: usingModelSchema(
        VersionedProjectData.serialization.schema,
      ),
    }),
  );
}

export class RawLakehouseConsumerDataCubeSource {
  warehouse!: string;
  environment!: string;
  paths!: string[];
  deploymentId?: number | undefined;
  origin?: RawLakehouseOrigin;
  query?: string;

  static readonly serialization = new SerializationFactory(
    createModelSchema(RawLakehouseConsumerDataCubeSource, {
      _type: usingConstantValueSchema(LAKEHOUSE_CONSUMER_DATA_CUBE_SOURCE_TYPE),
      warehouse: primitive(),
      environment: primitive(),
      paths: list(primitive()),
      deploymentId: optional(primitive()),
      query: optional(primitive()),
      origin: optionalCustom(
        (value) => {
          if (value instanceof RawLakehouseAdhocOrigin) {
            return serialize(
              RawLakehouseAdhocOrigin.serialization.schema,
              value,
            );
          } else if (value instanceof RawLakehouseSdlcOrigin) {
            return serialize(
              RawLakehouseSdlcOrigin.serialization.schema,
              value,
            );
          } else {
            throw new Error(
              `Can't serialize RawLakehouseOrigin: no compatible serialization schema available from the provided value`,
            );
          }
        },
        (jsonValue) => {
          switch (jsonValue._type) {
            case V1_DataProductOriginType.AD_HOC_DEPLOYMENT:
              return deserialize(
                RawLakehouseAdhocOrigin.serialization.schema,
                jsonValue,
              );
            case V1_DataProductOriginType.SDLC_DEPLOYMENT:
              return deserialize(
                RawLakehouseSdlcOrigin.serialization.schema,
                jsonValue,
              );
            default:
              throw new UnsupportedOperationError(
                `Can't deserialize RawLakehouseOrigin: no compatible deserialization schema for type '${jsonValue._type}'`,
              );
          }
        },
        {
          beforeDeserialize: (callback, jsonValue, jsonParentValue) => {
            /** backward compatibility for dpCoordinates */
            if (!jsonValue && jsonParentValue.dpCoordinates) {
              const origin = {
                _type: V1_DataProductOriginType.SDLC_DEPLOYMENT,
                dpCoordinates: jsonParentValue.dpCoordinates,
              } as PlainObject;
              callback(null, origin);
            } else {
              callback(null, jsonValue);
            }
          },
        },
      ),
    }),
  );
}
