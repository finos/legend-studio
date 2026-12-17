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
  type V1_DataProduct,
  V1_AppDirLevel,
  V1_dataProductModelSchema,
  type V1_EntitlementsDataProductDetails,
  V1_EntitlementsDataProductDetailsModelSchema,
  V1_EntitlementsLakehouseEnvironmentType,
  V1_DataProductArtifact,
  V1_NativeModelAccessInfo,
  V1_SampleQuery,
  V1_TemplateExecutableInfo,
  V1_ExecutableTDSResult,
  V1_ExecutableTDSResultInfo,
  V1_ExecutableTDSResultColumn,
  V1_ExecutableRelationResult,
  V1_GenericType,
  V1_RelationType,
  V1_RelationTypeColumn,
  V1_TaggedValue,
  V1_PackageableType,
} from '@finos/legend-graph';
import { type StoredFileGeneration } from '@finos/legend-storage';
import { deserialize } from 'serializr';

export const mockEntitlementsSDLCDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_SDLC_DATAPRODUCT',
    deploymentId: 11111,
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'customer-analytics',
      version: '1.2.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_SDLC_DATAPRODUCT',
      accessPoints: [
        {
          name: 'customer_demographics',
          groups: ['GROUP1'],
        },
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 12345,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

export const mockSDLCDataProduct: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Test access point group',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
    supportInfo: {
      documentation: {
        label: 'Documentation Link Label',
        url: 'https://example.com/docs',
      },
      website: {
        url: 'https://example-website.com',
      },
      emails: [
        {
          title: 'Person 1 Email',
          address: 'person1@example.com',
        },
        {
          title: 'Person 2 Email',
          address: 'person2@example.com',
        },
      ],
    },
  },
);

export const mockSDLCDataProductDatabricksAP: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Test access point group',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            targetEnvironment: 'Databricks',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
    supportInfo: {
      documentation: {
        label: 'Documentation Link Label',
        url: 'https://example.com/docs',
      },
      website: {
        url: 'https://example-website.com',
      },
      emails: [
        {
          title: 'Person 1 Email',
          address: 'person1@example.com',
        },
        {
          title: 'Person 2 Email',
          address: 'person2@example.com',
        },
      ],
    },
  },
);

// Its access point group declares the targets, as Studio writes them: the
// access points then carry none of their own, unless written by hand
export const buildMockSDLCDataProductWithGroupTargets = (
  targets: string[],
  accessPointTargetEnvironment?: string,
): V1_DataProduct =>
  deserialize(V1_dataProductModelSchema([]), {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Test access point group',
        targets,
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            ...(accessPointTargetEnvironment
              ? { targetEnvironment: accessPointTargetEnvironment }
              : {}),
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
  });

export const mockSDLCDataProductDatabricksAPG =
  buildMockSDLCDataProductWithGroupTargets(['Databricks']);

export const mockSDLCDataProductSnowflakeAndDatabricksAPG =
  buildMockSDLCDataProductWithGroupTargets(['Snowflake', 'Databricks']);

// Lakehouse deploys it to its group's targets, not to its own
export const mockSDLCDataProductDatabricksAPGOverridingSnowflakeAP =
  buildMockSDLCDataProductWithGroupTargets(['Databricks'], 'Snowflake');

export const mockSDLCDataProductParameterizedAP: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Test access point group',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [
                {
                  _type: 'var',
                  name: 'startDate',
                },
              ],
            },
          },
        ],
      },
    ],
    supportInfo: {
      documentation: {
        label: 'Documentation Link Label',
        url: 'https://example.com/docs',
      },
      website: {
        url: 'https://example-website.com',
      },
      emails: [
        {
          title: 'Person 1 Email',
          address: 'person1@example.com',
        },
        {
          title: 'Person 2 Email',
          address: 'person2@example.com',
        },
      ],
    },
  },
);

