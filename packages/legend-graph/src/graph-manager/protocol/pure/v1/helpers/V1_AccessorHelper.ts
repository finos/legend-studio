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
  type Accessor,
  IngestAccessorQualifier,
  IngestionAccessor,
  RelationalStoreAccessor,
  type AccessorOwner,
  DataProductAccessor,
} from '../../../../../graph/metamodel/pure/packageableElements/relation/Accessor.js';
import {
  RelationType,
  RelationColumn,
} from '../../../../../graph/metamodel/pure/packageableElements/relation/RelationType.js';
import { GenericType } from '../../../../../graph/metamodel/pure/packageableElements/domain/GenericType.js';
import {
  type GenericTypeReference,
  GenericTypeExplicitReference,
} from '../../../../../graph/metamodel/pure/packageableElements/domain/GenericTypeReference.js';
import { Multiplicity } from '../../../../../graph/metamodel/pure/packageableElements/domain/Multiplicity.js';
import { IngestDefinition } from '../../../../../graph/metamodel/pure/packageableElements/ingest/IngestDefinition.js';
import { Database } from '../../../../../graph/metamodel/pure/packageableElements/store/relational/model/Database.js';
import { Column } from '../../../../../graph/metamodel/pure/packageableElements/store/relational/model/Column.js';
import type { Table } from '../../../../../graph/metamodel/pure/packageableElements/store/relational/model/Table.js';
import { mapRelationalDataTypeToPrimitiveType } from '../../../../../graph/helpers/STO_Relational_Helper.js';
import {
  type V1_IngestDataset,
  type V1_WriteMode,
  V1_WriteModeType,
} from '../model/packageableElements/ingest/V1_IngestDefinition.js';
import {
  type V1_GraphBuilderContext,
  V1_GraphBuilderContextBuilder,
} from '../transformation/pureGraph/to/V1_GraphBuilderContext.js';
import { V1_GraphBuilderExtensions } from '../transformation/pureGraph/to/V1_GraphBuilderExtensions.js';
import { V1_GenericType as V1_GenericTypeProtocol } from '../model/packageableElements/type/V1_GenericType.js';
import { V1_PackageableType } from '../model/packageableElements/type/V1_PackageableType.js';
import { deserialize } from 'serializr';
import {
  LogEvent,
  LogService,
  UnsupportedOperationError,
  assertTrue,
  returnUndefOnError,
  type PlainObject,
} from '@finos/legend-shared';
import {
  CORE_PURE_PATH,
  DEFAULT_DATABASE_SCHEMA_NAME,
  ELEMENT_PATH_DELIMITER,
  PRECISE_PRIMITIVE_TYPE,
  PRIMITIVE_TYPE,
} from '../../../../../graph/MetaModelConst.js';
import {
  BATCH_MILESTONED_INGEST_COLUMNS,
  BUSINESS_TEMPORAL_INGEST_COLUMNS,
} from '../../../../../graph/helpers/IngestDefinitionHelper.js';
import { extractElementNameFromPath } from '../../../../../graph/MetaModelUtils.js';
import { GRAPH_MANAGER_EVENT } from '../../../../../__lib__/GraphManagerEvent.js';
import { V1_deserializeIngestDefinitionContent } from '../transformation/pureProtocol/serializationHelpers/V1_IngestSerializationHelper.js';
import {
  RelationElement,
  RelationElementsData,
  RelationRowTestData,
} from '../../../../../graph/metamodel/pure/data/EmbeddedData.js';
import type { RawLambda } from '../../../../../graph/metamodel/pure/rawValueSpecification/RawLambda.js';
import type {
  AbstractPureGraphManager,
  ResolvedRelationTypeResult,
  UnresolvedRelationColumn,
} from '../../../../AbstractPureGraphManager.js';
import type { PureModel } from '../../../../../graph/PureModel.js';
import type { ConcreteFunctionDefinition } from '../../../../../graph/metamodel/pure/packageableElements/function/ConcreteFunctionDefinition.js';
import { V1_deserializeValueSpecification } from '../transformation/pureProtocol/serializationHelpers/V1_ValueSpecificationSerializer.js';
import type { PureProtocolProcessorPlugin } from '../../PureProtocolProcessorPlugin.js';
import { V1_Lambda } from '../model/valueSpecification/raw/V1_Lambda.js';
import { V1_AppliedFunction } from '../model/valueSpecification/application/V1_AppliedFunction.js';
import { V1_ClassInstance } from '../model/valueSpecification/raw/V1_ClassInstance.js';
import { V1_Collection } from '../model/valueSpecification/raw/V1_Collection.js';
import {
  type V1_Accessor,
  V1_DataProductAccessor,
  V1_IngestAccessorQualifier,
  V1_IngestDefinitionAccessor,
  V1_RelationStoreAccessor,
  V1_SQLAccessor,
} from '../model/valueSpecification/raw/classInstance/relation/V1_RelationStoreAccessor.js';
import type { V1_ValueSpecification } from '../model/valueSpecification/V1_ValueSpecification.js';
import {
  type DataProduct,
  LakehouseAccessPoint,
} from '../../../../../graph/metamodel/pure/dataProduct/DataProduct.js';
import type { V1_AccessPointImplementation } from '../lakehouse/deploy/V1_DataProductArtifact.js';
import {
  type V1_RelationTypeColumn,
  V1_RelationType,
} from '../model/packageableElements/type/V1_RelationType.js';
import { V1_getGenericTypeFullPath } from './V1_DomainHelper.js';
import { V1_relationTypeModelSchema } from '../transformation/pureProtocol/serializationHelpers/V1_TypeSerializationHelper.js';
import type { TaggedValue } from '../../../../../graph/metamodel/pure/packageableElements/domain/TaggedValue.js';
import { StereotypeExplicitReference } from '../../../../../graph/metamodel/pure/packageableElements/domain/StereotypeReference.js';
import {
  getFunctionNameWithPath,
  getStereotype,
} from '../../../../../graph/helpers/DomainHelper.js';
import { V1_buildTaggedValue } from '../transformation/pureGraph/to/helpers/V1_DomainBuilderHelper.js';

