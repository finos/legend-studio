# Relation functions in the definition flow

A definition can call a function that takes relations and returns one, such as `->union(…)` from the engine's
relation library or a data product's `->latest()`, which Cube has no step of its own for. Before this change,
one such call made Cube refuse the whole definition, and the viewer showed its Pure instead of the flow. Now the
call is drawn as one step, the **relation function** step (`RelationFunction` in `@finos/legend-cube`).

PLAN §11.35 has the history. This page explains how it works and how to add a function.

## How a call is drawn

| The function is…                                 | Its step is named…        | Its columns                        | The steps after it |
| ------------------------------------------------ | ------------------------- | ---------------------------------- | ------------------ |
| in Cube's list, with a column rule               | its label: "Latest"       | as the rule says, from its inputs' | checked            |
| in Cube's list, its rule `UNKNOWN`               | its label: "Project"      | not known                          | not checked        |
| not in the list, and its first value is rows     | the call: `deduplicate()` | not known                          | not checked        |
| not in the list, and its first value isn't rows  | (refused, as before)      |                                    |                    |
| one of Cube's own steps (`filter`, `join`…)      | Cube's step               | Cube's                             | checked            |
| a user-defined function (a path not in the list) | opened, or one box        | see USER-FUNCTIONS.md              |                    |

- **Inputs:** the step's inputs are the relations the call takes: as many as the entry says, or the first value
  for a function not in the list. Its other values are kept as Pure prints them and shown under its name, e.g. an
  as-of join's condition.
- **Unknown columns:** when Cube doesn't know a step's columns, the host shows a note: "Cube doesn't know the
  columns deduplicate() gives, so the steps after it aren't checked."
- **Telemetry:** the data product viewer's definition-flow event records `relationFunctions`, the listed functions
  a flow calls, and `unknownRelationFunctions`, those it doesn't know.
- **Where:** only the read-only definition flows draw these steps (Studio's ingest editor, the data product
  viewer, Producer Info). Cube's editor and Import Pure still refuse such a query: the step has no emitter or saved
  form yet.

## Adding a function

Every function is one entry in `packages/legend-cube/src/nodes/transforms/RelationFunctions.ts`. For example, a
data product's `latest()`, which keeps only some rows, so its columns and their types are its input's:

```ts
{
  path: `${DATA_PRODUCT_TRANSFORMATION}::latest`,
  label: 'Latest',
  description: 'Only the latest rows of its input, with the same columns and types.',
  relationInputs: 1,
  columns: CubeRelationFunctionColumns.SAME_AS_INPUT,
  icon: 'filter',
},
```

1. **Add the entry** to the list of its package: `ENGINE_RELATION_FUNCTIONS` for
   `meta::pure::functions::relation`, `DATA_PRODUCT_RELATION_FUNCTIONS` for
   `meta::external::catalog::dataProduct::transformation`, `LAKEHOUSE_RELATION_FUNCTIONS` for `meta::lakehouse`. For
   another package, start a list beside them and add it to `CUBE_RELATION_FUNCTIONS`.
   - `path`: the function's full path, as its package declares it. A call is matched by this path, or by the
     function's name alone when the query writes it so (`->latest()`), so the name alone must be unique in the list.
   - `relationInputs`: how many of its first parameters are relations, 1 or 2.
   - `columns`: one of the rules below. Use `UNKNOWN` when none fits; the step is still drawn and named.
   - `label` and `description`: the step's name and its tooltip's sentence, ending with a full stop.
   - `icon`: the icon of one of Cube's step types (`NodeDefinition.icon`, e.g. `filter`, `concat`, `join`,
     `difference`, `extend`), a function's icon by default.
2. **Run the list's tests:** `yarn workspace @finos/legend-cube test RelationFunction`. They check that names are
   unique, that none is one of Cube's own steps, and that the inputs match the rule.
3. **Check the rule against the engine.**
   - An engine function (`meta::pure::functions::relation::…`) with a rule other than `UNKNOWN` needs a case in
     `packages/legend-cube-builder/src/__tests__/CubeRelationFunctions.engine-roundtrip-test.ts`. It types the
     function on two tables with the engine (`lambdaRelationType`) and compares the result with the rule; it fails
     until the function has a case.
   - A platform's own function isn't in the open-source engine the tests run against, so that test skips it. Check
     its rule on your engine first: type a query ending in the call (`lambdaRelationType`) and compare its columns
     with the rule's. When unsure, use `UNKNOWN`.
4. **Add a changeset** for `@finos/legend-cube` (patch).

## Column rules

