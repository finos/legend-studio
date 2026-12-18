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
import { useMemo, useState } from 'react';
import { guaranteeNonNullable } from '@finos/legend-shared';
import { FormButton } from '@finos/legend-data-cube';
import { useLegendDataCubeBuilderStore } from './LegendDataCubeBuilderStoreProvider.js';
import { LakehouseConsumerDataCubeSource } from '../../stores/model/LakehouseConsumerDataCubeSource.js';
import { LambdaParameterValuesState } from '../../stores/builder/source/DataCubeLambdaParameterValuesState.js';
import { LambdaParameterValueRow } from './LambdaParameterValueRow.js';
import { BuilderSpecificationUpdateResult } from '../../stores/LegendDataCubeDataCubeEngine.js';

export const LegendDataCubeEditSourceParameters = observer(() => {
  const store = useLegendDataCubeBuilderStore();
  const builder = guaranteeNonNullable(store.builder);
  // `builder.source` is briefly `undefined` while a new LegendDataCubeBuilderState
  // is being constructed and initialized -- e.g. right after this dialog's own
  // "Apply" triggers a reload, before the window has a chance to close. Render
  // nothing in that case instead of asserting the type, which would crash this
  // still-open dialog mid-reload.
  const source =
    builder.source instanceof LakehouseConsumerDataCubeSource
      ? builder.source
      : undefined;
  const parametersState = useMemo(() => {
    const state = new LambdaParameterValuesState();
    if (source) {
      state.seed(
        source.parameterValues,
        store.application.pluginManager.getPureProtocolProcessorPlugins(),
        source.parameterEnumerations,
      );
    }
    return state;
  }, [source, store]);
  const [isApplying, setIsApplying] = useState(false);

  if (!source) {
    return null;
  }

  const applyParameterValues = (): void => {
    setIsApplying(true);
    const apply = async () => {
      const code = await store.engine.buildLakehouseConsumerAccessorQueryCode(
        source,
        parametersState.parameters.map((variable) =>
          guaranteeNonNullable(parametersState.parameterValues[variable.name]),
        ),
      );
      const result = await store.updateBuilderWithNewSpecification({
        code,
        queryChanged: false,
      });
      if (result === BuilderSpecificationUpdateResult.APPLIED) {
        store.parametersEditorDisplay.close();
      } else if (result === BuilderSpecificationUpdateResult.SKIPPED) {
        // An update (e.g. from "Edit Source Query") was already in progress;
        // this one was skipped rather than silently lost, so the dialog must
        // stay open instead of closing as if the parameter values were applied.
        store.application.notificationService.notifyWarning(
          'Another update is already in progress. Please try again once it completes.',
        );
      }
    };
    apply()
      .catch((error) => store.alertService.alertUnhandledError(error))
      .finally(() => setIsApplying(false));
  };

  return (
    <>
      <div className="h-[calc(100%_-_40px)] w-full overflow-auto px-2 pt-2">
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
          <FormButton onClick={() => store.parametersEditorDisplay.close()}>
            Cancel
          </FormButton>
          <FormButton
            className="ml-2"
            loading={isApplying}
            disabled={parametersState.hasInvalidParameters}
            onClick={applyParameterValues}
          >
            Apply
          </FormButton>
        </div>
      </div>
    </>
  );
});