// a parameterized access point whose parameters have types, one as
// `genericType` and one as the older `class`
export const mockSDLCDataProductTypedParametersAP: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Test access point group',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [
                {
                  _type: 'var',
                  name: 'businessDate',
                  genericType: {
                    rawType: {
                      _type: 'packageableType',
                      fullPath: 'StrictDate',
                    },
                  },
                  multiplicity: { lowerBound: 1, upperBound: 1 },
                },
                {
                  _type: 'var',
                  name: 'clientAccountId',
                  class: 'String',
                  multiplicity: { lowerBound: 1, upperBound: 1 },
                },
              ],
            },
          },
        ],
      },
    ],
  },
);

// sample values saved in the data product, as Studio's editor saves them
export const mockSDLCDataProductWithSampleValues: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: 'Customer demographics data access point',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
    sampleValues: [
      {
        _type: 'relationAccessor',
        relationElements: [
          {
            paths: ['customer_demographics'],
            columns: ['varchar_val', 'int_val'],
            rows: [{ values: ['abc', '1'] }],
          },
        ],
      },
    ],
  },
);

export const mockEntitlementsSDLCDataProductNoSupportInfo: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_SDLC_DATAPRODUCT',
    deploymentId: 11111,
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'customer-analytics-no-support-info',
      version: '1.2.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_SDLC_DATAPRODUCT',
      accessPoints: [
        {
          name: 'customer_demographics',
          groups: ['GROUP1'],
        },
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 12345,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

export const mockSDLCDataProductNoSupportInfo: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description:
      'Comprehensive customer analytics data for business intelligence and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        description: 'Test access point group',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            description: 'Customer demographics data access point',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
  },
);

export const mockEntitlementsEnterpriseDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_ENTERPRISE_DATAPRODUCT',
    deploymentId: 33333,
    title: 'Mock Enterprise Data Product',
    description:
      'Robust and secure data product for enterprise-wide analytics and reporting',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'enterprise-data-product',
      version: '1.0.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_ENTERPRISE_DATAPRODUCT',
      accessPoints: [
        {
          name: 'enterprise_data',
          groups: ['ENTERPRISE_GROUP'],
        },
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 33333,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

export const mockEnterpriseDataProduct: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_Enterprise_DataProduct',
    title: 'Mock Enterprise Data Product',
    description:
      'Robust and secure data product for enterprise-wide analytics and reporting',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'ENTERPRISE_GROUP',
        description: 'Test enterprise access point group',
        stereotypes: [
          {
            profile: 'test::profile::EnterpriseDataProduct',
            value: 'enterprise',
          },
        ],
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'enterprise_data',
            description: 'Enterprise data access point',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
  },
);

export const mockEntitlementsAdHocDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_ADHOC_DATAPRODUCT',
    deploymentId: 22222,
    title: 'Mock Ad-Hoc Data Product',
    description:
      'Flexible and dynamic data product for ad hoc analysis and reporting',
    origin: {
      type: 'AdHocDeployment',
      definition:
        "###Lakehouse\nIngest test::IngestDefinition Snapshot<CSV> owner=AppDir(production='297484')\n[\nTEST_TABLE(\nint_val: Int,\nvarchar_val: Varchar(500)\n)\npk=[ int_val ];\n]\n\n###DataProduct test::Mock_AdHoc_DataProduct\n{\ntitle: 'Mock Ad-Hoc Data Product'\naccessPoints:\n[\nGROUP1[\nTEST_VIEW: *LH(Snowflake, |#I{test::Ingest.TEST_TABLE}#)\n]\n]\n}",
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_ADHOC_DATAPRODUCT',
      accessPoints: [
        {
          name: 'TEST_VIEW',
          groups: ['GROUP1'],
        },
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 22222,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

export const mockEntitlementsUntitledSDLCDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_UNTITLED_DATAPRODUCT',
    deploymentId: 66666,
    description: 'Data product without titles',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'untitled-data-product',
      version: '1.0.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_UNTITLED_DATAPRODUCT',
      accessPoints: [
        {
          name: 'untitled_access_point',
          groups: ['UNTITLED_GROUP'],
        },
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 66666,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

// No titles: the viewer shows the element name for the data product, and the
// IDs for its access point group and access point
const buildMockUntitledSDLCDataProduct = (name: string): V1_DataProduct =>
  deserialize(V1_dataProductModelSchema([]), {
    _type: 'dataProduct',
    package: 'test',
    name,
    description: 'Data product without titles',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'UNTITLED_GROUP',
        description: 'Access point group without a title',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'untitled_access_point',
            description: 'Access point without a title',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
  });

// The descriptions only repeat the titles, in another case or spacing
export const mockSDLCDataProductDescriptionsAsTitles: V1_DataProduct =
  deserialize(V1_dataProductModelSchema([]), {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_SDLC_DataProduct',
    title: 'Mock SDLC Data Product',
    description: 'mock SDLC data product',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'GROUP1',
        title: 'Main Group Test',
        description: 'Main Group Test',
        accessPoints: [
          {
            _type: 'lakehouseAccessPoint',
            id: 'customer_demographics',
            title: 'Customer Demographics',
            description: '  Customer   Demographics ',
            targetEnvironment: 'Snowflake',
            func: {
              _type: 'lambda',
              body: [
                {
                  _type: 'classInstance',
                  type: 'I',
                  value: {
                    metadata: false,
                    path: ['test', 'IngestDefinition'],
                  },
                },
              ],
              parameters: [],
            },
          },
        ],
      },
    ],
  });

// its element name differs in case from its deployed ID
export const mockUntitledSDLCDataProduct = buildMockUntitledSDLCDataProduct(
  'Mock_Untitled_DataProduct',
);

// its element name is its deployed ID
export const mockUntitledSDLCDataProductNamedAsDeployed =
  buildMockUntitledSDLCDataProduct('MOCK_UNTITLED_DATAPRODUCT');

// Helper to generate N access point definitions for mock data
const generateAccessPoints = (
  count: number,
  prefix = 'ap',
): {
  _type: string;
  id: string;
  title: string;
  description: string;
  targetEnvironment: string;
  func: object;
}[] =>
  Array.from({ length: count }, (_, i) => ({
    _type: 'lakehouseAccessPoint',
    id: `${prefix}_${i + 1}`,
    title: `Access Point ${i + 1}`,
    description: `Description for access point ${i + 1}`,
    targetEnvironment: 'Snowflake',
    func: {
      _type: 'lambda',
      body: [
        {
          _type: 'classInstance',
          type: 'I',
          value: {
            metadata: false,
            path: ['test', 'IngestDefinition'],
          },
        },
      ],
      parameters: [],
    },
  }));

const generateEntitlementsAccessPoints = (
  count: number,
  groupId: string,
  prefix = 'ap',
): { name: string; groups: string[] }[] =>
  Array.from({ length: count }, (_, i) => ({
    name: `${prefix}_${i + 1}`,
    groups: [groupId],
  }));

// 1 APG with 21 access points (above threshold of 20)
export const mockLargeSDLCDataProduct: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_Large_SDLC_DataProduct',
    title: 'Mock Large SDLC Data Product',
    description: 'Data product with many access points',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'LARGE_GROUP1',
        title: 'Large Group',
        description: 'Test access point group with many access points',
        accessPoints: generateAccessPoints(21),
      },
    ],
  },
);

export const mockEntitlementsLargeSDLCDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_LARGE_SDLC_DATAPRODUCT',
    deploymentId: 44444,
    title: 'Mock Large SDLC Data Product',
    description: 'Data product with many access points',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'large-data-product',
      version: '1.0.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_LARGE_SDLC_DATAPRODUCT',
      accessPoints: generateEntitlementsAccessPoints(21, 'LARGE_GROUP1'),
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 44444,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

