# @finos/legend-graph

## 32.10.7

### Patch Changes

- [#6023](https://github.com/finos/legend-studio/pull/6023) [`63b9ec5`](https://github.com/finos/legend-studio/commit/63b9ec52c1e0ba9e79d8ef778fb357ba18949467) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Local mode: the function activators' list (`functionActivator/list`), which the editor asks when it opens a project, can go to a local engine, the first call outside `pure/v1/` that can. A call outside `pure/v1/` goes local only if Studio lists it (`LOCAL_ENGINE_ROUTES_OUTSIDE_PURE_V1`), and the deployment and the engine list it too; it is named by its path below the engine's base URL. The current user stays on the engine server, as Studio uses it as the user's id there.

## 32.10.6

### Patch Changes

- [#5988](https://github.com/finos/legend-studio/pull/5988) [`5d1a7d4`](https://github.com/finos/legend-studio/commit/5d1a7d4abb4426955673fab5ebdfe7c662471ebc) ([@yash0024](https://github.com/yash0024)) - The pending tasks response now includes the contracts of the returned tasks, and add a model for a contract's user statuses that returns the contract once alongside each user's status.

- [#5987](https://github.com/finos/legend-studio/pull/5987) [`d5f2892`](https://github.com/finos/legend-studio/commit/d5f2892afb05ced5a3235b3cdb268e2071f0aaed) ([@yash0024](https://github.com/yash0024)) - Serialize function test suite `BaseDataResolver` test data in the data resolver protocol shape (`baseDataResolver`) instead of the legacy `FunctionTestData` shape. Legacy function test data is still deserialized.

## 32.10.5

### Patch Changes

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Export `V1_extractAccessorsFromSQL`, which finds the ingest data sets and access points the SQL of an island, `#SQL{…}#`, names.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `parseSQL` to the graph manager, and `SQLToJSON` to the engine client: the engine's tree of an SQL query, as its SQL grammar reads it (`sql/v1/grammar/grammarToJson`).

## 32.10.4

### Patch Changes

- [#5962](https://github.com/finos/legend-studio/pull/5962) [`e61c509`](https://github.com/finos/legend-studio/commit/e61c5091eceeec64c8d0b52e642744605a0e4fc9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add local mode: a plugin can provide a local engine (`LegendStudioApplicationPlugin.getExtraLocalEngines`) that answers some engine calls in the browser instead of the engine server, and `engine.local` in Studio's `config.json` turns it on for the listed routes (`mode: on`, `routes`). The engine client (`V1_EngineServerClient`) sends those calls to a `LocalEngineRouter` before compression and reads the local answer with the same response handling as the server's (`processResponse`, now exported from `@finos/legend-shared`). A refusal reruns the call on the engine server and ends local mode for the session; the Dev Tool panel can turn local mode off for a browser. Each local call records `engine.local-engine.call` telemetry: route, engine key, duration and outcome, never content.

## 32.10.3

### Patch Changes

- [#5946](https://github.com/finos/legend-studio/pull/5946) [`88c5720`](https://github.com/finos/legend-studio/commit/88c5720c60c603c2d0d52fa89e5a35df6315abba) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add `accessibilityJurisdictions` to Data Product operational metadata (metamodel, V1 protocol, and Studio editor).

- [#5939](https://github.com/finos/legend-studio/pull/5939) [`daa420d`](https://github.com/finos/legend-studio/commit/daa420d0b8d6f0e3423dcee4e914b25a8e3d28de) ([@kelly-thai](https://github.com/kelly-thai)) - Add the `meta::datalake::functions::DataDNSEnv` enumeration (`PROD`, `QA`) to the core system models.

- [#5937](https://github.com/finos/legend-studio/pull/5937) [`842b4c6`](https://github.com/finos/legend-studio/commit/842b4c6496313c520dad97dced62bebd539b5522) ([@Divisha-Singh](https://github.com/Divisha-Singh)) - Support SingleStore computes: `SinglestoreComputeSpecification` (a required `clusterSize`, `S_00` to `S_64`) is read, written and change-tracked like the Snowflake and Databricks specifications, and the compute editor shows a cluster-size selector for it instead of the "not supported in form mode" message.

## 32.10.2

## 32.10.1

### Patch Changes

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest data sets a lambda reads through a function it calls come from the function of that exact name taking as many values: a call to `my::orders()` followed `my::orders_above(…)` when that one came first.

## 32.10.0

### Minor Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`0a34665`](https://github.com/finos/legend-studio/commit/0a3466594150d1e81f1f85389d9b1d9e5e45937b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep an ingest accessor's qualifier, e.g. `#I{ingest.dataSet|metadata}#`, and type a metadata accessor by the batch metadata columns.

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`d61ffa4`](https://github.com/finos/legend-studio/commit/d61ffa49c3e6ab2ae9605eab2ae0efd486cb70d7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads queries of an ingest data set's batch metadata, `#I{ingest.dataSet|metadata}#`. It draws them read-only, in the data product viewer and in Studio's ingest definition Overview, and opens them in its editor, Edit in Cube included. Their columns are the batch metadata's, as legend-graph types them, and Cube writes the accessor back with its qualifier. Its Ingest tab can add a data set's batch metadata as a source too: **Read: Batch metadata**. Cube refuses a qualifier it can't type yet, e.g. `incoming`, naming it, where it used to read the data set's rows instead. legend-graph exports the batch metadata's relation type as protocol, `V1_getIngestMetadataRelationType`, for a reader with no graph.

- [#5900](https://github.com/finos/legend-studio/pull/5900) [`655b368`](https://github.com/finos/legend-studio/commit/655b3686eaef0706de076d9ca55b8812d8cc88f5) ([@marsah-gs](https://github.com/marsah-gs)) - Recognize `graphQLStore` as a store subtype in the engine subtype-info fallback, so connections to GraphQL stores resolve when the graph is built without the GraphQL extension.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`cdbcbad`](https://github.com/finos/legend-studio/commit/cdbcbad19d23cca8e30de68e2937a0fc7d9ead5a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An ingest definition's content can now be read, for viewing only, into a fully modelled `IngestDefinitionSpecification` (read and write modes, owner, data sets with their sources, columns, formats, partitions, lookup indexes, preprocessors and classification, batch logic, references and annotations), with `graphManager.getOrBuildIngestDefinitionSpecification`. It reads older versions of the protocol as the protocol reader does, keeps a type it doesn't know as an unknown node, and is built on demand: graph building is unchanged, the content stays what is saved, and content that can't be read leaves the specification undefined with a warning. The ingest definition editor state builds it when the editor opens, with its lambdas as Pure. Relation columns built from their protocol (`V1_buildRelationTypeFromV1RelationType`, `V1_buildResolvedRelationTypeFromV1RelationType`) now keep their `description`.

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`fd34d59`](https://github.com/finos/legend-studio/commit/fd34d59aefb2cee08de985f0dc8ed16ce60dff6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Say what a query reads of an ingest data set other than its rows, e.g. `EOD_POSITIONS (batch metadata)` for `#I{…|metadata}#`. In Studio's ingest definition Overview, a view's Reads and a data set's Read by say so. In the query builder, the source's label in the explorer and in the Dataset picked say so, and its path ends with the qualifier, e.g. `…EOD_POSITIONS|metadata`. legend-graph's ingest data set references keep the qualifier, and `getIngestAccessorQualifierLabel` and `getIngestDatasetReadLabel` word it.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`caa7ca0`](https://github.com/finos/legend-studio/commit/caa7ca0fe8d65650c49c64ad57d4b2ae502cb9d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Definition tab of an ingest definition opens on an Overview, with an Overview | Pure switch. On top, the definition's own section: its name, its doc and the settings every data set follows unless it sets its own (owner, read mode, write mode, data set group, compute), the rest one click away. Below, its materialized views and data sets: a list down the left, each view with its number of steps and each data set with its number of columns, and the picked one on the right. A view shows the classification of its data, its own Edit in Cube and Lineage, then its Flow, drawn read-only by Legend Cube's definition flow, which loads the first time it shows (a view Cube can't draw says why and shows its own Pure), or its Metadata: its key, the data sets it reads, how it is written and stored. A data set shows its Schema, its columns read-only in View SQL's table with their descriptions, then, muted, those its write mode adds, or its Metadata: its key and governance, the views that read it, how it is written, stored and read, a setting it takes from the definition saying so. The names a view reads and the views that read a data set link to each other. While the Overview shows, the header keeps View SQL and Create MatView; Pure is the whole definition's Pure, under the header as it was. A definition without views opens on the Overview too, without loading Cube. Everything the tab shows is read from the definition's specification (`IngestDefinitionEditorState.specification`), rebuilt when its content changes; a definition whose content can't be read shows only its Pure, and says so. Once the documentation registry has entries for them, a help icon beside Overview | Pure opens the Legend Studio guide's page on ingest definitions (`dsl-ingest.concept.element.ingest-definition`), and one in Legend Cube's header, while it builds or edits a materialized view, its section on building a view (`dsl-ingest.concept.element.materialized-view`). The lineage dialog names the view whose lineage it shows. `describeDefinitionFlowRefusal` is exported, for hosts of the flow to say why Cube can't draw a definition.

  legend-graph: `getIngestWriteModeColumns` gives the columns a write mode of an ingest definition's specification adds, in the order the engine returns them (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, then `LAKE_FROM`, `LAKE_THRU`), and `V1_getMilestoningColumnsForWriteMode` gives them in that order too, so an ingest data set's relation type, e.g. in the query builder and Data Cube, lists them in it; `getIngestDatasetWriteMode` gives a data set's write mode, its own else its definition's. `graphManager.getIngestDatasetsReadByRawLambda` gives the ingest data sets a lambda reads, `#I{definition.dataSet}#`, with no engine call. `getRelationColumnTypeLabel` gives a relation column's type with its parameters, e.g. `Varchar(32)`, which the query builder's relation explorer and View SQL's schema now use.

## 32.9.4

### Patch Changes

- [#5862](https://github.com/finos/legend-studio/pull/5862) [`3c55f44`](https://github.com/finos/legend-studio/commit/3c55f4492a547897bbb69e79d7faf42e56da1c1e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support `extendedIngestDefinition` and `ExtendedAvailability` elements: they are now built as `ExtendedIngestDefinition` / `ExtendedAvailability` (subtypes of `IngestDefinition` / `Availability`, so Studio opens the existing editors for them) and their `_type` is preserved on roundtrip.

## 32.9.3

### Patch Changes

- [#5848](https://github.com/finos/legend-studio/pull/5848) [`acacb2c`](https://github.com/finos/legend-studio/commit/acacb2c8a2cb09f83249e1f43dc32e16efa0520b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Skip empty entries in the engine's service details list instead of failing to load all services.

## 32.9.2

### Patch Changes

- [#5767](https://github.com/finos/legend-studio/pull/5767) [`eb540d5`](https://github.com/finos/legend-studio/commit/eb540d5174edb6e126e973a4d99175bbe25ef981) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Author a `GenerationSpecification` node that holds several generation elements. The generation specification editor shows each node as a stage of cards, with the recompile that separates one stage from the next labelled on the divider and the specification's cost ("N stages, N recompiles") in the header. Dropping an element on a stage adds it to that stage, so generations that do not need each other run against one compiled graph by default; dropping it on the strip at the end gives it a stage of its own. A stage exists only while something is in it, and a generation that fails is reported on the card that caused it, which offers to move it into a stage of its own.

  Remove `GenerationSpecification.findGenerationElementById`, which nothing calls: it was written when a node held a single element, and for a node holding several it returned only the first.

- [#5796](https://github.com/finos/legend-studio/pull/5796) [`57c0753`](https://github.com/finos/legend-studio/commit/57c0753088e482bf1cfd3fa02ec828149f8b37c4) ([@ahallgs](https://github.com/ahallgs)) - Fix graph building for mapping test suites whose `storeTestData` references a Lakehouse `IngestDefinition` or `DataProduct` as the store. Previously, `V1_GraphBuilderContext.resolveStore()` only recognized classic `Store` elements (`Database`, `FlatData`, `ModelStore`), causing graph build to fail with `Can't find store '<path>'` for mappings sourced from a Lakehouse ingest's relation function.

  Also fix the `V1_MappingTestSuite` protocol field order (`func` before `id`) so transformed entities' fields stay alphabetically sorted, which was blocking a protocol roundtrip test from being enabled for mapping test suites.

## 32.9.1

### Patch Changes

- [#5766](https://github.com/finos/legend-studio/pull/5766) [`386b289`](https://github.com/finos/legend-studio/commit/386b289ba04522997848d464684e2d676c177aba) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep a `GenerationSpecification` node that holds several generation elements. A node written with `generationElements` loads, round-trips and generates as written, instead of failing to build the graph; a node written with the singular `generationElement` keeps that form on save. The elements of one node generate against the same graph, which is updated once the node is done.

## 32.9.0

### Minor Changes

- [#5746](https://github.com/finos/legend-studio/pull/5746) [`f7fd4f8`](https://github.com/finos/legend-studio/commit/f7fd4f8b70fb14e39d6ee2838399aa055c73add6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Export `V1_getMilestoningColumnsForWriteMode`, a context-free helper that returns the milestoning system columns (`LAKE_IN_ID`, `LAKE_OUT_ID`, `LAKE_DIGEST`, and for business-temporal write modes `LAKE_FROM`/`LAKE_THRU`) injected for a given ingest dataset write mode. This is the same logic `V1_AccessorHelper.ts` uses internally to build an ingest dataset's relation type, now reusable by callers that don't have a built graph/`V1_GraphBuilderContext` at hand.

### Patch Changes

- [#5731](https://github.com/finos/legend-studio/pull/5731) [`65e33ac`](https://github.com/finos/legend-studio/commit/65e33ac8f20a0c872a4b468f9a5213ac257ff591) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Yield to the event loop with a MessageChannel message instead of `setTimeout(0)` while building and deserializing graphs: chained timeouts are clamped to at least 4ms each, which left the graph builder idle for seconds on large projects. Add `yieldToEventLoop`.

- [#5730](https://github.com/finos/legend-studio/pull/5730) [`b315755`](https://github.com/finos/legend-studio/commit/b315755f1b49e0decbf7df2f5223ba7d4e4e8a80) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use a fast 64-bit non-cryptographic hash for change detection: `hashValue` (and so `hashArray` and every `hashCode`) no longer uses a pure JavaScript SHA-1, and raw lambdas are hashed from a key-sorted JSON string instead of with `object-hash`. Hashing took most of the time Studio spends starting change detection on large workspaces. Hash values change: they are only compared within the app. Add `stableStringify`.

- [#5739](https://github.com/finos/legend-studio/pull/5739) [`e2ec249`](https://github.com/finos/legend-studio/commit/e2ec24983cdf3ba2793bc323990aa914f44209bb) ([@yash0024](https://github.com/yash0024)) - Function test suite test data (`FunctionTestSuite.testData` / `V1_FunctionTestSuite.testData`) is now modelled as `DataResolver`s (`BaseDataResolver` / `ReferenceDataResolver`). Legacy function test data (`packageableElementPointer` or `store`) is deserialized to `BaseDataResolver`, and `BaseDataResolver` is still serialized in that legacy shape so engines without data resolver support for function tests keep working; `ReferenceDataResolver` uses the data resolver protocol shape. `observe_DataResolver` moves to `DSL_Data_ObserverHelper` (still exported).

- [#5729](https://github.com/finos/legend-studio/pull/5729) [`17a4261`](https://github.com/finos/legend-studio/commit/17a4261c79e7d020e695f8399a50ae41da530c5a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Count numbers and booleans in hashes: `hashValue` gave every number and boolean the hash of the empty string, so change detection missed edits to fields such as a hosted service's `autoActivateUpdates`. Fix the data quality relation comparison hashes, whose protocol and metamodel sides only matched because of it.

- [#5728](https://github.com/finos/legend-studio/pull/5728) [`840d1fb`](https://github.com/finos/legend-studio/commit/840d1fbf2d725b5a9e4813200f5de450e9e43b37) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Reuse entity hashes across calls of `buildHashesIndex`: opening a workspace indexes its HEAD, its BASE and the project's latest revision, which mostly hold the same entities, so unchanged entities are no longer deserialized and hashed three times. Add `fastHash`, a fast non-cryptographic 64-bit string hash for comparisons within the app.

- [#5727](https://github.com/finos/legend-studio/pull/5727) [`b1d693f`](https://github.com/finos/legend-studio/commit/b1d693fe89c991bb525ad95e5c3b978ff369557a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create metamodel ids (`_UUID`) on first read instead of in every constructor. Building a graph creates millions of references whose ids are never read, and generating them took about a quarter of the load time of a large project in Studio.

## 32.8.1

### Patch Changes

- [#5719](https://github.com/finos/legend-studio/pull/5719) [`7002c11`](https://github.com/finos/legend-studio/commit/7002c11228f2b75ef88edbae013e9af7882d4cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Update dependencies to address security advisories (`swiper`, `fast-xml-parser`, `axios`, `lodash`, `lodash-es`, `dompurify`, `postcss`, `fastify`) and refresh transitive dependencies in the lockfile.

## 32.8.0

### Minor Changes

- [#5680](https://github.com/finos/legend-studio/pull/5680) [`f659470`](https://github.com/finos/legend-studio/commit/f6594709fdfef186855ee0991d7374828ed2ae15) ([@TharunRajeev](https://github.com/TharunRajeev)) - Support subscriptions for approved data requests: list them in the Data Product Subscriptions viewer and allow creating them manually from the approved data requests alongside approved contracts.

### Patch Changes

- [#5690](https://github.com/finos/legend-studio/pull/5690) [`b33fba5`](https://github.com/finos/legend-studio/commit/b33fba599d8bb530d1587ff7c564e3f8dfa81afe) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: an ingest definition's editor offers Create MatView with Cube (behind `NonProductionFeatureFlag`). Cube opens full screen over Studio and reads only the project's own ingest definitions and data products, as the workspace holds them: the source dialog lists them by name, each path muted beside it, with no class, deployment or search to pick, and runs use the workspace and the project's lakehouse runtime, as Studio's own queries do. Add as MatView adds the step that runs to the definition as a materialized view (a `FunctionSource` data set). Cube's host can now name the one project its sources come from (`CubeHost.project`), turn off its sample data and examples, give the engine its own ingest definitions and data product model, and add buttons to the header; the floating step editor stays above a dialog that hosts the page; the Ingest tab picks the only producer deployment and starts on the environment's warehouse; a dialog's primary button is an accent button in every theme; and the canvas keeps its controls' colours where React Flow 11's stylesheet is loaded too.

- [#5693](https://github.com/finos/legend-studio/pull/5693) [`cce1319`](https://github.com/finos/legend-studio/commit/cce13197ba0072a508df0da0a4c3496ad36960e3) ([@janeenyamak1](https://github.com/janeenyamak1)) - Update serialzation for MAPGs and APGs

## 32.7.6

### Patch Changes

- [#5648](https://github.com/finos/legend-studio/pull/5648) [`c2c0cbb`](https://github.com/finos/legend-studio/commit/c2c0cbb58edb6b50112888255db9df04d552af89) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix relational store accessors (`#>{db.schema.TABLE}#`) built from a lambda. A table name that exists in several schemas now comes from the schema in the path, instead of the first schema that has it, which also rewrote the query to that schema on save. `#>{db.TABLE}#` now means the default schema, as in the engine, instead of the first table of the database, and is saved as written: `RelationalStoreAccessor` gains `hasExplicitSchema`. A quoted table name containing a dot, which the grammar splits into several path parts, is joined back. A path with no table, or with more than three parts, is now an error instead of resolving to some other table.

- [#5599](https://github.com/finos/legend-studio/pull/5599) [`f59c5af`](https://github.com/finos/legend-studio/commit/f59c5aff43ca8f466b65bd8ffc29f4d190ede84c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Type database view columns from their source columns: a view column that maps straight to a table column (directly, through a join, from an included database, or through a view built earlier) now takes that column's type, and its nullability when no join is involved, instead of an invented `VARCHAR(50)`. Computed columns, and columns over a view built later, keep the `VARCHAR(50)` placeholder. The protocol and element hashes are unchanged.

- [#5603](https://github.com/finos/legend-studio/pull/5603) [`2fd42b1`](https://github.com/finos/legend-studio/commit/2fd42b11dd3bb156c0f5bfcef32aa52c12ec3902) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `getLambdaResolvedRelationType` and `getBatchLambdasResolvedRelationType` to the graph manager. They return the engine's relation type as a metamodel `RelationType`, keeping type parameters (`Varchar(5)`), multiplicity, stereotypes and tagged values that `getLambdaRelationType` drops. A column whose type isn't in the graph (for example an enum that isn't loaded) is typed `Any` and listed in `unresolvedColumns` instead of failing the whole relation type. The same behaviour is available as `V1_buildResolvedRelationTypeFromV1RelationType`; `V1_buildRelationTypeFromV1RelationType` is unchanged and still throws.

## 32.7.5

### Patch Changes

- [#5632](https://github.com/finos/legend-studio/pull/5632) [`cef3773`](https://github.com/finos/legend-studio/commit/cef3773810f421baea52a73f31a92456e166baa7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Include the engine's error message (e.g. the compilation or parser error) in errors thrown by the engine test support helpers, instead of only the HTTP status.

- [#5642](https://github.com/finos/legend-studio/pull/5642) [`d36aefb`](https://github.com/finos/legend-studio/commit/d36aefbfcb7ba7edd74e0c6a19810092598b76c6) ([@kelly-thai](https://github.com/kelly-thai)) - Adding ProdDataProductOverride property to studio roundtrip

## 32.7.4

### Patch Changes

- [#5612](https://github.com/finos/legend-studio/pull/5612) [`2477706`](https://github.com/finos/legend-studio/commit/247770683d4fcf3a48c9568f8589f0339a4517c7) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add RMS Data requests approved users to Approved users list on Data product viewer page on Marketplace.

- [#5598](https://github.com/finos/legend-studio/pull/5598) [`a7393c0`](https://github.com/finos/legend-studio/commit/a7393c07ddc570560d60eddca808a06b623d963b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Type ingest accessor columns (`#I{...}#`) with the generic type each dataset column declares: `Varchar(255)` and `Numeric(10,2)` keep their parameters, and enumerations and classes in the graph resolve to themselves instead of `String`. A column whose type can't be resolved is still typed `String`, but a warning is now logged.

- [#5622](https://github.com/finos/legend-studio/pull/5622) [`2f5dfa3`](https://github.com/finos/legend-studio/commit/2f5dfa362cde42cbc52f544d2bb669800b32fdd1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Read the `resourceBuilder` of a data product artifact access point implementation as a list, matching the new artifact schema. Artifacts generated before the change, which have a single resource builder, still load. A single resource builder is read as a one-element list, and a missing or `null` one as an empty list. A resource builder of an unknown type is read as a `V1_UnknownResourceBuilder` that keeps its raw JSON, so new backend types no longer fail the whole artifact. LegendAI now joins the scripts of all `databaseDDL` resource builders of an access point.

## 32.7.3

### Patch Changes

- [#5593](https://github.com/finos/legend-studio/pull/5593) [`627f9a2`](https://github.com/finos/legend-studio/commit/627f9a2e8082582fcf375b335015189844358f5f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix batch lambda relation typing: read the engine's `result` map (not `results`), which made every `lambdaRelationType/batch` call throw, and share one parser between the graph manager and direct engine-client callers.

- [#5590](https://github.com/finos/legend-studio/pull/5590) [`622a065`](https://github.com/finos/legend-studio/commit/622a0658b06d069630773e976dc5caa477c80b88) ([@yash0024](https://github.com/yash0024)) - Support data products that expose both modelled access point groups and lakehouse access points when querying on Legend Query.

- [#5588](https://github.com/finos/legend-studio/pull/5588) [`2f1ad2c`](https://github.com/finos/legend-studio/commit/2f1ad2c75f3bbe89c65cfcbdad380b1699946c12) ([@nikhitabokaria](https://github.com/nikhitabokaria)) - Add support for `LakehouseSingleStoreRuntime` and recognize it as a lakehouse runtime everywhere it matters:

  - Introduce `LakehouseSingleStoreRuntime` (SingleStore, `environment` only) alongside the existing `LakehouseRuntime` (Snowflake, `environment` + `warehouse`, or a `connection`), sharing a new `LakehouseBaseRuntime`/`V1_LakehouseBaseRuntime` base that carries only `environment` -- matching the backend engine's own `LakehouseBaseRuntime` class hierarchy. `warehouse` and `connectionPointer` remain exclusive to `LakehouseRuntime`.
  - Add V1 transformation, builder and serialization support for the new type in `legend-graph`, including a fix to `V1_serializeRuntime`/`V1_deserializeRuntime`'s dispatch order (Lakehouse subtypes must be checked before the generic `V1_EngineRuntime` check, since `V1_LakehouseRuntime` extends it and would otherwise be misclassified).
  - Broaden lakehouse-runtime recognition that's generic to _any_ Lakehouse runtime (mapping-compatibility exemption, change-detection/hashing, compatible-runtime filtering in `legend-query-builder`/`legend-extension-dsl-data-space`, info-modal guards) to `instanceof LakehouseBaseRuntime`, while keeping narrow `instanceof LakehouseRuntime` checks only where behavior genuinely differs (the warehouse field, the connection picker, the type-selector UI, and runtime labels).
  - Split the Studio runtime editor (state + component) into a shared `LakehouseBaseRuntimeEditorState`/`LakehouseBaseRuntimeEditor` plus `LakehouseSingleStoreRuntimeEditorState`/`LakehouseSingleStoreRuntimeEditor` (environment field only) and `LakehouseRuntimeEditorState`/`LakehouseRuntimeEditor` (adds the type toggle, warehouse field and connection picker), and extend new-element creation, `FunctionTestableState` and change-detection to recognize the new type.
  - Extend `LakehouseRuntimeConfigModal` to support editing a `LakehouseSingleStoreRuntime` (environment only, no warehouse field), while preserving the user's previously-persisted Snowflake warehouse preference when applying an env-only change on a single-store runtime, since the persisted user-data blob is fully overwritten rather than merged.
  - Guard against `useAuth()` returning `undefined` (e.g. when rendered outside an `AuthProvider`) before accessing `auth.user?.access_token` in the lakehouse runtime editor, to avoid a runtime crash.
  - Add import-resolution roundtrip tests for `LakehouseRuntime` and `LakehouseSingleStoreRuntime`, and fix the `createModelSchema` field order for both (`environment`/`warehouse` were declared after `mappings`), which violated the ASCII-alphabetical field-ordering convention expected for backend Jackson/GSON compatibility.

- [#5602](https://github.com/finos/legend-studio/pull/5602) [`be63884`](https://github.com/finos/legend-studio/commit/be63884951326d8bfec0c5cc646a6b2ce97b26b8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep type parameters on class properties, derived properties and lambda parameters: `Varchar(200)` and `Numeric(10,2)` no longer lose their parameters when an element is serialized from the graph (which made the engine reject it with "Wrong type variables count (0)"), and lambda parameters such as `v: Varchar(10)[1]` and `r: Relation<(a:Integer)>[1]` keep their type variable values and type arguments. Property and derived property hashes now include type variable values when present, so editing only a parameter (e.g. `Varchar(200)` to `Varchar(300)`) is detected as a change; hashes of properties without type variable values are unchanged.

- [#5595](https://github.com/finos/legend-studio/pull/5595) [`7486ddf`](https://github.com/finos/legend-studio/commit/7486ddfc5771ea99fd5d9eb6bfb7c3e098b974e8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name relational accessor columns the way the engine does: a quoted column such as `"first name"` is now `first name` in the accessor's relation type, so `$r.'first name'` builds in the query builder instead of failing with "Can't find property first name in relation".

- [#5596](https://github.com/finos/legend-studio/pull/5596) [`d320806`](https://github.com/finos/legend-studio/commit/d320806c977ef851785b9dab55adce16b0eeac77) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Report an engine compilation failure from `getLambdaRelationType` and `getBatchLambdasRelationType` as a `CompilationError` (with source information), like `getLambdaReturnType`. Fix the single `ColSpec` transformer, which wrote `function1` into `function2`.

- [#5587](https://github.com/finos/legend-studio/pull/5587) [`4e5cd58`](https://github.com/finos/legend-studio/commit/4e5cd58f23b47773b275608e56bdcd5bed7a7519) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support adding targets at in the DataProduct UI. Enforce only having targets or targetEnvironment specified on the access point in the UI. Fix drop down UI bug on APG operations tab and home tab.

## 32.7.2

### Patch Changes

- [#5404](https://github.com/finos/legend-studio/pull/5404) [`5f6c7f2`](https://github.com/finos/legend-studio/commit/5f6c7f2a1746e33dca910c987525844e03904e92) ([@rafaelbey](https://github.com/rafaelbey)) - Support engine's multi-line (`'''...'''`) string literal protocol changes: `V1_CString` (and its raw value specification counterpart) now carries an optional `multiLine` flag, and a tagged value's `value` accepts both the plain string and the `{ _type: 'string', multiLine: true, value: '...' }` wire shapes.

## 32.7.1

### Patch Changes

- [#5546](https://github.com/finos/legend-studio/pull/5546) [`5c7dd26`](https://github.com/finos/legend-studio/commit/5c7dd26cdd2093a857262f999eb97e7621c15758) ([@bojja-gs](https://github.com/bojja-gs)) - Allow the engine client to name the server-side authentication mechanism, through an optional `clientName` on its config that is sent as the `client_name` parameter on the two requests that read a user's own details: the current user lookup and the terminal lookup. Compilation, execution and every other engine request are unchanged, and the name is omitted when nothing is configured. The marketplace reads it from `engine.clientName` and resolves the signed-in user through its shared engine client rather than the standalone `getCurrentUserIDFromEngineServer` helper, so the name reaches that lookup; the lookup consequently authenticates the same way as the rest of the marketplace's engine traffic instead of always falling back to the session cookie. Studio and Query keep the standalone helper. Without a named mechanism the server applies its own default, which is not available to every user.

- [#5549](https://github.com/finos/legend-studio/pull/5549) [`d8c44ce`](https://github.com/finos/legend-studio/commit/d8c44cea8c3089330cc58db7a42730add381740d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `queryClientName` to `ServerClientConfig`/`V1_EngineServerClient`: when set, it's attached as a `client_name` query parameter on requests made against `queryBaseUrl` (not `baseUrl`), letting a deployment select a specific pac4j client on the query-server (e.g. `onegsauthaws`) without affecting main engine calls. Wired through each app's config (`engine.queryClientName`, resolved to `engineQueryClientName`) and every call site that builds `clientConfig` for `graphManager.initialize()`/`V1_RemoteEngine` across Query, DataCube, and Studio (including its `legend-extension-dsl-data-space-studio` and `legend-extension-dsl-service` call sites). Not added to Marketplace — it never calls a query-server endpoint today, so `queryBaseUrl` there is already unused.

## 32.7.0

### Minor Changes

- [#5534](https://github.com/finos/legend-studio/pull/5534) [`b027ff7`](https://github.com/finos/legend-studio/commit/b027ff701a8dbc8a4b897c55ca86e88c394759a1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add an optional `useCookieAuthOnly` flag to `V1_EngineServerClientConfig` (exposed via each application's `engine.useCookieAuthOnly` config field). Some Engine deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the Engine client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

### Patch Changes

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show a dedicated access view when a query against a data product fails with an entitlement error, naming the data product and access point group and linking out to Marketplace to request access, instead of the generic "Check Entitlements" flow which cannot report on data product entitlements. Warehouse errors are classified separately: for data products they show the warehouse the query ran against and link to the `snowflake.active-warehouse-issue.faq` documentation entry when one is registered, otherwise the default error view is used.

- [#5529](https://github.com/finos/legend-studio/pull/5529) [`89b38b3`](https://github.com/finos/legend-studio/commit/89b38b30164220434f38ec57dd3e200ec9cb24cf) ([@yash0024](https://github.com/yash0024)) - Unset mapping and set selected runtime for DataProduct Access Point query

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Share the detection of entitlement/authorization execution errors between Legend Query and Legend DataCube via `isExecutionPermissionDeniedError`, fix the check that prevented capitalized error patterns from ever matching, and recognize more Snowflake privilege and warehouse access errors.

## 32.6.34

### Patch Changes

- [#5521](https://github.com/finos/legend-studio/pull/5521) [`1038e65`](https://github.com/finos/legend-studio/commit/1038e65772fa54bb68878a95cdc853e683d2cdf2) ([@ad-gs](https://github.com/ad-gs)) - Share `AppDirOwner` between `Compute` and `DataProduct` instead of mirroring it. The serialized form is unchanged.

## 32.6.33

## 32.6.32

### Patch Changes

- [#5415](https://github.com/finos/legend-studio/pull/5415) [`da7767b`](https://github.com/finos/legend-studio/commit/da7767bfdd79297edc76de264a4660fa46ea58c7) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add secureViews support to ModelAccessPointGroup in DataProduct

- [#5501](https://github.com/finos/legend-studio/pull/5501) [`667910b`](https://github.com/finos/legend-studio/commit/667910b8986c7acf4149b1da6dd929eecbce11b5) ([@ad-gs](https://github.com/ad-gs)) - Align the Snowflake `Compute` specification with the engine metamodel. Every property is optional and copied verbatim rather than coerced on load. Adds `generation`, `maxConcurrencyLevel`, `statementQueuedTimeoutInSeconds`, `statementTimeoutInSeconds` and the ADAPTIVE-only `maxQueryPerformanceLevel` / `queryThroughputMultiplier`; removes the retired `STANDARD_GEN_1` / `STANDARD_GEN_2` resource constraints, `autoResume` and `resourceMonitor`. `AppDirComputeOwner.production` becomes optional so a Compute can be saved before an AppDir ID is known. App-directory node conversion is shared with Data Product.

- [#5505](https://github.com/finos/legend-studio/pull/5505) [`ab67d1b`](https://github.com/finos/legend-studio/commit/ab67d1b4ff5e197c6928c37b53fc6d599317fde3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataSpace operational metadata end-to-end support and align DataProduct/DataSpace operational metadata models around shared `OperationalMetadata` types across metamodel and V1 protocol transformations.

- [#5499](https://github.com/finos/legend-studio/pull/5499) [`b97a7c0`](https://github.com/finos/legend-studio/commit/b97a7c0d55a5811408b7d51711d621a3316bc16f) ([@jackp5150](https://github.com/jackp5150)) - Adds rendering support and info for using a fallback LakehouseRuntime if a runtime is not provided.

## 32.6.31

### Patch Changes

- [#5483](https://github.com/finos/legend-studio/pull/5483) [`908f9c8`](https://github.com/finos/legend-studio/commit/908f9c875ee026dea349bdc2ad9ddf9fba8c8bd6) ([@kelly-thai](https://github.com/kelly-thai)) - Add isCurrentUserAnOwnerOnLatestVersion API to Engine Server Client to check service ownership

- [#5491](https://github.com/finos/legend-studio/pull/5491) [`a8c5a84`](https://github.com/finos/legend-studio/commit/a8c5a84db7cf61a1d584ddde55c19f8751911e29) ([@jackp5150](https://github.com/jackp5150)) - Attach runtime and mapping sourced from MAPGs to query which enables execution and plan generation

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Export V1_buildRelationTypeFromV1RelationType

## 32.6.30

### Patch Changes

- [#5469](https://github.com/finos/legend-studio/pull/5469) [`07f9d8c`](https://github.com/finos/legend-studio/commit/07f9d8c1516ef598f7d7e7f1657b5e89f223f437) ([@ywiamnog](https://github.com/ywiamnog)) - update availability classifier path

## 32.6.29

### Patch Changes

- [#5465](https://github.com/finos/legend-studio/pull/5465) [`7f5bef3`](https://github.com/finos/legend-studio/commit/7f5bef3c861490e0ba8426dc95f37c1e60b8b815) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Updated the data product analytics builder to reflect the newly updated protocol shape

## 32.6.28

## 32.6.27

### Patch Changes

- [#5449](https://github.com/finos/legend-studio/pull/5449) [`3d09d32`](https://github.com/finos/legend-studio/commit/3d09d3286e482e835ae80e7b12883cb039e3ebd9) ([@jackp5150](https://github.com/jackp5150)) - Added batching for lambdaRelationType in DataProductViewerState

- [#5450](https://github.com/finos/legend-studio/pull/5450) [`91fc2ea`](https://github.com/finos/legend-studio/commit/91fc2ea3b602d53b0327e0e61c83a275932c592d) ([@yash0024](https://github.com/yash0024)) - Make diagrams optional and omit empty featuredElements/diagrams from serialized json

## 32.6.26

### Patch Changes

- [#5439](https://github.com/finos/legend-studio/pull/5439) [`dcab0ed`](https://github.com/finos/legend-studio/commit/dcab0ed1bca3f488d0f211309df93638377dbbd6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Optimize "download project grammar with dependency" in the developer tools panel: dependency grammar is now fetched from Depot as a single `V1_PureModelContextData` payload and transformed to Pure code in one engine call, instead of building a metamodel graph and round-tripping element-by-element. Adds `DepotServerClient.collectDependencyEntitiesAsPureModelContextData` and `AbstractPureGraphManager.protocolToPureCode` (backed by the engine's `transformProtocolGraphToCode`). Also makes the entire download-grammar action row (icon + label) clickable.

- [#5444](https://github.com/finos/legend-studio/pull/5444) [`c3c9cd8`](https://github.com/finos/legend-studio/commit/c3c9cd867e561974990f578a4f3401a05d139c3c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix roundtrip hashCode drift for relational class mappings that reference tables from an ingest-generated (lakehouse) database via an outer `Database` `include`. When transforming a `TableAlias` back to a `V1_TablePtr`, we now preserve the user's originally-serialized database path (e.g. the outer `Database` the mapping actually referenced) whenever it differs from the synthetic `INTERNAL__LakehouseGeneratedDatabase.path`, instead of unconditionally rewriting to the owning ingest path. The guard also skips the rewrite when there is no serialized path so the resolved path is not clobbered with an empty string.

- [#5439](https://github.com/finos/legend-studio/pull/5439) [`dcab0ed`](https://github.com/finos/legend-studio/commit/dcab0ed1bca3f488d0f211309df93638377dbbd6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix graph build failure `Can't find schema '<X>' in database '<DB>'` when a parent `Database` `include`s a child `Database` whose schemas come from `include Ingest`. The relation resolver in `V1_GraphBuilderContext.resolveRelation` now walks classic database includes transitively to find ingest-generated databases (child DB's `includedStoreSpecifications`), instead of only looking at the owner database's own ingest includes. Also fixes the `V1_findSchema` error message to render the database path instead of `[object Object]`.

- [#5440](https://github.com/finos/legend-studio/pull/5440) [`6c85092`](https://github.com/finos/legend-studio/commit/6c850924de24587e14e4686905216708f17c0c58) ([@Rakan1837](https://github.com/Rakan1837)) - Add form-mode editor for the Availability lakehouse element, including a Definition tab (grammar view) and a Testing tab backed by the shared testable framework, with graph/protocol support for `Availability` roundtrip.

## 32.6.25

### Patch Changes

- [#5409](https://github.com/finos/legend-studio/pull/5409) [`2f7fb59`](https://github.com/finos/legend-studio/commit/2f7fb59993fc1eb11383fe9a2fef6f05bf2d4a9d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `IngestionDefinitionArtifact` model with serialization support and a `buildIngestDefinitionArtifact` graph manager method that resolves mat view schemas into metamodel `RelationType`s.

- [#5401](https://github.com/finos/legend-studio/pull/5401) [`f6d3aa8`](https://github.com/finos/legend-studio/commit/f6d3aa87a19a7553e59a4f2efcfac68c4fc46384) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add support for viewing and loading a query's version history in Legend Query. A saved query can be opened from the `/query/{queryId}/history` endpoint, and a specific revision (identified by its `version`) can be loaded via a new `revisionId` route parameter. The history is surfaced through a "Query History" action in the query editor help menu and a "Show Query History" action per query in the load-query dialog.

- [#5400](https://github.com/finos/legend-studio/pull/5400) [`7c7ddd6`](https://github.com/finos/legend-studio/commit/7c7ddd60830d0eeed54a889ee36c64e9479451c0) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add support for lambda-based relation function class mapping (`~src` sourceLambda on class mapping, expression-based `valueFn` on property mapping).

- [#5413](https://github.com/finos/legend-studio/pull/5413) [`14da71f`](https://github.com/finos/legend-studio/commit/14da71fa602c229f2804570f88bdcd482e4bb2e3) ([@jackp5150](https://github.com/jackp5150)) - Added serializers for new V1_LambdaReturnTypeBatchInput class for batched lambda calls

## 32.6.24

### Patch Changes

- [#5398](https://github.com/finos/legend-studio/pull/5398) [`4761612`](https://github.com/finos/legend-studio/commit/47616129f7f70c177d7089ea82aee3dc9cbbd528) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `executeLegendUserService` API to `PureGraphManager` for executing a Legend user service by URL with optional query parameters and serialization format (supports `PURE_TDSOBJECT` or default TDS execution result).

- [#5397](https://github.com/finos/legend-studio/pull/5397) [`fd37444`](https://github.com/finos/legend-studio/commit/fd37444b0ef470dcf738dc31b5bf4ea1c3f65ae6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace per-ingest-environment fan-out for Snowflake account options with a single `GET /subscriptions/targets` call. Adds `V1_DataSubscriptionTargetsResponse` (with `V1_dataSubscriptionTargetsResponseModelSchema` and `V1_deserializeDataSubscriptionTargetsResponse`), exposes `LakehouseContractServerClient.getSubscriptionTargets`, and wires a new `subscriptionTargets` observable on `DataProductDataAccessState` that is lazily populated (once per store instance) when the Create Subscription dialog is opened. Removes the `lakehouseIngestEnvironmentDetails` state and `fetchLakehouseIngestEnvironmentDetails` fan-out from `DataProductDataAccessState`, and drops the URN-based "Suggested Accounts" grouping in the subscription creator in favor of a flat list sourced from the targets API. Also renames the internal helper `V1_deseralizeDataSubscriptionTarget` to `V1_deserializeDataSubscriptionTarget` (now exported).

## 32.6.23

### Patch Changes

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

## 32.6.22

### Patch Changes

- [#5369](https://github.com/finos/legend-studio/pull/5369) [`3e7475b`](https://github.com/finos/legend-studio/commit/3e7475ba9cdd283897b84c4371decfc7da7595a3) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add support for deserializing BigQuery and Databricks data subscription targets, with a fallback for unrecognized target types so contract deserialization no longer fails

## 32.6.21

### Patch Changes

- [#5354](https://github.com/finos/legend-studio/pull/5354) [`d04901b`](https://github.com/finos/legend-studio/commit/d04901bf965a9494b8917a22fb42df0a837b2971) ([@Rakan1837](https://github.com/Rakan1837)) - Preserve empty ingest test suites during engine roundtrip serialization.

## 32.6.20

### Patch Changes

- [#5345](https://github.com/finos/legend-studio/pull/5345) [`2a6625f`](https://github.com/finos/legend-studio/commit/2a6625f852eedd474306ea52da0a54b248545d8d) ([@Rakan1837](https://github.com/Rakan1837)) - Add form-mode testing support for Ingest definitions in Studio, including a new Testing tab and MatView dataset-focused test suite/test flows.

  Extend `legend-graph` ingest protocol/metamodel handling so ingest test suites and tests roundtrip correctly between form mode and serialized content

## 32.6.19

## 32.6.18

### Patch Changes

- [#5334](https://github.com/finos/legend-studio/pull/5334) [`f62b8e2`](https://github.com/finos/legend-studio/commit/f62b8e29d2a965019d7f3a3a71299c2f77e61aff) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Update test table definitions with NOT NULL constraints.

- [#5288](https://github.com/finos/legend-studio/pull/5288) [`ca3f736`](https://github.com/finos/legend-studio/commit/ca3f7362bf934e6ea66615c3514f1b8f1e860836) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add enum transformer support and embedded/inline-embedded property mapping support for relation function class mappings.

## 32.6.17

### Patch Changes

- [#5327](https://github.com/finos/legend-studio/pull/5327) [`afa2101`](https://github.com/finos/legend-studio/commit/afa21014369fcc765dd6b496180d59c73ab9ee88) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Obsolete to V1_WorkflowTaskAction.

## 32.6.16

### Patch Changes

- [#5316](https://github.com/finos/legend-studio/pull/5316) [`9ccf319`](https://github.com/finos/legend-studio/commit/9ccf319113f7d54cd5aacd85372120b9b904402b) ([@jackp5150](https://github.com/jackp5150)) - Update axios version to 1.16.0

- [#5313](https://github.com/finos/legend-studio/pull/5313) [`c12ac4b`](https://github.com/finos/legend-studio/commit/c12ac4b0d57c66f71beba9fd4fbfb61d3917e6e5) ([@ad-gs](https://github.com/ad-gs)) - Add the `Compute` packageable element to the graph layer (metamodel, V1 protocol, builders, serialization, and change-detection observers).

## 32.6.15

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for `IngestExecutionContext` (`V1_QueryIngestExecutionContext` / `QueryIngestExecutionContext`) as a new `QueryExecutionContext` type with `ingestDefinitionPath` and `dataSet` fields.

  Add an `INGEST_QUERY` route (`/ingest/:gav/:ingestDefinitionPath/:dataSet`) to Legend Query with a scaffolded `IngestQueryCreator` that fetches only the ingest definition entity from Depot (no full graph build) and opens the editor against an `IngestLegendQueryBuilderState` (extends `AccessorQueryBuilderState`).

- [#5304](https://github.com/finos/legend-studio/pull/5304) [`94396ff`](https://github.com/finos/legend-studio/commit/94396ff55594add48bce91c17ae16c43bbf961b4) ([@mrudula-gs](https://github.com/mrudula-gs)) - Fix zipkin for AP as REST endpoint with a valid server

## 32.6.14

### Patch Changes

- [#5303](https://github.com/finos/legend-studio/pull/5303) [`ffae4ed`](https://github.com/finos/legend-studio/commit/ffae4ed432fde501ffbfac818cdda80ed5a23b11) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add model types, serialization schemas, and deserializers for pending data request task entries and responses.

## 32.6.13

### Patch Changes

- [#5279](https://github.com/finos/legend-studio/pull/5279) [`1002602`](https://github.com/finos/legend-studio/commit/10026025a663c2f282286b2a23643a9e9dd3e7bd) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add ModelJoin association mapping support to the graph manager. This includes V1 protocol model (`V1_ModelJoinAssociationMapping`), graph metamodel (`ModelJoinAssociationImplementation`), serialization, builder, transformer, observer, and hash computation support.

- [#5280](https://github.com/finos/legend-studio/pull/5280) [`106a8a5`](https://github.com/finos/legend-studio/commit/106a8a5f6f49644543b2bfe1ee13a52d66f4adeb) ([@jackp5150](https://github.com/jackp5150)) - Updated data product artifact model to include dependency datasets/access points as well as producer information

## 32.6.12

### Patch Changes

- [#5270](https://github.com/finos/legend-studio/pull/5270) [`b5cf8d5`](https://github.com/finos/legend-studio/commit/b5cf8d5f288d6376c228fc930e1341b969303396) ([@bojja-gs](https://github.com/bojja-gs)) - Add column description support for data product access points. Columns now show documentation sourced from the description field or doc tagged values, with proper fallback handling for older Engine responses.

## 32.6.11

## 32.6.10

### Patch Changes

- [#5247](https://github.com/finos/legend-studio/pull/5247) [`babd70f`](https://github.com/finos/legend-studio/commit/babd70f5cb1f87aa4bce5d182a369c10c1430428) ([@Rakan1837](https://github.com/Rakan1837)) - Add Data Product access point test parameter support in Studio, including form-mode editing and round-trip preservation for test parameters.

- [#5252](https://github.com/finos/legend-studio/pull/5252) [`530d316`](https://github.com/finos/legend-studio/commit/530d3165518d348a5754a4173c5b0779efa16696) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Follow-up fixes for `is empty` / `is not empty` on accessor relation columns and projection→filter DnD:

  - `QueryBuilderPostFilterOperator_IsEmpty` now emits `isEmpty($row.<col>)` for relation-column projections (and `not(isEmpty($row.<col>))` for `IsNotEmpty`) instead of silently returning an unwrapped column accessor; matching round-trip overrides recognize both shapes. Previously these operators were offered in the UI but produced an invalid lambda for relation sources.
  - `buildtdsPropertyExpressionFromColState` now handles `QueryBuilderRelationColumnProjectionColumnState` directly via its `RelationColumn`, so operators can build their expression without requiring a parent lambda.
  - `QueryBuilderFilterStateBuilder` walks through wrapping `not(...)` / `isEmpty(...)` calls when extracting the lambda variable from a relation-column filter expression, so `is not empty` round-trips no longer throw `relation column filter must reference a variable`.
  - Filter panel DnD now treats a `QueryBuilderRelationColumnProjectionColumnState` dropped from the projection panel the same as one dragged from the relation explorer, creating a `FilterRelationColumnSourceState` (carrying the column's multiplicity) instead of throwing "Dragging and Dropping derivation projection column is not supported.".

## 32.6.9

### Patch Changes

- [#5206](https://github.com/finos/legend-studio/pull/5206) [`dd910e5`](https://github.com/finos/legend-studio/commit/dd910e594dddc443ce5e138fb8efccec6702211b) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - add primaryKey support for relation function class mapping

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Export available types from legend-graph for use in AI integration column enrichment.

## 32.6.8

### Patch Changes

- [#5227](https://github.com/finos/legend-studio/pull/5227) [`eefc7dd`](https://github.com/finos/legend-studio/commit/eefc7dd4a99a7a54b79a79c0977b9eaa7e93bcfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add explicit `GenericWorkflowTask` case in workflow task deserializer; default now throws for unknown types.

## 32.6.7

## 32.6.6

### Patch Changes

- [#5199](https://github.com/finos/legend-studio/pull/5199) [`3c8840b`](https://github.com/finos/legend-studio/commit/3c8840b0d5bedc9615956e2d4ae03f1c6fb32ddd) ([@Rakan1837](https://github.com/Rakan1837)) - feat: infer #SQL i()/p() accessors for DataProduct test-data setup

- [#5205](https://github.com/finos/legend-studio/pull/5205) [`d485724`](https://github.com/finos/legend-studio/commit/d485724f64627e9288aa03f08b7fb0f773964cfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add explicit `GenericWorkflowTask` case in workflow task deserializer; default now throws for unknown types.

## 32.6.5

### Patch Changes

- [#5193](https://github.com/finos/legend-studio/pull/5193) [`70bc5c3`](https://github.com/finos/legend-studio/commit/70bc5c3a16628cbc39644990169140d2f5f99719) ([@yash0024](https://github.com/yash0024)) - Make V1_createAccessorFromPackageableElement async -- it now handles fetching the columns from matview datasets' RawLambdas. The sync version (like before) is called V1_createAccessorFromPackageableElementWithNonFunctionSources and is still used in building value specs

## 32.6.4

### Patch Changes

- [#5178](https://github.com/finos/legend-studio/pull/5178) [`9a18ff8`](https://github.com/finos/legend-studio/commit/9a18ff8d224a087b2d360c0e7b05938994b69fb2) ([@yash0024](https://github.com/yash0024)) - Add empty row when creating Relation test data for function tests

## 32.6.3

### Patch Changes

- [#5169](https://github.com/finos/legend-studio/pull/5169) [`02d1963`](https://github.com/finos/legend-studio/commit/02d1963ec4a28de0601e448235fab2be2cfd55ee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix opening saved queries that target a `LakehouseAccessPoint`:

  - `@finos/legend-graph`: Add `__internal__RelationType` to `LakehouseAccessPoint` and cache it during `buildLakehouseAccessDataProductAnalysis` so downstream consumers can avoid re-deriving it. Extract `V1_buildRelationTypeFromAccessPointImplementation` into `V1_AccessorHelper` for reuse, and use the cached relation type in the `DATA_PRODUCT_ACCESSOR` value-specification builder (fail-fast when missing).
  - `@finos/legend-query-builder`: Use the shared helper in `DataProductQueryBuilderState.resolveDataProductAccessor` to remove duplicated relation-type derivation logic.
  - `@finos/legend-application-query`: Route saved queries with `QueryDataProductLakehouseExecutionContextInfo` through the minimal-graph path (instead of falling through to `buildFullGraph`), and map them to a `LegendQueryDataProductQueryBuilderState` with `DataProductAccessType.LAKEHOUSE` in `initQueryBuildStateFromQuery`. Gate the mapping assertion in `buildQueryForPersistence` on `requiresMappingForExecution` so Lakehouse queries (which have no mapping) can be saved. Make the Lakehouse runtime configuration modal available for `LakehouseDataProductExecutionState` in `LegendQueryDataProductQueryBuilder`, matching the existing behaviour for `ModelAccessPointDataProductExecutionState`.

- [#5165](https://github.com/finos/legend-studio/pull/5165) [`e7b330d`](https://github.com/finos/legend-studio/commit/e7b330d2a1a8708dd51545a4614d8dccfe82a16f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `LAKE_OUT_ID` in ingest columns accessor for milestoned dataasets

- [#5172](https://github.com/finos/legend-studio/pull/5172) [`b92003f`](https://github.com/finos/legend-studio/commit/b92003fea0a76de4b6c83d64a897974118e29a85) ([@yash0024](https://github.com/yash0024)) - Minor refactoring and adding new milestoning columns for ingest dataset test data

## 32.6.2

### Patch Changes

- [#5159](https://github.com/finos/legend-studio/pull/5159) [`d86894d`](https://github.com/finos/legend-studio/commit/d86894dc3571c0fccc851e9b4336ab5022415471) ([@Rakan1837](https://github.com/Rakan1837)) - Roundtrip for DataProduct testSuites. Added DataResolvers and subclasses. Added IngestDefinition writeMode. Added helper methods to resolve V1_Accessors from RawLambda

## 32.6.1

## 32.6.0

### Minor Changes

- [#5130](https://github.com/finos/legend-studio/pull/5130) [`d54f9c8`](https://github.com/finos/legend-studio/commit/d54f9c81bbee92b97ccac855abeb635cd7ff3985) ([@ad-gs](https://github.com/ad-gs)) - Add Data Product owner to metamodel. Add owner management UI to the Data Product editor.

## 32.5.3

### Patch Changes

- [#5122](https://github.com/finos/legend-studio/pull/5122) [`7e77d89`](https://github.com/finos/legend-studio/commit/7e77d89bedf1b1e3a888bb5615cd86d13c9a78be) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `getServiceMetadataByPattern` to engine server client and remote engine, and `checkServiceRegisteredByPattern` to graph manager for checking service registration status via the `/serviceMetadata` endpoint.

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

## 32.5.2

### Patch Changes

- [#5102](https://github.com/finos/legend-studio/pull/5102) [`846a004`](https://github.com/finos/legend-studio/commit/846a00491bb6632159c483cc148f87ceb8cff229) ([@Rakan1837](https://github.com/Rakan1837)) - Optimize graph builder performance by batching element processing. Instead of scheduling a separate `setTimeout` macrotask per element (which incurs ~4ms minimum delay each), elements are now processed synchronously in batches of 100 with a single event-loop yield between batches. This applies to both entity deserialization (`V1_entitiesToPureModelContextData`) and all graph builder passes (`initializeAndIndexElements`, `buildTypes`, `buildStores`, `buildMappings`, etc.). For large projects this reduces graph build time significantly while still keeping the UI responsive.

  Fix cross-dependency resolution in `initializeAndIndexElements`: split the element indexing into two phases — first index all native elements (mappings, stores, runtimes, etc.) across all inputs, then index all plugin-contributed elements. This ensures plugin elements that resolve references to native elements from other dependencies during their first pass can find them reliably, regardless of input ordering.

  Add regression coverage for cross-dependency resolution where a plugin element depends on native elements from another dependency input, and remove test import-hierarchy suppressions in deserialization batching coverage.

- [#5098](https://github.com/finos/legend-studio/pull/5098) [`57f6f8a`](https://github.com/finos/legend-studio/commit/57f6f8af88e153a2ef2a945b7867be0fed520c4c) ([@yash0024](https://github.com/yash0024)) - Update building graph form data product artifact (add elements from all unique mappings between model access point groups and native execution contexts)

- [#5109](https://github.com/finos/legend-studio/pull/5109) [`2688ab1`](https://github.com/finos/legend-studio/commit/2688ab1976bed967fbf72b5323d27891a67f6760) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - add \_\_OWNER to AccessPointGroup to AccessPoint

## 32.5.1

## 32.5.0

### Minor Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

### Patch Changes

- [#5074](https://github.com/finos/legend-studio/pull/5074) [`bc121f5`](https://github.com/finos/legend-studio/commit/bc121f5e2359d49bee73104edd4eef1b56571803) ([@kelly-thai](https://github.com/kelly-thai)) - Add builder for ColSpecArray

- [#4998](https://github.com/finos/legend-studio/pull/4998) [`a77054d`](https://github.com/finos/legend-studio/commit/a77054d48c6108d5c58120bcedfae7d37b22c757) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: adding title to service specification

## 32.4.3

### Patch Changes

- [#5066](https://github.com/finos/legend-studio/pull/5066) [`d994cb5`](https://github.com/finos/legend-studio/commit/d994cb5724218439391a4e9231bf449d09748c8c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added V1s for ownership types and DetailsFromCache call to engine.

## 32.4.2

### Patch Changes

- [#5015](https://github.com/finos/legend-studio/pull/5015) [`e50bb22`](https://github.com/finos/legend-studio/commit/e50bb22dcecb663286775480744e859573b9fcf4) ([@codrex](https://github.com/codrex)) - add toOne function support to DQ-validation-ui

- [#5028](https://github.com/finos/legend-studio/pull/5028) [`722c878`](https://github.com/finos/legend-studio/commit/722c878af088fee55048a1f391e26f2181defc43) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add paginated data product fetching via `getDataProductsLitePaginated` and `getAllLiteDataProducts` to `LakehouseContractServerClient`, replacing the removed `getDataProductsLite` endpoint. Update marketplace and data-cube consumers to use the new paginated API.

- [#5042](https://github.com/finos/legend-studio/pull/5042) [`8b08bc0`](https://github.com/finos/legend-studio/commit/8b08bc0394f3d2ae34d01d482de3c20e8a97b8c8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for precise primitive types in filter and post-filter operators. Precise types like VARCHAR, INT, BIGINT, DOUBLE, TIMESTAMP are now mapped to their standard primitive equivalents so operators correctly handle type compatibility checks.

- [#5040](https://github.com/finos/legend-studio/pull/5040) [`949a686`](https://github.com/finos/legend-studio/commit/949a68656846d2a5af251a8a6d8934eb541ebe0e) ([@Rakan1837](https://github.com/Rakan1837)) - Support the new backend defect format for compilation results. The engine now returns `defects` with a `defectSeverityLevel` and `defectTypeId` instead of just `warnings`. Added `V1_Defect` base class with a `V1_DefectSeverityLevel` enum, updated `V1_CompilationWarning` to extend it, and changed `V1_RemoteEngine` to read from the `defects` field and filter by WARN severity. Added unit tests for defect deserialization and severity filtering.

## 32.4.1

### Patch Changes

- [#5016](https://github.com/finos/legend-studio/pull/5016) [`210ce28`](https://github.com/finos/legend-studio/commit/210ce28e56e50acb316b8a6d03539b3684dc92ed) ([@yash0024](https://github.com/yash0024)) - Add Database Joins in second pass to fix resolution in subsequent passes

- [#5004](https://github.com/finos/legend-studio/pull/5004) [`784a284`](https://github.com/finos/legend-studio/commit/784a28460fc29b213105c849693c4d5d1674aa73) ([@travisstebbins](https://github.com/travisstebbins)) - Add data access request endpoints and models

## 32.4.0

### Minor Changes

- [#4988](https://github.com/finos/legend-studio/pull/4988) [`a80b65b`](https://github.com/finos/legend-studio/commit/a80b65baade8e73213f597c6247e503484e3bf50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data product query flow support

  - Add `DataProductAnalysis` and `DataProductAnalysisQueryResult` to `legend-graph` for analysing data product model access points
  - Add `DataProductQueryCreator` component and `DataProductQueryCreatorStore` / `DataProductSelectorState` to `legend-application-query` to allow users to create queries directly from a data product's model access points
  - Add `DataProductInfo` panel and `LegendQueryDataProductQueryBuilder` component to `legend-application-query`
  - Update `QueryEditorStore` to support launching the query editor from a data product context
  - Update `DataProductQueryBuilder` and `QueryBuilderResultState` in `legend-query-builder` for data product execution context handling
  - Update `DataProductViewerState` in `legend-extension-dsl-data-product` and `ModelDocumentationViewer` in `legend-lego` with related fixes
  - Update marketplace navigation and product viewer store in `legend-application-marketplace`

## 32.3.39

### Patch Changes

- [#4976](https://github.com/finos/legend-studio/pull/4976) [`00062e2`](https://github.com/finos/legend-studio/commit/00062e2f060d73412435bf6c4a9291b910bb536b) ([@travisstebbins](https://github.com/travisstebbins)) - Remove use of deprecated lakehouse contract/data product APIs

- [#4981](https://github.com/finos/legend-studio/pull/4981) [`5c9f346`](https://github.com/finos/legend-studio/commit/5c9f3464072cc4a6f83936006331dbd3b7e301ed) ([@travisstebbins](https://github.com/travisstebbins)) - Add data access request endpoints and models

## 32.3.38

## 32.3.37

### Patch Changes

- [#4941](https://github.com/finos/legend-studio/pull/4941) [`3b19363`](https://github.com/finos/legend-studio/commit/3b193637388d8cd6cceff551fd60968fead1a123) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Optimize graph builder performance by batching element processing. Instead of scheduling a separate `setTimeout` macrotask per element (which incurs ~4ms minimum delay each), elements are now processed synchronously in batches of 100 with a single event-loop yield between batches. This applies to both entity deserialization (`V1_entitiesToPureModelContextData`) and all graph builder passes (`initializeAndIndexElements`, `buildTypes`, `buildStores`, `buildMappings`, etc.). For large projects this reduces graph build time significantly while still keeping the UI responsive.

- [#4926](https://github.com/finos/legend-studio/pull/4926) [`2521aa7`](https://github.com/finos/legend-studio/commit/2521aa7c0317ec90078c404362f3ff926e921257) ([@travisstebbins](https://github.com/travisstebbins)) - Handle serializing V1_ConsumerEntitlementResource

## 32.3.36

### Patch Changes

- [#4933](https://github.com/finos/legend-studio/pull/4933) [`9975b4b`](https://github.com/finos/legend-studio/commit/9975b4bf4c518e540780a597b0dd8d263aac0ec6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Ingest content interface and helper to check if packageable Element is data product or Ingest.

## 32.3.35

### Patch Changes

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Update sampleQuery class definition in the dataproduct artifact

- [#4914](https://github.com/finos/legend-studio/pull/4914) [`d69c41d`](https://github.com/finos/legend-studio/commit/d69c41d25d51730b7e987919e74030806e0a0aac) ([@yash0024](https://github.com/yash0024)) - Update V1_ModelAccessPointGroupInfo

## 32.3.34

## 32.3.33

### Patch Changes

- [#4880](https://github.com/finos/legend-studio/pull/4880) [`f10a917`](https://github.com/finos/legend-studio/commit/f10a917b0c87f34b7e02679b27aba67dd5cc99ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable querying on MAPG in data product in legend-studio

- [#4884](https://github.com/finos/legend-studio/pull/4884) [`e279026`](https://github.com/finos/legend-studio/commit/e2790265904cda04e0c6a254e61913b8b006cd2c) ([@yash0024](https://github.com/yash0024)) - Add modelAPG diagram protocol to metamodel conversion

## 32.3.32

### Patch Changes

- [#4870](https://github.com/finos/legend-studio/pull/4870) [`53dc394`](https://github.com/finos/legend-studio/commit/53dc394b673c91aa895f71422744de5a498f236b) ([@codrex](https://github.com/codrex)) - Add DQ validations form

## 32.3.31

### Patch Changes

- [#4861](https://github.com/finos/legend-studio/pull/4861) [`69ad67b`](https://github.com/finos/legend-studio/commit/69ad67b922fb88504afa105767f3acc2f850cd59) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Allow users to edit query description

## 32.3.30

### Patch Changes

- [#4855](https://github.com/finos/legend-studio/pull/4855) [`e6ee632`](https://github.com/finos/legend-studio/commit/e6ee6323bba3caf59c9edff18fa696070e71ca7e) ([@kelly-thai](https://github.com/kelly-thai)) - Update FunctionTest hashCode to include assertions

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DepotEntityWithOrigin for entities being fetched from metadata server

## 32.3.29

### Patch Changes

- [#4830](https://github.com/finos/legend-studio/pull/4830) [`26b3fc5`](https://github.com/finos/legend-studio/commit/26b3fc5c58dfb4695242cdffd029b56d81b1ee2b) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding SQL deserializer

## 32.3.28

### Patch Changes

- [#4819](https://github.com/finos/legend-studio/pull/4819) [`a06ea54`](https://github.com/finos/legend-studio/commit/a06ea541ae348a818785354e85133035cb888034) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: strategic fix for type variables values for precise primitives

## 32.3.27

### Patch Changes

- [#4820](https://github.com/finos/legend-studio/pull/4820) [`23a74e8`](https://github.com/finos/legend-studio/commit/23a74e83216d774addcd48932e8457d042351f3b) ([@yash0024](https://github.com/yash0024)) - Support providing Relation type arguments in studio

## 32.3.26

### Patch Changes

- [#4805](https://github.com/finos/legend-studio/pull/4805) [`bb54137`](https://github.com/finos/legend-studio/commit/bb5413760c983a8388eb4b4071349456f4219f9d) ([@yash0024](https://github.com/yash0024)) - Update DataProduct in pure graph

## 32.3.25

### Patch Changes

- [#4789](https://github.com/finos/legend-studio/pull/4789) [`69dcd5f`](https://github.com/finos/legend-studio/commit/69dcd5f8275feeae57ff81b2313f8dea0a542115) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding title labels for accesspoints

## 32.3.24

### Patch Changes

- [#4770](https://github.com/finos/legend-studio/pull/4770) [`2f1e2f8`](https://github.com/finos/legend-studio/commit/2f1e2f8421bfcebb29293518e4781b78c2b2a6df) ([@yash0024](https://github.com/yash0024)) - Convert DataSpace to DataProduct nativeModelAccess

- [#4779](https://github.com/finos/legend-studio/pull/4779) [`4c27da4`](https://github.com/finos/legend-studio/commit/4c27da4433238e3a8d08c51f607eebdc07b06a97) ([@yash0024](https://github.com/yash0024)) - DataProduct nativeModelAccess roundtrip test

- [#4778](https://github.com/finos/legend-studio/pull/4778) [`8cb8c1c`](https://github.com/finos/legend-studio/commit/8cb8c1c28369163c7fb6b1febbb6856ce98a7fa9) ([@jackp5150](https://github.com/jackp5150)) - Added createdAt field to contract metamodel

- [#4750](https://github.com/finos/legend-studio/pull/4750) [`d4177ed`](https://github.com/finos/legend-studio/commit/d4177ede7df4b062cc5ddcc6a1ef60db2bd24b23) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: improving lakehouse consumer flow

- [#4781](https://github.com/finos/legend-studio/pull/4781) [`60406ba`](https://github.com/finos/legend-studio/commit/60406ba88e4328422c0d28e7ec15b67ef0158630) ([@travisstebbins](https://github.com/travisstebbins)) - Use new user contracts apis for Lakehouse Entitlements and improve Entitlements UX

## 32.3.23

### Patch Changes

- [#4755](https://github.com/finos/legend-studio/pull/4755) [`8336e04`](https://github.com/finos/legend-studio/commit/8336e0483fc0fb8e67e34aae06757f7b3840c31c) ([@yash0024](https://github.com/yash0024)) - DataProduct NativeModelAccess in studio graph

- [#4764](https://github.com/finos/legend-studio/pull/4764) [`f4c4141`](https://github.com/finos/legend-studio/commit/f4c41417235ca750373379ad9dda3d0277737168) ([@jackp5150](https://github.com/jackp5150)) - Determines the furthest contract to show in marketplace

## 32.3.22

### Patch Changes

- [#4741](https://github.com/finos/legend-studio/pull/4741) [`caf4bc6`](https://github.com/finos/legend-studio/commit/caf4bc65a86f9b98cfdadd6973a83124375e0753) ([@travisstebbins](https://github.com/travisstebbins)) - Add ability to invalidate Marketplace lakehouse contract

## 32.3.21

## 32.3.20

### Patch Changes

- [#4730](https://github.com/finos/legend-studio/pull/4730) [`517a732`](https://github.com/finos/legend-studio/commit/517a732a5babd906f178c5ba18bda4129a2d4eae) ([@kelly-thai](https://github.com/kelly-thai)) - Observe Data Product Operational Data Product, update enums to reflect backend compiler

- [#4725](https://github.com/finos/legend-studio/pull/4725) [`c4ff034`](https://github.com/finos/legend-studio/commit/c4ff034e7e0e5ba7fac58403b8401d38a4fa22d5) ([@jackp5150](https://github.com/jackp5150)) - Removed runtime references from modelAPGs to reflect alloy-lakehouse model

## 32.3.19

### Patch Changes

- [#4691](https://github.com/finos/legend-studio/pull/4691) [`590c24d`](https://github.com/finos/legend-studio/commit/590c24d92886138a1a90b144b51d6f09f729e8e1) ([@gs-gunjan](https://github.com/gs-gunjan)) - introduce pure model context combination

- [#4691](https://github.com/finos/legend-studio/pull/4691) [`590c24d`](https://github.com/finos/legend-studio/commit/590c24d92886138a1a90b144b51d6f09f729e8e1) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: adding support for querying sample data

## 32.3.18

### Patch Changes

- [#4670](https://github.com/finos/legend-studio/pull/4670) [`5681691`](https://github.com/finos/legend-studio/commit/5681691e4eb4457f0c2f577083d833c96ea4dda6) ([@travisstebbins](https://github.com/travisstebbins)) - Improve producer contract rendering

- [#4674](https://github.com/finos/legend-studio/pull/4674) [`39abe54`](https://github.com/finos/legend-studio/commit/39abe5448d229945415f6aa49ca8f0f74c2776ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add feedback to dev push panel and log viewing

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Exported V1_ModelAccessPointGroup for diagram viewer

## 32.3.17

### Patch Changes

- [#4641](https://github.com/finos/legend-studio/pull/4641) [`f28c30e`](https://github.com/finos/legend-studio/commit/f28c30e988912cfe5502b55535698b11b6ba9b23) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Dev Mode Push to studio

- [#4638](https://github.com/finos/legend-studio/pull/4638) [`80904a4`](https://github.com/finos/legend-studio/commit/80904a41f08ee55bd1ae802797ad12e342865b4b) ([@kelly-thai](https://github.com/kelly-thai)) - Update operational metadata roundtrip in studio

- [#4637](https://github.com/finos/legend-studio/pull/4637) [`2f99ad0`](https://github.com/finos/legend-studio/commit/2f99ad0660f45e4467f73b899731d0e4f66ee1e7) ([@travisstebbins](https://github.com/travisstebbins)) - Update handling of deserializing V1_DataContractsResponse

## 32.3.16

### Patch Changes

- [#4624](https://github.com/finos/legend-studio/pull/4624) [`8926940`](https://github.com/finos/legend-studio/commit/8926940ce7f86ec907147c57db54315aef4bb738) ([@kelly-thai](https://github.com/kelly-thai)) - Add expertise, coverage regions, update frequency refactor to studio metamodel

## 32.3.15

### Patch Changes

- [#4598](https://github.com/finos/legend-studio/pull/4598) [`a4080ff`](https://github.com/finos/legend-studio/commit/a4080ffd3fd7d1488c910efa0084477cb80502c4) ([@travisstebbins](https://github.com/travisstebbins)) - Add fullPath to V1_EntitlementsDataProductDetails model

## 32.3.14

## 32.3.13

### Patch Changes

- [#4608](https://github.com/finos/legend-studio/pull/4608) [`7fda83e`](https://github.com/finos/legend-studio/commit/7fda83e746d4b76681ee40fee4afec94b82f3425) ([@travisstebbins](https://github.com/travisstebbins)) - Fix Marketplace "My Closed Requests" view

- [#4611](https://github.com/finos/legend-studio/pull/4611) [`5dabccf`](https://github.com/finos/legend-studio/commit/5dabccf9ddbdb87a58d339a07ce3f1764df8ef6b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Data Product Dashboard to studio application extension

## 32.3.12

### Patch Changes

- [#4602](https://github.com/finos/legend-studio/pull/4602) [`8c9e370`](https://github.com/finos/legend-studio/commit/8c9e3702d76fe82a0089b00a81ecac5a78c62c94) ([@travisstebbins](https://github.com/travisstebbins)) - Add contract escalation feature for Marketplace Lakehouse entitlements requests

## 32.3.11

### Patch Changes

- [#4593](https://github.com/finos/legend-studio/pull/4593) [`aaaa81c`](https://github.com/finos/legend-studio/commit/aaaa81c4a5d0ecfcc54f061fa95b9f6f25bef8a5) ([@yash0024](https://github.com/yash0024)) - Add sampleValues to DataProduct

## 32.3.10

### Patch Changes

- [#4590](https://github.com/finos/legend-studio/pull/4590) [`6520522`](https://github.com/finos/legend-studio/commit/652052207031fc696a0da4668672ef5bc9b7acaf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add User Entitlements Env Models

- [#4582](https://github.com/finos/legend-studio/pull/4582) [`6e19be8`](https://github.com/finos/legend-studio/commit/6e19be87755ab88bf8ef79b328890a3d5a517b3c) ([@jackp5150](https://github.com/jackp5150)) - Build temporary matview datasets

## 32.3.9

### Patch Changes

- [#4571](https://github.com/finos/legend-studio/pull/4571) [`7ab2dde`](https://github.com/finos/legend-studio/commit/7ab2dde288b8ca18494e5c819354518e0554ca2c) ([@jackp5150](https://github.com/jackp5150)) - Added serialization for terminals

## 32.3.8

### Patch Changes

- [#4572](https://github.com/finos/legend-studio/pull/4572) [`05b5718`](https://github.com/finos/legend-studio/commit/05b5718588247878906f1f6d0824676737ac11b9) ([@kelly-thai](https://github.com/kelly-thai)) - Add Access Point title and Access Point Group title to studio model

## 32.3.7

### Patch Changes

- [#4557](https://github.com/finos/legend-studio/pull/4557) [`c9a4869`](https://github.com/finos/legend-studio/commit/c9a4869a463a710ca3b26a9a1c3cde9cdf90c408) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Added Function Access Point RTT test

- [#4559](https://github.com/finos/legend-studio/pull/4559) [`cd817bd`](https://github.com/finos/legend-studio/commit/cd817bd5125a9fceb63fa754f4e14ccdd968c47b) ([@mrudula-gs](https://github.com/mrudula-gs)) - Fix views for lakehouse concepts in store

- [#4551](https://github.com/finos/legend-studio/pull/4551) [`69bc7f2`](https://github.com/finos/legend-studio/commit/69bc7f270080b56414da6525aca51b61a2a83cbf) ([@travisstebbins](https://github.com/travisstebbins)) - Use DataProduct artifact to display access point column names/types

- [#4557](https://github.com/finos/legend-studio/pull/4557) [`c9a4869`](https://github.com/finos/legend-studio/commit/c9a4869a463a710ca3b26a9a1c3cde9cdf90c408) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add FunctionAccessPoint to DataProduct Metamodel

- [#4556](https://github.com/finos/legend-studio/pull/4556) [`fee0279`](https://github.com/finos/legend-studio/commit/fee0279f308a4ad9d73d179e02d4605af7f0b3f8) ([@kelly-thai](https://github.com/kelly-thai)) - Add Expertise to Data Product model and form mode

## 32.3.6

### Patch Changes

- [#4542](https://github.com/finos/legend-studio/pull/4542) [`aa1f0af`](https://github.com/finos/legend-studio/commit/aa1f0af757fed3684336dfc02f94bb0f5a75de05) ([@mrudula-gs](https://github.com/mrudula-gs)) - Fix filters for lakehouse concepts in store

- [#4539](https://github.com/finos/legend-studio/pull/4539) [`1b098b7`](https://github.com/finos/legend-studio/commit/1b098b7e9d843aab8e067d366dbd9367210e07d2) ([@yash0024](https://github.com/yash0024)) - Observe RelationElementsData and its fields

- [#4536](https://github.com/finos/legend-studio/pull/4536) [`026decc`](https://github.com/finos/legend-studio/commit/026decc574c492f08728f41346df72c7595c53da) ([@mimi-tam](https://github.com/mimi-tam)) - Add wiring for include dataproduct in studio.

## 32.3.5

### Patch Changes

- [#4522](https://github.com/finos/legend-studio/pull/4522) [`86edd91`](https://github.com/finos/legend-studio/commit/86edd91723b2fa6fe8d1856b68facdb57a0f7830) ([@jackp5150](https://github.com/jackp5150)) - Add FunctionAccessPoint to DataProduct Metamodel

## 32.3.4

### Patch Changes

- [#4515](https://github.com/finos/legend-studio/pull/4515) [`26d6a5d`](https://github.com/finos/legend-studio/commit/26d6a5d44d3d61efca85d107c34f6c2bdb97e6f1) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: retreive data products from lakehouse

## 32.3.3

### Patch Changes

- [#4508](https://github.com/finos/legend-studio/pull/4508) [`5f8511f`](https://github.com/finos/legend-studio/commit/5f8511f9d9ebbaa905c62142e3d91fdf8cac2a81) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle included store specifications in database for included `DataProduct` and `IngestDefinition`

- [#4498](https://github.com/finos/legend-studio/pull/4498) [`ae725b1`](https://github.com/finos/legend-studio/commit/ae725b157e1cc0271837e2c9fff4485bf22abb3b) ([@yash0024](https://github.com/yash0024)) - Bring RelationElementsData to the graph and rename occurences of FunctionStoreTestData to FunctionTestData as in engine

## 32.3.2

### Patch Changes

- [#4485](https://github.com/finos/legend-studio/pull/4485) [`28cc9f3`](https://github.com/finos/legend-studio/commit/28cc9f3261d2934bd017b837947804d96f80bca4) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - query: add description while saving query

## 32.3.1

### Patch Changes

- [#4491](https://github.com/finos/legend-studio/pull/4491) [`472b86e`](https://github.com/finos/legend-studio/commit/472b86ef554750c0e4b70958e485986657a9335f) ([@yash0024](https://github.com/yash0024)) - Bring RelationElementsData to the graph and rename occurences of FunctionStoreTestData to FunctionTestData as in engine

## 32.3.0

### Minor Changes

- [#4424](https://github.com/finos/legend-studio/pull/4424) [`6bd1936`](https://github.com/finos/legend-studio/commit/6bd1936f17d07ff0c09e3e54f350713256b2ce71) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support iceberg querying flow for lakehouse producers
  Description:
  If a lakehouse ingested tabled is iceberg enabled, we allow querying the table via duckdb using iceberg extension
  Initially we fetch all the data for a particular dataset from a catalog and cache the data. Subsequent operations happen on top of the stored cache.

### Patch Changes

- [#4487](https://github.com/finos/legend-studio/pull/4487) [`5f218cc`](https://github.com/finos/legend-studio/commit/5f218ccdbb026912e0e2239b7ecfe2824a12b326) ([@jackp5150](https://github.com/jackp5150)) - Added producer requests to data products

## 32.2.8

### Patch Changes

- [#4469](https://github.com/finos/legend-studio/pull/4469) [`8a8c8c5`](https://github.com/finos/legend-studio/commit/8a8c8c53a3c24fcf682f107fa0044d91dacfd4e8) ([@travisstebbins](https://github.com/travisstebbins)) - Fix handling contracts with undefined eventPayload

## 32.2.7

### Patch Changes

- [#4423](https://github.com/finos/legend-studio/pull/4423) [`115719d`](https://github.com/finos/legend-studio/commit/115719dcd64d1caaa8b81b880873a20511071ea5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add variant to `CORE_PURE_PATH`

## 32.2.6

### Patch Changes

- [#4415](https://github.com/finos/legend-studio/pull/4415) [`11fc2ce`](https://github.com/finos/legend-studio/commit/11fc2ceb85cab2276bc241b130466efd9012400c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `dataProductAccessor`

## 32.2.5

### Patch Changes

- [#4410](https://github.com/finos/legend-studio/pull/4410) [`d47b91d`](https://github.com/finos/legend-studio/commit/d47b91de64f7fd4705135141c6b6f331c423d962) ([@kelly-thai](https://github.com/kelly-thai)) - Support Model Access Point Groups in form mode

## 32.2.4

### Patch Changes

- [#4401](https://github.com/finos/legend-studio/pull/4401) [`9ea40b0`](https://github.com/finos/legend-studio/commit/9ea40b08a23052cd81748343baeb4917892c4d7a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add execOptions to generatePlan and debugExecPlan

## 32.2.3

## 32.2.2

## 32.2.1

### Patch Changes

- [#4382](https://github.com/finos/legend-studio/pull/4382) [`9119058`](https://github.com/finos/legend-studio/commit/91190583a9ac91bbe317d7f12a6f5c301a35941b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - add `meta::pure::metamodel::relation` and `meta::pure::metamodel::variant` as auto import package

- [#4381](https://github.com/finos/legend-studio/pull/4381) [`28d52ac`](https://github.com/finos/legend-studio/commit/28d52ac19610c2373021330224652aea935649ff) ([@kelly-thai](https://github.com/kelly-thai)) - Add type property in Data Products to studio roundtrip

## 32.2.0

### Minor Changes

- [#4378](https://github.com/finos/legend-studio/pull/4378) [`e730da2`](https://github.com/finos/legend-studio/commit/e730da2909e9bdc9129322f16515ec4413d0fa1a) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: initial support for lakehouse consumer

### Patch Changes

- [#4350](https://github.com/finos/legend-studio/pull/4350) [`74ae874`](https://github.com/finos/legend-studio/commit/74ae874018cb9a82e18b14cc8bb6ed17faa1ad16) ([@travisstebbins](https://github.com/travisstebbins)) - Add icon/image components to DataProductEditor

## 32.1.67

### Patch Changes

- [#4363](https://github.com/finos/legend-studio/pull/4363) [`abeb716`](https://github.com/finos/legend-studio/commit/abeb716575eb31f41af0bcf87cc2f76f3ef2a2f6) ([@AFine-gs](https://github.com/AFine-gs)) - add property lineage

## 32.1.66

### Patch Changes

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Add LakehouseDataProduct tests

## 32.1.65

## 32.1.64

### Patch Changes

- [#4341](https://github.com/finos/legend-studio/pull/4341) [`f526aad`](https://github.com/finos/legend-studio/commit/f526aad608422b0485f53d6df598e0790c226d2f) ([@travisstebbins](https://github.com/travisstebbins)) - Added Terminals viewing by id

- [#4347](https://github.com/finos/legend-studio/pull/4347) [`affd894`](https://github.com/finos/legend-studio/commit/affd89410927958b97b5646b83c1c85ea2a77962) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `ModelAccessPointGroup`, `DataProductLink` and `deliveryFrequency` and `coverageRegions` to Data Product Model.

- [#4344](https://github.com/finos/legend-studio/pull/4344) [`2644280`](https://github.com/finos/legend-studio/commit/264428098cf3244f6f42c198468d1e62c92cae92) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance contracts and subscriptions UI/UX

## 32.1.63

### Patch Changes

- [#4339](https://github.com/finos/legend-studio/pull/4339) [`10ede1b`](https://github.com/finos/legend-studio/commit/10ede1b6cad2c353c791f1b2686449529b668feb) ([@kelly-thai](https://github.com/kelly-thai)) - Fix Access Point Group studio roundtrip, include description in transformer

## 32.1.62

### Patch Changes

- [#4332](https://github.com/finos/legend-studio/pull/4332) [`24e7f03`](https://github.com/finos/legend-studio/commit/24e7f03e4536c28b8293ef71e43808d96179fe1d) ([@travisstebbins](https://github.com/travisstebbins)) - Use new lite data contracts API

## 32.1.61

### Patch Changes

- [#4322](https://github.com/finos/legend-studio/pull/4322) [`df6995a`](https://github.com/finos/legend-studio/commit/df6995ae0ef50c0042870e066c445cb60d071111) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Added render artifact button in activator that creates a dialog to display json for the artifact.

- [#4318](https://github.com/finos/legend-studio/pull/4318) [`7fb8eaf`](https://github.com/finos/legend-studio/commit/7fb8eafffc244226762c5e63ed0f4791712a565b) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support ingest definition data cube source

## 32.1.60

### Patch Changes

- [#4316](https://github.com/finos/legend-studio/pull/4316) [`2eea0eb`](https://github.com/finos/legend-studio/commit/2eea0eb4aa9382a4a06f6142367ff75abd0865c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - add variant to system

## 32.1.59

### Patch Changes

- [#4275](https://github.com/finos/legend-studio/pull/4275) [`b7d27c0`](https://github.com/finos/legend-studio/commit/b7d27c0f2bdf022953ce9d9c9f514a4734c7eada) ([@travisstebbins](https://github.com/travisstebbins)) - Fetch Lakehouse DataProducts from new endpoint

## 32.1.58

### Patch Changes

- [#4298](https://github.com/finos/legend-studio/pull/4298) [`336fd73`](https://github.com/finos/legend-studio/commit/336fd732a68727833a575735463387d710135478) ([@gs-rpant1729](https://github.com/gs-rpant1729)) - Support Processing Snapshot milestoning, Semi-structured data on Relation Function class mappings.

## 32.1.57

### Patch Changes

- [#4294](https://github.com/finos/legend-studio/pull/4294) [`a0129e0`](https://github.com/finos/legend-studio/commit/a0129e0b2f4e33a6aeaed4b148c409897c3f7b31) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: fixing relational property graph

- [#4299](https://github.com/finos/legend-studio/pull/4299) [`0638a15`](https://github.com/finos/legend-studio/commit/0638a155062b08fb7070ebf31641de7e3f78f1a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle return type type variables (specific with RelationType).

## 32.1.56

### Patch Changes

- [#4288](https://github.com/finos/legend-studio/pull/4288) [`5d02840`](https://github.com/finos/legend-studio/commit/5d02840b3862f4bd3983cd259605c10c87a8b2d4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix user access endpoint and DataProduct name comparison for contracts

## 32.1.55

## 32.1.54

### Patch Changes

- [#4263](https://github.com/finos/legend-studio/pull/4263) [`3cf0305`](https://github.com/finos/legend-studio/commit/3cf0305d7188c2141e787dc292ce684bb56a608f) ([@AFine-gs](https://github.com/AFine-gs)) - add initial version of lineage viewer

## 32.1.53

### Patch Changes

- [#4258](https://github.com/finos/legend-studio/pull/4258) [`633cb47`](https://github.com/finos/legend-studio/commit/633cb47bcc6f7d879b87d3855e7be7f3dd8b6f5a) ([@travisstebbins](https://github.com/travisstebbins)) - Add new V1_EnrichedUserApprovalStatus enum for getContractUserStatus endpoint

- [#4264](https://github.com/finos/legend-studio/pull/4264) [`c87df2b`](https://github.com/finos/legend-studio/commit/c87df2bc70d35c453fbb1066ae16b983239311e4) ([@kelly-thai](https://github.com/kelly-thai)) - Add reproducible to Data Product model

## 32.1.52

### Patch Changes

- [#4256](https://github.com/finos/legend-studio/pull/4256) [`53add29`](https://github.com/finos/legend-studio/commit/53add295c45ff51258373af42ad11f01a00fc04c) ([@gs-gunjan](https://github.com/gs-gunjan)) - use observer context for relation mapping editor

- [#4255](https://github.com/finos/legend-studio/pull/4255) [`f6c4a71`](https://github.com/finos/legend-studio/commit/f6c4a71a55ed60904efbda7a1e0eef50537604f3) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor data contract class names

- [#4250](https://github.com/finos/legend-studio/pull/4250) [`68e54f3`](https://github.com/finos/legend-studio/commit/68e54f32f0142278db48765c80abc7fa020d56b0) ([@gs-gunjan](https://github.com/gs-gunjan)) - relation function mapping editor

## 32.1.51

### Patch Changes

- [#4246](https://github.com/finos/legend-studio/pull/4246) [`c1b1a98`](https://github.com/finos/legend-studio/commit/c1b1a98d39908d47f5a05d17921e5ed4e3baebe2) ([@yash0024](https://github.com/yash0024)) - Add stereotypes to AccessPointGroup model and add classification to AccessPoint model

## 32.1.50

### Patch Changes

- [#4245](https://github.com/finos/legend-studio/pull/4245) [`2d5d042`](https://github.com/finos/legend-studio/commit/2d5d0429f910b385c4c3217fb939362981617c0b) ([@travisstebbins](https://github.com/travisstebbins)) - Handle Lakehouse proprietary organizational scopes with extensions

## 32.1.49

### Patch Changes

- [#4235](https://github.com/finos/legend-studio/pull/4235) [`2e95657`](https://github.com/finos/legend-studio/commit/2e956570d49b8d577ebc77e4fba9dc08543bdbb3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add trace to EngineError and include in compilation error notification.

- [#4229](https://github.com/finos/legend-studio/pull/4229) [`9ac96d0`](https://github.com/finos/legend-studio/commit/9ac96d0bb4a531d97e4495a32d7a0ed8d1f4672c) ([@yash0024](https://github.com/yash0024)) - Add supportInfo to dataProduct

- [#4230](https://github.com/finos/legend-studio/pull/4230) [`3c87bc2`](https://github.com/finos/legend-studio/commit/3c87bc20dc05c9e5ec5aba4f1db574d2d6773ca0) ([@travisstebbins](https://github.com/travisstebbins)) - Fix V1_IngestEnvironment inheritance and errors when fetching ingest environment details

## 32.1.48

## 32.1.47

### Patch Changes

- [#4217](https://github.com/finos/legend-studio/pull/4217) [`506cf8f`](https://github.com/finos/legend-studio/commit/506cf8f7a9945e6069e67ec206a8404f3379d3f5) ([@vijaylather](https://github.com/vijaylather)) - Modelling changes for SnowflakeM2MUdf Function Activator

## 32.1.46

## 32.1.45

### Patch Changes

- [#4207](https://github.com/finos/legend-studio/pull/4207) [`439db8b`](https://github.com/finos/legend-studio/commit/439db8bb99e63c6c83f8a2738c776cfb1255ad6e) ([@travisstebbins](https://github.com/travisstebbins)) - Use new Lakehouse contract creation endpoint

## 32.1.44

### Patch Changes

- [#4205](https://github.com/finos/legend-studio/pull/4205) [`ca74ba8`](https://github.com/finos/legend-studio/commit/ca74ba8c96a7cb4bf0b47cff520f68db09fd10ba) ([@travisstebbins](https://github.com/travisstebbins)) - Remove V1_LakehouseDiscoveryEnvironmentResponse class

## 32.1.43

### Patch Changes

- [#4196](https://github.com/finos/legend-studio/pull/4196) [`0e087a1`](https://github.com/finos/legend-studio/commit/0e087a1becf4288581554e4ac919327a9fc73fa4) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse data product viewer

- [#4175](https://github.com/finos/legend-studio/pull/4175) [`707dc46`](https://github.com/finos/legend-studio/commit/707dc465a9ac8442fa1ef670dc5e899dbcc6060e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support Mem SQL Function Rountrip

- [#4199](https://github.com/finos/legend-studio/pull/4199) [`485cad3`](https://github.com/finos/legend-studio/commit/485cad3c674ce7ce625a10bc0617c87f82e34743) ([@travisstebbins](https://github.com/travisstebbins)) - Fix deserializing V1_ContractUserEventPayload

- [#4190](https://github.com/finos/legend-studio/pull/4190) [`76079e9`](https://github.com/finos/legend-studio/commit/76079e9fbde064f4c6245d93d2b4b0e776bacbae) ([@janeenyamak1](https://github.com/janeenyamak1)) - Update validation result structure

## 32.1.42

### Patch Changes

- [#4187](https://github.com/finos/legend-studio/pull/4187) [`ce48a8c`](https://github.com/finos/legend-studio/commit/ce48a8c82f5010120ff5fc7cdf5977ac0dba0a90) ([@kelly-thai](https://github.com/kelly-thai)) - Update Unknown Function Activator builder to not include parameter names in functions

- [#4186](https://github.com/finos/legend-studio/pull/4186) [`3bc5403`](https://github.com/finos/legend-studio/commit/3bc5403793b05f515c34cd31a86c2eef5e9145b5) ([@kelly-thai](https://github.com/kelly-thai)) - Update RelationalDatabaseConnection model to support undefined stores

- [#4183](https://github.com/finos/legend-studio/pull/4183) [`3c12967`](https://github.com/finos/legend-studio/commit/3c12967eb02872a01ca7d4977f2488fa355f252e) ([@mrudula-gs](https://github.com/mrudula-gs)) - Add connection to LakehouseRuntime

## 32.1.41

### Patch Changes

- [#4152](https://github.com/finos/legend-studio/pull/4152) [`f52f1a5`](https://github.com/finos/legend-studio/commit/f52f1a5deaac02043d283f724be85debd88b55f4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with refreshing data contract

## 32.1.40

### Patch Changes

- [#4151](https://github.com/finos/legend-studio/pull/4151) [`636eae6`](https://github.com/finos/legend-studio/commit/636eae6dd2dea5bdd7a654febd9529e4e1269aaa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Include `LakehouseRuntime` in compatible runtimes for selection of compatibles runtimes

## 32.1.39

### Patch Changes

- [#4146](https://github.com/finos/legend-studio/pull/4146) [`2e317b1`](https://github.com/finos/legend-studio/commit/2e317b187ffa36f9b969a3e818ed8968913d3506) ([@travisstebbins](https://github.com/travisstebbins)) - Improve subscription snowflake account selector

- [#4142](https://github.com/finos/legend-studio/pull/4142) [`9249c23`](https://github.com/finos/legend-studio/commit/9249c235bf029c3f23469158d3e8c67db078c590) ([@kelly-thai](https://github.com/kelly-thai)) - Update Lakehouse target environment enum

- [#4145](https://github.com/finos/legend-studio/pull/4145) [`886bcfc`](https://github.com/finos/legend-studio/commit/886bcfc6869145edb7077f15c3611314d78a3344) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add LakeRuntime to EngineRuntime

## 32.1.38

### Patch Changes

- [#4136](https://github.com/finos/legend-studio/pull/4136) [`e38a75f`](https://github.com/finos/legend-studio/commit/e38a75f52318a1d20f36b95b2dc0e11dc435fedb) ([@travisstebbins](https://github.com/travisstebbins)) - Add temporary dummy data products to Lakehouse home

## 32.1.37

### Patch Changes

- [#4118](https://github.com/finos/legend-studio/pull/4118) [`eb16c88`](https://github.com/finos/legend-studio/commit/eb16c885808b782ffb397fc7c95a15e6cf1499b2) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse improve subscriptions flow

- [#4120](https://github.com/finos/legend-studio/pull/4120) [`2d74694`](https://github.com/finos/legend-studio/commit/2d74694b8f23a6ec585dc63c9c1208857c19f7a0) ([@kelly-thai](https://github.com/kelly-thai)) - Make Lakehouse Access Points descriptions observable

## 32.1.36

### Patch Changes

- [#4130](https://github.com/finos/legend-studio/pull/4130) [`71bcb9c`](https://github.com/finos/legend-studio/commit/71bcb9cafbcdfe8cc19c5647c66bce7369d393c0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse Home UI/UX Improvements + Sandbox DataProduct viewer

## 32.1.35

## 32.1.34

## 32.1.33

## 32.1.32

### Patch Changes

- [#4103](https://github.com/finos/legend-studio/pull/4103) [`da90ba5`](https://github.com/finos/legend-studio/commit/da90ba5032e0287116f2caceeeefc36ac3a27bda) ([@travisstebbins](https://github.com/travisstebbins)) - Fix contract task deserialization

## 32.1.31

### Patch Changes

- [#4102](https://github.com/finos/legend-studio/pull/4102) [`2f5db54`](https://github.com/finos/legend-studio/commit/2f5db54c7cba38503f0f05d771bb4e1015b300b8) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse pending entitlements contract flow improvements (consumer perspective)

## 32.1.30

### Patch Changes

- [#4098](https://github.com/finos/legend-studio/pull/4098) [`3d3a491`](https://github.com/finos/legend-studio/commit/3d3a4910de9652757b2bb48cda46a6e11ab3d890) ([@travisstebbins](https://github.com/travisstebbins)) - Allow graphOptions in generation apis to give graph current input as text

## 32.1.29

### Patch Changes

- [#4085](https://github.com/finos/legend-studio/pull/4085) [`e76e33b`](https://github.com/finos/legend-studio/commit/e76e33b5d7dccbcb0a93ac2340871f6786e2b42e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add support for new SnowflakeApp property deploymentSchema

- [#4090](https://github.com/finos/legend-studio/pull/4090) [`dc98546`](https://github.com/finos/legend-studio/commit/dc98546fa21764aab8f8db1e61793441da5c704c) ([@travisstebbins](https://github.com/travisstebbins)) - Support mutli application ID in deployment ingestion.
  Show full validation error to users for ingestion deployment.

## 32.1.28

### Patch Changes

- [#4084](https://github.com/finos/legend-studio/pull/4084) [`34835a0`](https://github.com/finos/legend-studio/commit/34835a0b8ea4996554755b385fd3b2efcb957274) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `V1_IngestDefinition` as packagable element but using similar implementation as Unknown element to allow fast iteration on changes from engine side. expose application ID for deployment

## 32.1.27

## 32.1.26

### Patch Changes

- [#4050](https://github.com/finos/legend-studio/pull/4050) [`10b3b7f`](https://github.com/finos/legend-studio/commit/10b3b7f20370bdbf396a26186d8d02dd18bd19e5) ([@travisstebbins](https://github.com/travisstebbins)) - Add Lakehouse subscriptions page

## 32.1.25

### Patch Changes

- [#4041](https://github.com/finos/legend-studio/pull/4041) [`6f6dfe9`](https://github.com/finos/legend-studio/commit/6f6dfe9d1951c53909444a9f7337a058234ca808) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Serilization methods for entitlements + DataProductGeneration

## 32.1.24

### Patch Changes

- [#4026](https://github.com/finos/legend-studio/pull/4026) [`49641bc`](https://github.com/finos/legend-studio/commit/49641bc741f6f11912a88959001bec7990d5094b) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support for Post Deployment Actions in Function Activators

## 32.1.23

### Patch Changes

- [#4032](https://github.com/finos/legend-studio/pull/4032) [`65734e9`](https://github.com/finos/legend-studio/commit/65734e9e8397a00f0ed50a86042d7c024fe36f61) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add entitlements v1 models.

## 32.1.22

### Patch Changes

- [#4025](https://github.com/finos/legend-studio/pull/4025) [`6f389ae`](https://github.com/finos/legend-studio/commit/6f389ae9e10d5a5773ed0ccb8d645cbf3d1a6ae6) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support for tabular functions

## 32.1.21

### Patch Changes

- [#4023](https://github.com/finos/legend-studio/pull/4023) [`d3bfdc8`](https://github.com/finos/legend-studio/commit/d3bfdc854db648198ce5daed6cd510fa4fd53f21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add AccessPointGroup to DataProduct

- [#4021](https://github.com/finos/legend-studio/pull/4021) [`33ff45c`](https://github.com/finos/legend-studio/commit/33ff45c3644c9652d07132ceb24fcd3d6e6ff5ba) ([@kelly-thai](https://github.com/kelly-thai)) - Fixed model schema for Unknown Function Activators

## 32.1.20

## 32.1.19

### Patch Changes

- [#4013](https://github.com/finos/legend-studio/pull/4013) [`b11c369`](https://github.com/finos/legend-studio/commit/b11c3698da37d0af502556365f13aec5c62d4729) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add new data product models

## 32.1.18

### Patch Changes

- [#4001](https://github.com/finos/legend-studio/pull/4001) [`5f76d17`](https://github.com/finos/legend-studio/commit/5f76d17241a7a10831acd06716269e57518e3886) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add queryId to legend query runQuery clientSpan

## 32.1.17

## 32.1.16

### Patch Changes

- [#3980](https://github.com/finos/legend-studio/pull/3980) [`e482faa`](https://github.com/finos/legend-studio/commit/e482faabb5494cb7e024e24e6a60aae2f3cc3d30) ([@travisstebbins](https://github.com/travisstebbins)) - Add V1_observe_ParameterValue function

## 32.1.15

### Patch Changes

- [#3971](https://github.com/finos/legend-studio/pull/3971) [`58b9658`](https://github.com/finos/legend-studio/commit/58b96584c24fc37c6714ad0932af4e9e4b40d6f1) ([@travisstebbins](https://github.com/travisstebbins)) - Add V1_ValueSpecificationObserver and additional exports for V1_BasicValueSpecificationEditor component

## 32.1.14

### Patch Changes

- [#3969](https://github.com/finos/legend-studio/pull/3969) [`3cfacce`](https://github.com/finos/legend-studio/commit/3cfacce6354c0b76fe3a6763bc5ba7729ebe8b94) ([@gs-ssh16](https://github.com/gs-ssh16)) - Add queryGenerationConfigs property to DatabaseConnection

## 32.1.13

### Patch Changes

- [#3961](https://github.com/finos/legend-studio/pull/3961) [`4b07f11`](https://github.com/finos/legend-studio/commit/4b07f11792261875d42f7a53bbb7cce6b97fa2fa) ([@gs-gunjan](https://github.com/gs-gunjan)) - Implementing data cube column configuration for precise types

## 32.1.12

### Patch Changes

- [#3906](https://github.com/finos/legend-studio/pull/3906) [`507fdaa`](https://github.com/finos/legend-studio/commit/507fdaa70eaa32e8eea04aa87403fabab6f58a5e) ([@travisstebbins](https://github.com/travisstebbins)) - Automatically convert TDS to relation protocol in hosted datacube

## 32.1.11

### Patch Changes

- [#3945](https://github.com/finos/legend-studio/pull/3945) [`00eaeaa`](https://github.com/finos/legend-studio/commit/00eaeaa875f1b0e431c75ace6d582284a0ff04c6) ([@travisstebbins](https://github.com/travisstebbins)) - Add ENGINE_TEST_SUPPORT\_\_JSONToGrammar_lambda function

## 32.1.10

### Patch Changes

- [#3939](https://github.com/finos/legend-studio/pull/3939) [`2cef01a`](https://github.com/finos/legend-studio/commit/2cef01a34dd0ec7d76538c92b72cf1a4e436c689) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `taggedValues` and `stereotypes` metamodel properties to Database, Schema, View, Table and Column classes in the relational model. Also remove `INTERNAL__forceReturnEmptyInTest` flag from serialization helpers.

## 32.1.9

## 32.1.8

### Patch Changes

- [#3916](https://github.com/finos/legend-studio/pull/3916) [`f7432e6`](https://github.com/finos/legend-studio/commit/f7432e620874b1253eef783f9ce8c1c6bbcf83cd) ([@travisstebbins](https://github.com/travisstebbins)) - Add basic DataCube UI integration tests

- [#3915](https://github.com/finos/legend-studio/pull/3915) [`99e8b9b`](https://github.com/finos/legend-studio/commit/99e8b9b9f181bc16a21fee19c593660ed0fb7f14) ([@travisstebbins](https://github.com/travisstebbins)) - Add const for let token

- [#3916](https://github.com/finos/legend-studio/pull/3916) [`f7432e6`](https://github.com/finos/legend-studio/commit/f7432e620874b1253eef783f9ce8c1c6bbcf83cd) ([@travisstebbins](https://github.com/travisstebbins)) - Update ServerClientConfig to include queryBaseUrl

## 32.1.7

### Patch Changes

- [#3907](https://github.com/finos/legend-studio/pull/3907) [`59983e2`](https://github.com/finos/legend-studio/commit/59983e2f8065207e82d7329a2879b8c4d5773ffd) ([@kelly-thai](https://github.com/kelly-thai)) - Add User Defined Functions as a supported DataCube Source

## 32.1.6

### Patch Changes

- [#3892](https://github.com/finos/legend-studio/pull/3892) [`db7ebfb`](https://github.com/finos/legend-studio/commit/db7ebfbedeafe49e3761b7c3f00513ab1578506f) ([@travisstebbins](https://github.com/travisstebbins)) - Ensure function2 is handled in ColSpec ValueSpecification

## 32.1.5

## 32.1.4

## 32.1.3

## 32.1.2

## 32.1.1

## 32.1.0

## 32.0.9

### Patch Changes

- [#3848](https://github.com/finos/legend-studio/pull/3848) [`9b009e9`](https://github.com/finos/legend-studio/commit/9b009e93282418ef79f48a760f96079a95eaa3ad) ([@travisstebbins](https://github.com/travisstebbins)) - Additional VSCode dependency exports

## 32.0.8

## 32.0.7

### Patch Changes

- [#3837](https://github.com/finos/legend-studio/pull/3837) [`a851990`](https://github.com/finos/legend-studio/commit/a8519901c85cdd5f6f2200ee6eea0fe5a7ed2a88) ([@gs-rpant1729](https://github.com/gs-rpant1729)) - Support Relation Function class mapping in Studio.

## 32.0.6

## 32.0.5

## 32.0.4

## 32.0.3

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 32.0.2

## 32.0.1

### Patch Changes

- [#3788](https://github.com/finos/legend-studio/pull/3788) [`0cb9701`](https://github.com/finos/legend-studio/commit/0cb97012611d686014fd926c7b182f2adf9283d9) ([@aziemchawdhary-gs](https://github.com/aziemchawdhary-gs)) - Support primtive types as source of Pure mappings

## 32.0.0

### Major Changes

- [#3763](https://github.com/finos/legend-studio/pull/3763) [`b023be4`](https://github.com/finos/legend-studio/commit/b023be430847591362083ff4648ee67334e3367c) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Standardize naming of grammar parser and composer methods in `V1_GraphManagerEngine`.

## 31.10.65

## 31.10.64

### Patch Changes

- [#3742](https://github.com/finos/legend-studio/pull/3742) [`cdd7e5d`](https://github.com/finos/legend-studio/commit/cdd7e5d701989f68f1dcc83b807a391123abaac8) ([@travisstebbins](https://github.com/travisstebbins)) - Export dependencies to support Data Cube in VS Code purebook renderer

- [#3764](https://github.com/finos/legend-studio/pull/3764) [`213b512`](https://github.com/finos/legend-studio/commit/213b512a801c4bf9b5a7666e51f83598f12cf01e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add TabularFunction in metamodel

## 31.10.63

## 31.10.62

### Patch Changes

- [#3753](https://github.com/finos/legend-studio/pull/3753) [`72f70b6`](https://github.com/finos/legend-studio/commit/72f70b62a6e15d96e6f1116ee84ed34eaba82022) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Edit existing data cube query

## 31.10.61

## 31.10.60

### Patch Changes

- [#3727](https://github.com/finos/legend-studio/pull/3727) [`a0d46cb`](https://github.com/finos/legend-studio/commit/a0d46cb4cddd839614a3da4a3e73f4df03c1dac0) ([@travisstebbins](https://github.com/travisstebbins)) - VS Code QueryBuilder Cube integration dependency exports

## 31.10.59

## 31.10.58

### Patch Changes

- [#3716](https://github.com/finos/legend-studio/pull/3716) [`385a9cd`](https://github.com/finos/legend-studio/commit/385a9cd9eff8ed5025db7c6f5579959ed7ce3e46) ([@travisstebbins](https://github.com/travisstebbins)) - VS Code graph build optimizations

- [#3692](https://github.com/finos/legend-studio/pull/3692) [`8b5b907`](https://github.com/finos/legend-studio/commit/8b5b907bc4c717b1e842406035d0f80ed8d92cf5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add engine roundtip tests for building minial graph using dataspace artifacts

## 31.10.57

### Patch Changes

- [#3710](https://github.com/finos/legend-studio/pull/3710) [`58df540`](https://github.com/finos/legend-studio/commit/58df540c31c8293bb3d23de36edf8a56e5d0cc4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add query timeout to database connection

## 31.10.56

## 31.10.55

## 31.10.54

## 31.10.53

## 31.10.52

## 31.10.51

## 31.10.50

## 31.10.49

## 31.10.48

## 31.10.47

## 31.10.46

### Patch Changes

- [#3650](https://github.com/finos/legend-studio/pull/3650) [`982b805`](https://github.com/finos/legend-studio/commit/982b805041184ae14cac565d302b71b440894d56) ([@travisstebbins](https://github.com/travisstebbins)) - Add V1_getFunctionNameWithoutSignature function and additional exports for vscode extension function query builder

## 31.10.45

## 31.10.44

### Patch Changes

- [#3632](https://github.com/finos/legend-studio/pull/3632) [`0162292`](https://github.com/finos/legend-studio/commit/01622924b257112bc950b78df5aaa024b5d7aedf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Send only store element when building model from store.

## 31.10.43

### Patch Changes

- [#3627](https://github.com/finos/legend-studio/pull/3627) [`dee130c`](https://github.com/finos/legend-studio/commit/dee130ce2715ae136ad4e2438ef9a33a02c97b9b) ([@travisstebbins](https://github.com/travisstebbins)) - Additional legend-vscode-extension-dependencies exports

- [#3628](https://github.com/finos/legend-studio/pull/3628) [`3d68ae4`](https://github.com/finos/legend-studio/commit/3d68ae4b2aeeae0ea6a1b19999f1d73e0475cb7d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Update snowflakeapp metamodel

## 31.10.42

### Patch Changes

- [#3619](https://github.com/finos/legend-studio/pull/3619) [`3b4b12f`](https://github.com/finos/legend-studio/commit/3b4b12f9aed41d81aa9f906b7f7bb2f7a371b589) ([@travisstebbins](https://github.com/travisstebbins)) - Handle export data download being handled by external source

## 31.10.41

### Patch Changes

- [#3616](https://github.com/finos/legend-studio/pull/3616) [`c261d6c`](https://github.com/finos/legend-studio/commit/c261d6cda6a3ce4e01c2abb9429e979c1a8516a2) ([@travisstebbins](https://github.com/travisstebbins)) - Additional legend-vscode-extension-dependencies exports

## 31.10.40

### Patch Changes

- [#3612](https://github.com/finos/legend-studio/pull/3612) [`5f661e5`](https://github.com/finos/legend-studio/commit/5f661e5c223d08b3d4c9cec5b550ad1fa93d1c52) ([@kelly-thai](https://github.com/kelly-thai)) - Successfully deployed activators will now receive a pop-up alert that includes the link to the deployed activator.

## 31.10.39

## 31.10.38

### Patch Changes

- [#3598](https://github.com/finos/legend-studio/pull/3598) [`b5b32c7`](https://github.com/finos/legend-studio/commit/b5b32c782dfb59bbe9286e9f8fa5acf6e95f3ffc) ([@kelly-thai](https://github.com/kelly-thai)) - Adding ability to add stereotypes and tagged values to function activators. New tabs have been added to the activator form and changes from text mode will be reflected as well.

## 31.10.37

## 31.10.36

## 31.10.35

### Patch Changes

- [#3553](https://github.com/finos/legend-studio/pull/3553) [`ed4abf7`](https://github.com/finos/legend-studio/commit/ed4abf74e827d9fcefd4a835695c205aa7d96c7d) ([@travisstebbins](https://github.com/travisstebbins)) - Allow plugging in different engine implementations into into V1_PureGraphManager

## 31.10.34

## 31.10.33

## 31.10.32

### Patch Changes

- [#3534](https://github.com/finos/legend-studio/pull/3534) [`22f8e5e`](https://github.com/finos/legend-studio/commit/22f8e5e628b999671f393551cea4a55ae5d7c324) ([@viju4076](https://github.com/viju4076)) - ability to select business or processing date for milestoned class in dq class validation

## 31.10.31

## 31.10.30

### Patch Changes

- [#3499](https://github.com/finos/legend-studio/pull/3499) [`2f4227b`](https://github.com/finos/legend-studio/commit/2f4227ba995fc8245c1c3eeb62ad71cd39821732) ([@travisstebbins](https://github.com/travisstebbins)) - Add QueryBuilder to VS Code extension

## 31.10.29

## 31.10.28

## 31.10.27

## 31.10.26

### Patch Changes

- [#3487](https://github.com/finos/legend-studio/pull/3487) [`ac83e22`](https://github.com/finos/legend-studio/commit/ac83e223b15de8aa285670bc69e4b200fd8499c8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix resolving elements in packages for fixing in dataspace elements render.

## 31.10.25

## 31.10.24

### Patch Changes

- [#3466](https://github.com/finos/legend-studio/pull/3466) [`5aa5219`](https://github.com/finos/legend-studio/commit/5aa5219bae3e49d178573030820ac3de3a4fb7fb) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Update the service and Snowflake app model to incorporate stereotypes and tagged values

## 31.10.23

## 31.10.22

## 31.10.21

## 31.10.20

## 31.10.19

### Patch Changes

- [#3395](https://github.com/finos/legend-studio/pull/3395) [`ecb65ab`](https://github.com/finos/legend-studio/commit/ecb65abf6446eeecef7d5824b59ccec49fb9698a) ([@travisstebbins](https://github.com/travisstebbins)) - Allow passing abortController to runQuery function

## 31.10.18

## 31.10.17

## 31.10.16

### Patch Changes

- [#3371](https://github.com/finos/legend-studio/pull/3371) [`9c343c7`](https://github.com/finos/legend-studio/commit/9c343c780f117a258fa62ee820603941773816a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for snowflake temp table and schema specification in relational connection.

## 31.10.15

## 31.10.14

## 31.10.13

### Patch Changes

- [#3345](https://github.com/finos/legend-studio/pull/3345) [`a9ab9d1`](https://github.com/finos/legend-studio/commit/a9ab9d11cb780b02853f1967393e8b387b33bcca) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support permissionScheme and usageRole in SnowflakeApp

## 31.10.12

## 31.10.11

## 31.10.10

### Patch Changes

- [#3265](https://github.com/finos/legend-studio/pull/3265) [`beb5599`](https://github.com/finos/legend-studio/commit/beb5599ea58831487321c4bcaf08a19ac8f9af75) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add debug option in mapping tests which shows execution plan and debug log + error when generating exec plan.

## 31.10.9

### Patch Changes

- [#3326](https://github.com/finos/legend-studio/pull/3326) [`4fc2e94`](https://github.com/finos/legend-studio/commit/4fc2e94e90947a351b76e220825967922d0bf3a6) ([@viju4076](https://github.com/viju4076)) - dq validation bug fix

## 31.10.8

### Patch Changes

- [#3320](https://github.com/finos/legend-studio/pull/3320) [`4029e17`](https://github.com/finos/legend-studio/commit/4029e17217a01fa011752b5cdecca5b19b3d0488) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - data quality validations module

## 31.10.7

## 31.10.6

## 31.10.5

## 31.10.4

### Patch Changes

- [#3279](https://github.com/finos/legend-studio/pull/3279) [`f314481`](https://github.com/finos/legend-studio/commit/f314481604d7e63c1570294c84a61549eb905c3d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make store in connection metamodel optional.

## 31.10.3

## 31.10.2

## 31.10.1

## 31.10.0

### Minor Changes

- [#3189](https://github.com/finos/legend-studio/pull/3189) [`85fd2ed`](https://github.com/finos/legend-studio/commit/85fd2ed3f03acb1734b770e2924f5e8f82040438) ([@PaulWorkStuff](https://github.com/PaulWorkStuff)) - UnknownElement entity

### Patch Changes

- [#3199](https://github.com/finos/legend-studio/pull/3199) [`803df18`](https://github.com/finos/legend-studio/commit/803df18dd593be772043e34bf7aed5bab4236d12) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - add stereotype in database

## 31.9.16

## 31.9.15

## 31.9.14

### Patch Changes

- [#3115](https://github.com/finos/legend-studio/pull/3115) [`9137ac232`](https://github.com/finos/legend-studio/commit/9137ac2323d676da92261fab49f556698878f8c9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for typed project function (relation feature).

## 31.9.13

## 31.9.12

## 31.9.11

## 31.9.10

### Patch Changes

- [#3068](https://github.com/finos/legend-studio/pull/3068) [`5fc5cbd34`](https://github.com/finos/legend-studio/commit/5fc5cbd34312ddca7ed8cfcbafee95256b3cca37) ([@rafaelbey](https://github.com/rafaelbey)) - add Mapping and PackageableRuntime support for function params

## 31.9.9

## 31.9.8

## 31.9.7

## 31.9.6

## 31.9.5

### Patch Changes

- [#3022](https://github.com/finos/legend-studio/pull/3022) [`88f77a667`](https://github.com/finos/legend-studio/commit/88f77a667e2ad277344af66a95e7adab9b1da07f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle model join by adding `SingleConnectionRuntime` and having DataElementReference point to Dataspace data.

## 31.9.4

### Patch Changes

- [#3017](https://github.com/finos/legend-studio/pull/3017) [`3d1574733`](https://github.com/finos/legend-studio/commit/3d157473363ec3ff9e90216afdce2d1ac556da6c) ([@gayathrir11](https://github.com/gayathrir11)) - Add models for new `ClassInstance` valueSpecification types

## 31.9.3

## 31.9.2

## 31.9.1

## 31.9.0

### Minor Changes

- [#2999](https://github.com/finos/legend-studio/pull/2999) [`58aa24644`](https://github.com/finos/legend-studio/commit/58aa246443117c20e4e5e32cf294cb89063abbce) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Post validate assertion api

## 31.8.7

## 31.8.6

## 31.8.5

## 31.8.4

## 31.8.3

## 31.8.2

## 31.8.1

### Patch Changes

- [#2959](https://github.com/finos/legend-studio/pull/2959) [`75d25e499`](https://github.com/finos/legend-studio/commit/75d25e499a1179ef08e0b20fe89adcab681b723a) ([@PaulWorkStuff](https://github.com/PaulWorkStuff)) - Export INTERNAL\_\_UnknownPackageableElement

## 31.8.0

### Minor Changes

- [#2944](https://github.com/finos/legend-studio/pull/2944) [`a3730a223`](https://github.com/finos/legend-studio/commit/a3730a223fc961dcb3c9fe2054daf5c072c1e49d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add handling of `defaultValues` for class properties.

### Patch Changes

- [#2939](https://github.com/finos/legend-studio/pull/2939) [`2a544332a`](https://github.com/finos/legend-studio/commit/2a544332ac776e61cfcf41e75a62c58f9b00b813) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add ownership to snowflake app

## 31.7.3

## 31.7.2

## 31.7.1

## 31.7.0

### Minor Changes

- [#2923](https://github.com/finos/legend-studio/pull/2923) [`f557af7b1`](https://github.com/finos/legend-studio/commit/f557af7b1ce0bfe879703c0ada0bd038bbec86c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add export data to return `runQuery` as readable stream.

## 31.6.7

## 31.6.6

## 31.6.5

### Patch Changes

- [#2888](https://github.com/finos/legend-studio/pull/2888) [`b95a9fb73`](https://github.com/finos/legend-studio/commit/b95a9fb735a059e7a9c68a69f4d7d49e751414ca) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the issue where Studio fails to process derived properties from parents when building a query

## 31.6.4

### Patch Changes

- [#2881](https://github.com/finos/legend-studio/pull/2881) [`4ae25db2e`](https://github.com/finos/legend-studio/commit/4ae25db2ee616cc1032a0bf39adc9a162e1d19b6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add ability to create sandbox projects

## 31.6.3

### Patch Changes

- [#2874](https://github.com/finos/legend-studio/pull/2874) [`42b9b9561`](https://github.com/finos/legend-studio/commit/42b9b9561f9def674acf8fce10a16830992d08bc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use `csv_transformed` for csv serialization with engine to leverage correct handling of enums and timestamps in results.

- [#2877](https://github.com/finos/legend-studio/pull/2877) [`2aed15179`](https://github.com/finos/legend-studio/commit/2aed151796f60392995be873037850c3d58cd7b1) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add option to generate OpenApi during service registration

## 31.6.2

## 31.6.1

## 31.6.0

### Minor Changes

- [#2832](https://github.com/finos/legend-studio/pull/2832) [`186ffc011`](https://github.com/finos/legend-studio/commit/186ffc011db9877d0f4853561c4a6e1714e42b38) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle unsafe numbers in parsing of execution results.

## 31.5.2

## 31.5.1

### Patch Changes

- [#2800](https://github.com/finos/legend-studio/pull/2800) [`bd598f8d6`](https://github.com/finos/legend-studio/commit/bd598f8d667b287725c9c8e0c3612b2a79f630e6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove runtime store index check + hard non empty string checks on connections to match engine compiler.

## 31.5.0

### Minor Changes

- [#2793](https://github.com/finos/legend-studio/pull/2793) [`056b8a5ad`](https://github.com/finos/legend-studio/commit/056b8a5ad3d1bdc81bb812696eff2717f9bb94e6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for `FunctionTestSuite`

## 31.4.2

## 31.4.1

### Patch Changes

- [#2776](https://github.com/finos/legend-studio/pull/2776) [`4ca8900d7`](https://github.com/finos/legend-studio/commit/4ca8900d71969dcf78a975c433f86a7d3863010f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Runtime with connection stores.

## 31.4.0

### Minor Changes

- [#2760](https://github.com/finos/legend-studio/pull/2760) [`07664090d`](https://github.com/finos/legend-studio/commit/07664090d33239fbab4beb8f0a24d45c9e6d9d08) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix testable collector to predicate of packagable element and fix getting testables from dependencies.

## 31.3.12

## 31.3.11

## 31.3.10

### Patch Changes

- [#2740](https://github.com/finos/legend-studio/pull/2740) [`c1cc6e3fa`](https://github.com/finos/legend-studio/commit/c1cc6e3fa0d84053907581f3aa0cd05be988a224) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - fix the bug where there is a failure in change detection of creating a service with an empty lambda

- [#2741](https://github.com/finos/legend-studio/pull/2741) [`4b135ce78`](https://github.com/finos/legend-studio/commit/4b135ce78ded2325fca6464ac07f35293d234c38) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the default URL value of `JsonModelConnection`

## 31.3.9

## 31.3.8

## 31.3.7

## 31.3.6

## 31.3.5

## 31.3.4

### Patch Changes

- [#2648](https://github.com/finos/legend-studio/pull/2648) [`b27267f04`](https://github.com/finos/legend-studio/commit/b27267f04ec011ffbccc5cb81b17f85f44a61a0b) ([@AFine-gs](https://github.com/AFine-gs)) - Add developer option to set dev protocol version

## 31.3.3

## 31.3.2

## 31.3.1

## 31.3.0

### Minor Changes

- [#2617](https://github.com/finos/legend-studio/pull/2617) [`a2de12f1e`](https://github.com/finos/legend-studio/commit/a2de12f1e8fa16dbf8c708988f5b831b02ccb6fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for getting return types for multiple lambdas with `getLambdasReturnType`.

## 31.2.3

## 31.2.2

## 31.2.1

## 31.2.0

### Minor Changes

- [#2441](https://github.com/finos/legend-studio/pull/2441) [`4ab805204`](https://github.com/finos/legend-studio/commit/4ab8052040e4cab0f2004ba872e5fbbb910c30a9) ([@Paarth002](https://github.com/Paarth002)) - Added relational graph fetch execution nodes

## 31.1.10

## 31.1.9

## 31.1.8

## 31.1.7

## 31.1.6

## 31.1.5

## 31.1.4

### Patch Changes

- [#2497](https://github.com/finos/legend-studio/pull/2497) [`fe3cda274`](https://github.com/finos/legend-studio/commit/fe3cda274192425c45373e96d79351b250bbc769) ([@yash0024](https://github.com/yash0024)) - Added support to fetch valid Database Authentication Flows from the backend, displaying a warning on selecting invalid Database Authentication Flows in Text mode

## 31.1.3

## 31.1.2

## 31.1.1

### Patch Changes

- [#2454](https://github.com/finos/legend-studio/pull/2454) [`04977ac84`](https://github.com/finos/legend-studio/commit/04977ac8438db126db2ad8c259e52a9786272d13) ([@gayathrir11](https://github.com/gayathrir11)) - Fix error message being shown for duplicated elements

## 31.1.0

### Minor Changes

- [#2455](https://github.com/finos/legend-studio/pull/2455) [`05fa748a4`](https://github.com/finos/legend-studio/commit/05fa748a49d0a4dc76a441f14c570b05a2927099) ([@jake-kim1](https://github.com/jake-kim1)) - Support generating models from relational database.

### Patch Changes

- [#2469](https://github.com/finos/legend-studio/pull/2469) [`2503ccb8e`](https://github.com/finos/legend-studio/commit/2503ccb8e55544d1940bb0cab5e52172be89ddd2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Change ordering of usable elements to own, system, dependency except for types/profiles.

## 31.0.4

## 31.0.3

### Patch Changes

- [#2453](https://github.com/finos/legend-studio/pull/2453) [`eda5de1df`](https://github.com/finos/legend-studio/commit/eda5de1dfb302e27deedde0b97bb0c549d13d909) ([@janeenyamak1](https://github.com/janeenyamak1)) - Fix a problem with full-interactive service registration not working in bulk-mode.

## 31.0.2

## 31.0.1

## 31.0.0

### Major Changes

- [#2432](https://github.com/finos/legend-studio/pull/2432) [`e87dea1d2`](https://github.com/finos/legend-studio/commit/e87dea1d2ce3315c58a362420854919d7158057c) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Removed `V1_getExtraExecutionInputCollectors` from PureProtocolProcessorPlugin.

## 30.0.18

## 30.0.17

### Patch Changes

- [#2392](https://github.com/finos/legend-studio/pull/2392) [`6024e4a17`](https://github.com/finos/legend-studio/commit/6024e4a170be9d90132bb0298914ef0b413cbdd2) ([@Paarth002](https://github.com/Paarth002)) - Added Global Implementation Support in Execution Plan

## 30.0.16

## 30.0.15

## 30.0.14

## 30.0.13

## 30.0.12

### Patch Changes

- [#2368](https://github.com/finos/legend-studio/pull/2368) [`ae61fed8f`](https://github.com/finos/legend-studio/commit/ae61fed8f464de83d4e8ee18eb7f39602f7bcd2c) ([@Paarth002](https://github.com/Paarth002)) - Added Allocation Execution Node, Constant Execution Node, Function Parameters Validation Node and Sequence Execution Node.

## 30.0.11

## 30.0.10

### Patch Changes

- [#2323](https://github.com/finos/legend-studio/pull/2323) [`7730ad3ed`](https://github.com/finos/legend-studio/commit/7730ad3ed1fe21f6ae2ef04052ed6f85baada568) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Revamp mapping suites to be driven by query with multiple tests each with its own test data.

- [#2358](https://github.com/finos/legend-studio/pull/2358) [`dc34a3f3e`](https://github.com/finos/legend-studio/commit/dc34a3f3e169ec049b113e2d0bbf70ec84e3a8c4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle non string constant execution result values

## 30.0.9

### Patch Changes

- [#2343](https://github.com/finos/legend-studio/pull/2343) [`8e1be63cd`](https://github.com/finos/legend-studio/commit/8e1be63cd6bc9af1e84a163fecf8638779f6930b) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Remove Binary Datatype from Dropdown

## 30.0.8

## 30.0.7

## 30.0.6

### Patch Changes

- [#2317](https://github.com/finos/legend-studio/pull/2317) [`ba835606f`](https://github.com/finos/legend-studio/commit/ba835606fd6883651b9f4055f79bff884757b3bf) ([@abhishoya-gs](https://github.com/abhishoya-gs)) - Add field enableQueryTags to SnowflakeDatasourceSpec

## 30.0.5

## 30.0.4

## 30.0.3

## 30.0.2

## 30.0.1

## 30.0.0

### Major Changes

- [#2270](https://github.com/finos/legend-studio/pull/2270) [`965e54537`](https://github.com/finos/legend-studio/commit/965e54537dd89549a752a1c218e2ace900e6fa46) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `PureProtocolProcessorPlugin.V1_getExtraExecutionInputCollectors()` and simplified the mechanism where we collect graph data for execution input: now we just send the full graph and do no filtering.

### Minor Changes

- [#2259](https://github.com/finos/legend-studio/pull/2259) [`004bfc084`](https://github.com/finos/legend-studio/commit/004bfc08407def463639550e236396e59182a35f) ([@siaka-Akash](https://github.com/siaka-Akash)) - Added support for `subTypeGraphFetchTree`

### Patch Changes

- [#2274](https://github.com/finos/legend-studio/pull/2274) [`56b1845bb`](https://github.com/finos/legend-studio/commit/56b1845bb7c6116af1642153dffb75e7500bac40) ([@akphi](https://github.com/akphi)) - Add basic support for `implementation` node in execution plan.

## 29.0.5

## 29.0.4

## 29.0.3

### Patch Changes

- [#2242](https://github.com/finos/legend-studio/pull/2242) [`aaa8b3524`](https://github.com/finos/legend-studio/commit/aaa8b35245878684fc8cb0e04fdafc9afe31e21b) ([@horbe](https://github.com/horbe)) - Support additional and unknown mapping includes

- [#2254](https://github.com/finos/legend-studio/pull/2254) [`7f264ade8`](https://github.com/finos/legend-studio/commit/7f264ade89f9ae12ea151ffb9cdcf01f074b18b9) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Add Byte primitive type.

## 29.0.2

## 29.0.1

## 29.0.0

### Major Changes

- [#2226](https://github.com/finos/legend-studio/pull/2226) [`58f3818ad`](https://github.com/finos/legend-studio/commit/58f3818ada62b957ec569652a7aa84583b70c7c6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE**: Renamed `V1_taggedValueSchema` to `V1_taggedValueModelSchema` and `V1_stereotypePtrSchema` to `V1_stereotypePtrModelSchema`.

### Minor Changes

- [#2226](https://github.com/finos/legend-studio/pull/2226) [`58f3818ad`](https://github.com/finos/legend-studio/commit/58f3818ada62b957ec569652a7aa84583b70c7c6) ([@akphi](https://github.com/akphi)) - Unsupported elements, connections, set-implementations, etc. are now supported natively without extensions support, these are treated as unknown (sub) elements in the graph and instantiated with classes like `INTERNAL__UnknownPackageableElement`, `INTERNAL__UnknownConnection`, etc.

## 28.1.8

## 28.1.7

## 28.1.6

## 28.1.5

## 28.1.4

## 28.1.3

## 28.1.2

### Patch Changes

- [#2166](https://github.com/finos/legend-studio/pull/2166) [`becbe1d71`](https://github.com/finos/legend-studio/commit/becbe1d716f7473f9485bfc70a63703ea8e13538) ([@janeenyamak1](https://github.com/janeenyamak1)) - Reverting previous Optional Lineage Feature In Service Registration

## 28.1.1

## 28.1.0

### Minor Changes

- [#2119](https://github.com/finos/legend-studio/pull/2119) [`ca2cf42f1`](https://github.com/finos/legend-studio/commit/ca2cf42f1b09c4db5cf56116606ea2d9754803dc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add graph origin to `DependencyManager` to remove unnecessary graph transformation per engine call.

- [#2149](https://github.com/finos/legend-studio/pull/2149) [`e050727dc`](https://github.com/finos/legend-studio/commit/e050727dc7a2ffb6f1676e780b8b7f72f86038b7) ([@horbe](https://github.com/horbe)) - Add support for `JSON` relational type.

## 28.0.3

## 28.0.2

## 28.0.1

### Patch Changes

- [#2125](https://github.com/finos/legend-studio/pull/2125) [`c487352a8`](https://github.com/finos/legend-studio/commit/c487352a874198ae6a1352b2def151bfeb837bd6) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - fix a bug in generating `V1_StoreEntitlementAnalysisInput`

## 28.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `getExtraPureGrammarParserNames()`, `getExtraPureGrammarKeywords()` and `getExtraPureGrammarElementLabelers()` out of `@finos/legend-graph` and into `@finos/legend-application-studio`'s `DSL_LegendStudioApplicationPlugin_Extension`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved all test utils to a separate export path `@finos/legend-graph/test`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `GraphManagerState` has now been simplified, utilities methods have been moved to `AbstractPureGraphManager`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Duration, time, TDS, serialization config Pure paths and supported functions have now been moved to `@finos/legend-query-builder`.

## 27.0.3

## 27.0.2

## 27.0.1

### Patch Changes

- [#2087](https://github.com/finos/legend-studio/pull/2087) [`d28bf7638`](https://github.com/finos/legend-studio/commit/d28bf763848f90a2154bde36aa14256b755ab783) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add graph origin to `DependencyManager` to remove unnecessary graph transformation per engine call.

## 27.0.0

## 26.0.5

### Patch Changes

- [#2053](https://github.com/finos/legend-studio/pull/2053) [`411b3c3d1`](https://github.com/finos/legend-studio/commit/411b3c3d1eaf8f2c0eee7121cec97638948e9390) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Remove non-null check for target set in case of complex property mapping.

## 26.0.4

## 26.0.3

## 26.0.2

## 26.0.1

## 26.0.0

### Major Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - Renamed `V1_packageableElementPointerDeserializerSchema` to `V1_packageableElementPointerModelSchema` and `V1_multiplicitySchema` to `V1_multiplicityModelSchema`.

### Minor Changes

- [#2062](https://github.com/finos/legend-studio/pull/2062) [`9543da9e5`](https://github.com/finos/legend-studio/commit/9543da9e5bb86e48f99d277243e6423173494ac7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add graph support for ValueSpecification of type `KeyExpression`.

## 25.0.1

## 25.0.0

### Major Changes

- [#2043](https://github.com/finos/legend-studio/pull/2043) [`5d5b8c55d`](https://github.com/finos/legend-studio/commit/5d5b8c55dbda79585df893ce6b0adcebf23ffdb7) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `V1_getExtraFunctionExpressionBuilders()` now returns just a `SimpleFunctionExpression`.

## 24.1.0

### Minor Changes

- [#1996](https://github.com/finos/legend-studio/pull/1996) [`8e16d6f0b`](https://github.com/finos/legend-studio/commit/8e16d6f0b13a5ec8763a821a54eb903d8894a89e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add text support for `ExecutionEnvironment`.

### Patch Changes

- [#1992](https://github.com/finos/legend-studio/pull/1992) [`247dd6c1f`](https://github.com/finos/legend-studio/commit/247dd6c1f8c778fe5d5e30e795b1801762979469) ([@jinanisha](https://github.com/jinanisha)) - Add support for Trino connector

## 24.0.1

## 24.0.0

### Major Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Hide `DSL_ExternalFormat_GraphManagerPreset`, it is now exposed as part of `Core_GraphManagerPreset`

## 23.1.1

## 23.1.0

### Minor Changes

- [#1985](https://github.com/finos/legend-studio/pull/1985) [`9068bebc4`](https://github.com/finos/legend-studio/commit/9068bebc4203f3407e04ef9961a2e4929763a0ed) ([@gs-gunjan](https://github.com/gs-gunjan)) - Renaming mapping test data as per engine

- [#1313](https://github.com/finos/legend-studio/pull/1313) [`53604b117`](https://github.com/finos/legend-studio/commit/53604b1173d4b8b5de430cfcdef82287c9045593) ([@roasher](https://github.com/roasher)) - Added support for Google Cloud Platform Spanner Database

## 23.0.3

### Patch Changes

- [#1963](https://github.com/finos/legend-studio/pull/1963) [`1fbccf052`](https://github.com/finos/legend-studio/commit/1fbccf052b7e2048f54e089ffb3f7848e434a9fe) ([@gayathrir11](https://github.com/gayathrir11)) - Fix calling `compile` api twice for compilation.

## 23.0.2

## 23.0.1

### Patch Changes

- [#1953](https://github.com/finos/legend-studio/pull/1953) [`1a96a29fd`](https://github.com/finos/legend-studio/commit/1a96a29fdf60db8757e85b23f4554b2729e1606b) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug in which the generation of assertion data produces a misleading error message.

## 23.0.0

### Major Changes

- [#1937](https://github.com/finos/legend-studio/pull/1937) [`176371264`](https://github.com/finos/legend-studio/commit/176371264c6b3af8a14cbe4ce6d2d75a50691173) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Change the structure of graph initialization report to include `dependenciesCount` and `generationsCount` on top level.

## 22.3.0

### Minor Changes

- [#1940](https://github.com/finos/legend-studio/pull/1940) [`5febc1969`](https://github.com/finos/legend-studio/commit/5febc19692f6a766cc0b85615b8f98b440ff3d1c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `sdlc` to BasicModel, to provide a `versioned` sdlc pointer for a metamodel graph.
  Leverage sdlc pointer when applicable to send over `V1_PureModelContextPointer` to engine to lessen payload and improve performance by removing unneccesary transformation and serialization of all elemetns.

### Patch Changes

- [#1924](https://github.com/finos/legend-studio/pull/1924) [`106c5f78e`](https://github.com/finos/legend-studio/commit/106c5f78e2ac80f56b9b2eeacf621f97082b425b) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Expose TDS types in type selectors.

## 22.2.8

## 22.2.7

## 22.2.6

## 22.2.5

## 22.2.4

### Patch Changes

- [#1833](https://github.com/finos/legend-studio/pull/1833) [`ef7e8fa6d`](https://github.com/finos/legend-studio/commit/ef7e8fa6d693848ac71a5a2f54db421f9d45fde3) ([@gayathrir11](https://github.com/gayathrir11)) - Add warnings when associations reference system elements. ([#282](https://github.com/finos/legend-studio/issues/282))

## 22.2.3

### Patch Changes

- [#1845](https://github.com/finos/legend-studio/pull/1845) [`f901cd37c`](https://github.com/finos/legend-studio/commit/f901cd37c87c680971c32e3d8721f2cabb6627d9) ([@gayathrir11](https://github.com/gayathrir11)) - Modified `AtomicTestId` to `UniqueTestId`. Removed `TestBatch` model from core.
  Replaced `TestPassed` and `TestFailed` models with `TestExecuted` model.

## 22.2.2

## 22.2.1

## 22.2.0

### Minor Changes

- [#1817](https://github.com/finos/legend-studio/pull/1817) [`cad4352bf`](https://github.com/finos/legend-studio/commit/cad4352bff6e61bcef42503d934632fac98894d0) ([@gs-gunjan](https://github.com/gs-gunjan)) - Renaming test data in mapping test suites

### Patch Changes

- [#1815](https://github.com/finos/legend-studio/pull/1815) [`3a88c08e4`](https://github.com/finos/legend-studio/commit/3a88c08e4dac9267e92ce665f41dd45ab64e7d32) ([@xannem](https://github.com/xannem)) - fix: groupBy attribute for mappings when toggling form mode from text mode

- [#1730](https://github.com/finos/legend-studio/pull/1730) [`0026b7986`](https://github.com/finos/legend-studio/commit/0026b79867b8783fc507618e8a0131c7021b018e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improve query execution test flow.

## 22.1.1

## 22.1.0

### Minor Changes

- [#1693](https://github.com/finos/legend-studio/pull/1693) [`bf2487fbb`](https://github.com/finos/legend-studio/commit/bf2487fbb590bc2c025f746d2393785762b71434) ([@gayathrir11](https://github.com/gayathrir11)) - Remove graph building from text mode ([#966](https://github.com/finos/legend-studio/issues/966)).

## 22.0.2

## 22.0.1

## 22.0.0

### Major Changes

- [#1570](https://github.com/finos/legend-studio/pull/1570) [`324ef980b`](https://github.com/finos/legend-studio/commit/324ef980be7258f28508f14d46cdccde4c303610) ([@gs-gunjan](https://github.com/gs-gunjan)) - Support service queries with optional runtime and mapping.

### Patch Changes

- [#1739](https://github.com/finos/legend-studio/pull/1739) [`e112c2aae`](https://github.com/finos/legend-studio/commit/e112c2aaead92382df4be16d5acc20609fce71a5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add graph support for service postValidation.

## 21.0.0

### Major Changes

- [#1455](https://github.com/finos/legend-studio/pull/1455) [`b9a3a0ea9`](https://github.com/finos/legend-studio/commit/b9a3a0ea9aa7ba09cd58a3b52f5d3238a53544e5) ([@gs-gunjan](https://github.com/gs-gunjan)) - Extending testing framework for mapping

## 20.1.7

## 20.1.6

## 20.1.5

### Patch Changes

- [#1719](https://github.com/finos/legend-studio/pull/1719) [`52c69421f`](https://github.com/finos/legend-studio/commit/52c69421f39e9677da261200ba226bd95a93b8fe) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support env keys selection for each test in multiexec services([#1718](https://github.com/finos/legend-studio/issues/1718)).

- [#1722](https://github.com/finos/legend-studio/pull/1722) [`3fb9f5d31`](https://github.com/finos/legend-studio/commit/3fb9f5d316218fb5a625a19a3ab7734717e23560) ([@akphi](https://github.com/akphi)) - Add support for `OUTER` join type alias.

## 20.1.4

## 20.1.3

## 20.1.2

## 20.1.1

## 20.1.0

### Minor Changes

- [#1677](https://github.com/finos/legend-studio/pull/1677) [`45962dcc8`](https://github.com/finos/legend-studio/commit/45962dcc8dedbc72af1bb9f598e2380d6d1c037c) ([@akphi](https://github.com/akphi)) - Add support for property aggregation (shared, composite).

## 20.0.2

## 20.0.1

## 20.0.0

### Major Changes

- [#1602](https://github.com/finos/legend-studio/pull/1602) [`12a63454`](https://github.com/finos/legend-studio/commit/12a63454e29f8bd9ce22c1f4fe37e1a9a28fb2a7) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Make `ModelStore` a singleton which can be accessed with `ModelStore.INSTANCE`. Remove `ModelStore` getter from `PureModel`.

- [#1602](https://github.com/finos/legend-studio/pull/1602) [`12a63454`](https://github.com/finos/legend-studio/commit/12a63454e29f8bd9ce22c1f4fe37e1a9a28fb2a7) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `TYPICAL_MULTIPLICITY_TYPE` and the method `PureModel.getTypicalMultiplicity()` as typical multiplicities like `[1]`, `[0..*]`, `[1..*]`, etc. are now exposed as static singletons, e.g. `Multiplicity.ONE`, `Multiplicity.ZERO_MANY`, etc.

- [#1602](https://github.com/finos/legend-studio/pull/1602) [`12a63454`](https://github.com/finos/legend-studio/commit/12a63454e29f8bd9ce22c1f4fe37e1a9a28fb2a7) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `multiplicityComparator()` to `areMultiplicitiesEqual()`

### Minor Changes

- [#1602](https://github.com/finos/legend-studio/pull/1602) [`12a63454`](https://github.com/finos/legend-studio/commit/12a63454e29f8bd9ce22c1f4fe37e1a9a28fb2a7) ([@akphi](https://github.com/akphi)) - Since primitive types are so fundamental to the system, we want to make them more convenient for usage by exposing them as singletons, e.g. `PrimitiveType.STRING`, `PrimitiveType.BOOLEAN`, etc.

### Patch Changes

- [#1572](https://github.com/finos/legend-studio/pull/1572) [`cb6451c3`](https://github.com/finos/legend-studio/commit/cb6451c33e0e747ced31b631c6f5e3ba0ac6c53a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Leverage engine to execute queries with parameters ([#1535](https://github.com/finos/legend-studio/issues/1535)).

## 19.2.1

## 19.2.0

### Minor Changes

- [#1540](https://github.com/finos/legend-studio/pull/1540) [`d41811eb`](https://github.com/finos/legend-studio/commit/d41811ebff8177905ad37de45945bb12d8a8926d) ([@xannem](https://github.com/xannem)) - Add a new option to graph builder `strict: boolean`: when this is enabled, for a fair number of problems which engine consider warnings or non-problems right now, the graph builder will throw error. These problems will most likely be considered as errors in the future by engine compilation. As such, we want to have a mode where we can opt in to check for this kind of problems ([#941](https://github.com/finos/legend-studio/issues/941)).

## 19.1.0

### Minor Changes

- [#1339](https://github.com/finos/legend-studio/pull/1339) [`a7b1479b`](https://github.com/finos/legend-studio/commit/a7b1479b615d65af273f3e08aefadf3be24dc1c5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support function overloading ([#1211](https://github.com/finos/legend-studio/issues/1211)).

## 19.0.0

### Major Changes

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `BasicModel.renameOwnElement` now requires passing the `oldPath` in. This helps fix a problem with renaming an element belonging to a package that has just been renamed.

## 18.0.1

### Patch Changes

- [#1560](https://github.com/finos/legend-studio/pull/1560) [`7b7d665d`](https://github.com/finos/legend-studio/commit/7b7d665d258f0a609bf25566585acea7b38ae6e4) ([@akphi](https://github.com/akphi)) - Fix a bug with `PropertyExplicitReference.create()` not working with derived properties coming from associations.

## 18.0.0

### Major Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `AbstractPropertyExpression.func` should now use `PropertyReference` and `FunctionType.returnType` should now use `PackageableElementReference<Type>`.

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `value specification` helpers from `@finos/legend-graph` to `@finos/legend-query-builder`

- [#1553](https://github.com/finos/legend-studio/pull/1553) [`f8e745c1`](https://github.com/finos/legend-studio/commit/f8e745c11fe1708fea0f8f2f90a7d24fe8345ca5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - **BREAKING CHANGE:** Make multiplicity's upper bound and lower bound `readonly`.

### Patch Changes

- [#1555](https://github.com/finos/legend-studio/pull/1555) [`143434a9`](https://github.com/finos/legend-studio/commit/143434a91f3f4be689a59c4085edf91fdf9aee3d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Generate milestoning date properties for milestoned classes.

## 17.0.1

### Patch Changes

- [#1547](https://github.com/finos/legend-studio/pull/1547) [`971a3cf5`](https://github.com/finos/legend-studio/commit/971a3cf52687e1307fabae973e967fb419dad3bc) ([@gayathrir11](https://github.com/gayathrir11)) - Add extension mechanism for `Testable`

- [#1541](https://github.com/finos/legend-studio/pull/1541) [`5d3eebc1`](https://github.com/finos/legend-studio/commit/5d3eebc1e89d87d8cdc161fd3a5adfceab477f5b) ([@PoojaParlapalli](https://github.com/PoojaParlapalli)) - Add support for Flatdata association mapping.

## 17.0.0

### Major Changes

- [#1521](https://github.com/finos/legend-studio/pull/1521) [`e29ca75c`](https://github.com/finos/legend-studio/commit/e29ca75c04e7bce509fd24086998aa4bc95c4ec5) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Renamed `Relational store` plugins and presets to use prefix `STO_Relational` instead of `StoreRelational`

- [#1521](https://github.com/finos/legend-studio/pull/1521) [`e29ca75c`](https://github.com/finos/legend-studio/commit/e29ca75c04e7bce509fd24086998aa4bc95c4ec5) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Rename DSL plugins and presets to use prefix `DSL_` instead of `DSL`

- [#1521](https://github.com/finos/legend-studio/pull/1521) [`e29ca75c`](https://github.com/finos/legend-studio/commit/e29ca75c04e7bce509fd24086998aa4bc95c4ec5) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Renamed `FlataData store` plugins and presets to use the prefix `STO_FlatData` instead of `StoreFlatData`

### Minor Changes

- [#1508](https://github.com/finos/legend-studio/pull/1508) [`10b9bc4e`](https://github.com/finos/legend-studio/commit/10b9bc4e617e1f48dfad7571523394b9103dc7f6) ([@chloeminkyung](https://github.com/chloeminkyung)) - Add `TestBatch` to Testable model and incorporate into GlobalTestRunner.

## 16.0.0

### Major Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Renamed `DSLGenerationSpecification_*` plugin extension to `DSLGeneration_*`

### Minor Changes

- [#1456](https://github.com/finos/legend-studio/pull/1456) [`5b692ece`](https://github.com/finos/legend-studio/commit/5b692ece6844e84c5d7f71df8edfe9a86aaefd55) ([@gayathrir11](https://github.com/gayathrir11)) - Implement `hashing` for `ValueSpecification` metamodels

## 15.0.0

### Major Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `CorePureGraphManagerPlugin` to `Core_PureGraphManagerPlugin`.

### Minor Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - Added enum `meta::pure::functions::date::Month`, class `meta::pure::functions::date::Time`, and class `meta::pure::functions::date::Duration` to core system.

## 14.1.0

## 14.0.6

## 14.0.5

## 14.0.4

## 14.0.3

## 14.0.2

### Patch Changes

- [#1238](https://github.com/finos/legend-studio/pull/1238) [`650f85bd`](https://github.com/finos/legend-studio/commit/650f85bd22010b07d95d46648a5d9e2802e2f5c5) ([@jinanisha](https://github.com/jinanisha)) - Add support for middle Tier Authentication Strategy

* [#1428](https://github.com/finos/legend-studio/pull/1428) [`b1670c85`](https://github.com/finos/legend-studio/commit/b1670c85602e2e76a14e4c5739d0ab4a66c05d0d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where default value of `date` type will throw a cast error for parameter ([#1391](https://github.com/finos/legend-studio/issues/1391))

## 14.0.1

### Patch Changes

- [#1412](https://github.com/finos/legend-studio/pull/1412) [`4fdf8689`](https://github.com/finos/legend-studio/commit/4fdf86893b1cb9a4ab68667ef1aa693fde026b4f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where there is a false-positive change detection for property mapping without `targetId` ([#1406](https://github.com/finos/legend-studio/issues/1406)).

## 14.0.0

### Major Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `HACKY__createGetAllLambda()` to `createGetAllRawLambda()` and `HACKY__createDefaultBlankLambda()` to `createDefaultBasicRawLambda()` which now will also accept an option to control whether or not the dummy variable `x` should be added by default to the generated raw lambda.

## 13.0.2

## 13.0.1

## 13.0.0

### Major Changes

- [#1343](https://github.com/finos/legend-studio/pull/1343) [`c7d8f47e`](https://github.com/finos/legend-studio/commit/c7d8f47ed439ee782c32fd1a85f72ab9c08ab81d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `mapping generation` related logic out of core.

## 12.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `GraphPluginManager` to `GraphManagerPluginManager`

## 11.0.0

### Major Changes

- [#1323](https://github.com/finos/legend-studio/pull/1323) [`dbbbd63b`](https://github.com/finos/legend-studio/commit/dbbbd63b3dda4229e7bf36fb59a0c7b3d525d775) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** We no longer expose `V1_ProtocolToMetaModelConnectionBuilder` and `V1_ProtocolToMetaModelEmbeddedDataBuilder`. Instead, we directly expose the builder helper `V1_buildConnection()` and `V1_buildEmbeddedData()`.

* [#1324](https://github.com/finos/legend-studio/pull/1324) [`a3896c1f`](https://github.com/finos/legend-studio/commit/a3896c1f5969544d7139ceb1648ccd2d6060f2e0) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `SetImplementationReference` for `sourceImplementation` and `targetImplementation` in `PropertyMapping`.

- [#1324](https://github.com/finos/legend-studio/pull/1324) [`a3896c1f`](https://github.com/finos/legend-studio/commit/a3896c1f5969544d7139ceb1648ccd2d6060f2e0) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed all `OptionalReference` to simplify reference system. Removed `OptionalPackageableElementReference`, use `PackageableElementReference | undefined` instead. As a result, `PureInstanceSetImplementation.srcClass`, `PropertyGraphFetchTree.subType`, `Binding.schemaSet` are now adjusted to use `PackageableElementReference` accordingly.

* [#1324](https://github.com/finos/legend-studio/pull/1324) [`a3896c1f`](https://github.com/finos/legend-studio/commit/a3896c1f5969544d7139ceb1648ccd2d6060f2e0) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `OptionalEnumerationMappingReference`, use `EnumerationMappingReference | undefined` instead.

- [#1295](https://github.com/finos/legend-studio/pull/1295) [`8b17cfa3`](https://github.com/finos/legend-studio/commit/8b17cfa3902686d539b819532c75666f80419648) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Reordered parameters for execution-related method in `AbstractPureGraphManager` (before we had: `graph, mapping, query, runtime`, now we have `query, mapping, runtime, graph`) to make this more consistent with other methods.

## 10.1.2

## 10.1.1

## 10.1.0

### Minor Changes

- [#1266](https://github.com/finos/legend-studio/pull/1266) [`7a967b82`](https://github.com/finos/legend-studio/commit/7a967b827c0e201df068c12ccbd0f3e4413bd8e6) ([@akphi](https://github.com/akphi)) - Support extension mechanism for `AbstractPureGraphManager` as the graph manager now hold a list of extensions (`AbstractPureGraphManagerExtension`) each of which must support a compatible protocol version with the graph manager.

## 10.0.0

### Major Changes

- [#1257](https://github.com/finos/legend-studio/pull/1257) [`d8f3991b`](https://github.com/finos/legend-studio/commit/d8f3991b1130355b31f016d2a2f8059c436046c9) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove the required `clientVersion` call from execution-related methods in `AbstractPureGraphManager`, we will always assume `vX_X_X` is the chosen version until we come up with a more generic handling for protocol versions.

* [#1257](https://github.com/finos/legend-studio/pull/1257) [`d8f3991b`](https://github.com/finos/legend-studio/commit/d8f3991b1130355b31f016d2a2f8059c436046c9) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `V1_getExtraExecutionInputGetters()` to `V1_getExtraExecutionInputCollectors()`.

### Minor Changes

- [#1195](https://github.com/finos/legend-studio/pull/1195) [`b429420`](https://github.com/finos/legend-studio/commit/b429420ec1fd56186233505657c40a046428cf2b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support `RelationalCSVData` models and serialization format for `ServiceTest`.

* [#1259](https://github.com/finos/legend-studio/pull/1259) [`91afdec3`](https://github.com/finos/legend-studio/commit/91afdec3def61aeafa05783b8eb5d220503f98ec) ([@rafaelbey](https://github.com/rafaelbey)) - Expose builder utility function `V1_findSchema()` to find a schema on a given database (including `included` databases).

- [#1186](https://github.com/finos/legend-studio/pull/1186) [`cce3d6d4`](https://github.com/finos/legend-studio/commit/cce3d6d4e28bdfec3626eb5775ba3cf45acc343d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Introduced the mapping-analysis API from Engine.

* [#1264](https://github.com/finos/legend-studio/pull/1264) [`e674c59c`](https://github.com/finos/legend-studio/commit/e674c59cc173856392a9abaf7c61475be55b6cd8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `generateVariableExpressionMockValue` to generate mock value for a variable expression.

## 9.0.1

## 9.0.0

### Major Changes

- [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `V1_getExtraSourceInformationKeys` and `AbstractPureGraphManager.pruneSourceInformation` as we have refactored to do this more systematically. If you need to prune source information, you can still use `MetaModalUtils.pruneSourceInformation`, which is now configured to remove all fields with the suffix `sourceInformation`.

  **BREAKING CHANGE:** `AbstractPureGraphManager.elementToEntity` now takes an `option: { pruneSourceInformation?: boolean }` instead of a boolean flag to determine if it should prune the source information.

* [#1236](https://github.com/finos/legend-studio/pull/1236) [`ed3da137`](https://github.com/finos/legend-studio/commit/ed3da13775cb37560dea814fc665bd1ff16c998d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `hashValue` from `PackageableElementReference` and remove `V1_transformElementReference`.

### Minor Changes

- [#893](https://github.com/finos/legend-studio/pull/893) [`24ea81a8`](https://github.com/finos/legend-studio/commit/24ea81a83f97189f3c914d6b7f2561e191ad5e89) ([@gayathrir11](https://github.com/gayathrir11)) - Introduce extension mechanism consistently and exhaustively for class mapping

### Patch Changes

- [#1236](https://github.com/finos/legend-studio/pull/1236) [`ed3da137`](https://github.com/finos/legend-studio/commit/ed3da13775cb37560dea814fc665bd1ff16c998d) ([@akphi](https://github.com/akphi)) - Fix a regression where stubbed `enum-value mappings` are not properly detected ([#1237](https://github.com/finos/legend-studio/issues/1237)).

## 8.0.3

## 8.0.2

## 8.0.1

### Patch Changes

- [#1216](https://github.com/finos/legend-studio/pull/1216) [`16b268f7`](https://github.com/finos/legend-studio/commit/16b268f75ba5b5d0c36223c4e391e5df2ac8220b) ([@gayathrir11](https://github.com/gayathrir11)) - Fix inaccurate change detection for inline mapping ([#1198](https://github.com/finos/legend-studio/issues/1198)).

## 8.0.0

### Major Changes

- [#1190](https://github.com/finos/legend-studio/pull/1190) [`4c076c98`](https://github.com/finos/legend-studio/commit/4c076c985b5efd0da3ec2f141ddc9cd53f0ba8f6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `NodeNext` (`ESM` module resolution strategy for `Typescript`). Read more about this [here](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#esm-nodejs). This transition would be relatively smooth, except that we must use `ESM`-styled import (with extensions) for relative path. For example:

  ```ts
  // before
  import { someFunction } from './Utils';
  // after
  import { someFunction } from './Utils.js';
  ```

* [#960](https://github.com/finos/legend-studio/pull/960) [`6ed0fcbc`](https://github.com/finos/legend-studio/commit/6ed0fcbcc0e7b77c84b8eb8442ef05fbdc7d8695) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `hashLambda` to `hashRawLambda`

### Minor Changes

- [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - Expose getters for elements by type in graph, e.g. `classes`, `enumerations`, `associations`, etc.

### Patch Changes

- [#960](https://github.com/finos/legend-studio/pull/960) [`6ed0fcbc`](https://github.com/finos/legend-studio/commit/6ed0fcbcc0e7b77c84b8eb8442ef05fbdc7d8695) ([@akphi](https://github.com/akphi)) - Adopt new `grammar - JSON` transformation API endpoints.

* [#1185](https://github.com/finos/legend-studio/pull/1185) [`44544fc5`](https://github.com/finos/legend-studio/commit/44544fc5afd12bb95fbdde6fa53567bb5349447e) ([@gayathrir11](https://github.com/gayathrir11)) - Fix populating of `extendsClassMappingId` for class mappings ([#1181](https://github.com/finos/legend-studio/issues/1181)).

- [#870](https://github.com/finos/legend-studio/pull/870) [`8334cdcf`](https://github.com/finos/legend-studio/commit/8334cdcff278964f465435413e2b18578ae20b9e) ([@abhishoya-gs](https://github.com/abhishoya-gs)) - Add GCP Workload Identity Federation Authentication Strategy

## 7.0.0

### Major Changes

- [#1159](https://github.com/finos/legend-studio/pull/1159) [`f6abe87a`](https://github.com/finos/legend-studio/commit/f6abe87a27ec3f2604caf25e38df17344b31ef9f) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move logic out of metamodels, such as `Class.getProperty()`, `Database.getSchema()`, etc. and expose them as helper methods.

* [#1153](https://github.com/finos/legend-studio/pull/1153) [`9e3b9b57`](https://github.com/finos/legend-studio/commit/9e3b9b57ae2589a9627911713126a024d0da82ae) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed extra fields added to the metamodels for navigation or other graph management purposes, such as `owner`, `parent`, `uuid`, etc. to `_OWNER`, `_PARENT`, `_UUID`, etc.; these fields are also made `readonly`.

- [#1159](https://github.com/finos/legend-studio/pull/1159) [`f6abe87a`](https://github.com/finos/legend-studio/commit/f6abe87a27ec3f2604caf25e38df17344b31ef9f) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `Stubable` interface and all stub logic in metamodels, such as `createStub()`, `isStub()`, these methods are now cleaned up and organized in `model creater helpers` which will be exported as utilities from this package.

* [#1153](https://github.com/finos/legend-studio/pull/1153) [`9e3b9b57`](https://github.com/finos/legend-studio/commit/9e3b9b57ae2589a9627911713126a024d0da82ae) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move some `enum`s out of metamodels, such as `SET_IMPLEMENTATION_TYPE`, `BASIC_SET_IMPLEMENTATION_TYPE`, `PACKAGEABLE_ELEMENT_POINTER_TYPE`, `CLASS_PROPERTY_TYPE`, etc.

- [#1153](https://github.com/finos/legend-studio/pull/1153) [`9e3b9b57`](https://github.com/finos/legend-studio/commit/9e3b9b57ae2589a9627911713126a024d0da82ae) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `buildState` from `BasicModel` and `DependencyManager` and moved them to `GraphManagerState` since these states don't belong inherently to the graph but the graph manager. As such, methods like `AbstractPureGraphManager.buildSystem()`, `AbstractPureGraphManager.buildGraph()` etc. now require the build state to as a parameter.

* [#1159](https://github.com/finos/legend-studio/pull/1159) [`f6abe87a`](https://github.com/finos/legend-studio/commit/f6abe87a27ec3f2604caf25e38df17344b31ef9f) ([@akphi](https://github.com/akphi)) - Rename `fullPath` to `path` in `Package`. Where this change really makes a difference is for the root package: previously, `path` was the `name` of the root package element, from now on, `path` will be `empty string`, this makes the handling of root package when constructing element path more consistent.

### Minor Changes

- [#1114](https://github.com/finos/legend-studio/pull/1114) [`5e248794`](https://github.com/finos/legend-studio/commit/5e24879419c4116456d58b67702919bc0577eeb6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Deprecate running service Legacy Tests.
  Add `RelationalData` and `EqualToTDS` to support testing on relational queries.
  Support running testable tests.

### Patch Changes

- [#1165](https://github.com/finos/legend-studio/pull/1165) [`5fcd423b`](https://github.com/finos/legend-studio/commit/5fcd423b28c11713a1e39ced193cdfb80ce42119) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Correctly resolve view filter in database by looking in included databases. ([#1160](https://github.com/finos/legend-studio/issues/1160))

* [#1153](https://github.com/finos/legend-studio/pull/1153) [`9e3b9b57`](https://github.com/finos/legend-studio/commit/9e3b9b57ae2589a9627911713126a024d0da82ae) ([@akphi](https://github.com/akphi)) - Update `LocalMappingPropertyInfo` metamodel to have `localMappingPropertyType: PackageableElementReference<Type>`

- [#1010](https://github.com/finos/legend-studio/pull/1010) [`5d8c7c35`](https://github.com/finos/legend-studio/commit/5d8c7c3554369b5b0eee274422a072b383b7b25b) ([@abhishoya-gs](https://github.com/abhishoya-gs)) - Add Proxy Parameters to BigQueryDataSourceSpecification

## 6.0.1

## 6.0.0

### Major Changes

- [#1113](https://github.com/finos/legend-studio/pull/1113) [`e35042ba`](https://github.com/finos/legend-studio/commit/e35042bacf7999e8a5d9836fa6b31cf89cc66237) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Adopt `ESM` styled exports: i.e. we now make use of `exports` field (and removed `main` field) in `package.json`.

### Minor Changes

- [#1076](https://github.com/finos/legend-studio/pull/1076) [`c6d0c1da`](https://github.com/finos/legend-studio/commit/c6d0c1dae779973e932f18c70cba503ebcc1d3f3) ([@gayathrir11](https://github.com/gayathrir11)) - Add graph support for strategic test models.

* [#891](https://github.com/finos/legend-studio/pull/891) [`8192c5fe`](https://github.com/finos/legend-studio/commit/8192c5fe0066523822266155da2024cb4eac9c37) ([@gayathrir11](https://github.com/gayathrir11)) - Support processing of milestoning properties in `class` and `association`.

### Patch Changes

- [#1101](https://github.com/finos/legend-studio/pull/1101) [`4222615c`](https://github.com/finos/legend-studio/commit/4222615c051466282f6cc937353b74e4f66c052e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix a problem with generating test data by properly including query parameter. Also, we now make use of the `test-data` generation's feature to `anonymize` sensitive data if needed.

* [#1076](https://github.com/finos/legend-studio/pull/1076) [`c6d0c1da`](https://github.com/finos/legend-studio/commit/c6d0c1dae779973e932f18c70cba503ebcc1d3f3) ([@gayathrir11](https://github.com/gayathrir11)) - Deprecate `ServiceTest` in `Service` and rename to `DEPRECATED__ServiceTest`.

## 5.0.0

### Major Changes

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `BasicModel.buildPath()` out as the separate utility `V1_buildFullPath()`.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `BasicModel.getOrCreatePackage()` to `DomainHelper` as an utility.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Rename `RawInstanceValue` to `RawPrimitiveInstanceValue` to more accurately reflect what it is.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `BasicModel.addOwnElement()` and `PureModel.addElement()` will now take the package path for the new element, the creation of the element package chain and setting the element package will be handled here as well, consumer of the function `PureModel.addElement()` will no longer need to manually create the package.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `DependencyManager.allElements` are now renamed to `DependencyManager.allOwnElements` for consistency.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - Renamed graph builder option `TEMPORARY__keepSectionIndex` to `TEMPORARY__preserveSectionIndex` and remove option `TEMPORARY__disableRawLambdaResolver` as this is now controlled by `TEMPORARY__preserveSectionIndex` flag. Also, renamed to `V1_resolvePathsInRawLambda` to `V1_buildRawLambdaWithResolvedPaths`.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `BasicModel.getOwn{X}()` set of methods will now throw if element is not found, the previous behavior now will manifest via `BasicModel.getOwnNullable{x}()` set of methods.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `getOrCreatePackage` logic has been moved from `Package` to `DomainHelper`. This method now will also make use of caching to speed up graph building.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Rename graph manager method prefix `HACKY_` with `HACKY__` to be consistent. Create a new method `HACKY__createDefaultBlankLambda()` to return the raw form of the lambda `x|''` which is used as the default in a lot cases.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `MappingElementLabel` type and `get label(): MappingElementLabel` on all mapping element metamodels.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `getRoot()` out of `PackageableElement` and make it an utility instead.

### Patch Changes

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - Fix a problem with deleting non-empty packages.

* [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - Make `observe_Graph` non-blocking so it doesn't jank the main thread during observation.

- [#1068](https://github.com/finos/legend-studio/pull/1068) [`e8ee77dc`](https://github.com/finos/legend-studio/commit/e8ee77dcde909bdffd31fd65eea2cb8577b9c49d) ([@akphi](https://github.com/akphi)) - When building the graphs, raw lambdas' shortened paths will no-longer be auto-resolved when the graph is immutable (i.e. when building `dependencies`, `generation`, and `system` graphs). This would help improve the overall graph building performance.

## 4.0.3

### Patch Changes

- [#1086](https://github.com/finos/legend-studio/pull/1086) [`fdd8a327`](https://github.com/finos/legend-studio/commit/fdd8a3277f7bb8839587856e48daff23e31d4d34) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the regression where `mobx` fails to observe `EmbeddedRelationalInstanceSetImplementation`.

* [#1082](https://github.com/finos/legend-studio/pull/1082) [`4294e10d`](https://github.com/finos/legend-studio/commit/4294e10d0f0238ad67fa615c7fd955a8cacbae04) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Pure `multi-execution` when registering service in `semi-interactive` mode ([#1059](https://github.com/finos/legend-studio/issues/1059))

## 4.0.2

### Patch Changes

- [#1049](https://github.com/finos/legend-studio/pull/1049) [`5de91968`](https://github.com/finos/legend-studio/commit/5de91968ae3ec1c4d42dc1412e452d000dfc8b3e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Complete `ValueSpecificationObserver`, it will now probably propagate the value specification tree.

## 4.0.1

## 4.0.0

### Major Changes

- [#1054](https://github.com/finos/legend-studio/pull/1054) [`d0f81bc8`](https://github.com/finos/legend-studio/commit/d0f81bc82d56f913f12b720c265d6ca1b0c515af) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** All setters methods are now moved out of metamodels. These are now branded as `graph modifier helpers` and will be put in places where we need to modify them (e.g. in the apps such as `Legend Studio`, `Legend Query`). Also, all `mobx` `makeObservable()` logic inside of metamodels' constructors are now removed. These are now branded as `observer helpers`.

  > As of now, we are putting these in `@finos/legend-graph`, but ideally they should be moved to the app (similar to what we do with the `graph modifier observers`).

## 3.0.0

### Major Changes

- [#1000](https://github.com/finos/legend-studio/pull/1000) [`4f7d04c`](https://github.com/finos/legend-studio/commit/4f7d04c52fc8d52b87251bcf04ec971afe8d3218) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** All graph meta models are no longer observable by default, instead, to activate observability, one would need to call observers specifically.

* [#1000](https://github.com/finos/legend-studio/pull/1000) [`4f7d04c`](https://github.com/finos/legend-studio/commit/4f7d04c52fc8d52b87251bcf04ec971afe8d3218) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved `GraphManagerState.precomputeHashes` to `ChangeDetectionState`.

- [#1000](https://github.com/finos/legend-studio/pull/1000) [`4f7d04c`](https://github.com/finos/legend-studio/commit/4f7d04c52fc8d52b87251bcf04ec971afe8d3218) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `TEMPORARY_skipGraphBuilderPostProcessing` flag. Graph builder nolonger needs post-processing anymore.

## 2.1.3

## 2.1.2

### Patch Changes

- [#1017](https://github.com/finos/legend-studio/pull/1017) [`0dd7cc2e`](https://github.com/finos/legend-studio/commit/0dd7cc2ebf1ee068b394d052003c3442e298ff63) ([@gayathrir11](https://github.com/gayathrir11)) - Fix `Binding` element appearing multiple times in explorer tree.

## 2.1.1

### Patch Changes

- [#980](https://github.com/finos/legend-studio/pull/980) [`f95f5b42`](https://github.com/finos/legend-studio/commit/f95f5b429a017ecdac55f436e974d4f8f53d5f7c) ([@emilia-sokol-gs](https://github.com/emilia-sokol-gs)) - Add extension mechanism for loading models with model loader.

## 2.1.0

### Minor Changes

- [#1004](https://github.com/finos/legend-studio/pull/1004) [`99c19279`](https://github.com/finos/legend-studio/commit/99c19279b19c15fa01cab5cf3389a20c036d62e3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Rework the logic of resolving the generation parent for generated elements

## 2.0.4

## 2.0.3

### Patch Changes

- [#992](https://github.com/finos/legend-studio/pull/992) [`a8693108`](https://github.com/finos/legend-studio/commit/a869310843265cf10a7595a3f53fb5b11ecf64aa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `TEMPORARY_skipGraphBuilderPostProcessing` flag to allow skipping post-processing in graph builder to boost performance.

## 2.0.2

### Patch Changes

- [#991](https://github.com/finos/legend-studio/pull/991) [`0787fcec`](https://github.com/finos/legend-studio/commit/0787fcec7b074342d26d295623fcbcb863ef9dee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Initialize `DependencyManager` when creating light query graphs.

## 2.0.1

### Patch Changes

- [#983](https://github.com/finos/legend-studio/pull/983) [`872c37a8`](https://github.com/finos/legend-studio/commit/872c37a804a47c9a86ec646ad3668728c482aeca) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Build light graphs for several exploration workflows to improve load time for `Legend Query`.

## 2.0.0

### Major Changes

- [#981](https://github.com/finos/legend-studio/pull/981) [`e3efb96f`](https://github.com/finos/legend-studio/commit/e3efb96feb2bcd5e0b9578bafd90a586ad65ed7e) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `GRAPH_MANAGER_LOG_EVENT` to `GRAPH_MANAGER_EVENT` and `V1_ENGINE_LOG_EVENT` to `V1_ENGINE_EVENT` which are meant to be used for more than just logging.

* [#981](https://github.com/finos/legend-studio/pull/981) [`e3efb96f`](https://github.com/finos/legend-studio/commit/e3efb96feb2bcd5e0b9578bafd90a586ad65ed7e) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `AbstractPureGraphManager.pureProtocolToEntities()` to `pureProtocolTextToEntities()`.

### Minor Changes

- [#977](https://github.com/finos/legend-studio/pull/977) [`37490b13`](https://github.com/finos/legend-studio/commit/37490b13d6156ad610bba2799e5621632885163d) ([@akphi](https://github.com/akphi)) - Graph builder methods will now output a report when completed.

## 1.3.0

### Minor Changes

- [#885](https://github.com/finos/legend-studio/pull/885) [`b921da54`](https://github.com/finos/legend-studio/commit/b921da548336581e86ec84d8254f252538c7bb8b) ([@AFine-gs](https://github.com/AFine-gs)) - Add support for `Merge` operation class mapping.

* [#889](https://github.com/finos/legend-studio/pull/889) [`de29c049`](https://github.com/finos/legend-studio/commit/de29c0499dfc11480fb7801cfa180d2131e65c00) ([@gayathrir11](https://github.com/gayathrir11)) - Add support for `SemiStructured` relational type.

- [#931](https://github.com/finos/legend-studio/pull/931) [`9b133f6b`](https://github.com/finos/legend-studio/commit/9b133f6bfaf5f845831f8772180ce6c1cc1a07eb) ([@AFine-gs](https://github.com/AFine-gs)) - Add support for `Redshift` connector

### Patch Changes

- [#973](https://github.com/finos/legend-studio/pull/973) [`93fbe86f`](https://github.com/finos/legend-studio/commit/93fbe86fd07eb92e62044ea94236c45b642caa67) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Optimize graph builder indexing.

* [#971](https://github.com/finos/legend-studio/pull/971) [`1fe4f871`](https://github.com/finos/legend-studio/commit/1fe4f871a80ea1a76354665fff153fcfb2e1d58c) ([@akphi](https://github.com/akphi)) - Run duplication check before adding new element to the graph using `PureModel.addElement()`.

- [#838](https://github.com/finos/legend-studio/pull/838) [`854d8aa5`](https://github.com/finos/legend-studio/commit/854d8aa58ff31f67f698d99a498e0d51bfd668a2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Rename `DSL Serializer` to `DSL External Format` and move it to core.

## 1.2.1

### Patch Changes

- [#923](https://github.com/finos/legend-studio/pull/923) [`966fb26a`](https://github.com/finos/legend-studio/commit/966fb26af90b120272d79389a539099828c74851) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `TDSRow` system classes.

## 1.2.0

### Minor Changes

- [#330](https://github.com/finos/legend-studio/pull/330) [`0b9263c`](https://github.com/finos/legend-studio/commit/0b9263c887753473a217e7b1c4a325dfdc3084aa) ([@aamend](https://github.com/aamend)) - Supporting Delta Lake JDBC connection.

### Patch Changes

- [#888](https://github.com/finos/legend-studio/pull/888) [`aab22647`](https://github.com/finos/legend-studio/commit/aab22647524a4da0fd8cd0c7934c1a4a94a17797) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Added helper to generate function signature in text.

* [#899](https://github.com/finos/legend-studio/pull/899) [`d4f0aec5`](https://github.com/finos/legend-studio/commit/d4f0aec5d536b3ad167ac702cc5c2070c265ed51) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Deprecate and remove `TestDatabase`, and `UserPassword` authentication strategies for relational database connection.

- [#901](https://github.com/finos/legend-studio/pull/901) [`58d25ea1`](https://github.com/finos/legend-studio/commit/58d25ea122ffab5a28b4b36aa93fc0ec44762b46) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Properly list enumeration mappings from dependencies ([#867](https://github.com/finos/legend-studio/issues/867)).

## 1.1.2

### Patch Changes

- [#883](https://github.com/finos/legend-studio/pull/883) [`05e54011`](https://github.com/finos/legend-studio/commit/05e54011d6e4b5e1cc74375e1e73effdd35f695d) ([@akphi](https://github.com/akphi)) - Add a temporary workaround to not fail graph building when there are unresolved class mapping IDs (see [#880](https://github.com/finos/legend-studio/issues/880) for more details).

## 1.1.1

## 1.1.0

### Minor Changes

- [#836](https://github.com/finos/legend-studio/pull/836) [`4e08df9a`](https://github.com/finos/legend-studio/commit/4e08df9ae59e50cd5400d5d9bdcf43f1c7d2b423) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `RawExecutionResult` to support `string` execution results.

## 1.0.6

### Patch Changes

- [#860](https://github.com/finos/legend-studio/pull/860) [`640987ad`](https://github.com/finos/legend-studio/commit/640987adc9938b87208bb5e306a3b0c42c1daa89) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix hashing of self-join of a database view.

## 1.0.5

### Patch Changes

- [#845](https://github.com/finos/legend-studio/pull/845) [`29c12a63`](https://github.com/finos/legend-studio/commit/29c12a637d6d5b4eb08f31e2d79ee4bd2a39977a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Export `V1_SectionIndex`.

## 1.0.4

### Patch Changes

- [#817](https://github.com/finos/legend-studio/pull/817) [`3da897a2`](https://github.com/finos/legend-studio/commit/3da897a2612420aa70b462f660d87645441d9ada) ([@gayathrir11](https://github.com/gayathrir11)) - Exclude class in property pointer during transformation for local property mapping.

* [#822](https://github.com/finos/legend-studio/pull/822) [`333c846d`](https://github.com/finos/legend-studio/commit/333c846df6f8eb7f0d5c5e7c156458b61955fc47) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display properties mapped through inheritance mapping in the explorer tree

## 1.0.3

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#755](https://github.com/finos/legend-studio/pull/755) [`61821cd6`](https://github.com/finos/legend-studio/commit/61821cd62c3b8b1a16124a092038ab963311de17) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Rename `CORE_ELEMENT_PATH` to `CORE_PURE_PATH`.

### Patch Changes

- [#775](https://github.com/finos/legend-studio/pull/775) [`4c81f3a6`](https://github.com/finos/legend-studio/commit/4c81f3a6b12cdfc098763b307284d7ea4a9c85b8) ([@akphi](https://github.com/akphi)) - Fix a typo in class relation, `subClass` and `superClass` become `subclass` and `superclass` respectively.

* [#776](https://github.com/finos/legend-studio/pull/776) [`4558db18`](https://github.com/finos/legend-studio/commit/4558db1805311798ed3ec11b6e37a64f25e0d64f) ([@gayathrir11](https://github.com/gayathrir11)) - Support processing of local properties in relational mappings

- [#786](https://github.com/finos/legend-studio/pull/786) [`b401675a`](https://github.com/finos/legend-studio/commit/b401675add9e7f682f16d8063229326e8e5314a9) ([@gayathrir11](https://github.com/gayathrir11)) - Fix processing of `propertyOwner` for local properties in relational mapping and pure mapping

## 0.4.1

## 0.4.0

### Minor Changes

- [#742](https://github.com/finos/legend-studio/pull/742) [`42ea0ed9`](https://github.com/finos/legend-studio/commit/42ea0ed977608804b41fb8272daeb2130a4f6143) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for `UsernamePasswordAuthenticationStrategy`.

### Patch Changes

- [#680](https://github.com/finos/legend-studio/pull/680) [`69c607e6`](https://github.com/finos/legend-studio/commit/69c607e641beb4827b2a9c17baa6b699c9384d14) ([@gayathrir11](https://github.com/gayathrir11)) - Show warning when detecting duplicated attributes in `profile`, `enumeration`, `class`, `association`

## 0.3.1

## 0.3.0

### Minor Changes

- [#707](https://github.com/finos/legend-studio/pull/707) [`5d9912d9`](https://github.com/finos/legend-studio/commit/5d9912d9a2c883e23d8852325a25fe59ae7597b1) ([@akphi](https://github.com/akphi)) - The abstract plugin now has a default generic `install` method which just registers the plugin to the compatible plugin manager, this saves plugin author some time and code when implementing plugins.

### Patch Changes

- [#710](https://github.com/finos/legend-studio/pull/710) [`9a78d326`](https://github.com/finos/legend-studio/commit/9a78d32649f59ace15c048365211552b7262feef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Detect `generic type` while processing `collection` value specification ([#564](https://github.com/finos/legend-studio/issues/564)).

* [#707](https://github.com/finos/legend-studio/pull/707) [`5d9912d9`](https://github.com/finos/legend-studio/commit/5d9912d9a2c883e23d8852325a25fe59ae7597b1) ([@akphi](https://github.com/akphi)) - Introduce tagging mechanism for `Query`.

- [#712](https://github.com/finos/legend-studio/pull/712) [`02fbbcf8`](https://github.com/finos/legend-studio/commit/02fbbcf810554addbbc47c1d29b11af00a134db7) ([@gayathrir11](https://github.com/gayathrir11)) - Add support for role in `Snowflake` connection

## 0.2.5

### Patch Changes

- [#693](https://github.com/finos/legend-studio/pull/693) [`3ac22989`](https://github.com/finos/legend-studio/commit/3ac22989fa0ddabac9c9178b5370ea271f7ea844) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix processing of `GraphFetchTree` with derived properties ([#428](https://github.com/finos/legend-studio/issues/428),[#689](https://github.com/finos/legend-studio/issues/689)).

## 0.2.4

### Patch Changes

- [#696](https://github.com/finos/legend-studio/pull/696) [`eb58ca71`](https://github.com/finos/legend-studio/commit/eb58ca71eaf8f72a116f6f6fb9060741788d9428) ([@gayathrir11](https://github.com/gayathrir11)) - Fix transformer for `LatestDate`

## 0.2.3

### Patch Changes

- [#681](https://github.com/finos/legend-studio/pull/681) [`c2de2c30`](https://github.com/finos/legend-studio/commit/c2de2c309fa2f10fb32e59516d68e98e50aa7290) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Change the separator of source ID from `_` to `@` to fix problems with error revealing in the form mode ([#510](https://github.com/finos/legend-studio/issues/510)).

## 0.2.2

### Patch Changes

- [#662](https://github.com/finos/legend-studio/pull/662) [`fb8bd11c`](https://github.com/finos/legend-studio/commit/fb8bd11cb958b2d92e6f68e22db974569832bccf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Properly process enumeration mappings in includes mapping ([#658](https://github.com/finos/legend-studio/issues/658)).

* [#652](https://github.com/finos/legend-studio/pull/652) [`4772cab1`](https://github.com/finos/legend-studio/commit/4772cab17dff94c33a8973c6847be2474248e4ff) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Properly resolve property mappings for `Inline` and `Otherwise` set implementations ([#650](https://github.com/finos/legend-studio/issues/650)).

- [#641](https://github.com/finos/legend-studio/pull/641) [`dd778d23`](https://github.com/finos/legend-studio/commit/dd778d23efa056e5034bdb80f89bcd9cb370b3e7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the building of `PropertyReference` in `XStorePropertyMapping` by defining its owner reference to be the association in the `XStore` mapping and the input to be the defined user input ([#524](https://github.com/finos/legend-studio/issues/524)).

## 0.2.1

## 0.2.0

### Minor Changes

- [#580](https://github.com/finos/legend-studio/pull/580) [`7318c222`](https://github.com/finos/legend-studio/commit/7318c2223d5653be18f00a489aa00b3143a600fe) ([@gayathrir11](https://github.com/gayathrir11)) - Add extension mechanism for `class mapping`

* [#584](https://github.com/finos/legend-studio/pull/584) [`b32e834b`](https://github.com/finos/legend-studio/commit/b32e834ba037658de53632403c79aa0f0f651971) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Fixed a typo in `GraphPluginManager`, `registerPureGraphPlugins()` is now renamed to `registerPureGraphPlugin()`.

### Patch Changes

- [#580](https://github.com/finos/legend-studio/pull/580) [`7318c222`](https://github.com/finos/legend-studio/commit/7318c2223d5653be18f00a489aa00b3143a600fe) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Pass Plugins as a parameter for `V1_getExtraElementProtocolSerializers` and `V1_getExtraElementProtocolDeserializers`

* [#591](https://github.com/finos/legend-studio/pull/591) [`d20ae51a`](https://github.com/finos/legend-studio/commit/d20ae51afc12dda90217abe38a2fb91e1c499443) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display the full error stack trace for the execution error to improve the debugging experience.

- [#580](https://github.com/finos/legend-studio/pull/580) [`7318c222`](https://github.com/finos/legend-studio/commit/7318c2223d5653be18f00a489aa00b3143a600fe) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Removal of old `Service store` specification

## 0.1.4

### Patch Changes

- [#569](https://github.com/finos/legend-studio/pull/569) [`67a95bd0`](https://github.com/finos/legend-studio/commit/67a95bd0dadd00b486c2f7884e7d9a10cb91b03c) ([@akphi](https://github.com/akphi)) - Improve extension mechanism for connection.

## 0.1.3

### Patch Changes

- [#565](https://github.com/finos/legend-studio/pull/565) [`52396c8f`](https://github.com/finos/legend-studio/commit/52396c8fd9eec484350d4a3e25b88778a61fe083) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Include all elements and service in service full interactive registration.

* [#562](https://github.com/finos/legend-studio/pull/562) [`8c19f46f`](https://github.com/finos/legend-studio/commit/8c19f46f87ed4178c7c27af8e09b3e65cfe3b898) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support snowflake connection `proxy`.

- [#561](https://github.com/finos/legend-studio/pull/561) [`c04d38d5`](https://github.com/finos/legend-studio/commit/c04d38d56b650e5edb8ec57f8f123fe1ba4fb24e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix serialization issue with `otherwise` embedded mapping.

## 0.1.2

### Patch Changes

- [#553](https://github.com/finos/legend-studio/pull/553) [`cf1f2c07`](https://github.com/finos/legend-studio/commit/cf1f2c07934cf7c243802df381e0ead7fb9fe38f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix a problem with hash computation and serialization of `inline` relational property mapping

## 0.1.1

## 0.1.0

### Minor Changes

- [#505](https://github.com/finos/legend-studio/pull/505) [`3bc4421f`](https://github.com/finos/legend-studio/commit/3bc4421f0b320a84f78d514a9d0aa5b58cb9f805) ([@gayathrir11](https://github.com/gayathrir11)) - Add extension mechanism for processing connections.

## 0.0.6

### Patch Changes

- [#512](https://github.com/finos/legend-studio/pull/512) [`f22a375a`](https://github.com/finos/legend-studio/commit/f22a375ae14770fe3e62b2ec405fbfe728f0d0e3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Align metamodel of `ExecutionResult` to pure. Build function to extract the `ExecutionResult` based on result type.

* [#506](https://github.com/finos/legend-studio/pull/506) [`4fd0d256`](https://github.com/finos/legend-studio/commit/4fd0d2560ef245d97f1d86a4a6ed227a9c3d2cbe) ([@akphi](https://github.com/akphi)) - Add support for `tagged values` and `stereotypes` in `DataSpace`.

## 0.0.5

## 0.0.4

### Patch Changes

- [#444](https://github.com/finos/legend-studio/pull/444) [`9c6c7386`](https://github.com/finos/legend-studio/commit/9c6c7386bb5c884fdf0077a1dcba6b46dfa840ce) ([@akphi](https://github.com/akphi)) - Move `DSL Diagram` logic to a new separate extension package `@finos/legend-extension-dsl-diagram`.

* [#444](https://github.com/finos/legend-studio/pull/444) [`9c6c7386`](https://github.com/finos/legend-studio/commit/9c6c7386bb5c884fdf0077a1dcba6b46dfa840ce) ([@akphi](https://github.com/akphi)) - Created a new type of plugin `PureGraphPlugin` that only concerns procedures happening inside the graph (i.e. `PureModel`), such as initializing graph extension or cleaning up dead references, etc. Move `getExtraPureGraphExtensionClasses()` from `PureGraphManagerPlugin` to `PureGraphPlugin`.

- [#445](https://github.com/finos/legend-studio/pull/445) [`93ceb015`](https://github.com/finos/legend-studio/commit/93ceb015feda1ca975b2132bf576d36bc7ee5cc8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use `object` for execution activities inside execution result.

* [#444](https://github.com/finos/legend-studio/pull/444) [`9c6c7386`](https://github.com/finos/legend-studio/commit/9c6c7386bb5c884fdf0077a1dcba6b46dfa840ce) ([@akphi](https://github.com/akphi)) - Fix a problem with `PackageableElementImplicitReference` where even the value is modified by users, its value for serialization does not change, hence effectively negating user's modification (see [#449](https://github.com/finos/legend-studio/issues/449) for more details).

- [#443](https://github.com/finos/legend-studio/pull/443) [`c408f16`](https://github.com/finos/legend-studio/commit/c408f16dc60474ef6c28e5e4484053b4928c2afc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Account for cycles and duplication when resolving all child set implementations and `leaf` set implementations of an `operation set implementation`. Also, since we don't try to _understand_ how each operation works, we will disregard the operation type in this resolution.

* [#450](https://github.com/finos/legend-studio/pull/450) [`b9ae7134`](https://github.com/finos/legend-studio/commit/b9ae71342ed6162c9892ad62790c1471c9d085be) ([@akphi](https://github.com/akphi)) - Since we do not keep the `section index`, we will cause paths inside of the `transform` of `relational property mappings` to be off since we keep the `transform` as raw `relational operation element`. As such, we now mitigate this by always resolving to full paths in this `transform` ([#424](https://github.com/finos/legend-studio/issues/424))

## 0.0.3

### Patch Changes

- [#436](https://github.com/finos/legend-studio/pull/436) [`356eda33`](https://github.com/finos/legend-studio/commit/356eda33c4efd9345ea48ae2e81dda4ad0029a09) ([@akphi](https://github.com/akphi)) - Move `getExtraPureGrammarElementLabelers()` from `StudioPlugin` to `PureGraphManagerPlugin`.

## 0.0.2

### Patch Changes

- [#434](https://github.com/finos/legend-studio/pull/434) [`03b6a3d3`](https://github.com/finos/legend-studio/commit/03b6a3d375965b4dbc850dbaf695dc5400c9ffb2) ([@akphi](https://github.com/akphi)) - Allow configuring a separate base URL for query APIs in engine client via the settings `engine: { queryUrl?: <string> }`

## 0.0.1

### Patch Changes

- [#427](https://github.com/finos/legend-studio/pull/427) [`23b59b89`](https://github.com/finos/legend-studio/commit/23b59b8962c5049d1605bcb262c16cd3c012a1dd) ([@akphi](https://github.com/akphi)) - Expose `GraphManagerState` context provider and hook `useGraphManagerState()`.

- [#427](https://github.com/finos/legend-studio/pull/427) [`23b59b89`](https://github.com/finos/legend-studio/commit/23b59b8962c5049d1605bcb262c16cd3c012a1dd) ([@akphi](https://github.com/akphi)) - Move `getExtraPureGrammarParserNames`, `getExtraPureGrammarKeywords`, and `getExtraExposedSystemElementPath` to `PureGraphManagerPlugin`.