const buildV1GenericType = (fullPath: string): V1_GenericTypeProtocol => {
  // Strip package prefix — primitive types are indexed by simple name
  const typeName = fullPath.includes('::')
    ? fullPath.substring(fullPath.lastIndexOf('::') + 2)
    : fullPath;
  const rawType = new V1_PackageableType();
  rawType.fullPath = typeName;
  const genericType = new V1_GenericTypeProtocol();
  genericType.rawType = rawType;
  return genericType;
};

export interface V1_MilestoningColumnSpec {
  name: string;
  type: string;
}

// Milestoning system columns injected for a write mode, as plain context-free data so callers without a built graph can replicate them,
// in the order the engine returns them (`getIngestWriteModeColumns` gives them for a write mode of the metamodel)
export const V1_getMilestoningColumnsForWriteMode = (
  writeMode: V1_WriteMode | undefined,
): V1_MilestoningColumnSpec[] => {
  switch (writeMode?._type) {
    case V1_WriteModeType.BATCH_MILESTONED:
      return BATCH_MILESTONED_INGEST_COLUMNS.map(({ name, type }) => ({
        name,
        type,
      }));
    case V1_WriteModeType.BATCH_MILESTONED_BUSINESS_TEMPORAL:
      return [
        ...BATCH_MILESTONED_INGEST_COLUMNS,
        ...BUSINESS_TEMPORAL_INGEST_COLUMNS,
      ].map(({ name, type }) => ({ name, type }));
    default:
      return [];
  }
};

const addMilestonedColumnsForWriteMode = (
  relationType: RelationType,
  writeMode: V1_WriteMode | undefined,
  context: V1_GraphBuilderContext,
): void => {
  V1_getMilestoningColumnsForWriteMode(writeMode).forEach((column) => {
    relationType.columns.push(
      new RelationColumn(
        column.name,
        context.resolveGenericTypeFromProtocolWithRelationType(
          buildV1GenericType(column.type),
        ),
      ),
    );
  });
};

/**
 * Resolves the generic type an ingest dataset column declares, keeping its
 * parameters (e.g. the `255` in `Varchar(255)`).
 *
 * 1. Resolve the column's own generic type, so user enumerations and classes
 *    resolve to themselves.
 * 2. If that fails, retry with the package stripped from the type path, still
 *    keeping the parameters: standard primitive types are indexed by name
 *    only, so e.g. `meta::pure::metamodel::type::Integer` only resolves this
 *    way.
 *    TODO: remove this fallback once primitive types are indexed by full path.
 * 3. Otherwise, warn and fall back to `String` rather than fail to build the
 *    accessor.
 */
const resolveIngestDatasetColumnGenericType = (
  column: V1_RelationTypeColumn,
  datasetName: string,
  context: V1_GraphBuilderContext,
): GenericTypeReference => {
  const genericType = column.genericType;
  let error: unknown;
  try {
    return context.resolveGenericTypeFromProtocolWithRelationType(genericType);
  } catch (e) {
    error = e;
  }
  const rawType = genericType.rawType;
  if (
    rawType instanceof V1_PackageableType &&
    rawType.fullPath.includes(ELEMENT_PATH_DELIMITER)
  ) {
    const strippedRawType = new V1_PackageableType();
    strippedRawType.fullPath = extractElementNameFromPath(rawType.fullPath);
    const strippedGenericType = new V1_GenericTypeProtocol();
    strippedGenericType.rawType = strippedRawType;
    strippedGenericType.typeArguments = genericType.typeArguments;
    strippedGenericType.multiplicityArguments =
      genericType.multiplicityArguments;
    strippedGenericType.typeVariableValues = genericType.typeVariableValues;
    try {
      return context.resolveGenericTypeFromProtocolWithRelationType(
        strippedGenericType,
      );
    } catch {
      // report the error of the column's own type below
    }
  }
  const typePath =
    rawType instanceof V1_PackageableType ? rawType.fullPath : undefined;
  context.logService.warn(
    LogEvent.create(GRAPH_MANAGER_EVENT.GRAPH_BUILDER_FAILURE),
    `Can't resolve type${typePath ? ` '${typePath}'` : ''} of column '${column.name}' in ingest dataset '${datasetName}': typing the column as '${PRIMITIVE_TYPE.STRING}'`,
    error,
  );
  return context.resolveGenericTypeFromProtocolWithRelationType(
    buildV1GenericType(PRIMITIVE_TYPE.STRING),
  );
};

