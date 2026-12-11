# @finos/legend-query-builder

## 4.19.37

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 4.19.36

## 4.19.35

## 4.19.34

## 4.19.33

## 4.19.32

## 4.19.31

### Patch Changes

- [#5939](https://github.com/finos/legend-studio/pull/5939) [`daa420d`](https://github.com/finos/legend-studio/commit/daa420d0b8d6f0e3423dcee4e914b25a8e3d28de) ([@kelly-thai](https://github.com/kelly-thai)) - Support the Data DNS watermark, `forDataDNSWatermark()`, in query builder: choose it in the query options next to the standard watermark, give it an environment (`PROD` or `QA`), a registry URI, a date and an optional milestone, and it round-trips with the query. The date is the business date parameter of the query, which the watermark follows, unless you enter a date of your own.

## 4.19.30

## 4.19.29

## 4.19.28

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`fd34d59`](https://github.com/finos/legend-studio/commit/fd34d59aefb2cee08de985f0dc8ed16ce60dff6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Say what a query reads of an ingest data set other than its rows, e.g. `EOD_POSITIONS (batch metadata)` for `#I{…|metadata}#`. In Studio's ingest definition Overview, a view's Reads and a data set's Read by say so. In the query builder, the source's label in the explorer and in the Dataset picked say so, and its path ends with the qualifier, e.g. `…EOD_POSITIONS|metadata`. legend-graph's ingest data set references keep the qualifier, and `getIngestAccessorQualifierLabel` and `getIngestDatasetReadLabel` word it.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`caa7ca0`](https://github.com/finos/legend-studio/commit/caa7ca0fe8d65650c49c64ad57d4b2ae502cb9d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Definition tab of an ingest definition opens on an Overview, with an Overview | Pure switch. On top, the definition's own section: its name, its doc and the settings every data set follows unless it sets its own (owner, read mode, write mode, data set group, compute), the rest one click away. Below, its materialized views and data sets: a list down the left, each view with its number of steps and each data set with its number of columns, and the picked one on the right. A view shows the classification of its data, its own Edit in Cube and Lineage, then its Flow, drawn read-only by Legend Cube's definition flow, which loads the first time it shows (a view Cube can't draw says why and shows its own Pure), or its Metadata: its key, the data sets it reads, how it is written and stored. A data set shows its Schema, its columns read-only in View SQL's table with their descriptions, then, muted, those its write mode adds, or its Metadata: its key and governance, the views that read it, how it is written, stored and read, a setting it takes from the definition saying so. The names a view reads and the views that read a data set link to each other. While the Overview shows, the header keeps View SQL and Create MatView; Pure is the whole definition's Pure, under the header as it was. A definition without views opens on the Overview too, without loading Cube. Everything the tab shows is read from the definition's specification (`IngestDefinitionEditorState.specification`), rebuilt when its content changes; a definition whose content can't be read shows only its Pure, and says so. Once the documentation registry has entries for them, a help icon beside Overview | Pure opens the Legend Studio guide's page on ingest definitions (`dsl-ingest.concept.element.ingest-definition`), and one in Legend Cube's header, while it builds or edits a materialized view, its section on building a view (`dsl-ingest.concept.element.materialized-view`). The lineage dialog names the view whose lineage it shows. `describeDefinitionFlowRefusal` is exported, for hosts of the flow to say why Cube can't draw a definition.

  legend-graph: `getIngestWriteModeColumns` gives the columns a write mode of an ingest definition's specification adds, in the order the engine returns them (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, then `LAKE_FROM`, `LAKE_THRU`), and `V1_getMilestoningColumnsForWriteMode` gives them in that order too, so an ingest data set's relation type, e.g. in the query builder and Data Cube, lists them in it; `getIngestDatasetWriteMode` gives a data set's write mode, its own else its definition's. `graphManager.getIngestDatasetsReadByRawLambda` gives the ingest data sets a lambda reads, `#I{definition.dataSet}#`, with no engine call. `getRelationColumnTypeLabel` gives a relation column's type with its parameters, e.g. `Varchar(32)`, which the query builder's relation explorer and View SQL's schema now use.

## 4.19.27

## 4.19.26

## 4.19.25

## 4.19.24

### Patch Changes

- [#5815](https://github.com/finos/legend-studio/pull/5815) [`f08c331`](https://github.com/finos/legend-studio/commit/f08c33113f6c2842ff7b0d6ce81fb0c1437a7e4f) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fixed the `is in list of` / `is not in list of` filter operators incorrectly rejecting a compatible multi-valued parameter (e.g. an `Integer[*]` parameter parsed from PURE text) dragged or bound onto a property of the same primitive family, which caused the binding to silently reset to a default value. Also tightened `isTypeCompatibleForAssignment`'s date-family check so a date/time value is no longer treated as compatible with a non-date property.

## 4.19.23

### Patch Changes

- [#5756](https://github.com/finos/legend-studio/pull/5756) [`bd6317c`](https://github.com/finos/legend-studio/commit/bd6317ceaff851051a1ae19b0fcb0ab5493de8db) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix code editors turning dark in the light theme after the SQL Playground opens: the playground now follows the application theme, and every code editor uses the same light theme, since a Monaco theme applies to every editor on the page.

- [#5764](https://github.com/finos/legend-studio/pull/5764) [`34655a8`](https://github.com/finos/legend-studio/commit/34655a8233e8a2f5dadf1935c7aea4e1008731d3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - `QueryBuilderWorkflowState` gains three options, each on by default, for a workflow that embeds the query builder for a part of a query, as Legend Cube's data space source does: `showHeaderMenus` (the Advanced and Help menus), `showProjectionAggregation` (a column's aggregate operator) and `showQueryOptions` (sort, distinct, limit and dates).

## 4.19.22

## 4.19.21

## 4.19.20

## 4.19.19

### Patch Changes

- [#5648](https://github.com/finos/legend-studio/pull/5648) [`c2c0cbb`](https://github.com/finos/legend-studio/commit/c2c0cbb58edb6b50112888255db9df04d552af89) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix relational store accessors (`#>{db.schema.TABLE}#`) built from a lambda. A table name that exists in several schemas now comes from the schema in the path, instead of the first schema that has it, which also rewrote the query to that schema on save. `#>{db.TABLE}#` now means the default schema, as in the engine, instead of the first table of the database, and is saved as written: `RelationalStoreAccessor` gains `hasExplicitSchema`. A quoted table name containing a dot, which the grammar splits into several path parts, is joined back. A path with no table, or with more than three parts, is now an error instead of resolving to some other table.

## 4.19.18

## 4.19.17

## 4.19.16

### Patch Changes

- [#5590](https://github.com/finos/legend-studio/pull/5590) [`622a065`](https://github.com/finos/legend-studio/commit/622a0658b06d069630773e976dc5caa477c80b88) ([@yash0024](https://github.com/yash0024)) - Show both modelled access point groups and lakehouse access points when a data product has both. Remove native model access from the data product query builder.

- [#5588](https://github.com/finos/legend-studio/pull/5588) [`2f1ad2c`](https://github.com/finos/legend-studio/commit/2f1ad2c75f3bbe89c65cfcbdad380b1699946c12) ([@nikhitabokaria](https://github.com/nikhitabokaria)) - Add support for `LakehouseSingleStoreRuntime` and recognize it as a lakehouse runtime everywhere it matters:

  - Introduce `LakehouseSingleStoreRuntime` (SingleStore, `environment` only) alongside the existing `LakehouseRuntime` (Snowflake, `environment` + `warehouse`, or a `connection`), sharing a new `LakehouseBaseRuntime`/`V1_LakehouseBaseRuntime` base that carries only `environment` -- matching the backend engine's own `LakehouseBaseRuntime` class hierarchy. `warehouse` and `connectionPointer` remain exclusive to `LakehouseRuntime`.
  - Add V1 transformation, builder and serialization support for the new type in `legend-graph`, including a fix to `V1_serializeRuntime`/`V1_deserializeRuntime`'s dispatch order (Lakehouse subtypes must be checked before the generic `V1_EngineRuntime` check, since `V1_LakehouseRuntime` extends it and would otherwise be misclassified).
  - Broaden lakehouse-runtime recognition that's generic to _any_ Lakehouse runtime (mapping-compatibility exemption, change-detection/hashing, compatible-runtime filtering in `legend-query-builder`/`legend-extension-dsl-data-space`, info-modal guards) to `instanceof LakehouseBaseRuntime`, while keeping narrow `instanceof LakehouseRuntime` checks only where behavior genuinely differs (the warehouse field, the connection picker, the type-selector UI, and runtime labels).
  - Split the Studio runtime editor (state + component) into a shared `LakehouseBaseRuntimeEditorState`/`LakehouseBaseRuntimeEditor` plus `LakehouseSingleStoreRuntimeEditorState`/`LakehouseSingleStoreRuntimeEditor` (environment field only) and `LakehouseRuntimeEditorState`/`LakehouseRuntimeEditor` (adds the type toggle, warehouse field and connection picker), and extend new-element creation, `FunctionTestableState` and change-detection to recognize the new type.
  - Extend `LakehouseRuntimeConfigModal` to support editing a `LakehouseSingleStoreRuntime` (environment only, no warehouse field), while preserving the user's previously-persisted Snowflake warehouse preference when applying an env-only change on a single-store runtime, since the persisted user-data blob is fully overwritten rather than merged.
  - Guard against `useAuth()` returning `undefined` (e.g. when rendered outside an `AuthProvider`) before accessing `auth.user?.access_token` in the lakehouse runtime editor, to avoid a runtime crash.
  - Add import-resolution roundtrip tests for `LakehouseRuntime` and `LakehouseSingleStoreRuntime`, and fix the `createModelSchema` field order for both (`environment`/`warehouse` were declared after `mappings`), which violated the ASCII-alphabetical field-ordering convention expected for backend Jackson/GSON compatibility.

- [#5595](https://github.com/finos/legend-studio/pull/5595) [`7486ddf`](https://github.com/finos/legend-studio/commit/7486ddfc5771ea99fd5d9eb6bfb7c3e098b974e8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name relational accessor columns the way the engine does: a quoted column such as `"first name"` is now `first name` in the accessor's relation type, so `$r.'first name'` builds in the query builder instead of failing with "Can't find property first name in relation".

## 4.19.15

## 4.19.14

### Patch Changes

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cover the previously uninstrumented Advanced and Help menu clicks in the query builder header with telemetry. Every new event carries the shared query telemetry envelope — source info spread flat at the top level plus the resolved execution context under `state` — so dashboards can slice these actions by entry point (data space / data product / mapping / service / …) alongside every other query event.

  New `@finos/legend-query-builder` events:

  - Advanced: `query-builder.panel-parameter.toggle`, `query-builder.panel-constant.toggle`, `query-builder.panel-filter.toggle`, `query-builder.panel-window.toggle`, `query-builder.panel-post-filter.toggle`, `query-builder.calendar.toggle`, `query-builder.typed-tds.toggle`, `query-builder.check-entitlements.launch`, `query-builder.edit-pure.launch`, `query-builder.show-pure.launch`, `query-builder.show-protocol.launch`, `query-builder.compile-query.launch`, `query-builder.show-query-diff.launch`.
  - Help: `query-builder.open-documentation.launch`, `query-builder.open-faq.launch`, `query-builder.open-support-tickets.launch`, `query-builder.virtual-assistant.toggle`.

  New `@finos/legend-application-query` events (Help items injected by Legend Query): `query-editor.about-query-info.launch`, `query-editor.query-version-history.launch`, `query-editor.about-legend-query.launch`, `query-editor.about-data-space.launch`, `query-editor.about-data-product.launch`, `query-editor.about-ingest.launch`.

  `*.toggle` payloads include an `enabled` field carrying the post-toggle state so a single event stream covers both opens and closes. Confirmation-gated toggles (Enable Calendar, Enable Typed TDS) fire on confirm rather than on click.

  `QueryBuilderTelemetryContext` is now exported from `@finos/legend-query-builder` so host applications can type their own menu-action payloads against the same envelope.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make query builder unsupported-lambda fallback observable via telemetry.

  - Fire `query-builder.unsupported-query.launch` on `TelemetryService` when the query lambda can't be built into the form-mode builder and the user falls through to the raw-lambda / unsupported-query editor. The event carries the shared query telemetry envelope (source info flat + `state` nested) plus the standard error dimensions (`errorMessage`, `errorMessageTruncated?`, `errorName`, `httpStatus?`), so the fallback is countable per entry point / GAV rather than only visible in developer logs. The full untruncated stack is still written to `logService.error` alongside.
  - Add `isQuerySupported: boolean` to `QueryBuilderQueryInfo`. It rides on every event that already carries `queryInfo` (`query-builder.run-query.launch` / `.success` / `.failure` / `.cancelled`, export, plan, debug-plan), so executions from the unsupported editor are attributable without joining against the fallback event.
  - Fix a typo in the event name: the enum value moves from `query-builder.unsupported-query.lanuch` to `query-builder.unsupported-query.launch`. This string was previously only used as a `logService.error` `eventType` (never emitted to `TelemetryService`), so no live telemetry dashboards depended on the misspelling.

## 4.19.13

### Patch Changes

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show a dedicated access view when a query against a data product fails with an entitlement error, naming the data product and access point group and linking out to Marketplace to request access, instead of the generic "Check Entitlements" flow which cannot report on data product entitlements. Warehouse errors are classified separately: for data products they show the warehouse the query ran against and link to the `snowflake.active-warehouse-issue.faq` documentation entry when one is registered, otherwise the default error view is used.

- [#5529](https://github.com/finos/legend-studio/pull/5529) [`89b38b3`](https://github.com/finos/legend-studio/commit/89b38b30164220434f38ec57dd3e200ec9cb24cf) ([@yash0024](https://github.com/yash0024)) - Unset mapping and set selected runtime for DataProduct Access Point query

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Share the detection of entitlement/authorization execution errors between Legend Query and Legend DataCube via `isExecutionPermissionDeniedError`, fix the check that prevented capitalized error patterns from ever matching, and recognize more Snowflake privilege and warehouse access errors.

- [#5525](https://github.com/finos/legend-studio/pull/5525) [`bd8848b`](https://github.com/finos/legend-studio/commit/bd8848b11cbafc853f068f5ca8509ec4660a6c21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Disable unsupported export actions for Data Product and Ingest queries, and allow export actions to provide context-specific disabled messages in the query results menu.

- [#5533](https://github.com/finos/legend-studio/pull/5533) [`54c0783`](https://github.com/finos/legend-studio/commit/54c07832f0f2bed27454dd94c6c2940fcbba1942) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add authoring telemetry for the query builder — twelve `*.change` events covering everything a user can do to a query.

  All of them carry the shared envelope described in the query-execution changeset (source info flat, resolved execution context under `state`), plus a **`change`** object holding what the user actually did. `change` is nested rather than flattened because it would otherwise collide: `change.sourceType` on a projection event (`explorer-property`) is unrelated to the top-level `sourceType` from the source info (`data-product`).

  New events:

  - `query-builder.execution-context.change` — fires when the user changes the source class, mapping, or runtime from the query builder sidebar. `change` carries a `subtype` discriminator (`class` / `mapping` / `runtime`).
  - `query-builder.projection.change` — fires when the user adds, removes, moves, or clears TDS projection columns (including derivations). `change` carries an `action` (`add` / `remove` / `move` / `clear` / `add-derivation`), a `sourceType` for adds (`explorer-property` / `explorer-relation` / `function` / `filter-condition` / `derivation`), and a `columnCount` (the resulting column count, except for `clear` where it is the number of columns removed).
  - `query-builder.aggregation.change` — fires when the user changes the aggregation operator for a projection column via its context menu. `change` carries `action: 'operator-change'` and the selected `operatorName`.
  - `query-builder.window.change` — fires when the user adds, edits, or removes an OLAP/window column (via the editor modal, per-column controls, drag-and-drop add, or context menu). `change` carries an `action` (`add` / `edit` / `remove`) and the resulting `columnCount`. DnD reorders are intentionally not emitted to avoid per-hover noise.
  - `query-builder.graph-fetch.change` — fires when the user modifies the graph-fetch tree (drag-drop add into the main tree, per-node remove in the main and external-format trees, the "Check graph fetch" toggle, and the "Proceed" confirmation of a serialization type switch). `change` carries an `action` (`add` / `remove` / `check-toggle` / `serialization-change`), the resulting `nodeCount`, and an optional `serializationType` (`PURE` / `EXTERNAL_FORMAT`).
  - `query-builder.parameter.change` — fires when the user adds, edits, or removes a query parameter. `change` carries an `action` (`add` / `edit` / `remove`) and the resulting `parameterCount`.
  - `query-builder.constant.change` — fires when the user adds, edits, or removes a query constant. `change` carries an `action` (`add` / `edit` / `remove`) and the resulting `constantCount`.
  - `query-builder.result-modifier.change` — fires when the user applies changes from the result modifier modal. `change` carries `limitSet`, `distinctOn`, `sortColumnCount` and `sliceSet`.
  - `query-builder.watermark.change` — fires from the result modifier apply handler when the watermark value actually changed. `change` carries an `enabled` boolean.
  - `query-builder.milestoning.change` — fires from the result modifier apply handler when the milestoning configuration actually changed. `change` carries a `subtype` discriminator (`business-date` / `processing-date` / `all-versions` / `all-versions-in-range`).
  - `query-builder.filter.change` — fires when the user removes a filter node via the context menu, or toggles a group node's operation (AND↔OR). `change` carries an `action` (`remove` / `group-operation-change`) and an optional `groupOperation` (`and` / `or`) for group-operation changes. DnD reparenting/reordering of condition nodes is intentionally not emitted to avoid per-hover noise.
  - `query-builder.post-filter.change` — same shape as `query-builder.filter.change`, but for the post-filter tree.

  Events are emitted from UI callsites only (sidebar, TDS panel, TDS window panel, graph-fetch panel, parameters panel, constants panel, result modifier modal, filter panel, post-filter panel), so query load / deserialization does not produce telemetry noise.

- [#5533](https://github.com/finos/legend-studio/pull/5533) [`54c0783`](https://github.com/finos/legend-studio/commit/54c07832f0f2bed27454dd94c6c2940fcbba1942) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `query-builder.opened` — the canonical "a query builder is loaded" event — plus `QUERY_BUILDER_OPENED_FROM` and `QueryBuilderState.logOpened(openedFrom, extra?)`.

  Until now each host reported query builder loads through its own route-specific event, so counting opens meant a `UNION` of differently shaped events that each covered only part of the population. This event is emitted by the host once the builder is loaded, carries the shared telemetry envelope (source info spread flat, resolved execution context under `state`), and adds `openedFrom` naming the surface that opened it.

  `openedFrom` names the surface only — what is being queried is already carried by `sourceType` and its target field, and `queryId` already marks a saved query, so there is deliberately no `query.creator.data-space`-style cross product. It is carried on this event alone: `TelemetryServicePlugin.setup()` already stamps every payload with `appName` and `appSessionId`, so repeating the surface on high-frequency events like `run-query.*` would duplicate data that is already reachable.

  `logOpened()` is called by the host rather than emitted from the constructor, so `state` reflects a resolved execution context rather than a half-built one, and derived states such as `INTERNAL__toBasicQueryBuilderState()` — built on every data preview — do not emit spurious opens.

  Only Legend Query emits this today; Legend Studio's entry points are not yet wired up, so `studio.*` values do not exist yet and Studio-originated query builders report no open event.

- [#5533](https://github.com/finos/legend-studio/pull/5533) [`54c0783`](https://github.com/finos/legend-studio/commit/54c07832f0f2bed27454dd94c6c2940fcbba1942) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enrich query-execution telemetry with timing and authoring-state shape.

  - The `query-builder.run-query.success` and `query-builder.run-query.failure` payloads now include an `executionDurationMs` field (wall-clock milliseconds from the start of `runQuery` to the resolution/failure of the promise).
  - `report.timings` on `run-query.success` is now broken into named phases instead of reporting only a `total`:
    - `query-builder.run-query.prepare` — building the execution lambda and parameter values
    - `graph-manager.v1.engine-operation.graph.collect-input.success` — serializing the engine request
    - `graph-manager.v1.engine-operation.server-call.success` — **the engine execution itself**
    - `query-builder.run-query.process-result` — materializing the result into the grid
      The two engine laps were already being measured inside `V1_PureGraphManager` and discarded, because `QueryBuilderResultState` never passed the optional `report` argument to `graphManager.runQuery`; it now does.
  - `run-query.failure` carries the same `timings`, collected up to the point of failure. Which laps are _missing_ is the signal: no `...server-call.success` means the query never reached the engine, so the failure is pre-flight rather than in-flight.
  - Because the `StopWatch` now starts at the top of `runQuery` rather than just before the engine call, `timings.total` and the execution duration shown in the results panel both widened to include the prepare phase. The old figure is recoverable as `total - prepare`.
  - `run-query.launch` and `run-query.cancelled` now carry the shared context envelope, so launches and cancellations can be sliced by entry point and execution context (and a launch -> success funnel is computable per data product). Previously they carried neither.
  - All four `run-query.*` events (`launch` / `success` / `failure` / `cancelled`) now include a `queryInfo` payload summarizing the current authoring state:
    - `fetchStructureType` (`TABULAR_DATA_STRUCTURE` / `GRAPH_FETCH`)
    - `isTypedFetchStructure` (TDS only): `true` when all projection columns are relation-based (typed relation function family), `false` for classic property-driven TDS
    - `parameterCount`, `constantCount`
    - `hasFilter`, `filterNodeCount`
    - `watermarkEnabled`
    - `milestoningKind` (`get-all` / `all-versions` / `all-versions-in-range` / `none`)
    - When `fetchStructureType` is TDS: `projectionColumnCount`, `windowColumnCount`, `aggregationColumnCount`, `postFilterNodeCount`, `hasLimit`, `hasDistinct`, `sortColumnCount`, `hasSlice`

  `queryInfo` is exposed on `QueryBuilderState` as `getQueryInfo(): QueryBuilderQueryInfo` and only carries shape/counts — no user values, no element identifiers.

  **Payload shape (breaking for the execution events).** Class/mapping/runtime context moves out of the flat top level and into a nested `state` key. The entry point (`sourceInfo` — `sourceType`, project GAV, `dataSpace` / `dataProduct` / `service` / …) stays spread flat where it is. Previously `getStateInfo()` merged the two, which made "arrived on mapping X" indistinguishable from "currently querying mapping X" and returned nothing at all unless class, mapping _and_ runtime had all resolved — discarding the source info along with them. Affects `run-query.success`, `export-query-data.success`, `generate-plan.success`, `debug-plan.success`, `embedded-data-cube.success` and `mapping-model-coverage-analysis.success`.

  Dashboards slicing by `groupId` / `artifactId` / `versionId` / `dataProduct` / `dataSpace` are unaffected. Dashboards reading `class` / `mapping` / `runtime` must move to `state.class` / `state.mapping` / `state.runtime`.

  `QueryBuilderState` gains `getExecutionContextInfo()` and `safeGetTelemetryContext()` for this; `getStateInfo()` is deprecated for telemetry use but retained.

  `state` also reports `isInlineRuntime: true` for queries running against an inline (engineered) runtime. Those have no element path, so `runtime` is absent — previously that population was indistinguishable from "no runtime selected yet", and in fact emitted no context at all.

  **`run-query.failure` additionally carries `executionTraceId`** when the error is an `ExecutionError` that has one — the single most useful field for following a failed execution into backend traces. The four failure payloads (`run-query`, `generate-plan`, `debug-plan`, `export-query-data`) are now built by one `QueryBuilderResultState.buildFailureTelemetryData()` helper so they share a set of dimensions with each other and with the creator-failure events (`errorMessage`, `errorName`, `httpStatus`).

  Two unrelated bugs fixed in the export path while instrumenting it: a failed download left `exportState` stuck `IN_PROGRESS` because the `.catch` branch never called `fail()`, and a synchronous export failure ended up marked SUCCEEDED because the outer catch called `complete()` after `fail()` (`complete()` defaults to `hasSucceeded = true`).

  `errorMessage` on all four failure events is now capped at 2000 characters, with `errorMessageTruncated: true` present on the payload when it was clipped. The full message continues to go to the log service.

- [#5533](https://github.com/finos/legend-studio/pull/5533) [`54c0783`](https://github.com/finos/legend-studio/commit/54c07832f0f2bed27454dd94c6c2940fcbba1942) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Close the gaps in saved-query lifecycle telemetry: report deletes, and report failures for every action.

  Previously create, update and rename each reported only a success, and **delete reported nothing at all** — despite the `onQueryDeleted` hook already existing and being wired at three call sites to prune the recently-viewed list. Every failure path logged to the log service and stopped, so save-failure rate — arguably the most important number for a save action — was not measurable.

  New events:

  - `query-editor.delete-query.success`
  - `query-editor.create-query.failure`
  - `query-editor.update-query.failure`
  - `query-editor.rename-query.failure`
  - `query-editor.delete-query.failure`

  Failure payloads carry the same `query` identity as their success counterpart plus `errorMessage` (capped at 2000 characters, with `errorMessageTruncated: true` when clipped), `errorName` and, for network errors, `httpStatus` — matching the query-execution and creator failure events so failure rates are computed on consistent dimensions.

  `create-query.failure` has a **different payload** from the other three: it carries `queryName` and no `query` block at all. The server assigns the id and a failed create never got that far, so there is no query to identify — reporting the chosen name keeps "never persisted" distinguishable from a real value, instead of a placeholder id that would group as one in a warehouse. Update, rename and delete act on a query that already exists, so their `query.id` is required; the split is what stops those three from accidentally omitting it.

  `QueryLoaderState` gains `onQueryRenameFailed` and `onQueryDeleteFailed` hooks mirroring the existing success callbacks, and resolves the deleted query from the loaded list before deleting so `onQueryDeleted` can pass more than a bare id — afterwards the list is refreshed and the entry is gone.

  The emit itself now lives in one shared `buildQueryLoaderLifecycleTelemetryHandlers()` helper rather than being repeated at each host that builds a query loader; the rename emit had been triplicated across `QueryEditorStore`, `EditExistingQuerySetupStore` and `QueryProductionizerSetupStore`.

  These events deliberately carry **no source info**. They fire from the query picker, where a user may rename or delete one query while editing another, so attaching the loaded query builder's source info would silently attribute the row to the wrong query. Create and update, which act on the query currently loaded, are unaffected by this and keep their existing extra telemetry metadata.

  Note `query-editor.rename.query.success` keeps its existing (inconsistently dotted) name — it is already released. The new failure counterpart uses the regular `rename-query.failure` form.

- [#5526](https://github.com/finos/legend-studio/pull/5526) [`c5b2f2c`](https://github.com/finos/legend-studio/commit/c5b2f2c780780f7eec7c6c860004c40dde2a94e8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Prevent milestoning value overwriting and accept only values that are able to be derived from the outer-most scope of the query

## 4.19.12

## 4.19.11

## 4.19.10

### Patch Changes

- [#5499](https://github.com/finos/legend-studio/pull/5499) [`b97a7c0`](https://github.com/finos/legend-studio/commit/b97a7c0d55a5811408b7d51711d621a3316bc16f) ([@jackp5150](https://github.com/jackp5150)) - Add render and functionality support for embedded ExecutionContextState and swapping between embedded and external states

## 4.19.9

### Patch Changes

- [#5491](https://github.com/finos/legend-studio/pull/5491) [`a8c5a84`](https://github.com/finos/legend-studio/commit/a8c5a84db7cf61a1d584ddde55c19f8751911e29) ([@jackp5150](https://github.com/jackp5150)) - Adjust UI to reflect accessing mappings through a Data Product instead of a concrete mapping. Add fallbacks to protect against NPEs.

## 4.19.8

## 4.19.7

## 4.19.6

## 4.19.5

### Patch Changes

- [#5453](https://github.com/finos/legend-studio/pull/5453) [`6eb07be`](https://github.com/finos/legend-studio/commit/6eb07bee43dd02a56c617c2d6d58a18a1577b47b) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Introduce the Legend AI agent chat panel to the Legend Query : the bundled Legend Query application picks up the `legendAI.agentURL` configuration, the query editor header exposes a Legend AI agent chat toggle gated by that configuration, and the query builder replaces the previous Legend AI query chat with the new agent chat panel, Agent chat telemetry is moved into a dedicated `LegendQueryAgentChatTelemetryHelper`, and a plugin extension is added so extra metadata (e.g. agent chat trace id) can be attached to query run launch/success/failure/cancel telemetry.

## 4.19.4

## 4.19.3

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Make `CuratedTemplateQuery.executionContextKey` optional to support Data Products with no default execution context.

## 4.19.2

## 4.19.1

### Patch Changes

- [#5430](https://github.com/finos/legend-studio/pull/5430) [`5393092`](https://github.com/finos/legend-studio/commit/5393092df434e7937498c9c9ef59db3cb11b88fd) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed "Can't filter column" error when using Filter By/Filter Out on window function and relation-type projection columns in the query result grid.

## 4.19.0

### Minor Changes

- [#5409](https://github.com/finos/legend-studio/pull/5409) [`2f7fb59`](https://github.com/finos/legend-studio/commit/2f7fb59993fc1eb11383fe9a2fef6f05bf2d4a9d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `IngestionDefinitionArtifactViewer` for viewing generated ingest definition artifacts (mat view explorer, schema grid, SQL sub-tabs for view function / barrier / select, JSON view, fullscreen toggle). Wire a "View SQL" action into the Ingest Definition editor that generates and caches the artifact by hash. Extend `tryToFormatSql` with an optional `language` parameter (defaults to `mysql`) so the viewer can format Snowflake SQL.

### Patch Changes

- [#5406](https://github.com/finos/legend-studio/pull/5406) [`28497ab`](https://github.com/finos/legend-studio/commit/28497ab69c55bafb2790b14139e2539e94b25aeb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Data Product query builder for Lakehouse access points:

  - `initWithDataProduct` now wires the accessor as the source element for Lakehouse execution contexts even when the graph has no compatible `LakehouseRuntime`, so the relation explorer loads instead of falling back to the class explorer.
  - Always render the runtime selector in the Data Product setup panel. When no compatible runtime is available, it renders disabled with a red border and a "No compatible runtimes available" placeholder.
  - Show the enclosing access point group id as a subtitle in the Execution ID dropdown option label for Lakehouse access points, to disambiguate access points that share the same title/id across different groups.

- [#5401](https://github.com/finos/legend-studio/pull/5401) [`f6d3aa8`](https://github.com/finos/legend-studio/commit/f6d3aa87a19a7553e59a4f2efcfac68c4fc46384) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add support for viewing and loading a query's version history in Legend Query. A saved query can be opened from the `/query/{queryId}/history` endpoint, and a specific revision (identified by its `version`) can be loaded via a new `revisionId` route parameter. The history is surfaced through a "Query History" action in the query editor help menu and a "Show Query History" action per query in the load-query dialog.

## 4.18.32

## 4.18.31

## 4.18.30

## 4.18.29

## 4.18.28

### Patch Changes

- [#5347](https://github.com/finos/legend-studio/pull/5347) [`d1842c1`](https://github.com/finos/legend-studio/commit/d1842c17c0cbf8ef473efdd8fabf5312c081400b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Restore Query Builder dark-theme colors to their pre-tokenization values
  (regression from #5299). The tokenization sweep had shifted ~330 declarations
  to canonical token shades — muted text became brighter, tree connector lines
  went from light to dark, error reds / accent blues / chip and header greys all
  moved. 226 declarations are restored to their exact original dark values:
  mis-mapped surface/border tokens swapped to value-preserving tokens, and
  colors with no matching token (legacy muted greys, connector-line lights,
  error reds, accent blues, category colors) reverted to their original palette
  values. The ~100 remaining differences are imperceptible single-notch shifts
  (delta <= 19/255) kept to avoid regressing the light theme, plus the
  previously-fixed undefined-variable bugs.

- [#5340](https://github.com/finos/legend-studio/pull/5340) [`dd4648e`](https://github.com/finos/legend-studio/commit/dd4648e97c724ca27017e9d6f69c557d12c67412) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix `text-on-accent` trap regressions from the Query Builder tokenization:
  text/icons on stable saturated fills had been mapped to themed text tokens,
  rendering dark-on-color in light themes. Affected: the Run Query / Stop /
  dropdown combo button (play, stop, and caret icons showed black in Studio
  light and Legend Query legacy light), the OLAP operation/window operator
  badges, the execution-plan native view-mode label, the explorer milestoning
  type chip, and the value-spec variable pill. All now use
  `--color-text-on-accent` (or stable dark on yellow), matching their
  pre-tokenization appearance in dark theme.

## 4.18.27

## 4.18.26

## 4.18.25

## 4.18.24

### Patch Changes

- [#5314](https://github.com/finos/legend-studio/pull/5314) [`e3c5423`](https://github.com/finos/legend-studio/commit/e3c54233aca91aa21dbf0ecba957bcc49951af27) ([@jackp5150](https://github.com/jackp5150)) - Adds optimizations to DataProductEditor APG viewer to handle rendering 600+ aps in an access point group while preventing crashes and high latency.

- [#5319](https://github.com/finos/legend-studio/pull/5319) [`3940acf`](https://github.com/finos/legend-studio/commit/3940acf9ae66585751c958fd28f5e34b23c41b6a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Light-theme visual fixes for Query Builder (hosted in Studio):

  - `legend-art`: form input / textarea and the `input--dark` compat alias now use `--color-border-default` for their border instead of `--color-bg-input` (which is white in light theme and made fields invisible on modal / elevated surfaces).
  - `legend-art`: light-theme `--color-text-disabled` remapped from `light-grey-400` to `dark-grey-500` so disabled controls stay perceptibly "off" while remaining legible on `bg-panel` and `bg-elevated`.
  - `legend-query-builder`: header `Advanced` / `Help...` pills, the selected Fetch-Structure mode pill, and `QueryBuilderPanelIssueCountBadge` now use `--color-text-on-accent` for text sitting on saturated fills (was `--color-text-secondary` / `--color-text-primary`, unreadable in light theme).
  - `legend-application-studio`: promoted the moon/sun `ColorThemeToggle` to production. Removed the now-unused `STUDIO_NON_PRODUCTION_COLOR_THEMES` gating and the `NonProductionFeatureFlag` check in the toggle — light theme is enabled for all users.

## 4.18.23

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a `Producer Info` section to the data product viewer that lists ingestion datasets per access point group (APG), with a clickable ingest definition link (for SDLC-deployed data products), producer environment, and a `Query` action that opens the dataset in Legend Query via the new `INGEST_QUERY` route. Show an `Owner` label when the current user is in `dataProductOwners`.

- [#5299](https://github.com/finos/legend-studio/pull/5299) [`d0887f7`](https://github.com/finos/legend-studio/commit/d0887f7ed749ceb55926087226f4cb565f0ec18a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Tokenize Query Builder styles onto the two-tier semantic color system so it themes correctly under both dark and light themes (instead of rendering as a dark island in Studio's light theme). Type badges, status/error states, focus rings, tab indicators, and muted text now use semantic tokens; stable categorical colors (visualization node schemes, SQL syntax highlighting, query/test labels) are kept theme-agnostic. Also fixes three latent references to undefined palette variables (`--color-dark-grey-0`, `--color-dark-grey-180`, `--color-light-grey-500`).

## 4.18.22

### Patch Changes

- [#5301](https://github.com/finos/legend-studio/pull/5301) [`e24d0a8`](https://github.com/finos/legend-studio/commit/e24d0a8c6d663f2a87145a413d2130064f752abe) ([@aormerod-gs](https://github.com/aormerod-gs)) - Fix `percentile()` aggregate emitting `Decimal` instead of `Float` for the percentile argument.

  `buildAggregateExpression` was creating the percentile `PrimitiveInstanceValue` with `PrimitiveType.NUMBER` (the abstract supertype). The V1 transformer has no direct wire representation for `Number` and intentionally falls back to `Decimal`, producing `{"_type":"decimal"}` → PURE grammar `0.8D`. The Engine correctly rejects this because the registered signature is `percentile(Number[*], Float[1], ...)` — `Decimal` and `Float` are distinct concrete subtypes.

  Fix: change the generic type to `PrimitiveType.FLOAT` so the transformer takes the `FLOAT` branch → `{"_type":"float"}` → `0.8` → matches `Float[1]`.

## 4.18.21

## 4.18.20

### Patch Changes

- [#5277](https://github.com/finos/legend-studio/pull/5277) [`eefdc5b`](https://github.com/finos/legend-studio/commit/eefdc5bfda36efbbdd7695b0db73f902cf0cd206) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Allow drag-and-drop of a relation column as the right-hand value of a filter condition when the filter source is also a relation column (e.g. `$x.colA == $x.colB`), and round-trip the same shape on the post-filter side so a projected relation column can be used as the right-hand value of a post-filter condition.

- [#5277](https://github.com/finos/legend-studio/pull/5277) [`eefdc5b`](https://github.com/finos/legend-studio/commit/eefdc5bfda36efbbdd7695b0db73f902cf0cd206) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix UI crash (`Cannot get placeholder for type [object Object]`) when selecting `is in list of` / `is not in list of` for a filter or post-filter on an accessor relation column whose type is a precise primitive (e.g. `Varchar`, `BigInt`, `Timestamp`). `PrecisePrimitiveType` is now mapped to its standard primitive equivalent in the collection value editor placeholder, in `convertTextToPrimitiveInstanceValue`, and in `QueryBuilderFilterOperator_In` / `QueryBuilderPostFilterOperator_In` (default value + condition-value compatibility check).

## 4.18.19

## 4.18.18

### Patch Changes

- [#5252](https://github.com/finos/legend-studio/pull/5252) [`530d316`](https://github.com/finos/legend-studio/commit/530d3165518d348a5754a4173c5b0779efa16696) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Follow-up fixes for `is empty` / `is not empty` on accessor relation columns and projection→filter DnD:

  - `QueryBuilderPostFilterOperator_IsEmpty` now emits `isEmpty($row.<col>)` for relation-column projections (and `not(isEmpty($row.<col>))` for `IsNotEmpty`) instead of silently returning an unwrapped column accessor; matching round-trip overrides recognize both shapes. Previously these operators were offered in the UI but produced an invalid lambda for relation sources.
  - `buildtdsPropertyExpressionFromColState` now handles `QueryBuilderRelationColumnProjectionColumnState` directly via its `RelationColumn`, so operators can build their expression without requiring a parent lambda.
  - `QueryBuilderFilterStateBuilder` walks through wrapping `not(...)` / `isEmpty(...)` calls when extracting the lambda variable from a relation-column filter expression, so `is not empty` round-trips no longer throw `relation column filter must reference a variable`.
  - Filter panel DnD now treats a `QueryBuilderRelationColumnProjectionColumnState` dropped from the projection panel the same as one dragged from the relation explorer, creating a `FilterRelationColumnSourceState` (carrying the column's multiplicity) instead of throwing "Dragging and Dropping derivation projection column is not supported.".

## 4.18.17

### Patch Changes

- [#5233](https://github.com/finos/legend-studio/pull/5233) [`eeca5e8`](https://github.com/finos/legend-studio/commit/eeca5e855e6fa882171b75f973a08e6d5c8d21f1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix building lambda for queries whose source is an `Accessor` (relation source) and that use aggregations. Aggregations now route through the relation `project()->groupBy(...)` path based on `useRelation` instead of `isFetchStructureTyped`, and `buildRelationAggregation` correctly handles `QueryBuilderRelationColumnProjectionColumnState` and `QueryBuilderDerivationProjectionColumnState` map lambdas instead of assuming an `AbstractPropertyExpression`.

- [#5237](https://github.com/finos/legend-studio/pull/5237) [`b7e3fe9`](https://github.com/finos/legend-studio/commit/b7e3fe97b3e4c1e895302c794145aa1905241206) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix light-theme theming regressions for splitter and lambda-editor surfaces.

  - restore missing vertical `react-reflex` splitter sizing/hit-area styles in `legend-art`
  - make shared lambda-editor styles theme-aware so Function Editor lambda input follows the active theme

## 4.18.16

## 4.18.15

## 4.18.14

## 4.18.13

## 4.18.12

### Patch Changes

- [#5193](https://github.com/finos/legend-studio/pull/5193) [`70bc5c3`](https://github.com/finos/legend-studio/commit/70bc5c3a16628cbc39644990169140d2f5f99719) ([@yash0024](https://github.com/yash0024)) - Make changeAccessorOwner and changeAccessor async

## 4.18.11

### Patch Changes

- [#5188](https://github.com/finos/legend-studio/pull/5188) [`8a790b8`](https://github.com/finos/legend-studio/commit/8a790b8ea7159f3959f22858861ff48ef8e336a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Align generatePlan, exportData with runQuery

## 4.18.10

## 4.18.9

### Patch Changes

- [#5171](https://github.com/finos/legend-studio/pull/5171) [`54ddbe8`](https://github.com/finos/legend-studio/commit/54ddbe83ed784d530f70c55fa97b3ad4ee6678ee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Filter By and Filter Out not applying from AG Grid context menu. The cell selection stats refactor removed the `resultState.setSelectedCells()` call from `onCellSelectionChanged`, leaving `selectedCells` empty when `filterByOrOutValues` runs. The fix syncs the grid's cell-range selection into `resultState.selectedCells` at context-menu build time.

- [#5169](https://github.com/finos/legend-studio/pull/5169) [`02d1963`](https://github.com/finos/legend-studio/commit/02d1963ec4a28de0601e448235fab2be2cfd55ee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix opening saved queries that target a `LakehouseAccessPoint`:

  - `@finos/legend-graph`: Add `__internal__RelationType` to `LakehouseAccessPoint` and cache it during `buildLakehouseAccessDataProductAnalysis` so downstream consumers can avoid re-deriving it. Extract `V1_buildRelationTypeFromAccessPointImplementation` into `V1_AccessorHelper` for reuse, and use the cached relation type in the `DATA_PRODUCT_ACCESSOR` value-specification builder (fail-fast when missing).
  - `@finos/legend-query-builder`: Use the shared helper in `DataProductQueryBuilderState.resolveDataProductAccessor` to remove duplicated relation-type derivation logic.
  - `@finos/legend-application-query`: Route saved queries with `QueryDataProductLakehouseExecutionContextInfo` through the minimal-graph path (instead of falling through to `buildFullGraph`), and map them to a `LegendQueryDataProductQueryBuilderState` with `DataProductAccessType.LAKEHOUSE` in `initQueryBuildStateFromQuery`. Gate the mapping assertion in `buildQueryForPersistence` on `requiresMappingForExecution` so Lakehouse queries (which have no mapping) can be saved. Make the Lakehouse runtime configuration modal available for `LakehouseDataProductExecutionState` in `LegendQueryDataProductQueryBuilder`, matching the existing behaviour for `ModelAccessPointDataProductExecutionState`.

- [#5165](https://github.com/finos/legend-studio/pull/5165) [`e7b330d`](https://github.com/finos/legend-studio/commit/e7b330d2a1a8708dd51545a4614d8dccfe82a16f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace `QueryBuilderTDSState.useColFunc` with a `TDS_PROJECTION_MODE` enum (`PROJECT`, `PROJECT_COL`, `SELECT`) so the projection step can be emitted in three forms. Adds round-trip support for relation `select(~[...])` queries (`RELATION_SELECT`).

## 4.18.8

## 4.18.7

### Patch Changes

- [#5152](https://github.com/finos/legend-studio/pull/5152) [`b3d1ede`](https://github.com/finos/legend-studio/commit/b3d1edece69648037909f98c3e248d02d8f1d441) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix error when switching between `LakehouseAccessPoint`s in the data product query builder. The new `LakehouseDataProductExecutionState` now preserves the user's `selectedRuntime` and `adhocRuntime` from the previous execution state, and the source element is updated through `changeSourceElement` so the query content, explorer tree, and fetch-structure are properly reset to match the new access point's relation type.

## 4.18.6

## 4.18.5

## 4.18.4

### Patch Changes

- [#5126](https://github.com/finos/legend-studio/pull/5126) [`a09b2a3`](https://github.com/finos/legend-studio/commit/a09b2a3623db87a37711f3a28fcf4b67e594d694) ([@kelly-thai](https://github.com/kelly-thai)) - Implement buildQueryForPersistence in AccessorQueryBuilderState

- [#5128](https://github.com/finos/legend-studio/pull/5128) [`5f8f974`](https://github.com/finos/legend-studio/commit/5f8f97448b6b26800a608cc10ca39514a9942665) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support saving queries coming from query-builder in functions

## 4.18.3

### Patch Changes

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

- [#5117](https://github.com/finos/legend-studio/pull/5117) [`0acff55`](https://github.com/finos/legend-studio/commit/0acff55b2c0d90b28d3fdbe07e9377822941312d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support filtering on accessor relation columns. Introduced `FilterConditionSourceState` abstraction with `FilterPropertyExpressionSourceState` and `FilterRelationColumnSourceState` implementations, enabling the filter panel for accessor queries. Added drag-and-drop support for relation columns in the filter panel and lambda roundtrip processing for accessor filter expressions.

## 4.18.2

### Patch Changes

- [#5096](https://github.com/finos/legend-studio/pull/5096) [`896ba30`](https://github.com/finos/legend-studio/commit/896ba3099018c225b76d8d731704b98a7777a467) ([@aormerod-gs](https://github.com/aormerod-gs)) - feat(query-builder): add dotted-underline UX cue on stats bar count values with frequency chart

- [#5103](https://github.com/finos/legend-studio/pull/5103) [`c8d9898`](https://github.com/finos/legend-studio/commit/c8d9898ee750fa43222fc40d20475e1d60d3225c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Dark Mode to Sql Playground.

- [#5098](https://github.com/finos/legend-studio/pull/5098) [`57f6f8a`](https://github.com/finos/legend-studio/commit/57f6f8af88e153a2ef2a945b7867be0fed520c4c) ([@yash0024](https://github.com/yash0024)) - Allow switching between Model Access Point Group and Native Model Access modes in Legend Query

## 4.18.1

### Patch Changes

- [#5089](https://github.com/finos/legend-studio/pull/5089) [`e5aed26`](https://github.com/finos/legend-studio/commit/e5aed26fa0b13e0d595d602a4ff209ed3e70fad4) ([@kelly-thai](https://github.com/kelly-thai)) - Add percentRank() as a window operator and support rowNumber() for typed TDS in query

- [#5085](https://github.com/finos/legend-studio/pull/5085) [`7e01fe7`](https://github.com/finos/legend-studio/commit/7e01fe7e72fd5b0c1d960dfccf7231e82cb50e80) ([@kelly-thai](https://github.com/kelly-thai)) - Support average, count, max, min, sum window functions for typed TDS in query

## 4.18.0

### Minor Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

### Patch Changes

- [#5076](https://github.com/finos/legend-studio/pull/5076) [`6de1b3e`](https://github.com/finos/legend-studio/commit/6de1b3e334c8b4ad8bcec948c6eadba6d1a05473) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added control panel BG for AG-grid

- [#5074](https://github.com/finos/legend-studio/pull/5074) [`bc121f5`](https://github.com/finos/legend-studio/commit/bc121f5e2359d49bee73104edd4eef1b56571803) ([@kelly-thai](https://github.com/kelly-thai)) - Support rank() window function for typed TDS in Query Builder

## 4.17.100

### Patch Changes

- [#5059](https://github.com/finos/legend-studio/pull/5059) [`6a949b4`](https://github.com/finos/legend-studio/commit/6a949b45ae38e68027f004d138e14ec7a86eeb85) ([@aormerod-gs](https://github.com/aormerod-gs)) - Add TDS cell selection stats bar to the query builder results grid. When two or
  more cells are selected in the results grid, a stats bar is shown below the
  grid displaying count, unique count, empty count, and type-specific statistics
  (min, max, sum, avg for numeric; min/max dates for date columns; min/max length
  for string columns) along with an inline distribution histogram.

## 4.17.99

### Patch Changes

- [#5042](https://github.com/finos/legend-studio/pull/5042) [`8b08bc0`](https://github.com/finos/legend-studio/commit/8b08bc0394f3d2ae34d01d482de3c20e8a97b8c8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for precise primitive types in filter and post-filter operators. Precise types like VARCHAR, INT, BIGINT, DOUBLE, TIMESTAMP are now mapped to their standard primitive equivalents so operators correctly handle type compatibility checks.

## 4.17.98

## 4.17.97

### Patch Changes

- [#5005](https://github.com/finos/legend-studio/pull/5005) [`78cc6f0`](https://github.com/finos/legend-studio/commit/78cc6f0c159ce17a6f5755a6c2310c2c96a3eebb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle saving and opening data product model access point saved queries by only saving lambda functions in store

## 4.17.96

### Patch Changes

- [#4993](https://github.com/finos/legend-studio/pull/4993) [`36e5ac1`](https://github.com/finos/legend-studio/commit/36e5ac13d46bb79ac24a36560e59dc4ca8aaf83d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `TEMPORARY_PlaygroundTDSResultGrid` component to SQL playground and refactor SQL execution result handling to use typed result classes (`QueryExecutionResult`, `CsvSqlExecutionResult`) instead of plain CSV objects

## 4.17.95

### Patch Changes

- [#4988](https://github.com/finos/legend-studio/pull/4988) [`a80b65b`](https://github.com/finos/legend-studio/commit/a80b65baade8e73213f597c6247e503484e3bf50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data product query flow support

  - Add `DataProductAnalysis` and `DataProductAnalysisQueryResult` to `legend-graph` for analysing data product model access points
  - Add `DataProductQueryCreator` component and `DataProductQueryCreatorStore` / `DataProductSelectorState` to `legend-application-query` to allow users to create queries directly from a data product's model access points
  - Add `DataProductInfo` panel and `LegendQueryDataProductQueryBuilder` component to `legend-application-query`
  - Update `QueryEditorStore` to support launching the query editor from a data product context
  - Update `DataProductQueryBuilder` and `QueryBuilderResultState` in `legend-query-builder` for data product execution context handling
  - Update `DataProductViewerState` in `legend-extension-dsl-data-product` and `ModelDocumentationViewer` in `legend-lego` with related fixes
  - Update marketplace navigation and product viewer store in `legend-application-marketplace`

## 4.17.94

## 4.17.93

## 4.17.92

### Patch Changes

- [#4962](https://github.com/finos/legend-studio/pull/4962) [`11562d4`](https://github.com/finos/legend-studio/commit/11562d477a78532da75095c23669659f367f728a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `NonProductionFeatureFlag` to `QueryBuilderConfig and QueryApplicationConfig`

## 4.17.91

### Patch Changes

- [#4910](https://github.com/finos/legend-studio/pull/4910) [`2a27cbe`](https://github.com/finos/legend-studio/commit/2a27cbe801af221caeabde1cce83992035b0b845) ([@travisstebbins](https://github.com/travisstebbins)) - Fix test util imports

## 4.17.90

### Patch Changes

- [#4933](https://github.com/finos/legend-studio/pull/4933) [`9975b4b`](https://github.com/finos/legend-studio/commit/9975b4bf4c518e540780a597b0dd8d263aac0ec6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added SQL Playground With Accessor Explorer.

## 4.17.89

## 4.17.88

## 4.17.87

## 4.17.86

### Patch Changes

- [#4880](https://github.com/finos/legend-studio/pull/4880) [`f10a917`](https://github.com/finos/legend-studio/commit/f10a917b0c87f34b7e02679b27aba67dd5cc99ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable querying on MAPG in data product in legend-studio

## 4.17.85

### Patch Changes

- [#4870](https://github.com/finos/legend-studio/pull/4870) [`53dc394`](https://github.com/finos/legend-studio/commit/53dc394b673c91aa895f71422744de5a498f236b) ([@codrex](https://github.com/codrex)) - Add DQ validations form

## 4.17.84

## 4.17.83

### Patch Changes

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataProductQueryBuilderState and support querying native access points within studio. Disable fetching data products for now in Legend Query.

## 4.17.82

## 4.17.81

## 4.17.80

## 4.17.79

## 4.17.78

## 4.17.77

## 4.17.76

## 4.17.75

## 4.17.74

## 4.17.73

## 4.17.72

## 4.17.71

## 4.17.70

## 4.17.69

## 4.17.68

## 4.17.67

## 4.17.66

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 4.17.65

## 4.17.64

## 4.17.63

## 4.17.62

## 4.17.61

## 4.17.60

## 4.17.59

### Patch Changes

- [#4629](https://github.com/finos/legend-studio/pull/4629) [`0f22fa6`](https://github.com/finos/legend-studio/commit/0f22fa64ef3f3e3e4f9a3f98510a37200d086aac) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Added Legend MCP service URL

## 4.17.58

## 4.17.57

## 4.17.56

## 4.17.55

## 4.17.54

## 4.17.53

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 4.17.52

## 4.17.51

## 4.17.50

## 4.17.49

## 4.17.48

## 4.17.47

## 4.17.46

## 4.17.45

## 4.17.44

## 4.17.43

## 4.17.42

## 4.17.41

### Patch Changes

- [#4476](https://github.com/finos/legend-studio/pull/4476) [`0209077`](https://github.com/finos/legend-studio/commit/0209077b91066db1d532f0dec5d08d72ed01a68a) ([@AFine-gs](https://github.com/AFine-gs)) - Fix lineage viewer for empty property nodes

## 4.17.40

### Patch Changes

- [#4444](https://github.com/finos/legend-studio/pull/4444) [`341e668`](https://github.com/finos/legend-studio/commit/341e668da9116ca700838d94f0382a53d32e5cb3) ([@AFine-gs](https://github.com/AFine-gs)) - update lineage viewer

## 4.17.39

## 4.17.38

### Patch Changes

- [#4431](https://github.com/finos/legend-studio/pull/4431) [`ed362b6`](https://github.com/finos/legend-studio/commit/ed362b660bb2f2c2b0b2c9b506bb11de8569981e) ([@travisstebbins](https://github.com/travisstebbins)) - Export data-access-overview stylesheet by itself

## 4.17.37

### Patch Changes

- [#4430](https://github.com/finos/legend-studio/pull/4430) [`2c120d3`](https://github.com/finos/legend-studio/commit/2c120d3d08517c67decf3ad1387e5331d57fe8cc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - reprocess execution result only if query is supported

## 4.17.36

## 4.17.35

## 4.17.34

## 4.17.33

### Patch Changes

- [#4401](https://github.com/finos/legend-studio/pull/4401) [`9ea40b0`](https://github.com/finos/legend-studio/commit/9ea40b08a23052cd81748343baeb4917892c4d7a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Turn on fromExpression if using typed TDS

## 4.17.32

## 4.17.31

## 4.17.30

## 4.17.29

## 4.17.28

## 4.17.27

### Patch Changes

- [#4363](https://github.com/finos/legend-studio/pull/4363) [`abeb716`](https://github.com/finos/legend-studio/commit/abeb716575eb31f41af0bcf87cc2f76f3ef2a2f6) ([@AFine-gs](https://github.com/AFine-gs)) - add property lineage

## 4.17.26

## 4.17.25

## 4.17.24

### Patch Changes

- [#4341](https://github.com/finos/legend-studio/pull/4341) [`f526aad`](https://github.com/finos/legend-studio/commit/f526aad608422b0485f53d6df598e0790c226d2f) ([@travisstebbins](https://github.com/travisstebbins)) - Added Terminals viewing by id

## 4.17.23

## 4.17.22

## 4.17.21

## 4.17.20

## 4.17.19

## 4.17.18

## 4.17.17

## 4.17.16

## 4.17.15

## 4.17.14

## 4.17.13

## 4.17.12

## 4.17.11

### Patch Changes

- [#4263](https://github.com/finos/legend-studio/pull/4263) [`3cf0305`](https://github.com/finos/legend-studio/commit/3cf0305d7188c2141e787dc292ce684bb56a608f) ([@AFine-gs](https://github.com/AFine-gs)) - add initial version of lineage viewer

## 4.17.10

## 4.17.9

## 4.17.8

## 4.17.7

## 4.17.6

### Patch Changes

- [#4235](https://github.com/finos/legend-studio/pull/4235) [`2e95657`](https://github.com/finos/legend-studio/commit/2e956570d49b8d577ebc77e4fba9dc08543bdbb3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add trace to EngineError and include in compilation error notification.

## 4.17.5

## 4.17.4

## 4.17.3

## 4.17.2

## 4.17.1

## 4.17.0

### Minor Changes

- [#4198](https://github.com/finos/legend-studio/pull/4198) [`c225f84`](https://github.com/finos/legend-studio/commit/c225f84d440760fc78e0745d586e6dd75d06e0be) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: support opening datacube from functions with parameters

### Patch Changes

- [#4196](https://github.com/finos/legend-studio/pull/4196) [`0e087a1`](https://github.com/finos/legend-studio/commit/0e087a1becf4288581554e4ac919327a9fc73fa4) ([@travisstebbins](https://github.com/travisstebbins)) - Rename getV1_ValueSpecificationStringValue to V1_stringifyValueSpecification

## 4.16.54

## 4.16.53

## 4.16.52

### Patch Changes

- [#4167](https://github.com/finos/legend-studio/pull/4167) [`57c8703`](https://github.com/finos/legend-studio/commit/57c870347ef1ad3394d6cc93e47fddc820a14223) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle suggestions when multi lambda editors are displyed.

## 4.16.51

## 4.16.50

### Patch Changes

- [#4157](https://github.com/finos/legend-studio/pull/4157) [`d96d1e2`](https://github.com/finos/legend-studio/commit/d96d1e25af9558240ea4a23056e97ec99f81b70b) ([@gs-gunjan](https://github.com/gs-gunjan)) - fixing auto complete suggestion filtering for lambda editor

## 4.16.49

## 4.16.48

## 4.16.47

## 4.16.46

## 4.16.45

## 4.16.44

## 4.16.43

## 4.16.42

## 4.16.41

### Patch Changes

- [#4107](https://github.com/finos/legend-studio/pull/4107) [`0a1e923`](https://github.com/finos/legend-studio/commit/0a1e9236da2428648cead56019d4272a1f282cb7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable type ahead (suggestions) in lambda editor.

## 4.16.40

## 4.16.39

## 4.16.38

## 4.16.37

## 4.16.36

## 4.16.35

## 4.16.34

## 4.16.33

## 4.16.32

## 4.16.31

## 4.16.30

## 4.16.29

## 4.16.28

## 4.16.27

## 4.16.26

## 4.16.25

## 4.16.24

### Patch Changes

- [#4001](https://github.com/finos/legend-studio/pull/4001) [`5f76d17`](https://github.com/finos/legend-studio/commit/5f76d17241a7a10831acd06716269e57518e3886) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add queryId to legend query runQuery clientSpan

## 4.16.23

## 4.16.22

### Patch Changes

- [#3980](https://github.com/finos/legend-studio/pull/3980) [`e482faa`](https://github.com/finos/legend-studio/commit/e482faabb5494cb7e024e24e6a60aae2f3cc3d30) ([@travisstebbins](https://github.com/travisstebbins)) - Add lightMode prop to value spec editors, fix checking V1_ValueSpecification validity, and fix size of CustomDatePicker dropdown text

## 4.16.21

### Patch Changes

- [#3971](https://github.com/finos/legend-studio/pull/3971) [`58b9658`](https://github.com/finos/legend-studio/commit/58b96584c24fc37c6714ad0932af4e9e4b40d6f1) ([@travisstebbins](https://github.com/travisstebbins)) - Add V1_BasicValueSpecificationEditor component

## 4.16.20

## 4.16.19

### Patch Changes

- [#3972](https://github.com/finos/legend-studio/pull/3972) [`419298f`](https://github.com/finos/legend-studio/commit/419298f76a6921b5a8a178b5f3bd68febef36c30) ([@yash0024](https://github.com/yash0024)) - Add more Analytics for DataCube

## 4.16.18

## 4.16.17

## 4.16.16

### Patch Changes

- [#3906](https://github.com/finos/legend-studio/pull/3906) [`507fdaa`](https://github.com/finos/legend-studio/commit/507fdaa70eaa32e8eea04aa87403fabab6f58a5e) ([@travisstebbins](https://github.com/travisstebbins)) - Export QUERY_BUILDER_PURE_PATH

## 4.16.15

### Patch Changes

- [#3948](https://github.com/finos/legend-studio/pull/3948) [`47c9874`](https://github.com/finos/legend-studio/commit/47c9874ade0e23843be8d21d5b995dedfbe946bb) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up Hosted DataCube workflow on Query

## 4.16.14

## 4.16.13

### Patch Changes

- [#3947](https://github.com/finos/legend-studio/pull/3947) [`8c96f99`](https://github.com/finos/legend-studio/commit/8c96f9985b3c89c17c64343cfb6d938417650b8d) ([@kelly-thai](https://github.com/kelly-thai)) - Adding support for Ad Hoc queryes as a DataCubeSource type

## 4.16.12

## 4.16.11

## 4.16.10

### Patch Changes

- [#3912](https://github.com/finos/legend-studio/pull/3912) [`7885829`](https://github.com/finos/legend-studio/commit/78858294e4ad8e6f140b1641f1ac6f6d4b5dc1d3) ([@travisstebbins](https://github.com/travisstebbins)) - Add export datacube logging to QueryBuilder

## 4.16.9

## 4.16.8

### Patch Changes

- [#3892](https://github.com/finos/legend-studio/pull/3892) [`db7ebfb`](https://github.com/finos/legend-studio/commit/db7ebfbedeafe49e3761b7c3f00513ab1578506f) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for TDS v2 (relation) groupBy in QueryBuilder

## 4.16.7

## 4.16.6

## 4.16.5

## 4.16.4

## 4.16.3

## 4.16.2

## 4.16.1

## 4.16.0

## 4.15.46

## 4.15.45

## 4.15.44

## 4.15.43

## 4.15.42

## 4.15.41

## 4.15.40

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 4.15.39

## 4.15.38

## 4.15.37

## 4.15.36

## 4.15.35

## 4.15.34

## 4.15.33

## 4.15.32

## 4.15.31

## 4.15.30

## 4.15.29

### Patch Changes

- [#3738](https://github.com/finos/legend-studio/pull/3738) [`1f8aa3b`](https://github.com/finos/legend-studio/commit/1f8aa3b78b06eabde696cae495c8ae354d58a3d4) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Use model pointer for check entitlement APIs in Query Builder

## 4.15.28

## 4.15.27

## 4.15.26

## 4.15.25

## 4.15.24

## 4.15.23

### Patch Changes

- [#3710](https://github.com/finos/legend-studio/pull/3710) [`58df540`](https://github.com/finos/legend-studio/commit/58df540c31c8293bb3d23de36edf8a56e5d0cc4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add query timeout to database connection

## 4.15.22

### Patch Changes

- [#3695](https://github.com/finos/legend-studio/pull/3695) [`1e2a720`](https://github.com/finos/legend-studio/commit/1e2a7204332e3b10d61064bbe42a35dc594764c1) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - minor improvements

## 4.15.21

## 4.15.20

### Patch Changes

- [#3693](https://github.com/finos/legend-studio/pull/3693) [`85053ba`](https://github.com/finos/legend-studio/commit/85053ba06ef38f4017499b09e0b78fda1e12e6b8) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Add queryChatState in QueryBuilderState for aborting previous API requests

## 4.15.19

### Patch Changes

- [#3691](https://github.com/finos/legend-studio/pull/3691) [`348e1e3`](https://github.com/finos/legend-studio/commit/348e1e31b02edb190ef83a80933ad2812a984bda) ([@travisstebbins](https://github.com/travisstebbins)) - Fix QueryBuilderDataCubeEngine buildBaseQuery

- [#3688](https://github.com/finos/legend-studio/pull/3688) [`2e059b8`](https://github.com/finos/legend-studio/commit/2e059b89c7777d64c74024ae055054549be137e5) ([@kelly-thai](https://github.com/kelly-thai)) - Data Product now on one line

## 4.15.18

### Patch Changes

- [#3681](https://github.com/finos/legend-studio/pull/3681) [`6bbfb70`](https://github.com/finos/legend-studio/commit/6bbfb70df6b858ff865978d27b1896bf93f31231) ([@kelly-thai](https://github.com/kelly-thai)) - Added UI support for wavg aggregation. It has been added as an aggregate operator and a drop zone has been added for weights to be used as the parameter.

## 4.15.17

## 4.15.16

## 4.15.15

## 4.15.14

## 4.15.13

## 4.15.12

### Patch Changes

- [#3639](https://github.com/finos/legend-studio/pull/3639) [`66e4313`](https://github.com/finos/legend-studio/commit/66e4313eb8c7615aab62ff829975cf1d83b40050) ([@travisstebbins](https://github.com/travisstebbins)) - Restyle parameter info tooltip and disable click handler if assistant is disabled

## 4.15.11

## 4.15.10

## 4.15.9

## 4.15.8

## 4.15.7

### Patch Changes

- [#3620](https://github.com/finos/legend-studio/pull/3620) [`fc4ea53`](https://github.com/finos/legend-studio/commit/fc4ea536c3c94892108ea5d51f903c902feeb339) ([@travisstebbins](https://github.com/travisstebbins)) - Add flags to disable QueryBuilder buttons not needed in Legend VS Code extension

- [#3619](https://github.com/finos/legend-studio/pull/3619) [`3b4b12f`](https://github.com/finos/legend-studio/commit/3b4b12f9aed41d81aa9f906b7f7bb2f7a371b589) ([@travisstebbins](https://github.com/travisstebbins)) - Handle export data download being handled by external source

## 4.15.6

## 4.15.5

## 4.15.4

### Patch Changes

- [#3583](https://github.com/finos/legend-studio/pull/3583) [`ec95430`](https://github.com/finos/legend-studio/commit/ec95430ef049ab98448791602269f6e1af1143c6) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Render function explorer tree from function analysis info and dataspace executable from dataspace analytics result

## 4.15.3

### Patch Changes

- [#3582](https://github.com/finos/legend-studio/pull/3582) [`05c7266`](https://github.com/finos/legend-studio/commit/05c72669794fbfb37737c75ef032d961bab97d6c) ([@travisstebbins](https://github.com/travisstebbins)) - Create pre-filter when right clicking simple projection column in grid output (bugfix)

## 4.15.2

## 4.15.1

## 4.15.0

### Minor Changes

- [#3563](https://github.com/finos/legend-studio/pull/3563) [`7800906`](https://github.com/finos/legend-studio/commit/78009064cf30dc2b9a49e66877b58bde51f3e150) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data cube engine and incoproate a data cube viewer

### Patch Changes

- [#3578](https://github.com/finos/legend-studio/pull/3578) [`8046b8b`](https://github.com/finos/legend-studio/commit/8046b8b2c3fc33bb1810ac7d9aa07a0ada608073) ([@travisstebbins](https://github.com/travisstebbins)) - Revert "Create pre-filter when right clicking simple projection column in grid output"

## 4.14.96

## 4.14.95

## 4.14.94

## 4.14.93

## 4.14.92

### Patch Changes

- [#3533](https://github.com/finos/legend-studio/pull/3533) [`deb0a30`](https://github.com/finos/legend-studio/commit/deb0a30ff11f3bc487a0b3d7fe766fef1398cd76) ([@travisstebbins](https://github.com/travisstebbins)) - Create pre-filter when right clicking simple projection column in grid output

## 4.14.91

## 4.14.90

## 4.14.89

### Patch Changes

- [#3499](https://github.com/finos/legend-studio/pull/3499) [`2f4227b`](https://github.com/finos/legend-studio/commit/2f4227ba995fc8245c1c3eeb62ad71cd39821732) ([@travisstebbins](https://github.com/travisstebbins)) - Add QueryBuilder to VS Code extension

## 4.14.88

## 4.14.87

## 4.14.86

## 4.14.85

## 4.14.84

## 4.14.83

## 4.14.82

## 4.14.81

## 4.14.80

### Patch Changes

- [#3460](https://github.com/finos/legend-studio/pull/3460) [`21eb26e`](https://github.com/finos/legend-studio/commit/21eb26effa7915075d24e8e7e0a5300541eeeae3) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Adding QUERY_BUILDER_SETTING_KEY.SHOW_QUERY_CHAT_PANEL in local storage.

## 4.14.79

### Patch Changes

- [#3451](https://github.com/finos/legend-studio/pull/3451) [`387d68f`](https://github.com/finos/legend-studio/commit/387d68f017dcd6b08dbb3a022fd110f919e71ba7) ([@travisstebbins](https://github.com/travisstebbins)) - Fix DND property to calendar aggregation function

## 4.14.78

## 4.14.77

### Patch Changes

- [#3444](https://github.com/finos/legend-studio/pull/3444) [`4cb48d7`](https://github.com/finos/legend-studio/commit/4cb48d7509aeb5f99641c782b4798acc8aac40a1) ([@travisstebbins](https://github.com/travisstebbins)) - Revert "[Fix] Improve handling of changing const/param/derivation types"

## 4.14.76

### Patch Changes

- [#3434](https://github.com/finos/legend-studio/pull/3434) [`d7241ba`](https://github.com/finos/legend-studio/commit/d7241baf3790d253381672a0d7339f4be94e1782) ([@travisstebbins](https://github.com/travisstebbins)) - [Fix] Improve handling of changing const/param/derivation types

## 4.14.75

### Patch Changes

- [#3433](https://github.com/finos/legend-studio/pull/3433) [`3656ab6`](https://github.com/finos/legend-studio/commit/3656ab6450185bdaf06f3861d7834a09ecfd8dc6) ([@travisstebbins](https://github.com/travisstebbins)) - Revert "Improve handling of changing const/param/derivation types"

## 4.14.74

### Patch Changes

- [#3423](https://github.com/finos/legend-studio/pull/3423) [`70dbd48`](https://github.com/finos/legend-studio/commit/70dbd483fe1a5fba14bffc3cb02c0e93f2de7fd3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enhance the display of error messages in the result grid

## 4.14.73

### Patch Changes

- [#3424](https://github.com/finos/legend-studio/pull/3424) [`0aa0921`](https://github.com/finos/legend-studio/commit/0aa092149bbffa8174ea9c7f7290935a86894a02) ([@travisstebbins](https://github.com/travisstebbins)) - Increase height of export to others modal

- [#3425](https://github.com/finos/legend-studio/pull/3425) [`66b7195`](https://github.com/finos/legend-studio/commit/66b71959d2a314405bd857a137a24c268486817e) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with unwrapping executionResult from ExecutionResultWithMetadata

- [#3420](https://github.com/finos/legend-studio/pull/3420) [`3669618`](https://github.com/finos/legend-studio/commit/36696182dfc751563f9d37fd15830c67558d2383) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - resolve an issue where the execution trace ID is not displayed when a query fails to execute

- [#3419](https://github.com/finos/legend-studio/pull/3419) [`d4c6052`](https://github.com/finos/legend-studio/commit/d4c6052eb96a7f0548f673702d272752bd0153f4) ([@travisstebbins](https://github.com/travisstebbins)) - Improve property search panel

## 4.14.72

### Patch Changes

- [#3409](https://github.com/finos/legend-studio/pull/3409) [`eae9ead`](https://github.com/finos/legend-studio/commit/eae9ead488b2b5f84cc1f75bffaf0ec42eb93464) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Move query loader search sort-by to mongodb

- [#3414](https://github.com/finos/legend-studio/pull/3414) [`ca421ff`](https://github.com/finos/legend-studio/commit/ca421ff1b2484762a2443446dfe8aa70973c48ef) ([@travisstebbins](https://github.com/travisstebbins)) - Improve handling of changing const/param/derivation types

- [#3413](https://github.com/finos/legend-studio/pull/3413) [`8a0e517`](https://github.com/finos/legend-studio/commit/8a0e5170d0f5f81efd788384e759ff4e38585d8a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display data rounding warning next to column name in Result Grid

- [#3417](https://github.com/finos/legend-studio/pull/3417) [`2231e0a`](https://github.com/finos/legend-studio/commit/2231e0a654fd1f3bbb12f90b2e23a1ff2ed2fef0) ([@travisstebbins](https://github.com/travisstebbins)) - Resize query options modal

## 4.14.71

### Patch Changes

- [#3408](https://github.com/finos/legend-studio/pull/3408) [`da47022`](https://github.com/finos/legend-studio/commit/da47022fd906aa442539745bb68d4706371e418d) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with calculated constant modal

- [#3411](https://github.com/finos/legend-studio/pull/3411) [`09e6525`](https://github.com/finos/legend-studio/commit/09e6525b5916b0de7afea363d8d5a0dd2b8420ea) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Revert display data rounding warning

## 4.14.70

### Patch Changes

- [#3405](https://github.com/finos/legend-studio/pull/3405) [`b71a3bb`](https://github.com/finos/legend-studio/commit/b71a3bb3357d6383b1661b16563f6e75ad48ebea) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND filter node to fetch structure panel

- [#3393](https://github.com/finos/legend-studio/pull/3393) [`03a118e`](https://github.com/finos/legend-studio/commit/03a118ef9f934a07bee05a7342a6fcd6154e6c27) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Show zipkin trace id for query execution

- [#3404](https://github.com/finos/legend-studio/pull/3404) [`9a191d7`](https://github.com/finos/legend-studio/commit/9a191d7c2b6cfac9820792650aef6ad36c7c2459) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND window function column to post-filter panel value

- [#3389](https://github.com/finos/legend-studio/pull/3389) [`496be89`](https://github.com/finos/legend-studio/commit/496be891d1716f3e016c09012e07fa116fd9e0ae) ([@travisstebbins](https://github.com/travisstebbins)) - Improve property search

- [#3403](https://github.com/finos/legend-studio/pull/3403) [`f3a8062`](https://github.com/finos/legend-studio/commit/f3a80622d4a8005fdb44bd5d7211172b255479e9) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add data incomplete warning

- [#3377](https://github.com/finos/legend-studio/pull/3377) [`9195bbf`](https://github.com/finos/legend-studio/commit/9195bbfe76afbd806eccea19a854748ba0144351) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Move query execution error message into query builder result panel, highlight entitlement errors, show no data warning, show data incompleteness warning and show data rounding warning

## 4.14.69

### Patch Changes

- [#3395](https://github.com/finos/legend-studio/pull/3395) [`ecb65ab`](https://github.com/finos/legend-studio/commit/ecb65abf6446eeecef7d5824b59ccec49fb9698a) ([@travisstebbins](https://github.com/travisstebbins)) - Allow user to close "Preview data" button before request completes

- [#3399](https://github.com/finos/legend-studio/pull/3399) [`69998e3`](https://github.com/finos/legend-studio/commit/69998e30e103aeec858bc3a376e014f580fa9bcb) ([@travisstebbins](https://github.com/travisstebbins)) - Add option to getValueSpecificationStringValue to wrap string in double quotes

- [#3396](https://github.com/finos/legend-studio/pull/3396) [`ff0f895`](https://github.com/finos/legend-studio/commit/ff0f89576b31eb1a3566df042f8ed0f1566056f9) ([@travisstebbins](https://github.com/travisstebbins)) - Format number values with commas in grid local mode

## 4.14.68

## 4.14.67

### Patch Changes

- [#3380](https://github.com/finos/legend-studio/pull/3380) [`ff6cb60`](https://github.com/finos/legend-studio/commit/ff6cb60c2185d86779af066ebce269121edfd0e4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix styling of derived property editor button in filter panel

## 4.14.66

## 4.14.65

## 4.14.64

### Patch Changes

- [#3370](https://github.com/finos/legend-studio/pull/3370) [`30425cb`](https://github.com/finos/legend-studio/commit/30425cb96c568bedebf2e54425a1fc9ca965bced) ([@travisstebbins](https://github.com/travisstebbins)) - Fix styling of show in tree button in light mode

- [#3340](https://github.com/finos/legend-studio/pull/3340) [`de22308`](https://github.com/finos/legend-studio/commit/de22308b1a931e73aabf363b78b6ab3ce917fd47) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND column and explorer property to filter condition

## 4.14.63

## 4.14.62

### Patch Changes

- [#3359](https://github.com/finos/legend-studio/pull/3359) [`7c9b0c2`](https://github.com/finos/legend-studio/commit/7c9b0c29a0b879fafa02db3742ab769b18e1f50a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Hide Milestoning Parameters in Query Builder Parameter Panel

- [#3360](https://github.com/finos/legend-studio/pull/3360) [`643756b`](https://github.com/finos/legend-studio/commit/643756bfb875156529f2967934926dcb89024aba) ([@travisstebbins](https://github.com/travisstebbins)) - Add button to copy filter list values

## 4.14.61

### Patch Changes

- [#3353](https://github.com/finos/legend-studio/pull/3353) [`c4b47d7`](https://github.com/finos/legend-studio/commit/c4b47d7508ba3bca6269ff98493c2e1b868f118b) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Adding Query Chat in QueryBuilderUnsupportedQueryEditor

## 4.14.60

## 4.14.59

### Patch Changes

- [#3328](https://github.com/finos/legend-studio/pull/3328) [`f784dab`](https://github.com/finos/legend-studio/commit/f784dab85eb1411338b54415e768f3d79759b447) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bugs with post-filter panel and filter by

- [#3339](https://github.com/finos/legend-studio/pull/3339) [`6b6f5c2`](https://github.com/finos/legend-studio/commit/6b6f5c26d67a45b5f8ac403561a2e2d29023ed41) ([@travisstebbins](https://github.com/travisstebbins)) - Fix handling of DND for different element types in filter and post-filter panels and fix post-filter panel styling

## 4.14.58

### Patch Changes

- [#3330](https://github.com/finos/legend-studio/pull/3330) [`6aacb30`](https://github.com/finos/legend-studio/commit/6aacb30d7202378cec8baa0b9eb89b041f16f12d) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Removing dialog from Query Chat and adding it as a panel.

## 4.14.57

## 4.14.56

### Patch Changes

- [#3313](https://github.com/finos/legend-studio/pull/3313) [`034a3c4`](https://github.com/finos/legend-studio/commit/034a3c40a22f94d0dd8647f97c866d0a25ddc1e5) ([@travisstebbins](https://github.com/travisstebbins)) - Restyle post-filter panel

## 4.14.55

### Patch Changes

- [#3308](https://github.com/finos/legend-studio/pull/3308) [`a2c7a31`](https://github.com/finos/legend-studio/commit/a2c7a31f3d79e04dbbad14478b09a3d02ce2b4cf) ([@travisstebbins](https://github.com/travisstebbins)) - Fix multi-execution context service query builder properties panel styling

- [#3309](https://github.com/finos/legend-studio/pull/3309) [`93d90bb`](https://github.com/finos/legend-studio/commit/93d90bb01885f7de2d63441d722151f50ed4b2e8) ([@travisstebbins](https://github.com/travisstebbins)) - Result panel "filter by" produces incorrect list

## 4.14.54

## 4.14.53

### Patch Changes

- [#3297](https://github.com/finos/legend-studio/pull/3297) [`db471ef`](https://github.com/finos/legend-studio/commit/db471ef43040a9aac7de8f9f4b64feaeb840091c) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support reset query content also will reset milestoning config.

  StartDate and EndDate parameters should be undeletable if used in query.

  Hide avaialble parameter and constant lists when choosing allVersions

- [#3294](https://github.com/finos/legend-studio/pull/3294) [`b897478`](https://github.com/finos/legend-studio/commit/b897478dead43581b62b4b14e0a716b6dc6af2c9) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - make milestoning param value editable in Query Option

## 4.14.52

### Patch Changes

- [#3289](https://github.com/finos/legend-studio/pull/3289) [`55cbb56`](https://github.com/finos/legend-studio/commit/55cbb56e63de03f3f52e597858ecff750c286952) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support project() variants

- [#3285](https://github.com/finos/legend-studio/pull/3285) [`2dd80ef`](https://github.com/finos/legend-studio/commit/2dd80efd96c6cdaf8e3923c1d7587f1cabfbffaf) ([@travisstebbins](https://github.com/travisstebbins)) - Display filter values as editable values with blue underlined text

## 4.14.51

## 4.14.50

## 4.14.49

### Patch Changes

- [#3264](https://github.com/finos/legend-studio/pull/3264) [`c6cb21e`](https://github.com/finos/legend-studio/commit/c6cb21ef2f04250dcafb915ca521ea46923f35f8) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND of projection column to post-filter panel right-side value

- [#3237](https://github.com/finos/legend-studio/pull/3237) [`37a55f0`](https://github.com/finos/legend-studio/commit/37a55f0e74ca066aacf38c1800444df092f05f5f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable default value flow for milestoning parameters

## 4.14.48

### Patch Changes

- [#3230](https://github.com/finos/legend-studio/pull/3230) [`da4fc7b`](https://github.com/finos/legend-studio/commit/da4fc7bd8033bb85b7151fcd8131d319e723c368) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add milestoning setup in Query Option

## 4.14.47

### Patch Changes

- [#3250](https://github.com/finos/legend-studio/pull/3250) [`875fb85`](https://github.com/finos/legend-studio/commit/875fb8575cd2f47886229741d21789efb44b771b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix filter by on grid on boolean values by moving format logic to formater.

## 4.14.46

### Patch Changes

- [#3226](https://github.com/finos/legend-studio/pull/3226) [`0a3b770`](https://github.com/finos/legend-studio/commit/0a3b77029ef8a78bcfb8f8d46b53b037aa3798b8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable UI support for percentile aggregation

## 4.14.45

### Patch Changes

- [#3240](https://github.com/finos/legend-studio/pull/3240) [`4297b70`](https://github.com/finos/legend-studio/commit/4297b70c87a26c417df52bdb27b3716a35f9ba85) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix default value condition for adding post filter on aggregation column.

## 4.14.44

### Patch Changes

- [#3215](https://github.com/finos/legend-studio/pull/3215) [`2adf0f4`](https://github.com/finos/legend-studio/commit/2adf0f4a8900c3a954d42f6872140d8f48b5e612) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Column names automatically change to be unique when an aggregation is added

- [#3228](https://github.com/finos/legend-studio/pull/3228) [`02b9c59`](https://github.com/finos/legend-studio/commit/02b9c590c4b140ca5a297b94211921421770e8ba) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix explorer tree is not showing all properties while scrolling

## 4.14.43

## 4.14.42

### Patch Changes

- [#3221](https://github.com/finos/legend-studio/pull/3221) [`964a8d9`](https://github.com/finos/legend-studio/commit/964a8d90628d3995c05281c2e57854e9b00d9386) ([@travisstebbins](https://github.com/travisstebbins)) - Don't allow duplicate numbers by entering '.0' at the end of an existing integer in list

## 4.14.41

### Patch Changes

- [#3181](https://github.com/finos/legend-studio/pull/3181) [`e2863b7`](https://github.com/finos/legend-studio/commit/e2863b77923fc5e9770722bbc7131f2f3d5e5bf9) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable default value flow for milestoning parameters

- [#3198](https://github.com/finos/legend-studio/pull/3198) [`b60c5cf`](https://github.com/finos/legend-studio/commit/b60c5cf844d34d26e9d5f5421020907afaf061bc) ([@travisstebbins](https://github.com/travisstebbins)) - Optimize is in/is not in filter editor

## 4.14.40

## 4.14.39

### Patch Changes

- [#3180](https://github.com/finos/legend-studio/pull/3180) [`cee0732`](https://github.com/finos/legend-studio/commit/cee073263cb9775856170f23bf76471df41c6979) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance is in/is not in filter for enums

- [#3185](https://github.com/finos/legend-studio/pull/3185) [`ff7e957`](https://github.com/finos/legend-studio/commit/ff7e957cf23e58d5e3ea8d00188122479729bfdb) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND into entire fetch structure panel

## 4.14.38

### Patch Changes

- [#3148](https://github.com/finos/legend-studio/pull/3148) [`8e2efa7`](https://github.com/finos/legend-studio/commit/8e2efa74d73d57f321308e3b795ad938d868b3ff) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add milestoning setup in `query options`

- [#3170](https://github.com/finos/legend-studio/pull/3170) [`03bedff`](https://github.com/finos/legend-studio/commit/03bedff88acb177fe3512ad091431386400354c7) ([@travisstebbins](https://github.com/travisstebbins)) - Fix light mode selector input height

- [#3173](https://github.com/finos/legend-studio/pull/3173) [`052f22e`](https://github.com/finos/legend-studio/commit/052f22e4c6b91a1f57ea48cad4b5a15111a3f453) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Change the query builder results panel loading indicator.

## 4.14.37

## 4.14.36

### Patch Changes

- [#3152](https://github.com/finos/legend-studio/pull/3152) [`a8ed0c6`](https://github.com/finos/legend-studio/commit/a8ed0c65e7b0fab5139124ae781180790e71d8a7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Move watermark inside Query Options

- [#3146](https://github.com/finos/legend-studio/pull/3146) [`45fd4af`](https://github.com/finos/legend-studio/commit/45fd4afe2484a1ac8eecd9f06668fc7094137b52) ([@travisstebbins](https://github.com/travisstebbins)) - Update query builder setup to use text instead of icons

- [#3155](https://github.com/finos/legend-studio/pull/3155) [`98dc893`](https://github.com/finos/legend-studio/commit/98dc893935497060ab6a5c26cd20f18c4dbc7d42) ([@travisstebbins](https://github.com/travisstebbins)) - Sort selectors for BasicQueryBuilder, ClassQueryBuilder, MappingQueryBuilder, and ServiceQueryBuilder components

- [#3094](https://github.com/finos/legend-studio/pull/3094) [`1289579`](https://github.com/finos/legend-studio/commit/12895798774e0123463a96d94799bc676020ec1f) ([@travisstebbins](https://github.com/travisstebbins)) - Don't set default values for filter/post-filter items

## 4.14.35

## 4.14.34

### Patch Changes

- [#3147](https://github.com/finos/legend-studio/pull/3147) [`31e07c3d1`](https://github.com/finos/legend-studio/commit/31e07c3d10e5707f5bbcf6d153e4bb5f495097ed) ([@travisstebbins](https://github.com/travisstebbins)) - Fix styling of filter panel exists node derived property button

## 4.14.33

### Patch Changes

- [#3126](https://github.com/finos/legend-studio/pull/3126) [`c15698ece`](https://github.com/finos/legend-studio/commit/c15698ece1aeee338f1e3c6b66883f8e90c1a90c) ([@travisstebbins](https://github.com/travisstebbins)) - Restyle query filter panel

## 4.14.32

### Patch Changes

- [#3114](https://github.com/finos/legend-studio/pull/3114) [`53c105718`](https://github.com/finos/legend-studio/commit/53c105718413b37fbbf7913996fd01faa5c80a21) ([@travisstebbins](https://github.com/travisstebbins)) - Give column name editor its own lifecycle and trim column names

## 4.14.31

### Patch Changes

- [#3125](https://github.com/finos/legend-studio/pull/3125) [`a35a45e96`](https://github.com/finos/legend-studio/commit/a35a45e96ef8b444e8e2b33d66f666dc4e8d9134) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Change fetch structure wording to Columns, Class Properties for TDS, Graph Fetch

- [#3115](https://github.com/finos/legend-studio/pull/3115) [`9137ac232`](https://github.com/finos/legend-studio/commit/9137ac2323d676da92261fab49f556698878f8c9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for typed project function (relation feature).

## 4.14.30

## 4.14.29

### Patch Changes

- [#3113](https://github.com/finos/legend-studio/pull/3113) [`394876bcb`](https://github.com/finos/legend-studio/commit/394876bcb5db3b05ea8c6757d7fa349893749aa7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove query builder status bar

- [#3109](https://github.com/finos/legend-studio/pull/3109) [`bb5850be7`](https://github.com/finos/legend-studio/commit/bb5850be7e6687b06587217617d317e98e40a382) ([@travisstebbins](https://github.com/travisstebbins)) - Don't allow empty column names

## 4.14.28

## 4.14.27

### Patch Changes

- [#3099](https://github.com/finos/legend-studio/pull/3099) [`fb4fe1ef0`](https://github.com/finos/legend-studio/commit/fb4fe1ef0c44f8f14d5d4171822982c397d90e21) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support weighted average aggregation function as a custom aggregation function in ag grid

## 4.14.26

### Patch Changes

- [#3083](https://github.com/finos/legend-studio/pull/3083) [`e2d4a69a1`](https://github.com/finos/legend-studio/commit/e2d4a69a192e9241a1f0b56c43a21ed9626e89fb) ([@travisstebbins](https://github.com/travisstebbins)) - No default parameter name

- [#3085](https://github.com/finos/legend-studio/pull/3085) [`c9a32ba36`](https://github.com/finos/legend-studio/commit/c9a32ba366d5c84d63ee2612222effd0005064fd) ([@travisstebbins](https://github.com/travisstebbins)) - No default constant name

## 4.14.25

## 4.14.24

### Patch Changes

- [#3063](https://github.com/finos/legend-studio/pull/3063) [`39efcd4f7`](https://github.com/finos/legend-studio/commit/39efcd4f767db8738bf97f48007f0bbee7f81812) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the issue of not showing mapped properties whose property mapping points to class mapping of subtypes in the explorer tree

## 4.14.23

## 4.14.22

### Patch Changes

- [#3044](https://github.com/finos/legend-studio/pull/3044) [`d6d63b0d9`](https://github.com/finos/legend-studio/commit/d6d63b0d9aafd29e30859ada8aaedbcdfab8348d) ([@travisstebbins](https://github.com/travisstebbins)) - Fix initial empty query error when new query is opened

- [#3041](https://github.com/finos/legend-studio/pull/3041) [`c8c79fdb4`](https://github.com/finos/legend-studio/commit/c8c79fdb4c20208c910d025454aa3c529d060d59) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance window column modal

## 4.14.21

## 4.14.20

### Patch Changes

- [#3038](https://github.com/finos/legend-studio/pull/3038) [`598297842`](https://github.com/finos/legend-studio/commit/5982978427b58f874a054388807c4c289aae6eaf) ([@travisstebbins](https://github.com/travisstebbins)) - Fix derived constant lambda editor colors in light mode

- [#3008](https://github.com/finos/legend-studio/pull/3008) [`bb233a4b4`](https://github.com/finos/legend-studio/commit/bb233a4b43e3ff9bd90383ebd818c9852a71a4b8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support loading template query from Query Loader

## 4.14.19

### Patch Changes

- [#3030](https://github.com/finos/legend-studio/pull/3030) [`9d0e67b3f`](https://github.com/finos/legend-studio/commit/9d0e67b3fbe7dd66bde9f6fc24a029b1fa649ec7) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance parameters modal

- [#3021](https://github.com/finos/legend-studio/pull/3021) [`e16b1c8bd`](https://github.com/finos/legend-studio/commit/e16b1c8bd4a0cdbafbcc0185f8f2cd10532befe7) ([@travisstebbins](https://github.com/travisstebbins)) - Allow DND from entire fetch panel structure column row

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

- [#3031](https://github.com/finos/legend-studio/pull/3031) [`73f698d36`](https://github.com/finos/legend-studio/commit/73f698d36a183904d5b731981f61d22a1b2d1e0a) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance constants modal

- [#3032](https://github.com/finos/legend-studio/pull/3032) [`61a95131c`](https://github.com/finos/legend-studio/commit/61a95131c5842445933785bbeb2167db127a0551) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance watermark modal

## 4.14.18

## 4.14.17

## 4.14.16

## 4.14.15

### Patch Changes

- [#3005](https://github.com/finos/legend-studio/pull/3005) [`3b6e37db4`](https://github.com/finos/legend-studio/commit/3b6e37db47beb28f86cfa5c4ac2cf4e8620f1e20) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Uplift query search and include owner in search.

## 4.14.14

## 4.14.13

### Patch Changes

- [#2994](https://github.com/finos/legend-studio/pull/2994) [`4f96e2f9c`](https://github.com/finos/legend-studio/commit/4f96e2f9c11efd8486630c0fb4ad6a5862b24dc1) ([@travisstebbins](https://github.com/travisstebbins)) - Restyle fetch structure and filter panels

- [#2995](https://github.com/finos/legend-studio/pull/2995) [`5f2063387`](https://github.com/finos/legend-studio/commit/5f20633875de4cb4aeedc333100ae8647bb360bb) ([@travisstebbins](https://github.com/travisstebbins)) - Close explorer property search modal on blur

- [#2979](https://github.com/finos/legend-studio/pull/2979) [`121acae72`](https://github.com/finos/legend-studio/commit/121acae726647613e427302f8533ad0b6226bc63) ([@gs-jp1](https://github.com/gs-jp1)) - remove code duplication in calendars

## 4.14.12

### Patch Changes

- [#2993](https://github.com/finos/legend-studio/pull/2993) [`75e01f604`](https://github.com/finos/legend-studio/commit/75e01f60466a525b85dfef84d7be4d48625728b6) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query options modal sort order

## 4.14.11

### Patch Changes

- [#2986](https://github.com/finos/legend-studio/pull/2986) [`fb5c22df0`](https://github.com/finos/legend-studio/commit/fb5c22df043ca7a7bf000893a01fb84351c67135) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor query options modal to have Apply and Cancel buttons

- [#2988](https://github.com/finos/legend-studio/pull/2988) [`803439f7a`](https://github.com/finos/legend-studio/commit/803439f7a878c438bcc97eaa3815030b87838f9b) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance query builder property info tooltip

- [#2985](https://github.com/finos/legend-studio/pull/2985) [`d0f701225`](https://github.com/finos/legend-studio/commit/d0f701225f18ffd0aaf0346754843d2314e026f1) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support edit grammar with parser errors in the expanded/pop-up lambda editor

## 4.14.10

### Patch Changes

- [#2965](https://github.com/finos/legend-studio/pull/2965) [`c6dc1281b`](https://github.com/finos/legend-studio/commit/c6dc1281b120e73cc7489a5a85897dfaa667700f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support undo/redo action in query builder

## 4.14.9

### Patch Changes

- [#2969](https://github.com/finos/legend-studio/pull/2969) [`e7b7de17f`](https://github.com/finos/legend-studio/commit/e7b7de17fb3d2639f948e96c93d06d7aa131ded9) ([@travisstebbins](https://github.com/travisstebbins)) - Clean up fetch structure panel

## 4.14.8

## 4.14.7

## 4.14.6

### Patch Changes

- [#2966](https://github.com/finos/legend-studio/pull/2966) [`261c7e6d8`](https://github.com/finos/legend-studio/commit/261c7e6d83ac725afac854cbc5391a097acc8948) ([@travisstebbins](https://github.com/travisstebbins)) - Disable "View Query Usage..." button if extra query usage not configured

- [#2962](https://github.com/finos/legend-studio/pull/2962) [`506a09cda`](https://github.com/finos/legend-studio/commit/506a09cdab4e58f863e2a3808e03fd1eb7bd2813) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - add loading indicator for export csv

## 4.14.5

## 4.14.4

## 4.14.3

## 4.14.2

## 4.14.1

## 4.14.0

### Minor Changes

- [#2923](https://github.com/finos/legend-studio/pull/2923) [`f557af7b1`](https://github.com/finos/legend-studio/commit/f557af7b1ce0bfe879703c0ada0bd038bbec86c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Leverage DownloadHelper with service worker enabled to export query data to handle large streams of data.

## 4.13.14

## 4.13.13

## 4.13.12

## 4.13.11

### Patch Changes

- [#2889](https://github.com/finos/legend-studio/pull/2889) [`5283a043f`](https://github.com/finos/legend-studio/commit/5283a043f311434db38eecac8c0f34947a1f24fc) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support showing all tagged values of Class in query builder info tooltip

## 4.13.10

### Patch Changes

- [#2886](https://github.com/finos/legend-studio/pull/2886) [`6b55cc6a8`](https://github.com/finos/legend-studio/commit/6b55cc6a82d9d22f538365a2533dab6b18b51d93) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Read meta::pure::functions::date::firstDayOfYear as a Date function

- [#2894](https://github.com/finos/legend-studio/pull/2894) [`9c1fe534f`](https://github.com/finos/legend-studio/commit/9c1fe534f8ec3e96b7ff67bc4a0ee900ba3c4c7a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Format multi executed sqls.

## 4.13.9

## 4.13.8

## 4.13.7

### Patch Changes

- [#2868](https://github.com/finos/legend-studio/pull/2868) [`be2544dc9`](https://github.com/finos/legend-studio/commit/be2544dc954f7a7abe22624fed678faf8ed152d0) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Removing Modal From Query Chat.

## 4.13.6

## 4.13.5

### Patch Changes

- [#2852](https://github.com/finos/legend-studio/pull/2852) [`9b5fa7282`](https://github.com/finos/legend-studio/commit/9b5fa7282767d5a6979505444ab13e77f39d26ab) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Minor improvements on Data-Access-Overview for warehouse entitlements

## 4.13.4

### Patch Changes

- [#2838](https://github.com/finos/legend-studio/pull/2838) [`3cd01d3de`](https://github.com/finos/legend-studio/commit/3cd01d3de7c1fbc9d40305f6d1be0c81d07175f5) ([@gayathrir11](https://github.com/gayathrir11)) - Add tooltip information for root class

- [#2839](https://github.com/finos/legend-studio/pull/2839) [`70125aaa9`](https://github.com/finos/legend-studio/commit/70125aaa9ef329219fefec49e05ca383fcc4810a) ([@gayathrir11](https://github.com/gayathrir11)) - Perist filter condition value for `is in` and `is not in` operators

- [#2841](https://github.com/finos/legend-studio/pull/2841) [`f3c364681`](https://github.com/finos/legend-studio/commit/f3c36468198f6e21c9fffcfd6244a250964ad944) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Move warehouse-entitlement tab to the data-access-overview view

## 4.13.3

## 4.13.2

## 4.13.1

## 4.13.0

### Minor Changes

- [#2824](https://github.com/finos/legend-studio/pull/2824) [`1f5014b4c`](https://github.com/finos/legend-studio/commit/1f5014b4cce2e792f841327ad8dc914d289b204d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for `slice()` function.

## 4.12.0

### Minor Changes

- [#2820](https://github.com/finos/legend-studio/pull/2820) [`a7be472f8`](https://github.com/finos/legend-studio/commit/a7be472f88003cbb53217b4da4e23ec13422ced6) ([@gayathrir11](https://github.com/gayathrir11)) - Support getAllVersions() and getAllVersionsInRange() for milestoned root class

## 4.11.17

## 4.11.16

## 4.11.15

## 4.11.14

## 4.11.13

## 4.11.12

## 4.11.11

### Patch Changes

- [#2777](https://github.com/finos/legend-studio/pull/2777) [`9ccb8ae9d`](https://github.com/finos/legend-studio/commit/9ccb8ae9decbee4580efff4ff2c7f8da06f29545) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the CSS issue where it is unable to scroll down the graph fetch editor when properties don't fit the screen

## 4.11.10

### Patch Changes

- [#2772](https://github.com/finos/legend-studio/pull/2772) [`05d6609d7`](https://github.com/finos/legend-studio/commit/05d6609d747a2eab5807e8a85fddfeee927c1a8b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable set filters in tds result panel.

## 4.11.9

## 4.11.8

### Patch Changes

- [#2759](https://github.com/finos/legend-studio/pull/2759) [`237e8eb48`](https://github.com/finos/legend-studio/commit/237e8eb48061c612e474df154d33d674f6ff51ba) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a typo in QueryBuilderConfig flag

## 4.11.7

### Patch Changes

- [#2758](https://github.com/finos/legend-studio/pull/2758) [`e4dbad768`](https://github.com/finos/legend-studio/commit/e4dbad768b9168f11c62e4a9c0f9e7922657c031) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Create a flag in query builder config to enable/disable ag grid enterprise mode

## 4.11.6

### Patch Changes

- [#2752](https://github.com/finos/legend-studio/pull/2752) [`5e965925b`](https://github.com/finos/legend-studio/commit/5e965925bc2208324dcad26b6b68b5866de522a8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Utilize built-in context menu of ag-grid in enterprise mode

## 4.11.5

### Patch Changes

- [#2748](https://github.com/finos/legend-studio/pull/2748) [`6f0ee720f`](https://github.com/finos/legend-studio/commit/6f0ee720f6d2eddbc746d8755f9da732bad0d605) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Utilize enterprise ag-grid to fix the issue about filter by/out/copy wrong value

## 4.11.4

### Patch Changes

- [#2692](https://github.com/finos/legend-studio/pull/2692) [`c1fc52bb7`](https://github.com/finos/legend-studio/commit/c1fc52bb7e5f8c767caf7bde9dca21939fdba8e4) ([@gayathrir11](https://github.com/gayathrir11)) - Add query workflow information as a part of telemetry data we send to analytics

## 4.11.3

## 4.11.2

## 4.11.1

## 4.11.0

### Minor Changes

- [#2696](https://github.com/finos/legend-studio/pull/2696) [`479320c40`](https://github.com/finos/legend-studio/commit/479320c404aa75822e0dfc655e132943d8af28b0) ([@gayathrir11](https://github.com/gayathrir11)) - Unlock Ag grid enterprise features in query

### Patch Changes

- [#2703](https://github.com/finos/legend-studio/pull/2703) [`58a622da6`](https://github.com/finos/legend-studio/commit/58a622da62c425bbe045bdca2f78595aeb80e7e3) ([@gayathrir11](https://github.com/gayathrir11)) - Minor fixes to advanced query grid operations

## 4.10.2

### Patch Changes

- [#2685](https://github.com/finos/legend-studio/pull/2685) [`b398638ad`](https://github.com/finos/legend-studio/commit/b398638ad8755f4500a7371c4d05425df3eaf794) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix post filter on aggregation col with derivation

## 4.10.1

### Patch Changes

- [#2622](https://github.com/finos/legend-studio/pull/2622) [`cd3c88660`](https://github.com/finos/legend-studio/commit/cd3c886604dd84e17d8f2c7370bf7db9a4ec9c86) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fixed the issue where fails to target the correct row after sorting columns in query builder result panel

- [#2662](https://github.com/finos/legend-studio/pull/2662) [`351f356ec`](https://github.com/finos/legend-studio/commit/351f356ecbdb8a9ed0c0c0cdffa28fffa98e6707) ([@gayathrir11](https://github.com/gayathrir11)) - Fix DnD of nested group operation with exists filter

## 4.10.0

### Minor Changes

- [#2661](https://github.com/finos/legend-studio/pull/2661) [`6e5d37bc7`](https://github.com/finos/legend-studio/commit/6e5d37bc7b2d179ccc8039eae597e1cbe922b10f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Post-filter conditions to accept right vals to be column states.

### Patch Changes

- [#2664](https://github.com/finos/legend-studio/pull/2664) [`fbaf61fe8`](https://github.com/finos/legend-studio/commit/fbaf61fe8518670a8f987fcbe935283f85eb5f92) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix calculating return type for derived projections containing const/params

## 4.9.4

### Patch Changes

- [#2655](https://github.com/finos/legend-studio/pull/2655) [`22c1fe964`](https://github.com/finos/legend-studio/commit/22c1fe96447713a0a2c32a9523716772a2ebbb51) ([@gayathrir11](https://github.com/gayathrir11)) - Support calendar aggregation end Date to accept Date functions

- [#2654](https://github.com/finos/legend-studio/pull/2654) [`1ae9ce88a`](https://github.com/finos/legend-studio/commit/1ae9ce88ab62d2db8706f40f4d779abb392a85b9) ([@gayathrir11](https://github.com/gayathrir11)) - Fix issue with casting of subType when property mapping points to class mapping of subType in projection and graph-fetch

## 4.9.3

### Patch Changes

- [#2598](https://github.com/finos/legend-studio/pull/2598) [`c73c7cee6`](https://github.com/finos/legend-studio/commit/c73c7cee649b909850b8ddbed2f582edff1ff483) ([@gayathrir11](https://github.com/gayathrir11)) - Fix issue with casting of subType when property mapping points to class mapping of subType

## 4.9.2

## 4.9.1

## 4.9.0

### Minor Changes

- [#2637](https://github.com/finos/legend-studio/pull/2637) [`b8b1dfabb`](https://github.com/finos/legend-studio/commit/b8b1dfabb44760069bca2de9cef0512c0f61599a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add processing of if functions for calculated constants to resolve type.

### Patch Changes

- [#2639](https://github.com/finos/legend-studio/pull/2639) [`2116cc8f3`](https://github.com/finos/legend-studio/commit/2116cc8f3398d9f99714642e2879de2319da682a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix rendering null values and empty strings in query results.

## 4.8.0

### Minor Changes

- [#2617](https://github.com/finos/legend-studio/pull/2617) [`a2de12f1e`](https://github.com/finos/legend-studio/commit/a2de12f1e8fa16dbf8c708988f5b831b02ccb6fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enhance query derivaed projection performance by fetching lambda return types on initialization of query as well as updating when editing via lambda editor.

- [#2617](https://github.com/finos/legend-studio/pull/2617) [`a2de12f1e`](https://github.com/finos/legend-studio/commit/a2de12f1e8fa16dbf8c708988f5b831b02ccb6fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `onEditorBlur` to LambdaEditor when leaving editor.

### Patch Changes

- [#2612](https://github.com/finos/legend-studio/pull/2612) [`f69c77947`](https://github.com/finos/legend-studio/commit/f69c779476cc66100936ef46ab1e8fc22a145a5a) ([@gayathrir11](https://github.com/gayathrir11)) - Fix typeahead search for milestoned properties

## 4.7.4

## 4.7.3

### Patch Changes

- [#2614](https://github.com/finos/legend-studio/pull/2614) [`c33337790`](https://github.com/finos/legend-studio/commit/c33337790fb06d17ee2d5d72f2092825d69a88af) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Minor css improvements for query builder result set modifier text description

- [#2615](https://github.com/finos/legend-studio/pull/2615) [`41f4abd12`](https://github.com/finos/legend-studio/commit/41f4abd125f548d9c9031e909204f3d2f6f9cbb5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Format value of type number to include commas for more than 4 digits in query builder result panel

## 4.7.2

### Patch Changes

- [#2605](https://github.com/finos/legend-studio/pull/2605) [`1887f964f`](https://github.com/finos/legend-studio/commit/1887f964fd94805387dcb8690fb46a164148ebad) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add text descriptions in projection panel after setting result modifiers

- [#2604](https://github.com/finos/legend-studio/pull/2604) [`bc2f2d1b6`](https://github.com/finos/legend-studio/commit/bc2f2d1b6fe51038bf0311f112857a1e44962315) ([@gayathrir11](https://github.com/gayathrir11)) - Open parameter panel when you populate default milestoning dates.

## 4.7.1

### Patch Changes

- [#2589](https://github.com/finos/legend-studio/pull/2589) [`32a31249b`](https://github.com/finos/legend-studio/commit/32a31249b22081e5aacf55715335fd5c735d7b05) ([@gayathrir11](https://github.com/gayathrir11)) - Fix default milestoning dates getting added as parameters when they are defined as constants.

## 4.7.0

### Minor Changes

- [#2593](https://github.com/finos/legend-studio/pull/2593) [`1f8e593b9`](https://github.com/finos/legend-studio/commit/1f8e593b9d0ab25ccb1a1bd9bcd11029d0a028f9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable editing of calculated constants.

## 4.6.0

### Minor Changes

- [#2585](https://github.com/finos/legend-studio/pull/2585) [`3db1d1c5a`](https://github.com/finos/legend-studio/commit/3db1d1c5a30139daefe3c584419c7295ad359170) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Read calculated constants other than simple primitives.

### Patch Changes

- [#2579](https://github.com/finos/legend-studio/pull/2579) [`302e51d7b`](https://github.com/finos/legend-studio/commit/302e51d7b28d59b5bdd4e56fe4f4bf12e32d0c62) ([@gayathrir11](https://github.com/gayathrir11)) - Persist seconds field when zero seconds are provided for DateTime field in filter and post-filter values

## 4.5.1

### Patch Changes

- [#2584](https://github.com/finos/legend-studio/pull/2584) [`e3aaf7aeb`](https://github.com/finos/legend-studio/commit/e3aaf7aeb52c968298cdede6631c10d06bee1d44) ([@gayathrir11](https://github.com/gayathrir11)) - Fix DnD of exists filter for milestoned property.

## 4.5.0

### Minor Changes

- [#2441](https://github.com/finos/legend-studio/pull/2441) [`4ab805204`](https://github.com/finos/legend-studio/commit/4ab8052040e4cab0f2004ba872e5fbbb910c30a9) ([@Paarth002](https://github.com/Paarth002)) - Added form support for relational graph fetch execution nodes

### Patch Changes

- [#2574](https://github.com/finos/legend-studio/pull/2574) [`dc921d399`](https://github.com/finos/legend-studio/commit/dc921d3995dc71ad59d8d83cb4a1e7a908deff50) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where using previousDayOfWeek with adjust breaks the whole application.

## 4.4.0

### Minor Changes

- [#2570](https://github.com/finos/legend-studio/pull/2570) [`aada85b52`](https://github.com/finos/legend-studio/commit/aada85b524ce21856f73bc8d160afce362d0ca1a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `queryBuidlerConfig` and add config to `LegendQueryApplicationConfig` and `LegendStudioApplicationConfig`. Disable QueryChat with `TEMPORARY__disableQueryBuilderChat` flag.

## 4.3.9

## 4.3.8

## 4.3.7

## 4.3.6

## 4.3.5

### Patch Changes

- [#2522](https://github.com/finos/legend-studio/pull/2522) [`aee202542`](https://github.com/finos/legend-studio/commit/aee20254247f30db5688f839a8609bc833529296) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Save value spec collection values on click away.

## 4.3.4

### Patch Changes

- [#2518](https://github.com/finos/legend-studio/pull/2518) [`537783603`](https://github.com/finos/legend-studio/commit/537783603ab2425a7be3db46ba14134862efa72d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix the sort algorithm for sorting the query execution result by column

## 4.3.3

### Patch Changes

- [#2489](https://github.com/finos/legend-studio/pull/2489) [`acda3c2e5`](https://github.com/finos/legend-studio/commit/acda3c2e52f79f1b390fe3afccfd94477ca07ba2) ([@gayathrir11](https://github.com/gayathrir11)) - Support `in` filter operator for date primitive type.

## 4.3.2

## 4.3.1

### Patch Changes

- [#2483](https://github.com/finos/legend-studio/pull/2483) [`61ee843e5`](https://github.com/finos/legend-studio/commit/61ee843e57de8793c70ff5d3fd97884ff89146f2) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where failing to start filtering by current value after the column results are re-ordered

## 4.3.0

### Minor Changes

- [#2417](https://github.com/finos/legend-studio/pull/2417) [`e788d13e9`](https://github.com/finos/legend-studio/commit/e788d13e97d4f0e620a70ad4fbac88378df11f30) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support editing queries with `mapping` and `runtime` defined inline using `from()` function.

### Patch Changes

- [#2486](https://github.com/finos/legend-studio/pull/2486) [`a376e4c47`](https://github.com/finos/legend-studio/commit/a376e4c476040ef1041b5dac33b555a269dc2206) ([@Humaira-Hossain](https://github.com/Humaira-Hossain)) - Change modal footer button and chat button colour changed when toggled.

## 4.2.4

## 4.2.3

## 4.2.2

## 4.2.1

### Patch Changes

- [#2466](https://github.com/finos/legend-studio/pull/2466) [`addc5fc07`](https://github.com/finos/legend-studio/commit/addc5fc0712c9e2e088567054adc33e638c8ae42) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where failing to generate default value for service test parameter of type Byte.

## 4.2.0

### Minor Changes

- [#2430](https://github.com/finos/legend-studio/pull/2430) [`9b53ade77`](https://github.com/finos/legend-studio/commit/9b53ade77460a97fd3c197bd097671cc7a87d453) ([@gayathrir11](https://github.com/gayathrir11)) - Handle exists logic correctly in query

## 4.1.15

## 4.1.14

### Patch Changes

- [#2452](https://github.com/finos/legend-studio/pull/2452) [`f2103ffea`](https://github.com/finos/legend-studio/commit/f2103ffead542f83f1444b6fd1b0c699592f6860) ([@Humaira-Hossain](https://github.com/Humaira-Hossain)) - Patch query extension mechanism.

## 4.1.13

## 4.1.12

## 4.1.11

## 4.1.10

### Patch Changes

- [#2424](https://github.com/finos/legend-studio/pull/2424) [`01b2c6465`](https://github.com/finos/legend-studio/commit/01b2c64653091f065f037a5937da5bf8756272ba) ([@Humaira-Hossain](https://github.com/Humaira-Hossain)) - Add extension mechanism for query chat mode

## 4.1.9

### Patch Changes

- [#2428](https://github.com/finos/legend-studio/pull/2428) [`8a14acaeb`](https://github.com/finos/legend-studio/commit/8a14acaebaada77e36995d02222063cc2093a5d4) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Make links in query result panel clickable.

- [#2392](https://github.com/finos/legend-studio/pull/2392) [`6024e4a17`](https://github.com/finos/legend-studio/commit/6024e4a170be9d90132bb0298914ef0b413cbdd2) ([@Paarth002](https://github.com/Paarth002)) - Added form for global implementation in execution plan

## 4.1.8

### Patch Changes

- [#2415](https://github.com/finos/legend-studio/pull/2415) [`38e28d697`](https://github.com/finos/legend-studio/commit/38e28d6979fccaca4fd9b0bc8d371a110e623a49) ([@gayathrir11](https://github.com/gayathrir11)) - Fix processing of calendar function with nested date columns.

## 4.1.7

## 4.1.6

### Patch Changes

- [#2405](https://github.com/finos/legend-studio/pull/2405) [`eb6f0d44c`](https://github.com/finos/legend-studio/commit/eb6f0d44c93c0cab77b108b4b397f5b649d896ed) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix a bug that fails to display subtypes if a propertyMapping of type parent directly points to a child classMapping or more than one class mapping for that subtype ([#1437](https://github.com/finos/legend-studio/issues/1437)).

## 4.1.5

## 4.1.4

### Patch Changes

- [#1704](https://github.com/finos/legend-studio/pull/1704) [`8e25a9357`](https://github.com/finos/legend-studio/commit/8e25a9357aff4ca97978fe56454c7fd060b4df8a) ([@gayathrir11](https://github.com/gayathrir11)) - Fix clearing of compilation errors when we expand the lambda editor ([#1703](https://github.com/finos/legend-studio/issues/1703)).

## 4.1.3

### Patch Changes

- [#2368](https://github.com/finos/legend-studio/pull/2368) [`ae61fed8f`](https://github.com/finos/legend-studio/commit/ae61fed8f464de83d4e8ee18eb7f39602f7bcd2c) ([@Paarth002](https://github.com/Paarth002)) - Uplifted Execution plan viewer support for relational flow and added execution plan viewer support for flow control execution nodes

## 4.1.2

## 4.1.1

### Patch Changes

- [#2358](https://github.com/finos/legend-studio/pull/2358) [`dc34a3f3e`](https://github.com/finos/legend-studio/commit/dc34a3f3e169ec049b113e2d0bbf70ec84e3a8c4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle non string constant execution result values

## 4.1.0

### Minor Changes

- [#2321](https://github.com/finos/legend-studio/pull/2321) [`f0017123d`](https://github.com/finos/legend-studio/commit/f0017123d1798af73cef2a91b0af13bd1b9a831f) ([@gayathrir11](https://github.com/gayathrir11)) - Add extension mechanism for export query to other formats.

## 4.0.13

### Patch Changes

- [#2343](https://github.com/finos/legend-studio/pull/2343) [`8e1be63cd`](https://github.com/finos/legend-studio/commit/8e1be63cd6bc9af1e84a163fecf8638779f6930b) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Remove Binary Datatype from Dropdown

## 4.0.12

## 4.0.11

## 4.0.10

### Patch Changes

- [#2137](https://github.com/finos/legend-studio/pull/2137) [`3c2508388`](https://github.com/finos/legend-studio/commit/3c2508388af8b59554ab3aa44bccb92c4f7a04f1) ([@xannem](https://github.com/xannem)) - Add ability to filter by multiple cell values in query results

## 4.0.9

### Patch Changes

- [#2079](https://github.com/finos/legend-studio/pull/2079) [`dfc1ceb9c`](https://github.com/finos/legend-studio/commit/dfc1ceb9c7b38f877fe0b57cf7507df0407a458b) ([@xannem](https://github.com/xannem)) - Make filter and post-filter behavior clearer in query builder

## 4.0.8

## 4.0.7

## 4.0.6

## 4.0.5

## 4.0.4

### Patch Changes

- [#2281](https://github.com/finos/legend-studio/pull/2281) [`348d02a7a`](https://github.com/finos/legend-studio/commit/348d02a7abb6f56a0e1184d1eaa8abceb69320f9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `dateTimeFormat` to Serialization Config.

## 4.0.3

## 4.0.2

## 4.0.1

## 4.0.0

### Major Changes

- [#2234](https://github.com/finos/legend-studio/pull/2234) [`2dfd9339f`](https://github.com/finos/legend-studio/commit/2dfd9339fe1d581492d804319ea05a3405a20754) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** The current `LambdaEditor` component has replaced by a non-inline version of lambda editor that is always in expanded mode; the previous behavior is exposed via `InlineLambdaEditor` component. Also added a flag `autoFocus` to the component to gain focus upon first rendering.

### Patch Changes

- [#2242](https://github.com/finos/legend-studio/pull/2242) [`aaa8b3524`](https://github.com/finos/legend-studio/commit/aaa8b35245878684fc8cb0e04fdafc9afe31e21b) ([@horbe](https://github.com/horbe)) - Support additional and unknown mapping includes

- [#2253](https://github.com/finos/legend-studio/pull/2253) [`250117a21`](https://github.com/finos/legend-studio/commit/250117a217961075ef26d3bd4d5f2fe02104432c) ([@gayathrir11](https://github.com/gayathrir11)) - Support calendar aggregations for derivation columns

- [#2218](https://github.com/finos/legend-studio/pull/2218) [`0180db47e`](https://github.com/finos/legend-studio/commit/0180db47ea6f36070c8d4073cb2fbe7076af2f39) ([@gayathrir11](https://github.com/gayathrir11)) - Show only supported parameter or constant types in derived property editor

## 3.2.11

## 3.2.10

## 3.2.9

### Patch Changes

- [#2228](https://github.com/finos/legend-studio/pull/2228) [`2892517ce`](https://github.com/finos/legend-studio/commit/2892517cec73d5e03a41ace0b7076a7ade4f222a) ([@xannem](https://github.com/xannem)) - remove user limit for export query CSV results.

- [#2227](https://github.com/finos/legend-studio/pull/2227) [`6f047730d`](https://github.com/finos/legend-studio/commit/6f047730d20db8deea796a5a42f38b325344b3a6) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Utilize the `cancelUserExecution` API to cancel query execution both on the server's and client's side.

- [#2214](https://github.com/finos/legend-studio/pull/2214) [`64a06816c`](https://github.com/finos/legend-studio/commit/64a06816c51c0a635a87e8929cbde357d934d585) ([@gayathrir11](https://github.com/gayathrir11)) - Use previous calendar function parameter states when you change the calendar aggregation function

## 3.2.8

### Patch Changes

- [#2124](https://github.com/finos/legend-studio/pull/2124) [`a60eac463`](https://github.com/finos/legend-studio/commit/a60eac463f679c74ac3564480c04c127281fffeb) ([@xannem](https://github.com/xannem)) - Add show sql option allowing users to view generated sql for a query.

## 3.2.7

### Patch Changes

- [#2219](https://github.com/finos/legend-studio/pull/2219) [`774d74510`](https://github.com/finos/legend-studio/commit/774d74510dd75c1ebf94bb587b4bb6814474a6f3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Create an executable query for entitlements by using let statements to handle paraneters

## 3.2.6

## 3.2.5

## 3.2.4

## 3.2.3

### Patch Changes

- [#2183](https://github.com/finos/legend-studio/pull/2183) [`afd895c64`](https://github.com/finos/legend-studio/commit/afd895c64aab9c49b311f99b42667d917787564e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Update olap operation prefix to column name when changing operators

## 3.2.2

## 3.2.1

## 3.2.0

### Minor Changes

- [#2058](https://github.com/finos/legend-studio/pull/2058) [`b407f6d66`](https://github.com/finos/legend-studio/commit/b407f6d66aff1a38f3f31df122101ad9d753b3cf) ([@gayathrir11](https://github.com/gayathrir11)) - Make query loader interface consistent for various query workflows

## 3.1.0

### Minor Changes

- [#2143](https://github.com/finos/legend-studio/pull/2143) [`4511b5b76`](https://github.com/finos/legend-studio/commit/4511b5b76414030f358bfdd59e7472b2f42f20ba) ([@gayathrir11](https://github.com/gayathrir11)) - Add support for calendar aggreagte operations

## 3.0.8

### Patch Changes

- [#1994](https://github.com/finos/legend-studio/pull/1994) [`33e05b833`](https://github.com/finos/legend-studio/commit/33e05b833318df21cc9a8d51f71b5d83e021e03c) ([@xannem](https://github.com/xannem)) - Consolidate filter operations and track usage

## 3.0.7

### Patch Changes

- [#2148](https://github.com/finos/legend-studio/pull/2148) [`349dd7886`](https://github.com/finos/legend-studio/commit/349dd78864843f65a7d94b7a2b1066b454bd8d43) ([@gayathrir11](https://github.com/gayathrir11)) - Preserve query parameter state and query result state for unsupported queries.

## 3.0.6

## 3.0.5

## 3.0.4

## 3.0.3

### Patch Changes

- [#2101](https://github.com/finos/legend-studio/pull/2101) [`6d381f312`](https://github.com/finos/legend-studio/commit/6d381f312e61cf9d43e8e9f8a758da6203930180) ([@xannem](https://github.com/xannem)) - Add validation error for invalid olap column arrangement

## 3.0.2

## 3.0.1

## 3.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved all test utils to a separate export path `@finos/legend-query-builder/test`;

## 2.1.7

### Patch Changes

- [#2096](https://github.com/finos/legend-studio/pull/2096) [`f3ce8259a`](https://github.com/finos/legend-studio/commit/f3ce8259a1a307becc7f6f866173ddd59c27e32d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add form support for graphfetch with externalize ([#2095](https://github.com/finos/legend-studio/issues/2095))

- [#2120](https://github.com/finos/legend-studio/pull/2120) [`6950c021b`](https://github.com/finos/legend-studio/commit/6950c021bbadb4ad2cf9e980fe1b13d39f3335b4) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where QueryBuilderResultPanel column's width gets auto-resized if hovering over the mouse on cells.

## 2.1.6

## 2.1.5

## 2.1.4

## 2.1.3

## 2.1.2

## 2.1.1

## 2.1.0

### Minor Changes

- [#2076](https://github.com/finos/legend-studio/pull/2076) [`fba8785a4`](https://github.com/finos/legend-studio/commit/fba8785a4353716ec11248c347f41eb5ec69a740) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add export data support for graph fetch including with `externalize()`.

### Patch Changes

- [#1993](https://github.com/finos/legend-studio/pull/1993) [`65dffc460`](https://github.com/finos/legend-studio/commit/65dffc460e64fe89045ea766755bfde3bfff5b91) ([@xannem](https://github.com/xannem)) - Enable drag-and-drop only when the handler is grabbed

## 2.0.1

### Patch Changes

- [#2056](https://github.com/finos/legend-studio/pull/2056) [`7c73a8385`](https://github.com/finos/legend-studio/commit/7c73a83851416279351444f60d546a00425daf5f) ([@xannem](https://github.com/xannem)) - Validation for query window function duplicate column names

## 2.0.0

### Major Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed query builder events:

  - `editor.execution.run-query.launch` -> `query-builder.run-query.launch`
  - `editor.execution.generate-plan.launch` -> `query-builder.generate-plan.launch`
  - `editor.execution.debug-plan.launch` -> `query-builder.debug-plan.launch`
  - `editor.execution.run-query.success` -> `query-builder.run-query.success`
  - `editor.execution.generate-plan.success` -> `query-builder.generate-plan.success`
  - `editor.execution.debug-plan.success` -> `query-builder.debug-plan.success`
  - `graph-manager.execution.build-plan.success` -> `query-builder.build-plan.success`

### Minor Changes

- [#2062](https://github.com/finos/legend-studio/pull/2062) [`9543da9e5`](https://github.com/finos/legend-studio/commit/9543da9e5bb86e48f99d277243e6423173494ac7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for editing pure serialization config of type `AlloySerializationConfig`.
  Add processing support for graph fetch with `externalize()` serialization.

## 1.0.6

## 1.0.5

## 1.0.4

## 1.0.3

### Patch Changes

- [#1968](https://github.com/finos/legend-studio/pull/1968) [`eca4beca2`](https://github.com/finos/legend-studio/commit/eca4beca2519db2266ffabfe7fbb7f1f6a2ca863) ([@xannem](https://github.com/xannem)) - Add tests for expected behavior for entry of negative numbers

- [#1984](https://github.com/finos/legend-studio/pull/1984) [`c9bcf3d44`](https://github.com/finos/legend-studio/commit/c9bcf3d44c2a36f1564aa9ad331d70a2f6fd6a3b) ([@gayathrir11](https://github.com/gayathrir11)) - Save query execution results when you switch to text mode and back in query builder.

- [#1968](https://github.com/finos/legend-studio/pull/1968) [`eca4beca2`](https://github.com/finos/legend-studio/commit/eca4beca2519db2266ffabfe7fbb7f1f6a2ca863) ([@xannem](https://github.com/xannem)) - Make entry of negative numbers in inputs easier for user.

## 1.0.2

### Patch Changes

- [#2037](https://github.com/finos/legend-studio/pull/2037) [`765f50cb5`](https://github.com/finos/legend-studio/commit/765f50cb580cb2edf094fbf80a612cb3c78ff2aa) ([@xannem](https://github.com/xannem)) - Fix for allowing column names that include '.' to render data

- [#2005](https://github.com/finos/legend-studio/pull/2005) [`eceebdc42`](https://github.com/finos/legend-studio/commit/eceebdc42556abe802154e5b42fc40b84bf98abd) ([@gayathrir11](https://github.com/gayathrir11)) - Save parameter value state when you switch to text mode and back in query builder

## 1.0.1

## 1.0.0

### Major Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `*Telemetry` and `*EventService` wrappers around `TelemetryService` and `EventService` respectively to `*TelemetryHelper` and `*EventHelper` respectively.

## 0.6.33

### Patch Changes

- [#1990](https://github.com/finos/legend-studio/pull/1990) [`da47de951`](https://github.com/finos/legend-studio/commit/da47de9510525a8714692786c187c4e7fd838f83) ([@xannem](https://github.com/xannem)) - Restore source information of errors in query builder text editor.

- [#1997](https://github.com/finos/legend-studio/pull/1997) [`a56ca9065`](https://github.com/finos/legend-studio/commit/a56ca906553ace05f1c2bb1bb74ec5b3784e18b0) ([@gayathrir11](https://github.com/gayathrir11)) - Persist user preferences for `editorTheme` and `showPostFilterPanel`.

## 0.6.32

## 0.6.31

### Patch Changes

- [#1974](https://github.com/finos/legend-studio/pull/1974) [`fc7281c0b`](https://github.com/finos/legend-studio/commit/fc7281c0b83a06c7ebaa875ba1b521c8029840f6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - default parameter of type `DATE` and `DATETIME` to the function `now()` and `StrictDate` to `today()`

## 0.6.30

## 0.6.29

## 0.6.28

### Patch Changes

- [#1942](https://github.com/finos/legend-studio/pull/1942) [`868774e24`](https://github.com/finos/legend-studio/commit/868774e2445d4e644bc735c3bf5e0ea29419ca9d) ([@xannem](https://github.com/xannem)) - Fixes re-rendering of query builder results data table.

## 0.6.27

### Patch Changes

- [#1934](https://github.com/finos/legend-studio/pull/1934) [`e22a6db89`](https://github.com/finos/legend-studio/commit/e22a6db89875bcad7302839ac02a047f9b9f20d0) ([@xannem](https://github.com/xannem)) - Add tests for expected query builder behavior.

- [#1916](https://github.com/finos/legend-studio/pull/1916) [`66aebc576`](https://github.com/finos/legend-studio/commit/66aebc57678dd65024ade037932dc9b0fd3b402a) ([@xannem](https://github.com/xannem)) - Only show parameter types that match derived property types, and show humanized version of date::adjust functions.

## 0.6.26

## 0.6.25

### Patch Changes

- [#1911](https://github.com/finos/legend-studio/pull/1911) [`418d96ab7`](https://github.com/finos/legend-studio/commit/418d96ab772f2fab5ffd89ed8c34b96a7593e1b9) ([@xannem](https://github.com/xannem)) - Clarify status of sorting column in query.

- [#1909](https://github.com/finos/legend-studio/pull/1909) [`130d068d0`](https://github.com/finos/legend-studio/commit/130d068d0932dde5786ecf8de6dacf2bffcc6143) ([@xannem](https://github.com/xannem)) - Do not add properties with existing same name/path when user right clicks 'add properties to fetch structure'.

## 0.6.24

### Patch Changes

- [#1896](https://github.com/finos/legend-studio/pull/1896) [`c5d19c222`](https://github.com/finos/legend-studio/commit/c5d19c22252fbca2ba902b048726964e7a1d3971) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Minor improvements for checking entitlements.

## 0.6.23

### Patch Changes

- [#1885](https://github.com/finos/legend-studio/pull/1885) [`652450d2c`](https://github.com/finos/legend-studio/commit/652450d2c4ca38e4c20f037fcbf989c0660993d0) ([@gayathrir11](https://github.com/gayathrir11)) - Fix showing preview data for milestoned proeprties.

- [#1882](https://github.com/finos/legend-studio/pull/1882) [`87c71c559`](https://github.com/finos/legend-studio/commit/87c71c5592e4d1cbcc04ef9d915d7ac2f072ad1f) ([@xannem](https://github.com/xannem)) - Styling feedbacks for query upon closing and running.

## 0.6.22

## 0.6.21

### Patch Changes

- [#1873](https://github.com/finos/legend-studio/pull/1873) [`1a5080f89`](https://github.com/finos/legend-studio/commit/1a5080f8914b1827e2f360379f5170f5683453e3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Display execution time using `prettyDuration`.

## 0.6.20

### Patch Changes

- [#1867](https://github.com/finos/legend-studio/pull/1867) [`df98cc531`](https://github.com/finos/legend-studio/commit/df98cc5318d4ece60c6694866ac0304a61b3fd2a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support check entitlements in query builder.

## 0.6.19

### Patch Changes

- [#1863](https://github.com/finos/legend-studio/pull/1863) [`8cc899318`](https://github.com/finos/legend-studio/commit/8cc899318374df074cf934cd09a72c3c2bea312c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support TDS sort for any tds column not just projection columns.

- [#1859](https://github.com/finos/legend-studio/pull/1859) [`d8b85ff06`](https://github.com/finos/legend-studio/commit/d8b85ff066d8743d96c9f9edbf2875a062847e00) ([@xannem](https://github.com/xannem)) - Add loading indicator for when user closes text-mode query and fixes flickering blank panels [#1853](https://github.com/finos/legend-studio/issues/1853)

- [#1860](https://github.com/finos/legend-studio/pull/1860) [`d096134b2`](https://github.com/finos/legend-studio/commit/d096134b2f1a290aa0bd7f3b35a264c37abdb686) ([@xannem](https://github.com/xannem)) - Add button icon to clear all projection columns in query builder.

## 0.6.18

### Patch Changes

- [#1856](https://github.com/finos/legend-studio/pull/1856) [`707a7a622`](https://github.com/finos/legend-studio/commit/707a7a6223e2d65b471dca9efb967da6fd125739) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add text/protocol and documentation options to advanced dropdown in query builder.

## 0.6.17

## 0.6.16

### Patch Changes

- [#1730](https://github.com/finos/legend-studio/pull/1730) [`0026b7986`](https://github.com/finos/legend-studio/commit/0026b79867b8783fc507618e8a0131c7021b018e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improve query execution test flow.

- [#1669](https://github.com/finos/legend-studio/pull/1669) [`04bec8146`](https://github.com/finos/legend-studio/commit/04bec8146730311355d9debe77f28db79d4b800c) ([@xannem](https://github.com/xannem)) - Light mode styling fixes in query builder and allow new line delimiter for query filter value spec.

## 0.6.15

## 0.6.14

## 0.6.13

## 0.6.12

## 0.6.11

## 0.6.10

## 0.6.9

## 0.6.8

### Patch Changes

- [#1570](https://github.com/finos/legend-studio/pull/1570) [`324ef980b`](https://github.com/finos/legend-studio/commit/324ef980be7258f28508f14d46cdccde4c303610) ([@gs-gunjan](https://github.com/gs-gunjan)) - Support service queries with optional mapping and runtime.

## 0.6.7

## 0.6.6

## 0.6.5

## 0.6.4

## 0.6.3

### Patch Changes

- [#1708](https://github.com/finos/legend-studio/pull/1708) [`56e287e57`](https://github.com/finos/legend-studio/commit/56e287e57bc98c37c813c5d924c01955cec38d68) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support DnD from `fetch structure` to `fitler` panel to create a new logical group.

## 0.6.2

### Patch Changes

- [#1700](https://github.com/finos/legend-studio/pull/1700) [`9b2e9b698`](https://github.com/finos/legend-studio/commit/9b2e9b69860246faae068c219d936f68bb242302) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where datetime values are not provided with seconds.

- [#1705](https://github.com/finos/legend-studio/pull/1705) [`048271628`](https://github.com/finos/legend-studio/commit/0482716286d64f6305e0a6836037751c65fcfe8f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug with the cursor when editing `filter` and `post filter` text input value ([#1594](https://github.com/finos/legend-studio/issues/1594)).

## 0.6.1

## 0.6.0

### Minor Changes

- [#1691](https://github.com/finos/legend-studio/pull/1691) [`85aef2dfe`](https://github.com/finos/legend-studio/commit/85aef2dfe531188a87687352541e52f97d6018ec) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Disable deleting variables if used in query.

## 0.5.0

### Minor Changes

- [#1627](https://github.com/finos/legend-studio/pull/1627) [`fac6a9cc8`](https://github.com/finos/legend-studio/commit/fac6a9cc842cb6ed7a60b65e900dc33015f5f5e9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for constants in query builder.

### Patch Changes

- [#1680](https://github.com/finos/legend-studio/pull/1680) [`ff01c821a`](https://github.com/finos/legend-studio/commit/ff01c821a249d87af943941e9fbb2a528016a334) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix incorrectly creating parameters for milestone date values when not required

- [#1682](https://github.com/finos/legend-studio/pull/1682) [`aa6665463`](https://github.com/finos/legend-studio/commit/aa6665463c710b2e9e4f8f80aa929aa8b6a15fb1) ([@xannem](https://github.com/xannem)) - fix: keeping query states when switching service execution contexts

## 0.4.4

### Patch Changes

- [#1673](https://github.com/finos/legend-studio/pull/1673) [`8f2ad24a`](https://github.com/finos/legend-studio/commit/8f2ad24a458365a55f69b6189de304c9a3107f50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Move building execution lambdas and parameter values to `legend-query-builder`.

- [#1668](https://github.com/finos/legend-studio/pull/1668) [`e63ee326`](https://github.com/finos/legend-studio/commit/e63ee3268aab39cb123b4c16d6e3d43320695b5d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fixed a regression introduced by #1572 where query execution with parameters of type `SimpleFunctionExpression` failed.
  Fixed a regression introduced by #1628 where failed to update mocked value after parameter's multiplicity is changed.

## 0.4.3

### Patch Changes

- [#1628](https://github.com/finos/legend-studio/pull/1628) [`e4db6a45`](https://github.com/finos/legend-studio/commit/e4db6a45a79e76bf6d28277cc924b3dfbd5f1730) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improve editing of multiplicity for parameters in query builder ([#1617](https://github.com/finos/legend-studio/issues/1617)).

- [#1623](https://github.com/finos/legend-studio/pull/1623) [`207919a2`](https://github.com/finos/legend-studio/commit/207919a2d3217bb6129d3c70b22e9dcf5fef0fdc) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Update sequent lambda names once the filter root lambda parameter name is changed ([#1622](https://github.com/finos/legend-studio/issues/1622)).

## 0.4.2

### Patch Changes

- [#1572](https://github.com/finos/legend-studio/pull/1572) [`cb6451c3`](https://github.com/finos/legend-studio/commit/cb6451c33e0e747ced31b631c6f5e3ba0ac6c53a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Leverage engine to execute queries with parameters ([#1535](https://github.com/finos/legend-studio/issues/1535)).

## 0.4.1

## 0.4.0

### Minor Changes

- [#1587](https://github.com/finos/legend-studio/pull/1587) [`086b3bcc`](https://github.com/finos/legend-studio/commit/086b3bcc528c86c835434cca21cb7a97ce7c8673) ([@xannem](https://github.com/xannem)) - Add support for function `forWatermark()` ([#1564](https://github.com/finos/legend-studio/issues/1564))

- [#1596](https://github.com/finos/legend-studio/pull/1596) [`55d83b7f`](https://github.com/finos/legend-studio/commit/55d83b7fa5edb060cecaea3f6020435c3be662a9) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support copy cell and row value in the result grid ([#1595](https://github.com/finos/legend-studio/issues/1595)).

## 0.3.1

## 0.3.0

### Minor Changes

- [#1530](https://github.com/finos/legend-studio/pull/1530) [`fb50367a`](https://github.com/finos/legend-studio/commit/fb50367a32a06c3ecb73a685c73875bc586b80ed) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add OLAP groupBy support in query builder ([#1527](https://github.com/finos/legend-studio/issues/1527)).

### Patch Changes

- [#1573](https://github.com/finos/legend-studio/pull/1573) [`6689b219`](https://github.com/finos/legend-studio/commit/6689b219d04cabd48a5ef59b8b52767737a9bde7) ([@akphi](https://github.com/akphi)) - Fix a bug where milestoning editor modal cannot be closed ([#1589](https://github.com/finos/legend-studio/issues/1589)).

- [#1573](https://github.com/finos/legend-studio/pull/1573) [`6689b219`](https://github.com/finos/legend-studio/commit/6689b219d04cabd48a5ef59b8b52767737a9bde7) ([@akphi](https://github.com/akphi)) - Fix a problem where query builder setup panels do not allow selection when there is only one option and no selected option ([#1590](https://github.com/finos/legend-studio/issues/1590)).

## 0.2.3

## 0.2.2

## 0.2.1

## 0.2.0

### Minor Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `value specification` logic like `LambdaEditor`, `BasicValueSpecificationEditor` from `@finos/legend-application` to `@finos/legend-query-builder`

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `value specification` helpers from `@finos/legend-graph` to `@finos/legend-query-builder`

### Patch Changes

- [#1553](https://github.com/finos/legend-studio/pull/1553) [`f8e745c1`](https://github.com/finos/legend-studio/commit/f8e745c11fe1708fea0f8f2f90a7d24fe8345ca5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a regression introduced in ([#1543](https://github.com/finos/legend-studio/pull/1543)): Avoid updating multiplicity in place, create a new instance instead.

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#1456](https://github.com/finos/legend-studio/pull/1456) [`5b692ece`](https://github.com/finos/legend-studio/commit/5b692ece6844e84c5d7f71df8edfe9a86aaefd55) ([@gayathrir11](https://github.com/gayathrir11)) - Add change detection support for `query builder`

- [#1486](https://github.com/finos/legend-studio/pull/1486) [`4eb73868`](https://github.com/finos/legend-studio/commit/4eb73868a6f6041967252ec27b65ec15cdcc7edf) ([@xannem](https://github.com/xannem)) - Improve search algorithm for property search to enhance user experience [#1294](https://github.com/finos/legend-studio/issues/1294)

### Patch Changes

- [#1456](https://github.com/finos/legend-studio/pull/1456) [`5b692ece`](https://github.com/finos/legend-studio/commit/5b692ece6844e84c5d7f71df8edfe9a86aaefd55) ([@gayathrir11](https://github.com/gayathrir11)) - Warn users about stale query results

- [#1501](https://github.com/finos/legend-studio/pull/1501) [`e27092af`](https://github.com/finos/legend-studio/commit/e27092afe49227c860dbf07c191203cc1ba29e02) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where query-builder crash when right-clicking the result panel row/cell if the current query is not supported in form mode. ([#1490](https://github.com/finos/legend-studio/issues/1490)).

## 0.0.2

## 0.0.1
