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
import { guaranteeNonNullable } from '@finos/legend-shared';
import { FormButton } from '@finos/legend-data-cube';
import { useLegendDataCubeBuilderStore } from './LegendDataCubeBuilderStoreProvider.js';
import { LambdaParameterValueRow } from './LambdaParameterValueRow.js';

/**
 * Shown before a parameterized Lakehouse access point finishes loading into
 * DataCube (e.g. opened straight from Marketplace, which never collects
 * parameter values itself), so the cube doesn't silently execute with
 * meaningless default values the user never had a chance to see or change.
 */
export const LegendDataCubeLakehouseConsumerParametersPrompt = observer(() => {
  const store = useLegendDataCubeBuilderStore();
  const parametersState = store.lakehouseConsumerParametersPromptState;

  if (!parametersState) {
    return null;
  }

  return (
    <>
      <div className="h-[calc(100%_-_70px)] w-full overflow-auto px-2 pt-2">
        <div className="mb-2 text-neutral-600">
          This access point takes parameters. Review or change the values below
          before loading the DataCube.
        </div>
        {parametersState.parameters.map((variable) => (
          <LambdaParameterValueRow
            key={variable.name}
            parametersState={parametersState}
            variable={variable}
            setParameterValue={(name, value) =>
              parametersState.setParameterValue(name, value)
            }
          />
        ))}
      </div>
      <div className="flex h-10 items-center justify-between px-2">
        <div className="flex">
          <FormButton
            onClick={() =>
              store.resolveLakehouseConsumerParametersPrompt(undefined)
            }
          >
            Cancel
          </FormButton>
          <FormButton
            className="ml-2"
            disabled={parametersState.hasInvalidParameters}
            onClick={() => {
              store.resolveLakehouseConsumerParametersPrompt(
                parametersState.parameters.map((variable) => ({
                  variable,
                  valueSpec: guaranteeNonNullable(
                    parametersState.parameterValues[variable.name],
                  ).valueSpec,
                })),
              );
            }}
          >
            Load DataCube
          </FormButton>
        </div>
      </div>
    </>
  );
});