const buildRelationTypeFromIngestDataset = (
  dataset: V1_IngestDataset,
  context: V1_GraphBuilderContext,
  effectiveWriteMode?: V1_WriteMode | undefined,
): RelationType => {
  const writeMode = dataset.writeMode ?? effectiveWriteMode;
  const relationType = new RelationType('__ingest_dataset__');
  relationType.columns = dataset.source.schema.columns.map((col) => {
    const resolvedGenericType = resolveIngestDatasetColumnGenericType(
      col,
      dataset.name,
      context,
    );
    const relationColumn = new RelationColumn(col.name, resolvedGenericType);
    relationColumn.multiplicity = context.graph.getMultiplicity(
      col.multiplicity.lowerBound,
      col.multiplicity.upperBound,
    );

    return relationColumn;
  });
  addMilestonedColumnsForWriteMode(relationType, writeMode, context);
  return relationType;
};

/**
 * The store keeps a quoted column name with its quotes (`"first name"`), but the
 * engine strips one surrounding pair when typing a relational accessor, so
 * queries refer to the column as `$r.'first name'`.
 */
const getRelationColumnName = (column: Column): string =>
  column.name.length > 1 &&
  column.name.startsWith('"') &&
  column.name.endsWith('"')
    ? column.name.slice(1, -1)
    : column.name;

const buildRelationTypeFromTable = (table: Table): RelationType => {
  const relationType = new RelationType('__database_table__');
  relationType.columns = table.columns
    .filter((col): col is Column => col instanceof Column)
    .map((col) => {
      const relationColumn = new RelationColumn(
        getRelationColumnName(col),
        GenericTypeExplicitReference.create(
          new GenericType(mapRelationalDataTypeToPrimitiveType(col.type)),
        ),
      );
      // Map relational column nullability to multiplicity so downstream
      // consumers (filters / post-filters) can offer null-aware operators.
      relationColumn.multiplicity = col.nullable
        ? Multiplicity.ZERO_ONE
        : Multiplicity.ONE;
      return relationColumn;
    });
  return relationType;
};
/**
 * Builds a minimal `V1_GraphBuilderContext` from a `PureModel` for callers
 * that only have a graph handle. Extensions are empty and the log service is
 * a no-op — this is sufficient for resolving generic types and for building
 * simple value specifications (e.g. primitive instance values used as
 * `typeVariableValues` for parameterized primitives like `VarChar(100)`).
 */
const buildMinimalGraphBuilderContext = (
  graph: PureModel,
): V1_GraphBuilderContext =>
  new V1_GraphBuilderContextBuilder(
    graph,
    graph,
    new V1_GraphBuilderExtensions([]),
    new LogService(),
  ).build();

const buildRelationColumnFromV1RelationTypeColumn = (
  col: V1_RelationTypeColumn,
  genericType: GenericTypeReference,
  graph: PureModel,
  context: V1_GraphBuilderContext,
): RelationColumn => {
  const relationColumn = new RelationColumn(col.name, genericType);
  relationColumn.multiplicity = graph.getMultiplicity(
    col.multiplicity.lowerBound,
    col.multiplicity.upperBound,
  );
  relationColumn.description = col.description;
  relationColumn.stereotypes = (col.stereotypes ?? [])
    .map((stereotypePtr) =>
      returnUndefOnError(() =>
        StereotypeExplicitReference.create(
          getStereotype(
            graph.getProfile(stereotypePtr.profile),
            stereotypePtr.value,
          ),
        ),
      ),
    )
    .filter((s): s is StereotypeExplicitReference => s !== undefined);
  relationColumn.taggedValues = (col.taggedValues ?? [])
    .map((taggedValue) =>
      returnUndefOnError(() => V1_buildTaggedValue(taggedValue, context)),
    )
    .filter((tv): tv is TaggedValue => tv !== undefined);
  return relationColumn;
};

/**
 * Throws if the column's type isn't in the graph.
 */
const resolveV1RelationTypeColumnGenericType = (
  col: V1_RelationTypeColumn,
  graph: PureModel,
  context: V1_GraphBuilderContext,
): GenericTypeReference =>
  returnUndefOnError(() =>
    context.resolveGenericTypeFromProtocolWithRelationType(col.genericType),
  ) ??
  GenericTypeExplicitReference.create(
    new GenericType(graph.getType(V1_getGenericTypeFullPath(col.genericType))),
  );