// 2 APGs with 11 access points each (22 total, above threshold of 20)
export const mockMultiGroupLargeSDLCDataProduct: V1_DataProduct = deserialize(
  V1_dataProductModelSchema([]),
  {
    _type: 'dataProduct',
    package: 'test',
    name: 'Mock_MultiGroup_Large_SDLC_DataProduct',
    title: 'Mock Multi-Group Large SDLC Data Product',
    description: 'Data product with multiple groups above threshold',
    accessPointGroups: [
      {
        _type: 'defaultAccessPointGroup',
        id: 'MULTI_GROUP_A',
        title: 'Group A',
        description: 'First group',
        accessPoints: generateAccessPoints(11, 'group_a_ap'),
      },
      {
        _type: 'defaultAccessPointGroup',
        id: 'MULTI_GROUP_B',
        title: 'Group B',
        description: 'Second group',
        accessPoints: generateAccessPoints(11, 'group_b_ap'),
      },
    ],
  },
);

export const mockEntitlementsMultiGroupLargeSDLCDataProduct: V1_EntitlementsDataProductDetails =
  deserialize(V1_EntitlementsDataProductDetailsModelSchema, {
    id: 'MOCK_MULTIGROUP_LARGE_SDLC_DATAPRODUCT',
    deploymentId: 55555,
    title: 'Mock Multi-Group Large SDLC Data Product',
    description: 'Data product with multiple groups above threshold',
    origin: {
      type: 'SdlcDeployment',
      group: 'com.example.analytics',
      artifact: 'multi-group-data-product',
      version: '1.0.0',
    },
    lakehouseEnvironment: {
      producerEnvironmentName: 'production-analytics',
      type: V1_EntitlementsLakehouseEnvironmentType.PRODUCTION,
    },
    dataProduct: {
      name: 'MOCK_MULTIGROUP_LARGE_SDLC_DATAPRODUCT',
      accessPoints: [
        ...generateEntitlementsAccessPoints(11, 'MULTI_GROUP_A', 'group_a_ap'),
        ...generateEntitlementsAccessPoints(11, 'MULTI_GROUP_B', 'group_b_ap'),
      ],
      accessPointGroupStereotypeMappings: [],
      owner: {
        appDirId: 55555,
        level: V1_AppDirLevel.DEPLOYMENT,
      },
    },
  });

