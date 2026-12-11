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

import { GhostIcon } from '@finos/legend-art';
import { observer } from 'mobx-react-lite';
import type React from 'react';

export const LegendMarketplaceNotFoundScreen = observer(
  (props: { title: string; children: React.ReactNode }) => (
    <div className="not-found-screen not-found-screen--no-documentation">
      <div className="not-found-screen__icon">
        <div className="not-found-screen__icon__ghost">
          <GhostIcon />
        </div>
        <div className="not-found-screen__icon__shadow">
          <svg viewBox="0 0 600 400">
            <g transform="translate(300 200)">
              <ellipse
                className="not-found-screen__icon__shadow__inner"
                rx="320"
                ry="80"
              ></ellipse>
            </g>
          </svg>
        </div>
      </div>
      <div className="not-found-screen__text-content">
        <div className="not-found-screen__text-content__title">
          {props.title}
        </div>
        <div className="not-found-screen__text-content__detail">
          {props.children}
        </div>
      </div>
    </div>
  ),
);
