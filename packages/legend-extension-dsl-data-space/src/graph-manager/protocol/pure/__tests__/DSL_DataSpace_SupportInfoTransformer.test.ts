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
import { unitTest } from '@finos/legend-shared/test';
import { UnsupportedOperationError } from '@finos/legend-shared';
import {
  DataSpaceEmail,
  DataSpaceLink,
  DataSpaceSupportCombinedInfo,
  DataSpaceSupportEmail,
  DataSpaceSupportFullInfo,
  DataSpaceSupportInfo,
} from '../../../../graph/metamodel/pure/model/packageableElements/dataSpace/DSL_DataSpace_DataSpace.js';
import {
  V1_DataSpaceSupportCombinedInfo,
  V1_DataSpaceSupportEmail,
  V1_DataSpaceSupportFullInfo,
} from '../v1/model/packageableElements/dataSpace/V1_DSL_DataSpace_DataSpace.js';
import { V1_transformDataSpaceSupportInfo } from '../DSL_DataSpace_PureProtocolProcessorPlugin.js';

describe(unitTest('Transform data space support info to protocol'), () => {
  test('Email', () => {
    const metamodel = new DataSpaceSupportEmail();
    metamodel.documentationUrl = 'https://docs.example.com';
    metamodel.address = 'support@example.com';

    const protocol = V1_transformDataSpaceSupportInfo(metamodel);

    expect(protocol).toBeInstanceOf(V1_DataSpaceSupportEmail);
    const email = protocol as V1_DataSpaceSupportEmail;
    expect(email.documentationUrl).toBe('https://docs.example.com');
    expect(email.address).toBe('support@example.com');
  });

  test('Combined info', () => {
    const metamodel = new DataSpaceSupportCombinedInfo();
    metamodel.documentationUrl = 'https://docs.example.com';
    metamodel.emails = ['a@example.com', 'b@example.com'];
    metamodel.website = 'https://example.com';
    metamodel.faqUrl = 'https://example.com/faq';
    metamodel.supportUrl = 'https://example.com/support';

    const protocol = V1_transformDataSpaceSupportInfo(metamodel);

    expect(protocol).toBeInstanceOf(V1_DataSpaceSupportCombinedInfo);
    const combined = protocol as V1_DataSpaceSupportCombinedInfo;
    expect(combined.documentationUrl).toBe('https://docs.example.com');
    expect(combined.emails).toEqual(['a@example.com', 'b@example.com']);
    expect(combined.website).toBe('https://example.com');
    expect(combined.faqUrl).toBe('https://example.com/faq');
    expect(combined.supportUrl).toBe('https://example.com/support');
  });

  test('Full info', () => {
    const link = new DataSpaceLink();
    link.label = 'Docs';
    link.url = 'https://docs.example.com';
    const email = new DataSpaceEmail();
    email.title = 'Team';
    email.address = 'team@example.com';
    const metamodel = new DataSpaceSupportFullInfo();
    metamodel.documentationUrl = 'https://docs.example.com';
    metamodel.documentation = link;
    metamodel.emails = [email];

    const protocol = V1_transformDataSpaceSupportInfo(metamodel);

    expect(protocol).toBeInstanceOf(V1_DataSpaceSupportFullInfo);
    const full = protocol as V1_DataSpaceSupportFullInfo;
    expect(full.documentationUrl).toBe('https://docs.example.com');
    expect(full.documentation?.label).toBe('Docs');
    expect(full.documentation?.url).toBe('https://docs.example.com');
    expect(full.emails).toHaveLength(1);
    expect(full.emails?.[0]?.address).toBe('team@example.com');
    expect(full.website).toBeUndefined();
    expect(full.expertise).toBeUndefined();
  });

  test('Unknown support info type throws', () => {
    class UnknownSupportInfo extends DataSpaceSupportInfo {
      get hashCode(): string {
        return 'unknown';
      }
    }

    expect(() =>
      V1_transformDataSpaceSupportInfo(new UnknownSupportInfo()),
    ).toThrow(UnsupportedOperationError);
  });
});