| Rule (`CubeRelationFunctionColumns`) | Inputs | Its columns                                                                                                    | Engine example      |
| ------------------------------------ | ------ | -------------------------------------------------------------------------------------------------------------- | ------------------- |
| `SAME_AS_INPUT`                      | 1      | its input's, as they are, with their types                                                                     | (a filter-like one) |
| `SAME_AS_FIRST`                      | 2      | both must have the same columns in the same order (Concat's check); the first's names, nullable when either is | `union`, `except`   |
| `LEFT_JOIN`                          | 2      | the first's, then the second's, which must have names of their own; the second's nullable                      | `asOfJoin`          |
| `UNKNOWN`                            | 1 or 2 | not known: the steps after it aren't checked                                                                   | `project`           |

A function whose columns follow some other rule needs a new rule: add it to `CubeRelationFunctionColumns`, to
`RelationFunction.validate` and `RelationFunction.schematize`, with a test in `RelationFunction.test.ts`.

## The engine's functions in the list

Checked against legend-engine master on 2026-11-30, every function of `meta::pure::functions::relation` that takes
a relation and returns one, and Cube has no step for:

| Function                                | Inputs | Rule                                                              |
| --------------------------------------- | ------ | ----------------------------------------------------------------- |
| `union`, `unionAll`                     | 2      | `SAME_AS_FIRST`                                                   |
| `intersect`, `intersectAll`             | 2      | `SAME_AS_FIRST`                                                   |
| `except`, `exceptAll`                   | 2      | `SAME_AS_FIRST`                                                   |
| `asOfJoin` (with or without its `join`) | 2      | `LEFT_JOIN`                                                       |
| `project`, on a relation                | 1      | `UNKNOWN`: its new columns' types aren't known without the engine |

Not listed, so drawn with no columns known: `recurse` (a Pure function, its value a function of a relation), the
data quality helpers (`rowsWithEmptyColumn`…) and the quant scenario functions (`gapAnalysis`…).

## The platform's functions in the list

Checked on 2026-12-12 against the functions alloy-lakehouse and Alloy register with the engine's compiler
(`LakehouseRuntimeCompilerExtension`, `LakehouseMapperCompilerExtension`, `IngestCompilerExtension` and
`LakeCompilerExtension`), as a definition can call no other. Each gives the type of its first value, so the listed
ones keep their input's columns and types:

| Function                                                               | Inputs | Rule            | Called in                                                     |
| ---------------------------------------------------------------------- | ------ | --------------- | ------------------------------------------------------------- |
| `meta::external::catalog::dataProduct::transformation::latest`         | 1      | `SAME_AS_INPUT` | access points                                                 |
| `meta::external::catalog::dataProduct::transformation::asOf`           | 1      | `SAME_AS_INPUT` | access points and queries, on ingest data sets: `asOf($date)` |
| `meta::external::catalog::dataProduct::transformation::asReproducible` | 1      | `SAME_AS_INPUT` | access points: `asReproducible($watermark)`                   |
| `meta::lakehouse::forWatermarkId`                                      | 1      | `SAME_AS_INPUT` | queries: `forWatermarkId('<watermark>')`                      |
| `meta::lakehouse::forVectorJSON`                                       | 1      | `SAME_AS_INPUT` | queries: `forVectorJSON('{"<ingest>": {"batchId": 102}}')`    |

Not listed:

- `meta::external::ingest::specification::metamodel::dataset::matView::m2mOutput`, in an ingest definition's
  materialized views. What it reads, the definition's `$sharedSource` or a model-to-model query, is refused, and with
  an entry the refusal would say Cube has no step for `m2mOutput()`. List it when Cube reads `$sharedSource`.
- `meta::pure::mapping::with` (a data product), `meta::external::catalog::dataProduct::mapper::withMapping` and
  `meta::external::catalog::dataProduct::transformation::withIncrementalEntities`. Each follows a class query,
  `<Class>.all()->project(…)`, which a definition's flow refuses. The mapper's `withMapping` has the name of the
  engine's `meta::pure::mapping::withMapping`, so one entry would stand for both.
- The lake's `meta::datalake::functions`, e.g. `withDirtyLatestBatch()`: they aren't called in data product or ingest
  definitions. `forWatermark`, `forVectorJson` and `getAllVersionsBetweenWatermarks` give many values, so they read a
  class's instances, not a relation.

## Later

- **The editor:** read these steps in Cube's editor and Import Pure, with an emitter, a saved form, and the values
  edited as Pure.
- **Columns from the engine:** a host asks the engine for the columns of a step Cube doesn't know
  (`lambdaRelationType`), as SQL-ISLANDS.md's SQ2 plans for SQL.
- **Extensions:** if a function can't be named in this repository, a host could give extra entries, through a
  reader option and a plugin hook.
