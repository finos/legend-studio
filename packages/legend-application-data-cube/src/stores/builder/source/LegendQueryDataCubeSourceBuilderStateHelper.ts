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

import {
  type Enumeration,
  type PureProtocolProcessorPlugin,
  type V1_PureModelContextData,
  type V1_Variable,
  CORE_PURE_PATH,
  PRIMITIVE_TYPE,
  V1_CORE_SYSTEM_MODELS,
  V1_deserializePackageableElement,
  V1_deserializePureModelContextData,
  V1_Enumeration,
  V1_PackageableType,
} from '@finos/legend-graph';
import {
  type DepotServerClient,
  type VersionedProjectData,
  ProjectVersionEntities,
  StoredEntity,
} from '@finos/legend-server-depot';
import {
  type PlainObject,
  assertErrorThrown,
  guaranteeType,
  isNonNullable,
  NetworkClientError,
} from '@finos/legend-shared';
import { DATA_CUBE_PRECISE_PRIMITIVE_TYPES } from '@finos/legend-data-cube';
import type { ProjectGAVCoordinates } from '@finos/legend-storage';

export const isVariableEnumerationType = (variable: V1_Variable) =>
  variable.genericType?.rawType instanceof V1_PackageableType &&
  ![
    ...Object.values(PRIMITIVE_TYPE).map((type) => type.toString()),
    ...DATA_CUBE_PRECISE_PRIMITIVE_TYPES,
  ].includes(variable.genericType.rawType.fullPath);

export const fetchV1Enumeration = async (
  enumerationPath: string,
  coordinates: ProjectGAVCoordinates,
  systemModel: V1_PureModelContextData,
  depotServerClient: DepotServerClient,
  plugins: PureProtocolProcessorPlugin[],
): Promise<V1_Enumeration> => {
  // First, check if the enumeration exists in the system model
  const systemEnumeration = systemModel.elements
    .filter((element) => element instanceof V1_Enumeration)
    .find((element) => element.path === enumerationPath);
  if (systemEnumeration) {
    return systemEnumeration;
  }

  // If not in the system model, fetch the enumeration from the depot server
  // First, try fetching it from the project entities. If the enumeration entity
  // does not exist in the project, then try getting it from the project's dependencies.
  try {
    const enumerationElement = (
      await depotServerClient.getVersionEntity(
        coordinates.groupId,
        coordinates.artifactId,
        coordinates.versionId,
        enumerationPath,
      )
    ).content as PlainObject<Enumeration>;
    const enumeration = guaranteeType(
      V1_deserializePackageableElement(enumerationElement, plugins),
      V1_Enumeration,
    );
    return enumeration;
  } catch (error) {
    assertErrorThrown(error);
    if (error instanceof NetworkClientError && error.response.status === 404) {
      const projectEntitiesResponse =
        await depotServerClient.getDependencyEntities(
          coordinates.groupId,
          coordinates.artifactId,
          coordinates.versionId,
          true,
          false,
          CORE_PURE_PATH.ENUMERATION,
        );
      const entities = projectEntitiesResponse
        .map((res) => ProjectVersionEntities.serialization.fromJson(res))
        .flatMap((projectVersionEntities) => projectVersionEntities.entities)
        // When the getDependencyEntities endpoint is provided with a classifierPath, the shape of its response
        // changes, and the entitities property actually contains an array of StoredEntity objects instead of an
        // array of Entity objects, so we need to convert them here.
        .flatMap(
          (entity) =>
            StoredEntity.serialization.fromJson(
              entity as unknown as PlainObject<StoredEntity>,
            ).entity,
        );
      const enumEntity = entities.find(
        (entity) => entity.path === enumerationPath,
      );
      if (enumEntity) {
        return guaranteeType(
          V1_deserializePackageableElement(enumEntity.content, plugins),
          V1_Enumeration,
        );
      } else {
        throw new Error(
          `Unable to find enum ${enumerationPath} in project or its dependencies`,
        );
      }
    } else {
      throw error;
    }
  }
};

/**
 * Resolve the `V1_Enumeration` definitions behind any enum-typed parameters
 * declared on a Lakehouse access point's lambda, the same way
 * `LegendQueryDataCubeSourceBuilderState.populateEnumerations` does for
 * Legend Query parameters -- so `V1_BasicValueSpecificationEditor` can
 * render them instead of "Unsupported V1 type".
 *
 * An SDLC-deployed data product's enumeration lives in its project (or a
 * dependency), fetched via the depot the same way `fetchV1Enumeration`
 * already does for Legend Query. An ad-hoc data product has no depot
 * coordinates at all -- its enumeration, if not a system type, must already
 * be inlined in its own grammar, so `localModel` is searched directly
 * instead. Resolution failures are reported but never thrown: a parameter
 * whose enumeration can't be found simply keeps rendering as unsupported,
 * rather than blocking DataCube creation/loading entirely.
 */
export const fetchLambdaParameterEnumerations = async (
  parameters: V1_Variable[],
  options: {
    sdlcCoordinates: VersionedProjectData | undefined;
    localModel: V1_PureModelContextData | undefined;
    depotServerClient: DepotServerClient;
    plugins: PureProtocolProcessorPlugin[];
    onResolutionFailure: (enumerationPath: string, error: Error) => void;
  },
): Promise<{ [varName: string]: V1_Enumeration }> => {
  const systemModel = V1_deserializePureModelContextData(V1_CORE_SYSTEM_MODELS);
  const entries = await Promise.all(
    parameters.filter(isVariableEnumerationType).map(async (variable) => {
      const enumerationPath = guaranteeType(
        variable.genericType?.rawType,
        V1_PackageableType,
      ).fullPath;
      try {
        let enumeration: V1_Enumeration | undefined;
        if (options.sdlcCoordinates) {
          enumeration = await fetchV1Enumeration(
            enumerationPath,
            options.sdlcCoordinates,
            systemModel,
            options.depotServerClient,
            options.plugins,
          );
        } else {
          enumeration =
            systemModel.elements
              .filter((element) => element instanceof V1_Enumeration)
              .find((element) => element.path === enumerationPath) ??
            options.localModel?.elements
              .filter((element) => element instanceof V1_Enumeration)
              .find((element) => element.path === enumerationPath);
        }
        return enumeration
          ? ([variable.name, enumeration] as const)
          : undefined;
      } catch (error) {
        assertErrorThrown(error);
        options.onResolutionFailure(enumerationPath, error);
        return undefined;
      }
    }),
  );
  const result: { [varName: string]: V1_Enumeration } = {};
  entries.filter(isNonNullable).forEach(([name, enumeration]) => {
    result[name] = enumeration;
  });
  return result;
};