// TODO: move to pure graph
/**
 * Builds a metamodel `RelationType` from a raw `V1_RelationType`, resolving
 * each column's generic type (including nested `typeVariableValues` such as
 * the `100` in `VarChar(100)`) against the supplied `PureModel`.
 *
 * Throws if a column's type isn't in the graph; see
 * {@link V1_buildResolvedRelationTypeFromV1RelationType} for a version that
 * doesn't.
 */
export const V1_buildRelationTypeFromV1RelationType = (
  v1RelationType: V1_RelationType,
  graph: PureModel,
  relationTypeName?: string | undefined,
): RelationType => {
  const context = buildMinimalGraphBuilderContext(graph);
  const relationType = new RelationType(relationTypeName ?? RelationType.ID);
  relationType.columns = v1RelationType.columns.map((col) =>
    buildRelationColumnFromV1RelationTypeColumn(
      col,
      resolveV1RelationTypeColumnGenericType(col, graph, context),
      graph,
      context,
    ),
  );
  return relationType;
};

// TODO: move to pure graph
/**
 * Like {@link V1_buildRelationTypeFromV1RelationType}, but a column whose
 * type isn't in the graph (for example an enum that isn't loaded) doesn't
 * fail the relation type: the column is typed `Any`, keeps its name,
 * multiplicity, stereotypes and tagged values, and is listed in
 * `unresolvedColumns` with the type path the engine sent, so callers can warn.
 */
export const V1_buildResolvedRelationTypeFromV1RelationType = (
  v1RelationType: V1_RelationType,
  graph: PureModel,
  relationTypeName?: string | undefined,
): ResolvedRelationTypeResult => {
  const context = buildMinimalGraphBuilderContext(graph);
  const relationType = new RelationType(relationTypeName ?? RelationType.ID);
  const unresolvedColumns: UnresolvedRelationColumn[] = [];
  relationType.columns = v1RelationType.columns.map((col) => {
    let genericType = returnUndefOnError(() =>
      resolveV1RelationTypeColumnGenericType(col, graph, context),
    );
    if (!genericType) {
      unresolvedColumns.push({
        name: col.name,
        typePath:
          returnUndefOnError(() =>
            V1_getGenericTypeFullPath(col.genericType),
          ) ?? '',
      });
      genericType = GenericTypeExplicitReference.create(
        new GenericType(graph.getType(CORE_PURE_PATH.ANY)),
      );
    }
    return buildRelationColumnFromV1RelationTypeColumn(
      col,
      genericType,
      graph,
      context,
    );
  });
  return { relationType, unresolvedColumns };
};

const getAccessPointImplementationV1RelationType = (
  apImpl: V1_AccessPointImplementation,
): V1_RelationType | undefined =>
  apImpl.lambdaGenericType?.typeArguments
    .map((typeArg) => typeArg.rawType)
    .find(
      (rawType): rawType is V1_RelationType =>
        rawType instanceof V1_RelationType,
    );

// TODO: move to pure graph
/**
 * Builds a metamodel `RelationType` from the cached `lambdaGenericType` on a
 * `V1_AccessPointImplementation`. Returns `undefined` if the implementation
 * does not carry a relation-typed generic type.
 *
 * Column types are resolved against the supplied `PureModel`; throws if one
 * isn't in it. See
 * {@link V1_buildResolvedRelationTypeFromAccessPointImplementation} for a
 * version that doesn't.
 */
export const V1_buildRelationTypeFromAccessPointImplementation = (
  apImpl: V1_AccessPointImplementation,
  graph: PureModel,
  relationTypeName?: string | undefined,
): RelationType | undefined => {
  const v1RelationType = getAccessPointImplementationV1RelationType(apImpl);
  if (!v1RelationType) {
    return undefined;
  }
  return V1_buildRelationTypeFromV1RelationType(
    v1RelationType,
    graph,
    relationTypeName ?? apImpl.id,
  );
};

// TODO: move to pure graph
/**
 * Like {@link V1_buildRelationTypeFromAccessPointImplementation}, but a
 * column whose type isn't in the graph is typed `Any` and listed in
 * `unresolvedColumns`, as in
 * {@link V1_buildResolvedRelationTypeFromV1RelationType}.
 */
export const V1_buildResolvedRelationTypeFromAccessPointImplementation = (
  apImpl: V1_AccessPointImplementation,
  graph: PureModel,
  relationTypeName?: string | undefined,
): ResolvedRelationTypeResult | undefined => {
  const v1RelationType = getAccessPointImplementationV1RelationType(apImpl);
  if (!v1RelationType) {
    return undefined;
  }
  return V1_buildResolvedRelationTypeFromV1RelationType(
    v1RelationType,
    graph,
    relationTypeName ?? apImpl.id,
  );
};

const countDoubleQuotes = (value: string): number =>
  value.split('"').length - 1;

/**
 * The engine's grammar splits `#>{...}#` on every `.`, even inside a quoted
 * name, so `#>{db.S."a.b"}#` arrives as `['db', 'S', '"a', 'b"']`. A piece
 * with an unclosed quote is never a whole name: join it with the pieces that
 * follow until the quote closes. A quote that never closes leaves the path
 * unchanged.
 */
