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

import { observer } from 'mobx-react-lite';
import { guaranteeNonNullable, guaranteeType } from '@finos/legend-shared';
import {
  PRIMITIVE_TYPE,
  V1_observe_ValueSpecification,
  V1_PackageableType,
  type V1_ValueSpecification,
  type V1_Variable,
} from '@finos/legend-graph';
import { V1_BasicValueSpecificationEditor } from '@finos/legend-query-builder';
import {
  _defaultPrimitiveTypeValue,
  _elementPtr,
  _primitiveValue,
  _property,
  isPrimitiveType,
} from '@finos/legend-data-cube';
import type { LambdaParameterValuesState } from '../../stores/builder/source/DataCubeLambdaParameterValuesState.js';

/**
 * A single parameter's label + value editor row, shared by every place that
 * lets a user supply/edit an access point's declared parameter values: the
 * Lakehouse Consumer source builder, the mid-session "Edit Parameters"
 * dialog, and the pre-load parameter prompt.
 */
export const LambdaParameterValueRow = observer(
  (props: {
    parametersState: LambdaParameterValuesState;
    variable: V1_Variable;
    setParameterValue: (name: string, value: V1_ValueSpecification) => void;
  }) => {
    const { parametersState, variable, setParameterValue } = props;
    const entry = guaranteeNonNullable(
      parametersState.parameterValues[variable.name],
    );
    const packageableType = guaranteeType(
      variable.genericType?.rawType,
      V1_PackageableType,
      `Unsupported parameter type for '${variable.name}': only primitive and enumeration types are currently supported for access point parameters.`,
    );
    const resetValue = (): void => {
      if (isPrimitiveType(packageableType.fullPath)) {
        setParameterValue(
          variable.name,
          V1_observe_ValueSpecification(
            _primitiveValue(
              packageableType.fullPath,
              _defaultPrimitiveTypeValue(packageableType.fullPath),
            ),
          ),
        );
      } else {
        // If not a primitive, assume it is an enum.
        setParameterValue(
          variable.name,
          V1_observe_ValueSpecification(
            _property('', [_elementPtr(packageableType.fullPath)]),
          ),
        );
      }
    };
    return (
      <div className="mt-1 flex h-fit min-h-5 w-full">
        <div className="my-auto">{variable.name}:</div>
        <V1_BasicValueSpecificationEditor
          valueSpecification={entry.valueSpec}
          multiplicity={variable.multiplicity}
          typeCheckOption={{
            expectedType: packageableType,
            match: packageableType.fullPath === PRIMITIVE_TYPE.DATETIME,
          }}
          setValueSpecification={(val: V1_ValueSpecification) => {
            setParameterValue(
              variable.name,
              V1_observe_ValueSpecification(val),
            );
          }}
          resetValue={resetValue}
          className="ml-2 flex flex-auto"
          enumeration={parametersState.enumerations[variable.name]}
          selectorConfig={{ optionCustomization: { rowHeight: 20 } }}
          lightMode={true}
        />
      </div>
    );
  },
);
