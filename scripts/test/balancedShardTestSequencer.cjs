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

const { statSync } = require('fs');
const { relative } = require('path');
const TestSequencer = require('@jest/test-sequencer').default;

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

/**
 * Test sequencer that gives every shard (`jest --shard`) about the same amount of work.
 *
 * Jest picks the test files of a shard by a hash of their path, so how even the shards are is down
 * to luck. What a test file costs here mostly depends on its package (how much code it has to load),
 * then on how many tests it holds, so we deal the test files out to the shards like cards: package
 * by package, the biggest files of each package first. Every shard ends up with the same mix.
 *
 * NOTE: all shards must make the same split, so it only depends on what is in the repository
 * (the paths and sizes of the test files), never on timings of previous runs.
 */
class BalancedShardTestSequencer extends TestSequencer {
  shard(tests, { shardIndex, shardCount }) {
    return tests
      .map((test) => ({
        test,
        project: test.context.config.displayName?.name ?? '',
        size: statSync(test.path).size,
        path: relative(test.context.config.rootDir, test.path),
      }))
      .sort(
        (a, b) =>
          compare(a.project, b.project) ||
          compare(b.size, a.size) ||
          compare(a.path, b.path),
      )
      .filter((_, idx) => {
        // NOTE: we deal back and forth (1, 2, 3, 3, 2, 1, 1, ...) for the first shard
        // not to always get the bigger file of each round
        const position = idx % shardCount;
        const isBackward = Math.floor(idx / shardCount) % 2 === 1;
        return (
          (isBackward ? shardCount - 1 - position : position) === shardIndex - 1
        );
      })
      .map((entry) => entry.test);
  }
}

module.exports = BalancedShardTestSequencer;