const rejoinQuotedAccessorPathSegments = (path: string[]): string[] => {
  const segments: string[] = [];
  let pending: string | undefined;
  for (const segment of path) {
    pending = pending === undefined ? segment : `${pending}.${segment}`;
    if (countDoubleQuotes(pending) % 2 === 0) {
      segments.push(pending);
      pending = undefined;
    }
  }
  return pending === undefined ? segments : path;
};

export interface V1_RelationalStoreAccessorPath {
  databasePath: string;
  schemaName: string;
  tableName: string;
  /**
   * `false` for `#>{db.TABLE}#`, which names no schema and means the default
   * schema.
   */
  hasExplicitSchema: boolean;
}

/**
 * Reads the path of a relational store accessor the way the engine does:
 * `#>{db.schema.TABLE}#` is table `TABLE` in `schema`, and `#>{db.TABLE}#` is
 * table `TABLE` in the default schema. A path with no table, or with more than
 * three parts, is rejected. Pieces split inside a quoted name are joined back
 * first.
 */
export const V1_resolveRelationalStoreAccessorPath = (
  path: string[],
): V1_RelationalStoreAccessorPath => {
  const segments = rejoinQuotedAccessorPathSegments(path);
  assertTrue(
    segments.length >= 2,
    'Error in the accessor definition. Please provide a table.',
  );
  assertTrue(
    segments.length <= 3,
    `RelationStoreAccessor path must be of the form 'db.table' or 'db.schema.table' (got ${segments.length} segments: '${path.join('.')}')`,
  );
  const [databasePath, second, third] = segments as [
    string,
    string,
    string | undefined,
  ];
  return third === undefined
    ? {
        databasePath,
        schemaName: DEFAULT_DATABASE_SCHEMA_NAME,
        tableName: second,
        hasExplicitSchema: false,
      }
    : {
        databasePath,
        schemaName: second,
        tableName: third,
        hasExplicitSchema: true,
      };
};

/**
 * Creates an appropriate Accessor from a packageable element.
 *
 * For IngestDefinition: requires `datasetName` to identify the dataset.
 * For Database: `schemaName` and `tableName` identify the table, which is
 * looked up only in that schema. With only `tableName`, the first table of
 * that name in any schema is used; with neither, the first table.
 */
export const V1_createAccessorFromPackageableElementWithNonFunctionSources = (
  element: AccessorOwner,
  context: V1_GraphBuilderContext,
  options?: {
    schemaName?: string | undefined;
    tableName?: string | undefined;
  },
): Accessor | undefined => {
  if (element instanceof IngestDefinition) {
    const datasetName = options?.tableName;
    const content = returnUndefOnError(() =>
      V1_deserializeIngestDefinitionContent(element.content),
    );
    // if unable to serialize we dont fall hard, we return undefined. we may want to revisit and fall hard on this.
    if (!content) {
      return undefined;
    }
    const dataset = datasetName
      ? content.datasets?.find((ds) => ds.name === datasetName)
      : content.datasets?.[0];
    if (!dataset) {
      return undefined;
    }
    const relationType = buildRelationTypeFromIngestDataset(
      dataset,
      context,
      content.writeMode,
    );
    return new IngestionAccessor(
      element.path,
      undefined,
      dataset.name,
      relationType,
      element,
    );
  }
  if (element instanceof Database) {
    const schemaName = options?.schemaName;
    const tableName = options?.tableName;
    let table: Table | undefined;
    if (schemaName && tableName) {
      // never fall back to a table of the same name in another schema
      table = element.schemas
        .find((s) => s.name === schemaName)
        ?.tables.find((t) => t.name === tableName);
    } else {
      const tables = element.schemas.map((e) => e.tables).flat();
      table = tableName ? tables.find((t) => t.name === tableName) : tables[0];
    }
    if (!table) {
      return undefined;
    }
    const relationType = buildRelationTypeFromTable(table);
    return new RelationalStoreAccessor(
      element.path,
      table.schema.name,
      table.name,
      relationType,
      element,
    );
  }
  return undefined;
};

const getLambdaRelationTypeForAccessor = async (
  lambda: RawLambda,
  context: V1_GraphBuilderContext,
  graphManager: AbstractPureGraphManager,
): Promise<RelationType> => {
  const resolved = await graphManager.getLambdaResolvedRelationType(
    lambda,
    context.graph,
  );
  // a column whose type isn't in the graph is typed `Any` rather than failing
  // the whole accessor
  if (resolved.unresolvedColumns.length) {
    context.logService.warn(
      LogEvent.create(GRAPH_MANAGER_EVENT.GRAPH_BUILDER_FAILURE),
      `Can't resolve the type of accessor column(s) ${resolved.unresolvedColumns
        .map((column) => `'${column.name}' (type '${column.typePath}')`)
        .join(', ')}: typing them as '${CORE_PURE_PATH.ANY}'`,
    );
  }
  const relationType = new RelationType('__data_product__');
  relationType.columns = resolved.relationType.columns;
  return relationType;
};

