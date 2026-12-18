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
  guaranteeNonNullable,
  guaranteeType,
  type PlainObject,
} from '@finos/legend-shared';
import {
  type PureProtocolProcessorPlugin,
  type V1_Enumeration,
  type V1_RawLambda,
  type V1_ValueSpecification,
  V1_deserializeValueSpecification,
  V1_observe_ValueSpecification,
  V1_PackageableType,
  V1_serializeValueSpecification,
  V1_Variable,
} from '@finos/legend-graph';
import { isValidV1_ValueSpecification } from '@finos/legend-query-builder';
import {
  _defaultPrimitiveTypeValue,
  _elementPtr,
  _primitiveValue,
  _property,
  isPrimitiveType,
} from '@finos/legend-data-cube';
import { action, computed, makeObservable, observable } from 'mobx';

/**
 * Parameters declared on an access point are modeled as ordinary Pure
 * function/lambda parameters (`V1_LakehouseAccessPoint.func.parameters`),
 * serialized the same way a `V1_Lambda`'s parameters are, i.e. as raw JSON
 * `V1_Variable` objects. This means we can read them off directly without an
 * engine round-trip.
 */
export const getLambdaParameters = (
  func: V1_RawLambda | undefined,
  plugins: PureProtocolProcessorPlugin[],
): V1_Variable[] => {
  const rawParameters = func?.parameters as PlainObject[] | undefined;
  if (!Array.isArray(rawParameters)) {
    return [];
  }
  return rawParameters.map((rawParameter) =>
    guaranteeType(
      V1_deserializeValueSpecification(rawParameter, plugins),
      V1_Variable,
      `Malformed access point: expected each declared lambda parameter to be a variable, got '${String(rawParameter._type)}'.`,
    ),
  );
};

const cloneValueSpecification = (
  valueSpec: V1_ValueSpecification,
  plugins: PureProtocolProcessorPlugin[],
): V1_ValueSpecification =>
  V1_deserializeValueSpecification(
    V1_serializeValueSpecification(valueSpec, plugins),
    plugins,
  );

export type LambdaParameterValues = {
  [varName: string]: {
    variable: V1_Variable;
    valueSpec: V1_ValueSpecification;
  };
};

const buildDefaultLambdaParameterValue = (
  variable: V1_Variable,
): V1_ValueSpecification => {
  const packageableType = guaranteeType(
    variable.genericType?.rawType,
    V1_PackageableType,
    `Unsupported parameter type for '${variable.name}': only primitive and enumeration types are currently supported for access point parameters.`,
  );
  const defaultValueSpec = isPrimitiveType(packageableType.fullPath)
    ? _primitiveValue(
        packageableType.fullPath,
        _defaultPrimitiveTypeValue(packageableType.fullPath),
      )
    : // If not a primitive, assume it is an enum: leave it unselected.
      _property('', [_elementPtr(packageableType.fullPath)]);
  return V1_observe_ValueSpecification(defaultValueSpec);
};

export const buildDefaultLambdaParameterValues = (
  parameters: V1_Variable[],
): LambdaParameterValues => {
  const parameterValues: LambdaParameterValues = {};
  parameters.forEach((variable) => {
    parameterValues[variable.name] = {
      variable,
      valueSpec: buildDefaultLambdaParameterValue(variable),
    };
  });
  return parameterValues;
};

/**
 * Reconcile an access point's currently-declared parameters against a set of
 * already-resolved argument values (e.g. the literal arguments baked into an
 * existing accessor call), matched positionally. A parameter with no
 * corresponding existing value -- the access point gained a new parameter
 * since the query was last built, there simply weren't enough existing
 * values (e.g. none at all, for a freshly-selected access point), or the
 * value at that position is `undefined` -- falls back to a default value for
 * its declared type.
 */
export const reconcileLambdaParameterValues = (
  parameters: V1_Variable[],
  existingValues: V1_ValueSpecification[],
): { variable: V1_Variable; valueSpec: V1_ValueSpecification }[] =>
  parameters.map((variable, index) => {
    const existingValue = existingValues[index];
    return {
      variable,
      valueSpec:
        existingValue ??
        guaranteeNonNullable(
          buildDefaultLambdaParameterValues([variable])[variable.name],
        ).valueSpec,
    };
  });

/**
 * Lightweight, source-type-agnostic parameter value editing state, meant to
 * be shared across DataCube source builders (and mid-session parameter
 * editing) that need to let the user supply/modify values for a lambda's
 * (e.g. an access point's) declared parameters. It intentionally mirrors
 * `LegendQueryDataCubeSourceBuilderState`'s `queryParameterValues` so every
 * source type handles parameters the same way, and renders with the same
 * `V1_BasicValueSpecificationEditor` widget from `legend-query-builder`.
 */
export class LambdaParameterValuesState {
  parameterValues: LambdaParameterValues = {};
  /**
   * Resolved `V1_Enumeration` definitions behind any enum-typed parameters,
   * keyed by parameter name, so the editor can render them instead of
   * "Unsupported V1 type". Populated asynchronously (fetching an
   * enumeration may require a depot round trip), separately from
   * `initialize()`/`seed()`, since it isn't always known up front.
   */
  enumerations: { [varName: string]: V1_Enumeration } = {};

  constructor() {
    makeObservable(this, {
      parameterValues: observable,
      enumerations: observable,
      parameters: computed,
      hasInvalidParameters: computed,
      setParameterValue: action,
      setEnumerations: action,
      initialize: action,
      seed: action,
      reset: action,
    });
  }

  initialize(parameters: V1_Variable[]): void {
    this.parameterValues = buildDefaultLambdaParameterValues(parameters);
  }

  /**
   * Seed the editable state from an already-resolved set of parameter
   * values (e.g. a DataCube source's current `parameterValues`), as opposed
   * to `initialize()` which always builds fresh default values.
   */
  seed(
    parameterValues: {
      variable: V1_Variable;
      valueSpec: V1_ValueSpecification;
    }[],
    plugins: PureProtocolProcessorPlugin[],
    enumerations?: { [varName: string]: V1_Enumeration },
  ): void {
    const values: LambdaParameterValues = {};
    parameterValues.forEach(({ variable, valueSpec }) => {
      // The value-spec editor mutates the value spec in place as the user
      // types and relies on it being a MobX-observable object to reflect
      // that live. A seeded value (e.g. round-tripped from the source's
      // current query) may be the very same object the source's parsed
      // query AST holds onto, so it must be cloned before being made
      // observable here -- otherwise editing it (and then cancelling) would
      // also mutate the source's live query.
      values[variable.name] = {
        variable,
        valueSpec: V1_observe_ValueSpecification(
          cloneValueSpecification(valueSpec, plugins),
        ),
      };
    });
    this.parameterValues = values;
    this.enumerations = enumerations ?? {};
  }

  reset(): void {
    this.parameterValues = {};
    this.enumerations = {};
  }

  setParameterValue(name: string, value: V1_ValueSpecification): void {
    const entry = guaranteeNonNullable(
      this.parameterValues[name],
      `Can't find parameter '${name}'`,
    );
    entry.valueSpec = value;
  }

  setEnumerations(enumerations: { [varName: string]: V1_Enumeration }): void {
    this.enumerations = enumerations;
  }

  get parameters(): V1_Variable[] {
    return Object.values(this.parameterValues).map((entry) => entry.variable);
  }

  get hasInvalidParameters(): boolean {
    return Object.values(this.parameterValues).some(
      (entry) =>
        !isValidV1_ValueSpecification(
          entry.valueSpec,
          entry.variable.multiplicity,
        ),
    );
  }
}