export const getMockDataProductGenerationFilesByType = (
  dataProduct: V1_DataProduct,
): StoredFileGeneration[] => [
  {
    artifactId: 'test-artifact',
    groupId: 'test.group',
    path: dataProduct.path,
    type: 'dataProduct',
    versionId: 'test-version',
    file: {
      path: '/test/path/dataProduct/generation.json',
      content: JSON.stringify({
        dataProduct: {
          dataProductType: {
            _type: 'internalDataProductType',
          },
          path: dataProduct.path,
          deploymentId: '11111',
          description: dataProduct.description,
          title: dataProduct.title,
        },
        accessPointGroups: dataProduct.accessPointGroups.map((group) => ({
          id: group.id,
          desecription: group.description,
          accessPointImplementations: group.accessPoints.map((ap) => ({
            resourceBuilder: [
              {
                _type: 'databaseDDL',
                reproducible: false,
                targetEnvironment: 'Snowflake',
                script: '',
                resourceType: 'VIEW',
              },
            ],
            id: ap.id,
            lambdaGenericType: {
              rawType: {
                _type: 'packageableType',
                fullPath:
                  'meta::external::ingest::accessor::IngestRelationAccessor',
              },
              typeArguments: [
                {
                  rawType: {
                    _type: 'relationType',
                    columns: [
                      {
                        name: 'artifact_varchar_val',
                        multiplicity: {
                          lowerBound: 1,
                          upperBound: 1,
                        },
                        genericType: {
                          multiplicityArguments: [],
                          typeArguments: [],
                          rawType: {
                            _type: 'packageableType',
                            fullPath: 'meta::pure::precisePrimitives::Varchar',
                          },
                          typeVariableValues: [
                            { _type: 'integer', value: 500 },
                          ],
                        },
                      },
                      {
                        name: 'artifact_int_val',
                        multiplicity: {
                          lowerBound: 1,
                          upperBound: 1,
                        },
                        genericType: {
                          multiplicityArguments: [],
                          typeArguments: [],
                          rawType: {
                            _type: 'packageableType',
                            fullPath: 'meta::pure::precisePrimitives::Int',
                          },
                          typeVariableValues: [],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          })),
        })),
      }),
    },
  },
];

export const MOCK__TDS_SAMPLE_QUERY_ID = 'test-tds-sample-query-id';
export const MOCK__RELATION_SAMPLE_QUERY_ID = 'test-relation-sample-query-id';
export const MOCK__TDS_COLUMN_SAMPLE_VALUES = 'id1, id2';

export const buildMockDataProductArtifactWithSampleQueries =
  (): V1_DataProductArtifact => {
    const createDocTaggedValue = (value: string): V1_TaggedValue => {
      const taggedValue = new V1_TaggedValue();
      taggedValue.tag = {
        profile: 'meta::pure::profiles::doc',
        value: 'doc',
        get hashCode() {
          return '';
        },
      };
      taggedValue.value = value;
      return taggedValue;
    };

    // --- TDS sample query ---
    const tdsQueryInfo = new V1_TemplateExecutableInfo();
    tdsQueryInfo.id = MOCK__TDS_SAMPLE_QUERY_ID;
    tdsQueryInfo.query = '';

    const tdsColumn = new V1_ExecutableTDSResultColumn();
    tdsColumn.name = 'id';
    tdsColumn.type = 'String';
    tdsColumn.doc = `The identifier column -- e.g. ${MOCK__TDS_COLUMN_SAMPLE_VALUES}`;

    const tdsTdsResultInfo = new V1_ExecutableTDSResultInfo();
    tdsTdsResultInfo.tdsColumns = [tdsColumn];

    const tdsTdsResult = new V1_ExecutableTDSResult();
    tdsTdsResult.tdsResult = tdsTdsResultInfo;

    const tdsSampleQuery = new V1_SampleQuery();
    tdsSampleQuery.title = 'Sample TDS Query';
    tdsSampleQuery.description = 'A test TDS sample query';
    tdsSampleQuery.info = tdsQueryInfo;
    tdsSampleQuery.result = tdsTdsResult;

    // --- Relation sample query ---
    const relationQueryInfo = new V1_TemplateExecutableInfo();
    relationQueryInfo.id = MOCK__RELATION_SAMPLE_QUERY_ID;
    relationQueryInfo.query = '#>{test::Store}#->select(~[id])';

    const colGenericType = new V1_GenericType();
    const colType = new V1_PackageableType();
    colType.fullPath = 'String';
    colGenericType.rawType = colType;

    const relationColumn = new V1_RelationTypeColumn();
    relationColumn.name = 'id';
    relationColumn.genericType = colGenericType;
    relationColumn.description = 'Relation column description from field';
    relationColumn.taggedValues = [
      createDocTaggedValue('Relation column description from tagged value'),
    ];

    const fallbackColumn = new V1_RelationTypeColumn();
    fallbackColumn.name = 'legacy_id';
    fallbackColumn.genericType = colGenericType;
    fallbackColumn.taggedValues = [
      createDocTaggedValue('Legacy relation column description'),
    ];

    const relationType = new V1_RelationType();
    relationType.columns = [relationColumn, fallbackColumn];

    const relationGenericType = new V1_GenericType();
    relationGenericType.rawType = relationType;

    const relationResult = new V1_ExecutableRelationResult();
    relationResult.genericType = relationGenericType;

    const relationSampleQuery = new V1_SampleQuery();
    relationSampleQuery.title = 'Sample Relation Query';
    relationSampleQuery.description = 'A test Relation sample query';
    relationSampleQuery.info = relationQueryInfo;
    relationSampleQuery.result = relationResult;

    // --- Assemble artifact ---
    const nativeModelAccess = new V1_NativeModelAccessInfo();
    nativeModelAccess.sampleQueries = [tdsSampleQuery, relationSampleQuery];

    const artifact = new V1_DataProductArtifact();
    artifact.nativeModelAccess = nativeModelAccess;
    return artifact;
  };
