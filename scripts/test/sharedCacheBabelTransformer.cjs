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

const { mkdirSync, readFileSync, renameSync, writeFileSync } = require('fs');
const { dirname, join } = require('path');
const babelJest = require('babel-jest');

/**
 * `babel-jest` with a transform cache shared by all Jest projects.
 *
 * Jest keeps one transform cache per project, and `babel-jest` keys its entries by the whole
 * project config. As each of our packages is a Jest project, and they all load the same
 * files of the packages they depend on (e.g. `legend-graph`), the same file gets transformed
 * by Babel once per project that loads it.
 *
 * What Babel produces for a file only depends on the Babel config, the file path and its content,
 * so here we keep those results in one place and hand them to every project. Jest still keeps its
 * own cache per project on top of this one; we only save it the Babel work to fill them.
 */
const SHARED_CACHE_DIRECTORY = 'babel-jest-shared-cache';
const SHARED_CACHE_VERSION = '1';

// NOTE: this is the transformer's default export when it gets loaded as an ES module
const { createTransformer } = babelJest.default ?? babelJest;

module.exports = {
  createTransformer(transformerOptions) {
    const transformer = createTransformer(transformerOptions);

    const getSharedCachePath = (sourceText, sourcePath, transformOptions) => {
      // NOTE: `babel-jest` builds its cache key from the Babel config resolved for the file,
      // the file path (relative to the root directory) and its content, and, on top of those,
      // the project config, which we leave out here to have the same key in every project
      const key = transformer.getCacheKey(sourceText, sourcePath, {
        ...transformOptions,
        configString: `${SHARED_CACHE_DIRECTORY}-${SHARED_CACHE_VERSION}`,
      });
      return join(
        transformOptions.config.cacheDirectory,
        SHARED_CACHE_DIRECTORY,
        key.substring(0, 2),
        key,
      );
    };

    return {
      ...transformer,
      process(sourceText, sourcePath, transformOptions) {
        if (!transformOptions.config.cache) {
          return transformer.process(sourceText, sourcePath, transformOptions);
        }
        const cachePath = getSharedCachePath(
          sourceText,
          sourcePath,
          transformOptions,
        );
        try {
          return JSON.parse(readFileSync(cachePath, 'utf8'));
        } catch {
          // not transformed yet (or the entry is unreadable): transform the file below
        }
        const result = transformer.process(
          sourceText,
          sourcePath,
          transformOptions,
        );
        try {
          // NOTE: workers transform files at the same time, so we write the entry
          // on the side and move it in place for no one to ever read half of it
          const temporaryPath = `${cachePath}.${process.pid}.tmp`;
          mkdirSync(dirname(cachePath), { recursive: true });
          writeFileSync(temporaryPath, JSON.stringify(result));
          renameSync(temporaryPath, cachePath);
        } catch {
          // the cache is only here to save time: tests must not fail for not being able to write it
        }
        return result;
      },
    };
  },
};
