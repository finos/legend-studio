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
  type V1_DataSubscriptionTarget,
  V1_BigQueryTarget,
  V1_DatabricksTarget,
  V1_DataSubscriptionTargetType,
  V1_SnowflakeTarget,
} from '@finos/legend-graph';

const UNKNOWN_DATA_SUBSCRIPTION_TARGET_TYPE = 'Unknown';

export const getDataSubscriptionTargetTypeLabel = (
  target: V1_DataSubscriptionTarget | undefined,
): string => {
  if (target instanceof V1_SnowflakeTarget) {
    return V1_DataSubscriptionTargetType.Snowflake;
  }
  if (target instanceof V1_DatabricksTarget) {
    return V1_DataSubscriptionTargetType.Databricks;
  }
  if (target instanceof V1_BigQueryTarget) {
    return V1_DataSubscriptionTargetType.BigQuery;
  }
  return UNKNOWN_DATA_SUBSCRIPTION_TARGET_TYPE;
};

/** As Lakehouse identifies a workspace: its account, then its name */
export const getDatabricksWorkspaceLabel = (
  target: V1_DatabricksTarget,
): string => `${target.accountId}/${target.workspaceName}`;

/**
 * What a subscription delivers to, in one cell whatever its target type,
 * e.g. `ACCOUNT (AWS_US_EAST_1, GOLDMAN)` or `account/workspace`
 */
export const getDataSubscriptionTargetLabel = (
  target: V1_DataSubscriptionTarget | undefined,
): string | undefined => {
  if (target instanceof V1_SnowflakeTarget) {
    const placement = [target.snowflakeRegion, target.snowflakeNetwork]
      .filter(Boolean)
      .join(', ');
    return placement
      ? `${target.snowflakeAccountId} (${placement})`
      : target.snowflakeAccountId;
  }
  if (target instanceof V1_DatabricksTarget) {
    return getDatabricksWorkspaceLabel(target);
  }
  if (target instanceof V1_BigQueryTarget) {
    return target.gcpProjectId;
  }
  return undefined;
};

/** How {@link getDataSubscriptionTargetLabel} reads, for its column header */
export const DATA_SUBSCRIPTION_TARGET_HEADER_TOOLTIP =
  'Snowflake: account (region, network) · Databricks: account/workspace · BigQuery: GCP project';

/** The parts of {@link getDataSubscriptionTargetLabel}, each named */
export const getDataSubscriptionTargetTooltip = (
  target: V1_DataSubscriptionTarget | undefined,
): string | undefined => {
  if (target instanceof V1_SnowflakeTarget) {
    // the wire can leave the region and network out
    const parts: [string, string | undefined][] = [
      ['Snowflake account', target.snowflakeAccountId],
      ['Region', target.snowflakeRegion],
      ['Network', target.snowflakeNetwork],
    ];
    return parts
      .flatMap(([name, value]) => (value ? [`${name}: ${value}`] : []))
      .join(' · ');
  }
  if (target instanceof V1_DatabricksTarget) {
    return `Databricks account: ${target.accountId} · Workspace: ${target.workspaceName}`;
  }
  if (target instanceof V1_BigQueryTarget) {
    return `GCP project: ${target.gcpProjectId}`;
  }
  return undefined;
};

/** Where a subscription delivers the data, if this viewer can say */
export const describeDataSubscriptionTarget = (
  target: V1_DataSubscriptionTarget | undefined,
): string | undefined => {
  if (target instanceof V1_SnowflakeTarget) {
    return `Snowflake account ${target.snowflakeAccountId}`;
  }
  if (target instanceof V1_DatabricksTarget) {
    return `Databricks workspace ${getDatabricksWorkspaceLabel(target)}`;
  }
  return undefined;
};
