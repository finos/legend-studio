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

import { describe, test, expect } from '@jest/globals';
import { unitTest } from '@finos/legend-shared/test';
import {
  getIngestDeploymentServerConfigName,
  getIngestServerUrlEnvironmentName,
} from '../helpers/V1_IngestHelpers.js';
import { IngestDeploymentServerConfig } from '../models/IngestDeploymentServerConfig.js';

describe(unitTest('getIngestServerUrlEnvironmentName'), () => {
  test(unitTest('drops the last segment of the first host label'), () => {
    expect(
      getIngestServerUrlEnvironmentName('https://prod-env-lakehouse.cft.gs'),
    ).toBe('prod-env');
    expect(
      getIngestServerUrlEnvironmentName(
        'https://dev-env-pp-lakehouse.cft.gs/api',
      ),
    ).toBe('dev-env-pp');
  });

  test(unitTest('names a server config by its ingest server URL'), () => {
    const serverConfig = IngestDeploymentServerConfig.serialization.fromJson({
      ingestEnvironmentUrn: 'urn:ingest:prod-env',
      environmentName: 'prod-env',
      environmentClassification: 'prod',
      ingestServerUrl: 'https://prod-env-lakehouse.cft.gs',
    });
    expect(getIngestDeploymentServerConfigName(serverConfig)).toBe('prod-env');
  });
});