export const V1_createAccessorFromPackageableElement = async (
  element: AccessorOwner,
  context: V1_GraphBuilderContext,
  graphManager: AbstractPureGraphManager,
  options?: {
    schemaName?: string | undefined;
    tableName?: string | undefined;
  },
): Promise<Accessor | undefined> => {
  if (element instanceof IngestDefinition) {
    const datasetName = options?.tableName;
    const content = returnUndefOnError(() =>
      V1_deserializeIngestDefinitionContent(element.content),
    );
    let matviewDataSet;
    if (datasetName) {
      matviewDataSet = element.TEMPORARY_MATVIEW_FUNCTION_DATA_SETS?.find(
        (ds) => ds.name === datasetName,
      );
    } else if (element.TEMPORARY_MATVIEW_FUNCTION_DATA_SETS?.length) {
      // Prefer non-matview datasets - only use matview if no non-matview dataset exists
      const matviewNames = new Set(
        element.TEMPORARY_MATVIEW_FUNCTION_DATA_SETS.map((ds) => ds.name),
      );
      const hasNonMatviewDataset = content?.datasets?.some(
        (ds) => !matviewNames.has(ds.name),
      );
      matviewDataSet = hasNonMatviewDataset
        ? undefined
        : element.TEMPORARY_MATVIEW_FUNCTION_DATA_SETS[0];
    }
    if (matviewDataSet) {
      const relationType = await getLambdaRelationTypeForAccessor(
        matviewDataSet.source.function,
        context,
        graphManager,
      );
      addMilestonedColumnsForWriteMode(
        relationType,
        content?.writeMode,
        context,
      );
      return new IngestionAccessor(
        element.path,
        undefined,
        matviewDataSet.name,
        relationType,
        element,
      );
    }
  }
  return V1_createAccessorFromPackageableElementWithNonFunctionSources(
    element,
    context,
    options,
  );
};

export const V1_buildDataProductAccessor = async (
  element: DataProduct,
  context: V1_GraphBuilderContext,
  graphManager: AbstractPureGraphManager,
  options?: {
    tableName?: string | undefined;
  },
): Promise<DataProductAccessor | undefined> => {
  const accessPointId = options?.tableName;
  const accessPoint = element.accessPointGroups
    .flatMap((g) => g.accessPoints)
    .filter(
      (ap): ap is LakehouseAccessPoint => ap instanceof LakehouseAccessPoint,
    )
    .find((ap) => ap.id === accessPointId);
  if (!accessPoint) {
    return undefined;
  }
  const relationType = await getLambdaRelationTypeForAccessor(
    accessPoint.func,
    context,
    graphManager,
  );
  return new DataProductAccessor(
    element.path,
    undefined,
    accessPoint.id,
    relationType,
    element,
  );
};

const ingestMetadataColumn = (
  name: string,
  typePath: string,
  typeVariableValues: PlainObject[] = [],
): PlainObject => ({
  name,
  genericType: {
    rawType: { _type: 'packageableType', fullPath: typePath },
    typeArguments: [],
    multiplicityArguments: [],
    typeVariableValues,
  },
  multiplicity: { lowerBound: 0, upperBound: 1 },
});

const varcharLength = (length: number): PlainObject[] => [
  { _type: 'integer', value: length },
];

/**
 * The columns of `#I{ingest.dataSet|metadata}#`, the same for every data set.
 * They mirror the engine's `buildMetadataRelationType` in alloy-lakehouse
 * `core_ingest/transformation/dbGeneration/dbGeneration.pure`.
 */
const INGEST_METADATA_RELATION_TYPE: PlainObject<V1_RelationType> = {
  _type: 'relationType',
  columns: [
    ingestMetadataColumn(
      'table_name',
      PRECISE_PRIMITIVE_TYPE.VARCHAR,
      varcharLength(255),
    ),
    ingestMetadataColumn('batch_start_ts_utc', PRECISE_PRIMITIVE_TYPE.DATETIME),
    ingestMetadataColumn('batch_end_ts_utc', PRECISE_PRIMITIVE_TYPE.DATETIME),
    ingestMetadataColumn(
      'batch_status',
      PRECISE_PRIMITIVE_TYPE.VARCHAR,
      varcharLength(32),
    ),
    ingestMetadataColumn('table_batch_id', PRECISE_PRIMITIVE_TYPE.INT),
    ingestMetadataColumn(
      'ingest_request_id',
      PRECISE_PRIMITIVE_TYPE.VARCHAR,
      varcharLength(64),
    ),
    ingestMetadataColumn('batch_source_info', CORE_PURE_PATH.VARIANT),
    ingestMetadataColumn('additional_metadata', CORE_PURE_PATH.VARIANT),
    ingestMetadataColumn('batch_statistics', CORE_PURE_PATH.VARIANT),
  ],
};

