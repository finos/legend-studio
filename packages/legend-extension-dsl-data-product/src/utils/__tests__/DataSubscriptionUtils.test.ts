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

import { describe, expect, test } from '@jest/globals';
import {
  V1_DatabricksTarget,
  V1_deserializeDataSubscriptionTarget,
} from '@finos/legend-graph';
import { guaranteeType } from '@finos/legend-shared';
import {
  describeDataSubscriptionTarget,
  getDatabricksWorkspaceLabel,
  getDataSubscriptionTargetLabel,
  getDataSubscriptionTargetTooltip,
  getDataSubscriptionTargetTypeLabel,
} from '../DataSubscriptionUtils.js';

const snowflakeTarget = V1_deserializeDataSubscriptionTarget({
  _type: 'Snowflake',
  snowflakeAccountId: 'snowflake-account',
  snowflakeRegion: 'AWS_US_EAST_1',
  snowflakeNetwork: 'GOLDMAN',
});
const databricksTarget = V1_deserializeDataSubscriptionTarget({
  _type: 'Databricks',
  accountId: 'databricks-account',
  workspaceName: 'databricks-workspace',
});
const bigQueryTarget = V1_deserializeDataSubscriptionTarget({
  _type: 'BigQuery',
  gcpProjectId: 'gcp-project',
});
// a target type this viewer doesn't know yet
const unknownTarget = V1_deserializeDataSubscriptionTarget({
  _type: 'Singlestore',
  workspaceId: 'singlestore-workspace',
});

describe('getDataSubscriptionTargetTypeLabel', () => {
  test('names each known target type, and Unknown otherwise', () => {
    expect(getDataSubscriptionTargetTypeLabel(snowflakeTarget)).toBe(
      'Snowflake',
    );
    expect(getDataSubscriptionTargetTypeLabel(databricksTarget)).toBe(
      'Databricks',
    );
    expect(getDataSubscriptionTargetTypeLabel(bigQueryTarget)).toBe('BigQuery');
    expect(getDataSubscriptionTargetTypeLabel(unknownTarget)).toBe('Unknown');
    expect(getDataSubscriptionTargetTypeLabel(undefined)).toBe('Unknown');
  });
});

describe('describeDataSubscriptionTarget', () => {
  test('says where a Snowflake or Databricks subscription delivers', () => {
    expect(describeDataSubscriptionTarget(snowflakeTarget)).toBe(
      'Snowflake account snowflake-account',
    );
    expect(describeDataSubscriptionTarget(databricksTarget)).toBe(
      'Databricks workspace databricks-account/databricks-workspace',
    );
  });

  test('says nothing for other targets', () => {
    expect(describeDataSubscriptionTarget(bigQueryTarget)).toBeUndefined();
    expect(describeDataSubscriptionTarget(unknownTarget)).toBeUndefined();
    expect(describeDataSubscriptionTarget(undefined)).toBeUndefined();
  });
});

describe('getDataSubscriptionTargetLabel', () => {
  test('shows the target of each known target type in one label', () => {
    expect(getDataSubscriptionTargetLabel(snowflakeTarget)).toBe(
      'snowflake-account (AWS_US_EAST_1, GOLDMAN)',
    );
    expect(getDataSubscriptionTargetLabel(databricksTarget)).toBe(
      'databricks-account/databricks-workspace',
    );
    expect(getDataSubscriptionTargetLabel(bigQueryTarget)).toBe('gcp-project');
  });

  test('shows only the account of a Snowflake target without a region or network', () => {
    expect(
      getDataSubscriptionTargetLabel(
        V1_deserializeDataSubscriptionTarget({
          _type: 'Snowflake',
          snowflakeAccountId: 'snowflake-account',
        }),
      ),
    ).toBe('snowflake-account');
  });

  test('shows nothing for an unknown target', () => {
    expect(getDataSubscriptionTargetLabel(unknownTarget)).toBeUndefined();
    expect(getDataSubscriptionTargetLabel(undefined)).toBeUndefined();
  });
});

describe('getDataSubscriptionTargetTooltip', () => {
  test('names each part of the target', () => {
    expect(getDataSubscriptionTargetTooltip(snowflakeTarget)).toBe(
      'Snowflake account: snowflake-account · Region: AWS_US_EAST_1 · Network: GOLDMAN',
    );
    expect(getDataSubscriptionTargetTooltip(databricksTarget)).toBe(
      'Databricks account: databricks-account · Workspace: databricks-workspace',
    );
    expect(getDataSubscriptionTargetTooltip(bigQueryTarget)).toBe(
      'GCP project: gcp-project',
    );
  });

  test('leaves out what a Snowflake target lacks, and says nothing for an unknown target', () => {
    expect(
      getDataSubscriptionTargetTooltip(
        V1_deserializeDataSubscriptionTarget({
          _type: 'Snowflake',
          snowflakeAccountId: 'snowflake-account',
        }),
      ),
    ).toBe('Snowflake account: snowflake-account');
    expect(getDataSubscriptionTargetTooltip(unknownTarget)).toBeUndefined();
    expect(getDataSubscriptionTargetTooltip(undefined)).toBeUndefined();
  });
});

describe('getDatabricksWorkspaceLabel', () => {
  test('puts the account before the workspace name', () => {
    expect(
      getDatabricksWorkspaceLabel(
        guaranteeType(databricksTarget, V1_DatabricksTarget),
      ),
    ).toBe('databricks-account/databricks-workspace');
  });
});
