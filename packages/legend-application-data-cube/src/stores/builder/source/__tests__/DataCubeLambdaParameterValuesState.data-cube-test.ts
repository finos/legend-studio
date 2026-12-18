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

import { unitTest } from '@finos/legend-shared/test';
import { expect, test } from '@jest/globals';
import {
  PRIMITIVE_TYPE,
  V1_CInteger,
  V1_CString,
  V1_GenericType,
  V1_Multiplicity,
  V1_PackageableType,
  V1_RawLambda,
  V1_Variable,
} from '@finos/legend-graph';
import type { PlainObject } from '@finos/legend-shared';
import {
  buildDefaultLambdaParameterValues,
  getLambdaParameters,
  LambdaParameterValuesState,
  reconcileLambdaParameterValues,
} from '../DataCubeLambdaParameterValuesState.js';

const buildVariable = (
  name: string,
  type: string,
  multiplicity = new V1_Multiplicity(1, 1),
): V1_Variable => {
  const packageableType = new V1_PackageableType();
  packageableType.fullPath = type;
  const genericType = new V1_GenericType();
  genericType.rawType = packageableType;
  const variable = new V1_Variable();
  variable.name = name;
  variable.genericType = genericType;
  variable.multiplicity = multiplicity;
  return variable;
};

const buildStringLiteral = (value: string): V1_CString => {
  const literal = new V1_CString();
  literal.value = value;
  return literal;
};

const buildRawLambda = (parameters?: PlainObject[]): V1_RawLambda => {
  const lambda = new V1_RawLambda();
  lambda.parameters = parameters;
  return lambda;
};

test(
  unitTest('getLambdaParameters returns [] for a lambda with no parameters'),
  () => {
    expect(getLambdaParameters(undefined, [])).toEqual([]);
    expect(getLambdaParameters(buildRawLambda(undefined), [])).toEqual([]);
    expect(getLambdaParameters(buildRawLambda([]), [])).toEqual([]);
  },
);

test(
  unitTest(
    'getLambdaParameters deserializes raw lambda parameters into V1_Variable',
  ),
  () => {
    const rawParameters: PlainObject[] = [
      {
        _type: 'var',
        name: 'guid',
        multiplicity: { lowerBound: 1, upperBound: 1 },
        genericType: {
          rawType: {
            _type: 'packageableType',
            fullPath: PRIMITIVE_TYPE.STRING,
          },
        },
      },
    ];
    const parameters = getLambdaParameters(buildRawLambda(rawParameters), []);
    expect(parameters).toHaveLength(1);
    expect(parameters[0]?.name).toBe('guid');
  },
);

test(
  unitTest(
    'buildDefaultLambdaParameterValues defaults a String parameter to an empty string',
  ),
  () => {
    const variable = buildVariable('guid', PRIMITIVE_TYPE.STRING);
    const values = buildDefaultLambdaParameterValues([variable]);
    const literal = values.guid?.valueSpec;
    expect(literal).toBeInstanceOf(V1_CString);
    expect((literal as V1_CString).value).toBe('');
  },
);

test(
  unitTest(
    'buildDefaultLambdaParameterValues defaults an Integer parameter to 0',
  ),
  () => {
    const variable = buildVariable('count', PRIMITIVE_TYPE.INTEGER);
    const values = buildDefaultLambdaParameterValues([variable]);
    const literal = values.count?.valueSpec;
    expect(literal).toBeInstanceOf(V1_CInteger);
    expect((literal as V1_CInteger).value).toBe(0);
  },
);

test(
  unitTest(
    'reconcileLambdaParameterValues matches existing values to parameters positionally',
  ),
  () => {
    const parameters = [
      buildVariable('guid', PRIMITIVE_TYPE.STRING),
      buildVariable('count', PRIMITIVE_TYPE.INTEGER),
    ];
    const existingValues = [buildStringLiteral('urn:newsml:2026:1')];
    const result = reconcileLambdaParameterValues(parameters, existingValues);

    expect(result).toHaveLength(2);
    expect(result[0]?.valueSpec).toBe(existingValues[0]);
    // No existing value at index 1 -- falls back to the type's default.
    expect(result[1]?.valueSpec).toBeInstanceOf(V1_CInteger);
    expect((result[1]?.valueSpec as V1_CInteger).value).toBe(0);
  },
);

test(
  unitTest(
    'reconcileLambdaParameterValues falls back to defaults for every parameter when there are no existing values',
  ),
  () => {
    const parameters = [buildVariable('guid', PRIMITIVE_TYPE.STRING)];
    const result = reconcileLambdaParameterValues(parameters, []);
    expect(result).toHaveLength(1);
    expect(result[0]?.valueSpec).toBeInstanceOf(V1_CString);
  },
);

test(
  unitTest(
    'LambdaParameterValuesState.initialize builds default values for each parameter',
  ),
  () => {
    const state = new LambdaParameterValuesState();
    // Optional ([0..1]) so the empty-string default is itself a valid value.
    state.initialize([
      buildVariable('guid', PRIMITIVE_TYPE.STRING, new V1_Multiplicity(0, 1)),
    ]);
    expect(state.parameters).toHaveLength(1);
    expect(state.hasInvalidParameters).toBe(false);
  },
);

test(
  unitTest(
    'LambdaParameterValuesState.seed carries over already-resolved values',
  ),
  () => {
    const state = new LambdaParameterValuesState();
    const variable = buildVariable('guid', PRIMITIVE_TYPE.STRING);
    const originalValueSpec = buildStringLiteral('urn:newsml:2026:1');
    state.seed([{ variable, valueSpec: originalValueSpec }], []);
    expect(state.parameters).toHaveLength(1);
    expect((state.parameterValues.guid?.valueSpec as V1_CString).value).toBe(
      'urn:newsml:2026:1',
    );
    expect(state.parameterValues.guid?.valueSpec).not.toBe(originalValueSpec);
  },
);

test(
  unitTest(
    'LambdaParameterValuesState.setParameterValue updates the value for a known parameter',
  ),
  () => {
    const state = new LambdaParameterValuesState();
    state.initialize([buildVariable('guid', PRIMITIVE_TYPE.STRING)]);
    state.setParameterValue('guid', buildStringLiteral('urn:newsml:2026:1'));
    expect((state.parameterValues.guid?.valueSpec as V1_CString).value).toBe(
      'urn:newsml:2026:1',
    );
  },
);

test(
  unitTest(
    'LambdaParameterValuesState.hasInvalidParameters is true for a required String parameter left at its (empty) default',
  ),
  () => {
    const state = new LambdaParameterValuesState();
    // A required String[1] parameter defaults to an empty string, which is
    // itself invalid until the user supplies a real value.
    state.initialize([
      buildVariable('guid', PRIMITIVE_TYPE.STRING, new V1_Multiplicity(1, 1)),
    ]);
    expect(state.hasInvalidParameters).toBe(true);

    state.setParameterValue('guid', buildStringLiteral('urn:newsml:2026:1'));
    expect(state.hasInvalidParameters).toBe(false);
  },
);

test(
  unitTest('LambdaParameterValuesState.reset clears all parameter values'),
  () => {
    const state = new LambdaParameterValuesState();
    state.initialize([buildVariable('guid', PRIMITIVE_TYPE.STRING)]);
    state.reset();
    expect(state.parameters).toHaveLength(0);
  },
);