/**
 * The relation type of `#I{ingest.dataSet|metadata}#`, as protocol: for a
 * reader with no graph, such as Legend Cube's
 */
export const V1_getIngestMetadataRelationType = (): V1_RelationType =>
  deserialize(V1_relationTypeModelSchema, INGEST_METADATA_RELATION_TYPE);

export const V1_buildIngestMetadataRelationType = (
  graph: PureModel,
): RelationType =>
  V1_buildRelationTypeFromV1RelationType(
    V1_getIngestMetadataRelationType(),
    graph,
  );

export const V1_buildIngestAccessorQualifier = (
  qualifier: V1_IngestAccessorQualifier,
): IngestAccessorQualifier => {
  switch (qualifier) {
    case V1_IngestAccessorQualifier.METADATA:
      return IngestAccessorQualifier.METADATA;
    case V1_IngestAccessorQualifier.INCOMING:
      return IngestAccessorQualifier.INCOMING;
    case V1_IngestAccessorQualifier.MILESTONED:
      return IngestAccessorQualifier.MILESTONED;
    case V1_IngestAccessorQualifier.INCOMING_MILESTONED:
      return IngestAccessorQualifier.INCOMING_MILESTONED;
    default:
      throw new UnsupportedOperationError(
        `Can't build ingest accessor qualifier '${qualifier}'`,
      );
  }
};

/**
 * Gives an accessor built for a data set the qualifier the protocol reads it
 * with. A metadata accessor is typed by the batch metadata columns, not by the
 * data set's.
 *
 * TODO: type `incoming` with the system columns the engine adds; it is typed
 * by the data set's columns for now.
 */
export const V1_qualifyIngestAccessor = (
  accessor: IngestionAccessor,
  protocol: V1_IngestDefinitionAccessor,
  graph: PureModel,
): IngestionAccessor => {
  accessor.qualifier = protocol.accessorQualifier
    ? V1_buildIngestAccessorQualifier(protocol.accessorQualifier)
    : undefined;
  if (accessor.qualifier === IngestAccessorQualifier.METADATA) {
    accessor.relationType = V1_buildIngestMetadataRelationType(graph);
  }
  return accessor;
};

const addSqlAccessorIfAbsent = (
  existingAccessors: V1_Accessor[],
  accessor: V1_Accessor,
): void => {
  const accessorKey = `${accessor.INSTANCE_TYPE}|${accessor.path.join('.')}`;
  const exists = existingAccessors.some(
    (candidate) =>
      `${candidate.INSTANCE_TYPE}|${candidate.path.join('.')}` === accessorKey,
  );
  if (!exists) {
    existingAccessors.push(accessor);
  }
};

/**
 * The ingest data sets and data product access points the SQL of an island,
 * `#SQL{…}#`, names in its text, `i('definition.dataSet')` and
 * `p('dataProduct.accessPoint')`, each once, the data sets first
 */
export const V1_extractAccessorsFromSQL = (sql: string): V1_Accessor[] => {
  const sqlAccessors: V1_Accessor[] = [];
  const ingestAccessorPattern =
    /\bi\s*\(\s*(?<path>'[^']+'|"[^"]+"|[^\)]+)\s*\)/gi;
  const dataProductAccessorPattern =
    /\bp\s*\(\s*(?<path>'[^']+'|"[^"]+"|[^\)]+)\s*\)/gi;

  const addParsedAccessor = (
    rawPath: string,
    createAccessor: () => V1_Accessor,
  ): void => {
    if (rawPath.length === 0) {
      return;
    }
    const unquotedPath =
      rawPath.startsWith("'") || rawPath.startsWith('"')
        ? rawPath.slice(1, -1)
        : rawPath;
    const normalizedPath = unquotedPath.replace(/\s*\.\s*/g, '.');
    const separatorIndex = normalizedPath.lastIndexOf('.');
    const accessor = createAccessor();
    if (separatorIndex > 0 && separatorIndex < normalizedPath.length - 1) {
      accessor.path = [
        normalizedPath.slice(0, separatorIndex),
        normalizedPath.slice(separatorIndex + 1),
      ];
    } else {
      accessor.path = [normalizedPath];
    }
    addSqlAccessorIfAbsent(sqlAccessors, accessor);
  };

  let match: RegExpExecArray | null = ingestAccessorPattern.exec(sql);
  while (match) {
    addParsedAccessor((match.groups?.path ?? '').trim(), () => {
      return new V1_IngestDefinitionAccessor();
    });
    match = ingestAccessorPattern.exec(sql);
  }

  match = dataProductAccessorPattern.exec(sql);
  while (match) {
    addParsedAccessor((match.groups?.path ?? '').trim(), () => {
      return new V1_DataProductAccessor();
    });
    match = dataProductAccessorPattern.exec(sql);
  }

  return sqlAccessors;
};

const collectV1AccessorsFromValueSpecification = (
  valueSpec: V1_ValueSpecification,
  accessors: V1_Accessor[],
  visited: Set<V1_ValueSpecification>,
  plugins: PureProtocolProcessorPlugin[],
  graph: PureModel | undefined,
  visitedFunctions: Set<ConcreteFunctionDefinition>,
): void => {
  if (visited.has(valueSpec)) {
    return;
  }
  visited.add(valueSpec);

  if (valueSpec instanceof V1_ClassInstance) {
    const val = valueSpec.value;
    if (
      val instanceof V1_DataProductAccessor ||
      val instanceof V1_IngestDefinitionAccessor ||
      val instanceof V1_RelationStoreAccessor
    ) {
      if (!accessors.includes(val)) {
        accessors.push(val);
      }
    } else if (val instanceof V1_SQLAccessor) {
      for (const accessor of V1_extractAccessorsFromSQL(val.sql)) {
        addSqlAccessorIfAbsent(accessors, accessor);
      }
    }
  } else if (valueSpec instanceof V1_AppliedFunction) {
    // Walk parameters in case they contain inline accessors
    for (const param of valueSpec.parameters) {
      collectV1AccessorsFromValueSpecification(
        param,
        accessors,
        visited,
        plugins,
        graph,
        visitedFunctions,
      );
    }
    // Also follow the body of a user-defined function the graph has: a call
    // names one by its path without the signature its element's path carries,
    // e.g. `my::orders` for `my::orders__Relation_1_`, and takes as many values
    // as it has parameters. Overloads with as many parameters, which only the
    // engine tells apart, are each followed.
    if (graph) {
      const funcPath = valueSpec.function;
      const parameterCount = valueSpec.parameters.length;
      const funcDefs =
        returnUndefOnError(() =>
          graph.functions.filter(
            (f) =>
              f.path === funcPath ||
              (getFunctionNameWithPath(f) === funcPath &&
                f.parameters.length === parameterCount),
          ),
        ) ?? [];
      for (const funcDef of funcDefs) {
        if (visitedFunctions.has(funcDef)) {
          continue;
        }
        visitedFunctions.add(funcDef);
        // expressionSequence is stored as raw JSON on ConcreteFunctionDefinition
        for (const rawExpr of funcDef.expressionSequence) {
          try {
            const exprSpec = V1_deserializeValueSpecification(
              rawExpr as PlainObject<V1_ValueSpecification>,
              plugins,
            );
            collectV1AccessorsFromValueSpecification(
              exprSpec,
              accessors,
              visited,
              plugins,
              graph,
              visitedFunctions,
            );
          } catch {
            // ignore
          }
        }
      }
    }
  } else if (valueSpec instanceof V1_Lambda) {
    for (const expr of valueSpec.body) {
      collectV1AccessorsFromValueSpecification(
        expr,
        accessors,
        visited,
        plugins,
        graph,
        visitedFunctions,
      );
    }
  } else if (valueSpec instanceof V1_Collection) {
    for (const val of valueSpec.values) {
      collectV1AccessorsFromValueSpecification(
        val,
        accessors,
        visited,
        plugins,
        graph,
        visitedFunctions,
      );
    }
  }
};

export const V1_buildRelationElementsDataFromAccessors = (
  accessorsForParent: Accessor[],
): RelationElementsData => {
  const relationElementsData = new RelationElementsData();
  relationElementsData.relationElements = accessorsForParent.map((accessor) => {
    const relationElement = new RelationElement();
    if (accessor instanceof RelationalStoreAccessor) {
      const schema = accessor.schema;
      relationElement.paths =
        schema !== undefined ? [schema, accessor.accessor] : ['UNKNOWN'];
    } else {
      relationElement.paths = [accessor.accessor || 'UNKNOWN'];
    }
    relationElement.columns = accessor.relationType.columns.map(
      (column) => column.name,
    );
    const row = new RelationRowTestData();
    row.values = relationElement.columns.map(() => '');
    relationElement.rows = [row];
    return relationElement;
  });
  return relationElementsData;
};

export const V1_resolveAccessorsFromRawLambda = (
  rawLambda: RawLambda,
  graphManager: AbstractPureGraphManager,
  plugins: PureProtocolProcessorPlugin[],
  graph?: PureModel | undefined,
): V1_Accessor[] | undefined => {
  try {
    const json = graphManager.serializeRawValueSpecification(rawLambda);
    const v1ValueSpec = V1_deserializeValueSpecification(json, plugins);
    const accessors: V1_Accessor[] = [];
    const visited = new Set<V1_ValueSpecification>();
    const visitedFunctions = new Set<ConcreteFunctionDefinition>();
    if (v1ValueSpec instanceof V1_Lambda) {
      for (const expr of v1ValueSpec.body) {
        collectV1AccessorsFromValueSpecification(
          expr,
          accessors,
          visited,
          plugins,
          graph,
          visitedFunctions,
        );
      }
    } else {
      collectV1AccessorsFromValueSpecification(
        v1ValueSpec,
        accessors,
        visited,
        plugins,
        graph,
        visitedFunctions,
      );
    }
    return accessors;
  } catch {
    return undefined;
  }
};
