# @finos/legend-application-query

## 13.8.85

## 13.8.84

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

- [#6027](https://github.com/finos/legend-studio/pull/6027) [`015ea81`](https://github.com/finos/legend-studio/commit/015ea81fbde8c37db9a119c4997106070a7311d8) ([@kelly-thai](https://github.com/kelly-thai)) - Fix data space execution context switch not changing the selected entity when the entity is only mapped in the new execution context, and fix the minimal graph build failing on data spaces with support info.

## 13.8.83

## 13.8.82

## 13.8.81

## 13.8.80

## 13.8.79

## 13.8.78

## 13.8.77

## 13.8.76

## 13.8.75

### Patch Changes

- [#5950](https://github.com/finos/legend-studio/pull/5950) [`b5d5344`](https://github.com/finos/legend-studio/commit/b5d534484c176f39e211e2222fe0b9be4dcb7be3) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `react-router` and `react-router-dom` to `7.18.5`. `generatePath()` now percent-encodes interpolated params (e.g. `:` as `%3A`), so tests that assert on generated paths expect the encoded form.

## 13.8.74

## 13.8.73

### Patch Changes

- [#5921](https://github.com/finos/legend-studio/pull/5921) [`2a6ca88`](https://github.com/finos/legend-studio/commit/2a6ca88fe7402f3a81d0cbdda24868f92a728c77) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fetch the data spaces and data products once while a query loads: flows that ask for them while they are being fetched wait on that fetch instead of fetching them again.

## 13.8.72

## 13.8.71

### Patch Changes

- [#5883](https://github.com/finos/legend-studio/pull/5883) [`ac7551b`](https://github.com/finos/legend-studio/commit/ac7551ba27dbcd8a1f40255b77a68815cb37ee45) ([@kelly-thai](https://github.com/kelly-thai)) - Added a `projectVersionId` URL query parameter to the existing-query editor route (`/edit/:queryId`) that lets a saved query's graph be built against a different project version (e.g. a dev/snapshot version) without changing the version stored on the saved query while viewing. Saving the query (Save, Update, Save-As, or rename) while the override is active stores the override version on the query, so it matches the graph the query was built against.

## 13.8.70

## 13.8.69

## 13.8.68

## 13.8.67

## 13.8.66

## 13.8.65

### Patch Changes

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Take Legend Cube out of Legend Query: Legend Analytics runs it as an application of its own, and Legend Studio opens it from an ingest definition's editor. Query drops the `/query/cube` route (shown only with `NonProductionFeatureFlag`), its Cube host and page, Cube's shortcuts and stylesheet, the `@finos/legend-cube-builder` dependency, and the config only Cube read: `marketplace.serverUrl`, `lakehouse.platformUrl` and `extensions.core.dataProductConfig`, with its exported classes `LegendQueryDataProductConfig` and `LegendQueryDataProductProducerConfig`, which configured the experimental Cube page alone. A deployment's config may keep those keys: Query ignores them.

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Check Legend Cube's Pure code as it is typed, in place of a Validate button: Filter by Expression's condition, Extend's expressions and Import Pure's text are checked once typing pauses (F10 at once), their border green when ready, red with a problem. Complete the code as it is typed: the columns an expression can read after `$x.`, with their types, the functions of a column's type after `->`, then the engine's completions where it has its code completion service. The code editor takes a completion source, offered while it has the focus, and can show its floating widgets in the page's body, above a transformed container such as a popper.

- [#5744](https://github.com/finos/legend-studio/pull/5744) [`3034570`](https://github.com/finos/legend-studio/commit/3034570cdcf751333e0640e51eede1e50bd93e41) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remember the runtime a user picks for a data space execution context: opening the data space again, reopening a saved query on it, or switching back to the context uses that runtime instead of the context's default. The choice is kept per user in the browser, never in the saved query. A runtime other than the default always shows in the setup panel, with a button to go back to the default. A link whose runtime no longer exists now opens with a warning instead of failing to load.

## 13.8.64

### Patch Changes

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name the producer deployments in Legend Cube's Ingest tab with the Legend user service Marketplace's producer info reads (`dataProductConfig.producer.deploymentLegendServiceUrl`), falling back to their ids.

## 13.8.63

### Patch Changes

- [#5692](https://github.com/finos/legend-studio/pull/5692) [`33bdd8a`](https://github.com/finos/legend-studio/commit/33bdd8ac4730db40232014921e4e7b13bb8b994f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `LegendCubeHost`, the host a Legend deployment gives the Legend Cube page, built from a plain config of its servers (the engine, and optionally the depot, the lakehouse, its platform and the marketplace). Legend Query's Cube host is now built on it, so Legend Query and Legend Analytics offer the same sources by the same rules.

## 13.8.62

### Patch Changes

- [#5689](https://github.com/finos/legend-studio/pull/5689) [`1cc6925`](https://github.com/finos/legend-studio/commit/1cc69259abbb451b983ac5749df6c3df708943c9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: each run in the Runs panel keeps the lambda it sent, with its Pure and JSON, failed runs are recorded too, and Dev Settings, from a menu at the top left, change the engine URL and request compression of Cube's engine clients.

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`1018fe9`](https://github.com/finos/legend-studio/commit/1018fe93c7d475b344643ab07b5b84ac3f262f8c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's results grid works server-side by default, with drill-down levels, CSV and Excel export, a curated menu, run stats and column formats; decimal literals are sent as text, so they keep every digit.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`54ba40f`](https://github.com/finos/legend-studio/commit/54ba40fc93e31fc3ef4621f22478aa565fd31e73) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: pick a deployed service as a source, from the engine's service registry (in progress: Cube can't read services yet).

## 13.8.61

### Patch Changes

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`1f0ad99`](https://github.com/finos/legend-studio/commit/1f0ad99fa4b8729efd9ada084d70942a42a1cf44) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's node editor floats below its node in place of the side panel. Closing it any way but Cancel applies its edits, and so does Execute, Undo, a node drag, a connection or a context-menu action. Steps from the palette, the context menu and the new Add Items menu go after the selected node. The empty canvas opens the source dialog with no tab chosen. A node's messages show in a tooltip. A link to `/query/cube?sourceType=dataProductAccessPoint&sourceId=…` opens a new cube on that access point (M3b).

- [#5652](https://github.com/finos/legend-studio/pull/5652) [`4f5aab1`](https://github.com/finos/legend-studio/commit/4f5aab13d3d5745ed056c332c609dfdae7216e92) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's data product tab pages the lakehouse's list of data products itself, stopping on a page that isn't one, a missing, unreadable or repeated cursor, or past a page cap, drops a listed product it can't read rather than failing the whole list, and stops a listing once the dialog closes or the mode changes. A failed listing shows in the tab with its own Retry. When Legend Query's config names a marketplace server (`marketplace.serverUrl`, unset by default), the tab instead searches the marketplace as the viewer types, keeping only the latest search's answer and the product picked, says when a search's matches may be cut short, and reopens a data product cube on its own product without searching. A data product cube's Source panel shows its deployment class and edits its warehouse, as one undo step that is remembered for the viewer's next cubes; a warehouse change clears the run's error and marks its rows stale, a read-only cube allows no change, and a SNAPSHOT project is labelled as one that may change. An import and Refresh re-check a data product cube's access points against the deployed artifact, as tables are re-checked, Refresh reading it again, with warnings that name the access point. A run on a data product cube refused for its warehouse says so in the run's error and beside the warehouse, and one refused for access to the data links to each access point group's page in the marketplace, which Legend Query builds from its marketplace URLs by the deployment's class. The data product tab previews a picked access point from its deployed artifact, with its description, typed columns and up to five sample rows, and both the tab and the Source panel open the product's page in the marketplace. Each access point group shows the viewer's access, from their contracts, with a link to request it in the marketplace; Legend Query marks the groups open to everyone from `options.dataProductConfig.publicStereotype`, as Studio and Marketplace do. On a cube whose data products come from one project, Search all shows the class's other products too, greyed, saying which project or version they belong to.

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add the access points of deployed data products as a source, in beta (production and production-parallel deployments).

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4747154`](https://github.com/finos/legend-studio/commit/474715476c1c6d3aeb626cdb50aa7675c7c8991d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's cleanups for a demo:

  - **Numbers.** The results grid shows Decimal and Number values with their thousands grouped, every digit kept, and Float values rounded to 2 places and grouped. Integer values stay plain, so ids and years get no commas. Copying a cell copies its exact value, which also shows on hover.
  - **Export and Import** lose their "(dev)" label.
  - **A desk league table example** over the Trades sample: trades joined to their desks, each desk's dollar notional added up, then ranked within its region with a window function.
  - **Show Pure** leaves out the row limit Execute adds to see if there are more rows, as Legend Query's own Show Pure does; a Take or Drop the user added still shows. `QueryEmitter.emitExecutionLambda`'s `rowLimit` is now optional.
  - **Behind the non-production flag.** Legend Query mounts the Cube page at `/query/cube` only when `extensions.core.NonProductionFeatureFlag` is set, since Cube is still a proof of concept. To see it locally, add the flag to the deployment's `dev/config.json`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`13747cf`](https://github.com/finos/legend-studio/commit/13747cf069ac8fe2b5063993dedfdcd3fbe70034) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads tables of the Databases in published Depot projects: a Project tab in the source dialog lists the depot's projects, their released versions (newest first) and a version's own Databases with their runtimes; the cube saves the engine's pointer to the project at that version, and the Source panel shows the project and version. Legend Query builds the project catalog from its `depot.url`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`dd159b9`](https://github.com/finos/legend-studio/commit/dd159b93d7d6fb336991f0835dfab5deade50635) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Compare Column Values (Difference) and Extend Columns to Legend Cube. Difference joins two inputs on key columns, keeping every row of both, and for each numeric difference column `x` gives `x_1`, `x_2` and `x_valueDifference`, an empty value counting as 0. Extend adds columns computed by Pure expressions, written inline, which the engine checks, types against the cube's model and plans for its database; a column can use the ones before it, and the builder types an Extend again in the background when its input changes.

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add tables from a direct database connection (H2 and DuckDB) through a tabbed "Add a source" dialog.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`09fdab7`](https://github.com/finos/legend-studio/commit/09fdab7a257784406af7650c5f95bba8ca98dbe1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube ships sample data and example cubes: Sports and Trades sample models beside Northwind in the Model tab (made-up, seeded rows in an in-memory H2 database), and an Examples tab in the source dialog that opens one of six example cubes over them in place of the cube, as one undo step, and runs it. The empty canvas offers "open an example".

- [#5654](https://github.com/finos/legend-studio/pull/5654) [`59bbf5d`](https://github.com/finos/legend-studio/commit/59bbf5d54238b5049d7cb7a298aa0f0d04f9cf94) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads the data sets of deployed ingest definitions (beta), as Data Cube's producer source picks them: an Ingest tab and an "Ingest Dataset" palette item (Mode, the viewer's environment, a producer deployment, one of its definitions, a data set), typed from what the definition declares, and run through the `#I` accessor on a lakehouse runtime with the cube's warehouse, which the data set's panel edits. A cube reads one kind of source: tables, data products or ingest data sets. Legend Query offers it when its optional `lakehouse.platformUrl` is set.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`99a95ab`](https://github.com/finos/legend-studio/commit/99a95abc7be7eada933788fe67bf440a4da6f195) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's source dialog tabs are renamed Sample Data, Project Database, Direct Connection, Data Product and Ingest. Sample Data lists the three bundled datasets (Northwind, Sports, Trades) and no longer offers pasting a Pure model; its Northwind leaves out Cube's test tables, and a cube saved with the earlier Northwind still shows as Northwind.

## 13.8.60

### Patch Changes

- [#5636](https://github.com/finos/legend-studio/pull/5636) [`104a011`](https://github.com/finos/legend-studio/commit/104a0112d46a315420c91900c893da00cc7455cb) ([@deekshith98](https://github.com/deekshith98)) - Marketplace: home page and DataSpaces tab search/autosuggest now query DataSpaces only, drop the stale Lakehouse Access "NEW" badge, and refresh both tabs' intro banners to reflect the split. The DataSpaces tab's banner now links directly to the Lakehouse Access tab, its result count reads "DataSpaces", and "Dataspaces" capitalization is unified to "DataSpaces" throughout. The legacy dataspace URL moves from `/dataProduct/legacy` to `/dataspace`, with the old path redirecting so existing links keep working — including Legend Query's "Open Data Space" button, which now points directly at the new `/dataspace` URL.

## 13.8.59

### Patch Changes

- [#5591](https://github.com/finos/legend-studio/pull/5591) [`fbde437`](https://github.com/finos/legend-studio/commit/fbde4379fcaa2693f4661c0974ded1379a841ed1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add the packages of Legend Cube, a visual query builder: `@finos/legend-cube` (the host-free domain model) and `@finos/legend-cube-builder` (the UI and the Legend engine adapter). Legend Query hosts the Legend Cube page at `/query/cube`, loaded on first visit. The page draws the query as a canvas: tables come from a bundled or pasted Pure model, Join and Filter steps are added from a palette, by drag and drop or from a context menu, and edited in a side panel. It runs the query on the engine and shows its rows, with undo, keyboard shortcuts (F9, Ctrl/Cmd+Z), Show Pure, and export and import of the cube's spec.

## 13.8.58

## 13.8.57

### Patch Changes

- [#5590](https://github.com/finos/legend-studio/pull/5590) [`622a065`](https://github.com/finos/legend-studio/commit/622a0658b06d069630773e976dc5caa477c80b88) ([@yash0024](https://github.com/yash0024)) - Show both modelled access point groups and lakehouse access points for data products that contain both. Remove native model access from Legend Query, including its routes and the sample query feature.

- [#5588](https://github.com/finos/legend-studio/pull/5588) [`2f1ad2c`](https://github.com/finos/legend-studio/commit/2f1ad2c75f3bbe89c65cfcbdad380b1699946c12) ([@nikhitabokaria](https://github.com/nikhitabokaria)) - Add support for `LakehouseSingleStoreRuntime` and recognize it as a lakehouse runtime everywhere it matters:

  - Introduce `LakehouseSingleStoreRuntime` (SingleStore, `environment` only) alongside the existing `LakehouseRuntime` (Snowflake, `environment` + `warehouse`, or a `connection`), sharing a new `LakehouseBaseRuntime`/`V1_LakehouseBaseRuntime` base that carries only `environment` -- matching the backend engine's own `LakehouseBaseRuntime` class hierarchy. `warehouse` and `connectionPointer` remain exclusive to `LakehouseRuntime`.
  - Add V1 transformation, builder and serialization support for the new type in `legend-graph`, including a fix to `V1_serializeRuntime`/`V1_deserializeRuntime`'s dispatch order (Lakehouse subtypes must be checked before the generic `V1_EngineRuntime` check, since `V1_LakehouseRuntime` extends it and would otherwise be misclassified).
  - Broaden lakehouse-runtime recognition that's generic to _any_ Lakehouse runtime (mapping-compatibility exemption, change-detection/hashing, compatible-runtime filtering in `legend-query-builder`/`legend-extension-dsl-data-space`, info-modal guards) to `instanceof LakehouseBaseRuntime`, while keeping narrow `instanceof LakehouseRuntime` checks only where behavior genuinely differs (the warehouse field, the connection picker, the type-selector UI, and runtime labels).
  - Split the Studio runtime editor (state + component) into a shared `LakehouseBaseRuntimeEditorState`/`LakehouseBaseRuntimeEditor` plus `LakehouseSingleStoreRuntimeEditorState`/`LakehouseSingleStoreRuntimeEditor` (environment field only) and `LakehouseRuntimeEditorState`/`LakehouseRuntimeEditor` (adds the type toggle, warehouse field and connection picker), and extend new-element creation, `FunctionTestableState` and change-detection to recognize the new type.
  - Extend `LakehouseRuntimeConfigModal` to support editing a `LakehouseSingleStoreRuntime` (environment only, no warehouse field), while preserving the user's previously-persisted Snowflake warehouse preference when applying an env-only change on a single-store runtime, since the persisted user-data blob is fully overwritten rather than merged.
  - Guard against `useAuth()` returning `undefined` (e.g. when rendered outside an `AuthProvider`) before accessing `auth.user?.access_token` in the lakehouse runtime editor, to avoid a runtime crash.
  - Add import-resolution roundtrip tests for `LakehouseRuntime` and `LakehouseSingleStoreRuntime`, and fix the `createModelSchema` field order for both (`environment`/`warehouse` were declared after `mappings`), which violated the ASCII-alphabetical field-ordering convention expected for backend Jackson/GSON compatibility.

## 13.8.56

## 13.8.55

## 13.8.54

### Patch Changes

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Emit `application.extension-page.access` telemetry when a route contributed by an application plugin (via `getExtraApplicationPageEntries`) is mounted, and `application.route.not-found` when the fallback 404 page is shown in Legend Studio. Extension pages are wrapped in a shared `ExtensionPageBoundary` from `@finos/legend-application` so every host app gets consistent visibility into which plugin-registered pages are visited (by `key` and `pattern`) without each extension having to opt in to telemetry itself.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enrich Legend AI title/description suggest telemetry in Legend Query with fetch latency, entry-point source info, and a new success event:

  - Add `query-editor.legendai-query-suggest.success`, emitted when a suggestion is returned to the user. Its payload carries `durationMs` (wall-clock duration of the suggester call) plus the query's `sourceInfo` spread flat, so success rate and fetch latency can be sliced by dataspace / mapping / service / data product entry point.
  - Extend `query-editor.legendai-query-suggest.launch`, `.apply`, and `.discard` with the same flat `sourceInfo` fields, matching how `sourceInfo` is reported on every other query telemetry event.
  - Extend `query-editor.legendai-query-suggest.failure` with `durationMs` and flat `sourceInfo`, so failed calls can be measured for latency and grouped by entry point (and HTTP-status buckets can still be inferred from `errorMessage`).
  - Wire the existing rename-query dialog through `launch` / `success` (previously it only emitted `failure`), so rename-side suggest usage is visible.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cover the previously uninstrumented Advanced and Help menu clicks in the query builder header with telemetry. Every new event carries the shared query telemetry envelope — source info spread flat at the top level plus the resolved execution context under `state` — so dashboards can slice these actions by entry point (data space / data product / mapping / service / …) alongside every other query event.

  New `@finos/legend-query-builder` events:

  - Advanced: `query-builder.panel-parameter.toggle`, `query-builder.panel-constant.toggle`, `query-builder.panel-filter.toggle`, `query-builder.panel-window.toggle`, `query-builder.panel-post-filter.toggle`, `query-builder.calendar.toggle`, `query-builder.typed-tds.toggle`, `query-builder.check-entitlements.launch`, `query-builder.edit-pure.launch`, `query-builder.show-pure.launch`, `query-builder.show-protocol.launch`, `query-builder.compile-query.launch`, `query-builder.show-query-diff.launch`.
  - Help: `query-builder.open-documentation.launch`, `query-builder.open-faq.launch`, `query-builder.open-support-tickets.launch`, `query-builder.virtual-assistant.toggle`.

  New `@finos/legend-application-query` events (Help items injected by Legend Query): `query-editor.about-query-info.launch`, `query-editor.query-version-history.launch`, `query-editor.about-legend-query.launch`, `query-editor.about-data-space.launch`, `query-editor.about-data-product.launch`, `query-editor.about-ingest.launch`.

  `*.toggle` payloads include an `enabled` field carrying the post-toggle state so a single event stream covers both opens and closes. Confirmation-gated toggles (Enable Calendar, Enable Typed TDS) fire on confirm rather than on click.

  `QueryBuilderTelemetryContext` is now exported from `@finos/legend-query-builder` so host applications can type their own menu-action payloads against the same envelope.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Capture in-session data-space / data-product switches from the query-builder setup panel as telemetry:

  - `query-editor.change-data-space`, emitted when the setup-panel dropdown selects a different data space.
  - `query-editor.change-data-product`, emitted when the setup-panel dropdown selects a different data product.

  Both payloads spread the query builder's current `sourceInfo` FLAT (the state being switched _from_, matching how every other query telemetry event reports `sourceInfo`) and add a `to` block carrying the target's `groupId` / `artifactId` / `versionId` / element `path`. Data-space navigation via the advanced-search modal is still observed indirectly through the route reload it triggers (`query-builder.opened`).

- [#5545](https://github.com/finos/legend-studio/pull/5545) [`802afd8`](https://github.com/finos/legend-studio/commit/802afd88ccdb961b2e294ce45a37280e46c6af07) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Deprecate the `taxonomy` config and the outbound link to Legend Taxonomy from the "About Data Space" modal. The "Open Data Space" button now navigates to Legend Marketplace's legacy data product view (`/dataProduct/legacy/{GAV}/{dataspacePath}`) using the existing `marketplace.url` config, and is enabled when `marketplaceApplicationUrl` is configured.

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Close the remaining gaps in existing-query load and productionize telemetry.

  The `VIEW_QUERY__SUCCESS` and `INITIALIZE_QUERY_STATE__SUCCESS` events had no failure counterparts, so a failed existing-query load emitted nothing — load failure rate was not measurable. The `GRAPH_INITIALIZATION__SUCCESS` event similarly had no failure counterpart. The `PRODUCTIONIZE_QUERY__LAUNCH` event had no home, so the handoff from query to studio was silent. The `VIEW_PROJECT__LAUNCH` helper had landed but was never wired to a call site.

  New events:

  - `query-editor.view-query.failure`
  - `query-editor.initialize-query-state.failure`
  - `query-editor.graph-initialization.failure`
  - `query-editor.productionize-query.launch`

  Wiring:

  - `VIEW_QUERY__FAILURE` and `GRAPH_INITIALIZATION__FAILURE` fire from `ExistingQueryEditorStore` when the corresponding stage of `initialize()` throws, mirroring the identity that the success emits already attach.
  - `INITIALIZE_QUERY_STATE__FAILURE` fires from the tight boundary around `queryBuilderState.initializeWithQuery`, matching where its success counterpart fires.
  - `PRODUCTIONIZE_QUERY__LAUNCH` fires from `QueryProductionizerSetupStore.loadQueryProductionizer` at the actual navigation to studio — the upstream setup landing action can be abandoned before a query is picked, so this counts real launches only.
  - `VIEW_PROJECT__LAUNCH` fires from `createViewProjectHandler`, alongside its already-wired SDLC counterpart.

- [#5549](https://github.com/finos/legend-studio/pull/5549) [`d8c44ce`](https://github.com/finos/legend-studio/commit/d8c44cea8c3089330cc58db7a42730add381740d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `queryClientName` to `ServerClientConfig`/`V1_EngineServerClient`: when set, it's attached as a `client_name` query parameter on requests made against `queryBaseUrl` (not `baseUrl`), letting a deployment select a specific pac4j client on the query-server (e.g. `onegsauthaws`) without affecting main engine calls. Wired through each app's config (`engine.queryClientName`, resolved to `engineQueryClientName`) and every call site that builds `clientConfig` for `graphManager.initialize()`/`V1_RemoteEngine` across Query, DataCube, and Studio (including its `legend-extension-dsl-data-space-studio` and `legend-extension-dsl-service` call sites). Not added to Marketplace — it never calls a query-server endpoint today, so `queryBaseUrl` there is already unused.

## 13.8.53

### Patch Changes

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show a dedicated access view when a query against a data product fails with an entitlement error, naming the data product and access point group and linking out to Marketplace to request access, instead of the generic "Check Entitlements" flow which cannot report on data product entitlements. Warehouse errors are classified separately: for data products they show the warehouse the query ran against and link to the `snowflake.active-warehouse-issue.faq` documentation entry when one is registered, otherwise the default error view is used.

- [#5534](https://github.com/finos/legend-studio/pull/5534) [`b027ff7`](https://github.com/finos/legend-studio/commit/b027ff701a8dbc8a4b897c55ca86e88c394759a1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add an optional `useCookieAuthOnly` flag to `V1_EngineServerClientConfig` (exposed via each application's `engine.useCookieAuthOnly` config field). Some Engine deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the Engine client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

- [#5525](https://github.com/finos/legend-studio/pull/5525) [`bd8848b`](https://github.com/finos/legend-studio/commit/bd8848b11cbafc853f068f5ca8509ec4660a6c21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Disable unsupported export actions for Data Product and Ingest queries, and allow export actions to provide context-specific disabled messages in the query results menu.

- [#5525](https://github.com/finos/legend-studio/pull/5525) [`bd8848b`](https://github.com/finos/legend-studio/commit/bd8848b11cbafc853f068f5ca8509ec4660a6c21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Switch Legend Query data product loading to the Lakehouse lite API and fetch only production data products.

- [#5527](https://github.com/finos/legend-studio/pull/5527) [`e98d98b`](https://github.com/finos/legend-studio/commit/e98d98b4bfba01743234eaa1fc0b82ddf7d8e140) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Report where every query builder came from, and report opens uniformly across routes.

  **Every route now tags its query builder with a `sourceType`.** Each creator already did; `ExistingQueryEditorStore` did not — it built source info inline at four sites with an ad-hoc shape predating the `LegendQuerySourceInfo` union, with no `sourceType` discriminator. Any dashboard filtering on `sourceType` — the natural way to ask "which data spaces are queried most" — therefore silently excluded every run of a saved query, typically the bulk of activity. Each site now emits the proper union variant:

  - data space -> `sourceType: 'data-space'` with `dataSpace` and `executionContext`
  - explicit mapping/runtime -> `sourceType: 'mapping'` with `mapping` and `runtime`
  - data product -> `sourceType: 'data-product'` with `dataProduct`, `accessType` and `accessId`
  - ingest -> `sourceType: 'ingest'` with `ingestDefinitionPath` and `dataSet`

  A saved query reports the `sourceType` of whatever it _targets_, so a saved data space query looks the same as a freshly created one; the new optional `queryId` field (already present on these payloads, now declared on `LegendQueryProjectSourceInfo`) distinguishes saved from newly authored. One `sourceType` filter works across both paths, and the saved/ad-hoc split stays available.

  This also fixes the default source info in `buildDataProductQueryBuilderState()`, which omitted `sourceType`, `accessType` and `accessId` for every caller that did not pass one explicitly. These payloads never carried `sourceType`, so this is additive rather than breaking.

  **`query-builder.opened` is now emitted for every route.** `QueryEditorStore.initialize()` reports it once the builder is loaded, for creator and saved-query routes alike, with `openedFrom` set to `query.creator` or `query.saved` (`ExistingQueryEditorStore` overrides `getOpenedFrom()`; every creator store inherits the default). Switching data product mid-session rebuilds the query builder and bypasses `initialize()`, so that path reports its own open.

  `query-editor.initialize-query-creator.success` has been **removed** — it carried source info, `restoredFromRecent` and load timings, all of which the new event now carries for both routes, plus `state` and `openedFrom`. It was never released, so no dashboard is affected.

  `query-editor.initialize-query-creator.failure` **stays**, and now reports the source info flat (rather than nested under a `source` key) to match every other query telemetry event. A failed load never builds a query builder, so there is no `opened` event to pair with and this is the only record that an attempt happened. Creator failure rate is `failure / (failure + opened where openedFrom = 'query.creator')`. Its `errorMessage` is capped at 2000 characters with `errorMessageTruncated: true` when clipped.

  `query-editor.view-query.success` and `query-editor.initialize-query-state.success` also stay, as saved-route load-phase detail. Neither should be used for counting opens — each covers only half the population, which is what the new event fixes.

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

## 13.8.52

## 13.8.51

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Each app's base store no longer needs to register `AbstractServerClient.setDefaultAuthenticationTokenProvider()` itself — `ApplicationStore` now does it once in its own constructor (see the `@finos/legend-application` changeset), so when `enableTokenClient` is on, every server client any app builds authenticates via OAuth Bearer token with no per-app or per-client wiring.

  DataCube also folds its separate `AuthStore` token cache into `ApplicationStore.getAccessToken()`.

## 13.8.50

### Patch Changes

- [#5499](https://github.com/finos/legend-studio/pull/5499) [`b97a7c0`](https://github.com/finos/legend-studio/commit/b97a7c0d55a5811408b7d51711d621a3316bc16f) ([@jackp5150](https://github.com/jackp5150)) - Adds rendering support and info for using a fallback LakehouseRuntime if a runtime is not provided.

- [#5494](https://github.com/finos/legend-studio/pull/5494) [`1fc7bd5`](https://github.com/finos/legend-studio/commit/1fc7bd5b7c3b598e6d6846debfd7a42bd8587a5c) ([@yash0024](https://github.com/yash0024)) - Rename user-facing "Data Product" strings to "Data Space" in the Data Space flows of Legend Query so the label matches the concept and no longer collides with the Lakehouse Data Product concept:

  - Landing page action card label ("Create query from data space").
  - Data Space query setup panel and the legacy Data Space query builder: header label, `title`/`placeholder` on the selector and copy-link button, "Open advanced search for data space..." tooltip, and the "does not have any execution contexts" error message.
  - "About Data Space" info modal: title ("About Data Space"), "Open Data Space" button, and "Show Data Space Configuration" link.
  - Query builder toolbar: the shared `about-dataspace` menu entry (whose label was ambiguous because it was enabled for both Data Space and Lakehouse Data Product query states) is split into two entries — `about-dataspace` labelled **"About Data Space"** (enabled for Data Space query states) and `about-dataproduct` labelled **"About Data Product"** (enabled for Lakehouse Data Product query states) — so the label always matches the current query context.

  Tests updated to match the new labels.

  The "Data Product" label on the mapping-provider row inside the info modal is intentionally unchanged — it genuinely refers to a Lakehouse Data Product element.

## 13.8.49

### Patch Changes

- [#5491](https://github.com/finos/legend-studio/pull/5491) [`a8c5a84`](https://github.com/finos/legend-studio/commit/a8c5a84db7cf61a1d584ddde55c19f8751911e29) ([@jackp5150](https://github.com/jackp5150)) - Adjust UI to reflect accessing mappings through a Data Product instead of a concrete mapping. Add fallbacks to protect against NPEs.

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Guard `defaultRuntime` and `defaultExecutionContext` when serializing a data space back to V1 protocol in the query builder plugin, so query builder no longer crashes when the underlying analytics result is missing either field.

- [#5482](https://github.com/finos/legend-studio/pull/5482) [`85bbec3`](https://github.com/finos/legend-studio/commit/85bbec3dbd544282958959b6920bb48ed86ed8e5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add info to dataSpace Analytics

## 13.8.48

## 13.8.47

## 13.8.46

### Patch Changes

- [#5465](https://github.com/finos/legend-studio/pull/5465) [`7f5bef3`](https://github.com/finos/legend-studio/commit/7f5bef3c861490e0ba8426dc95f37c1e60b8b815) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle changes in optional analytics fields during transform and when reading mappings to prevent NPEs.

## 13.8.45

### Patch Changes

- [#5453](https://github.com/finos/legend-studio/pull/5453) [`6eb07be`](https://github.com/finos/legend-studio/commit/6eb07bee43dd02a56c617c2d6d58a18a1577b47b) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Introduce the Legend AI agent chat panel to the Legend Query : the bundled Legend Query application picks up the `legendAI.agentURL` configuration, the query editor header exposes a Legend AI agent chat toggle gated by that configuration, and the query builder replaces the previous Legend AI query chat with the new agent chat panel, Agent chat telemetry is moved into a dedicated `LegendQueryAgentChatTelemetryHelper`, and a plugin extension is added so extra metadata (e.g. agent chat trace id) can be attached to query run launch/success/failure/cancel telemetry.

## 13.8.44

## 13.8.43

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Stop throwing when a Data Product has no default execution context or an execution context has no mapping/runtime; the query editor now degrades gracefully (e.g. showing "(none)" in the info modal) instead of crashing (temporary).

## 13.8.42

## 13.8.41

## 13.8.40

### Patch Changes

- [#5401](https://github.com/finos/legend-studio/pull/5401) [`f6d3aa8`](https://github.com/finos/legend-studio/commit/f6d3aa87a19a7553e59a4f2efcfac68c4fc46384) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add support for viewing and loading a query's version history in Legend Query. A saved query can be opened from the `/query/{queryId}/history` endpoint, and a specific revision (identified by its `version`) can be loaded via a new `revisionId` route parameter. The history is surfaced through a "Query History" action in the query editor help menu and a "Show Query History" action per query in the load-query dialog.

## 13.8.39

## 13.8.38

### Patch Changes

- [#5376](https://github.com/finos/legend-studio/pull/5376) [`3514904`](https://github.com/finos/legend-studio/commit/35149049434f0005816abe0d7b3855f9eb88f07e) ([@gs-gunjan](https://github.com/gs-gunjan)) - Improve the Legend AI suggestion experience across the service editor, data product editor, and query editors (create and rename dialogs):

  - Log AI suggestion failures via telemetry with the error message (and the element path in Studio), so failures can be monitored. The error is still surfaced to the user as before; telemetry is added without changing existing behavior.
  - When an AI suggestion fails with a 401 or 403 HTTP status, append an entitlements documentation link to the error message (driven by the shared `legend-ai.how-to-get-entitlements` documentation key) so users can discover how to resolve authorization issues.

## 13.8.37

## 13.8.36

## 13.8.35

## 13.8.34

## 13.8.33

## 13.8.32

### Patch Changes

- [#5323](https://github.com/finos/legend-studio/pull/5323) [`f0202dd`](https://github.com/finos/legend-studio/commit/f0202dd2c83e6b4caf609fe50ee47d948f7d6ba5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a semantic-token mapping for the Legacy Light theme (`.theme__legacy-light`)
  so tokenized components without a per-selector override in Legend Query's
  `light-mode.scss` resolve to the legacy light shade instead of falling through
  to the dark `:root` defaults ("dark islands"). Surfaces already repainted by
  `light-mode.scss` are unchanged — those per-selector rules still take
  precedence. Also fix three references to undefined `--color-legacylight-*`
  variables in `light-mode.scss`.

## 13.8.31

### Patch Changes

- [#5312](https://github.com/finos/legend-studio/pull/5312) [`b22aa28`](https://github.com/finos/legend-studio/commit/b22aa287bcd88fabb079d54307b321009bc5e7bb) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding telemetry for ai suggestion buttons

## 13.8.30

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for `IngestExecutionContext` (`V1_QueryIngestExecutionContext` / `QueryIngestExecutionContext`) as a new `QueryExecutionContext` type with `ingestDefinitionPath` and `dataSet` fields.

  Add an `INGEST_QUERY` route (`/ingest/:gav/:ingestDefinitionPath/:dataSet`) to Legend Query with a scaffolded `IngestQueryCreator` that fetches only the ingest definition entity from Depot (no full graph build) and opens the editor against an `IngestLegendQueryBuilderState` (extends `AccessorQueryBuilderState`).

## 13.8.29

## 13.8.28

## 13.8.27

## 13.8.26

## 13.8.25

### Patch Changes

- [#5262](https://github.com/finos/legend-studio/pull/5262) [`57b77a4`](https://github.com/finos/legend-studio/commit/57b77a4515a9f512643c950fe7c020e7a75cdcfb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a developer-only DataSpace Artifact Inspector page (route `/dev/dataspace-inspector`) for diagnosing oversized depot analytics artifacts.

  The page hits the depot analytics endpoint (`GET /generations/{groupId}/{artifactId}/{versionId}/types/dataSpace-analytics?elementPath={path}`) scoped to a single DataSpace and reports total uncompressed payload size plus a per-file breakdown. Inputs can be filled in three ways: manually, by pasting a saved query id (loads `groupId` / `artifactId` / `versionId` / dataspace path from `/pure/v1/query/{id}`), or by picking from a dropdown of every DataSpace registered in depot. Also provides streaming variants that survive OOM-causing payloads (raw byte count, JSON state-machine per-element headers, and stream-to-disk download via the File System Access API), plus an inline Monaco JSON viewer for the parsed response and individual file contents.

- [#5262](https://github.com/finos/legend-studio/pull/5262) [`57b77a4`](https://github.com/finos/legend-studio/commit/57b77a4515a9f512643c950fe7c020e7a75cdcfb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Chrome tab OOM crash when opening a multi execution context DataSpace in Legend Query.

  The depot `GET /generations/{groupId}/{artifactId}/{versionId}/types/dataSpace-analytics` endpoint returns artifacts for **every** DataSpace in the project, which for large multi-execution-context projects can exceed 700 MB and OOM the browser tab. The endpoint also supports an `elementPath` query parameter that scopes the response to a single DataSpace; we now pass it through so only the requested DataSpace's artifacts are fetched.

  Changes:

  - `DepotServerClient.getGenerationFilesByType` now accepts an optional `elementPath` argument that is forwarded as an `elementPath` query parameter to narrow the response server-side.
  - `retrieveDataspaceArtifactsCache` now requires a `dataSpacePath` argument and forwards it to the depot endpoint.
  - `V1_DSL_DataSpace_PureGraphManagerExtension.analyzeDataSpaceCoverage` — the unneeded client-side `artifact.path === dataSpacePath` filter is removed; the depot response is already element-scoped.

## 13.8.24

### Patch Changes

- [#5243](https://github.com/finos/legend-studio/pull/5243) [`53360a4`](https://github.com/finos/legend-studio/commit/53360a4b20113fcd3be425e646e1f66dd8b338c3) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding ai integrations on studio and query

## 13.8.23

## 13.8.22

## 13.8.21

## 13.8.20

### Patch Changes

- [#5203](https://github.com/finos/legend-studio/pull/5203) [`bcaa473`](https://github.com/finos/legend-studio/commit/bcaa473a66b6a70bf898f8485ac0ce23aa015937) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: add ai suggester for services
  query: inline ai suggestions

## 13.8.19

## 13.8.18

## 13.8.17

### Patch Changes

- [#5166](https://github.com/finos/legend-studio/pull/5166) [`ed1f0fb`](https://github.com/finos/legend-studio/commit/ed1f0fba0abe5bca1b63b2139849b1702ed6bbd9) ([@gs-gunjan](https://github.com/gs-gunjan)) - query: adding extension for generation title and descriptions for a query using AI

## 13.8.16

### Patch Changes

- [#5169](https://github.com/finos/legend-studio/pull/5169) [`02d1963`](https://github.com/finos/legend-studio/commit/02d1963ec4a28de0601e448235fab2be2cfd55ee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix opening saved queries that target a `LakehouseAccessPoint`:

  - `@finos/legend-graph`: Add `__internal__RelationType` to `LakehouseAccessPoint` and cache it during `buildLakehouseAccessDataProductAnalysis` so downstream consumers can avoid re-deriving it. Extract `V1_buildRelationTypeFromAccessPointImplementation` into `V1_AccessorHelper` for reuse, and use the cached relation type in the `DATA_PRODUCT_ACCESSOR` value-specification builder (fail-fast when missing).
  - `@finos/legend-query-builder`: Use the shared helper in `DataProductQueryBuilderState.resolveDataProductAccessor` to remove duplicated relation-type derivation logic.
  - `@finos/legend-application-query`: Route saved queries with `QueryDataProductLakehouseExecutionContextInfo` through the minimal-graph path (instead of falling through to `buildFullGraph`), and map them to a `LegendQueryDataProductQueryBuilderState` with `DataProductAccessType.LAKEHOUSE` in `initQueryBuildStateFromQuery`. Gate the mapping assertion in `buildQueryForPersistence` on `requiresMappingForExecution` so Lakehouse queries (which have no mapping) can be saved. Make the Lakehouse runtime configuration modal available for `LakehouseDataProductExecutionState` in `LegendQueryDataProductQueryBuilder`, matching the existing behaviour for `ModelAccessPointDataProductExecutionState`.

## 13.8.15

## 13.8.14

## 13.8.13

## 13.8.12

## 13.8.11

### Patch Changes

- [#5126](https://github.com/finos/legend-studio/pull/5126) [`a09b2a3`](https://github.com/finos/legend-studio/commit/a09b2a3623db87a37711f3a28fcf4b67e594d694) ([@kelly-thai](https://github.com/kelly-thai)) - Implement buildQueryForPersistence in AccessorQueryBuilderState

## 13.8.10

### Patch Changes

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

## 13.8.9

### Patch Changes

- [#5098](https://github.com/finos/legend-studio/pull/5098) [`57f6f8a`](https://github.com/finos/legend-studio/commit/57f6f8af88e153a2ef2a945b7867be0fed520c4c) ([@yash0024](https://github.com/yash0024)) - Support NativeModelAccess in Legend Query. Add support for NativeModelAccess sampleQueries in Legend Query. Add new /data-product/gav/path route (chooses first modelAPG if present or the defaultExecutionContext), and nativeModelAccess sampleQuery routes. Create BaseTemplateQueryCreatorStore for common dataspace template/nativeModelAccess sample query logic

- [#5094](https://github.com/finos/legend-studio/pull/5094) [`48a9736`](https://github.com/finos/legend-studio/commit/48a973610b0bc0f2e11fe93f2ce587a0b7042a77) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding helper function to adding base64 safe characters

## 13.8.8

## 13.8.7

### Patch Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

- [#5076](https://github.com/finos/legend-studio/pull/5076) [`6de1b3e`](https://github.com/finos/legend-studio/commit/6de1b3e334c8b4ad8bcec948c6eadba6d1a05473) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added control panel BG for AG-grid

## 13.8.6

### Patch Changes

- [#5059](https://github.com/finos/legend-studio/pull/5059) [`6a949b4`](https://github.com/finos/legend-studio/commit/6a949b45ae38e68027f004d138e14ec7a86eeb85) ([@aormerod-gs](https://github.com/aormerod-gs)) - Add TDS cell selection stats bar to the query builder results grid. When two or
  more cells are selected in the results grid, a stats bar is shown below the
  grid displaying count, unique count, empty count, and type-specific statistics
  (min, max, sum, avg for numeric; min/max dates for date columns; min/max length
  for string columns) along with an inline distribution histogram.

## 13.8.5

### Patch Changes

- [#5025](https://github.com/finos/legend-studio/pull/5025) [`d502845`](https://github.com/finos/legend-studio/commit/d502845529925b665afedeb4b717f9ec0c1bfa33) ([@yash0024](https://github.com/yash0024)) - Support providing query params in template query URLs. 'copy data product query set up link to clipboard' copies the query urls for saved/template queries, and the dataspace link otherwise

## 13.8.4

## 13.8.3

## 13.8.2

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

- [#5005](https://github.com/finos/legend-studio/pull/5005) [`78cc6f0`](https://github.com/finos/legend-studio/commit/78cc6f0c159ce17a6f5755a6c2310c2c96a3eebb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle saving and opening data product model access point saved queries by only saving lambda functions in store

## 13.8.1

## 13.8.0

### Minor Changes

- [#4988](https://github.com/finos/legend-studio/pull/4988) [`a80b65b`](https://github.com/finos/legend-studio/commit/a80b65baade8e73213f597c6247e503484e3bf50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data product query flow support

  - Add `DataProductAnalysis` and `DataProductAnalysisQueryResult` to `legend-graph` for analysing data product model access points
  - Add `DataProductQueryCreator` component and `DataProductQueryCreatorStore` / `DataProductSelectorState` to `legend-application-query` to allow users to create queries directly from a data product's model access points
  - Add `DataProductInfo` panel and `LegendQueryDataProductQueryBuilder` component to `legend-application-query`
  - Update `QueryEditorStore` to support launching the query editor from a data product context
  - Update `DataProductQueryBuilder` and `QueryBuilderResultState` in `legend-query-builder` for data product execution context handling
  - Update `DataProductViewerState` in `legend-extension-dsl-data-product` and `ModelDocumentationViewer` in `legend-lego` with related fixes
  - Update marketplace navigation and product viewer store in `legend-application-marketplace`

## 13.7.205

### Patch Changes

- [#4973](https://github.com/finos/legend-studio/pull/4973) [`8d9331b`](https://github.com/finos/legend-studio/commit/8d9331bf5182d492a8823fdb930670d6b0de3bfa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Dev Settings modal to Query Editor with Engine client base URL, request payload compression, request payload debug, and minimal graph toggle options.

## 13.7.204

## 13.7.203

### Patch Changes

- [#4962](https://github.com/finos/legend-studio/pull/4962) [`11562d4`](https://github.com/finos/legend-studio/commit/11562d477a78532da75095c23669659f367f728a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `NonProductionFeatureFlag` to `QueryBuilderConfig and QueryApplicationConfig`

## 13.7.202

### Patch Changes

- [#4910](https://github.com/finos/legend-studio/pull/4910) [`2a27cbe`](https://github.com/finos/legend-studio/commit/2a27cbe801af221caeabde1cce83992035b0b845) ([@travisstebbins](https://github.com/travisstebbins)) - Fix test util imports

## 13.7.201

### Patch Changes

- [#4927](https://github.com/finos/legend-studio/pull/4927) [`eb8e8c4`](https://github.com/finos/legend-studio/commit/eb8e8c4e408ef627e2ed6bb75443837b54dd88eb) ([@gs-saurabh](https://github.com/gs-saurabh)) - Add OAuth access-token cookie support

## 13.7.200

## 13.7.199

## 13.7.198

## 13.7.197

## 13.7.196

## 13.7.195

### Patch Changes

- [#4861](https://github.com/finos/legend-studio/pull/4861) [`69ad67b`](https://github.com/finos/legend-studio/commit/69ad67b922fb88504afa105767f3acc2f850cd59) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Allow users to edit query description

## 13.7.194

### Patch Changes

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataProductQueryBuilderState and support querying native access points within studio. Disable fetching data products for now in Legend Query.

## 13.7.193

## 13.7.192

## 13.7.191

## 13.7.190

## 13.7.189

## 13.7.188

## 13.7.187

## 13.7.186

## 13.7.185

## 13.7.184

## 13.7.183

## 13.7.182

## 13.7.181

## 13.7.180

## 13.7.179

## 13.7.178

## 13.7.177

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 13.7.176

## 13.7.175

## 13.7.174

## 13.7.173

## 13.7.172

## 13.7.171

## 13.7.170

## 13.7.169

## 13.7.168

## 13.7.167

## 13.7.166

## 13.7.165

## 13.7.164

## 13.7.163

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 13.7.162

## 13.7.161

## 13.7.160

## 13.7.159

## 13.7.158

## 13.7.157

## 13.7.156

## 13.7.155

## 13.7.154

### Patch Changes

- [#4527](https://github.com/finos/legend-studio/pull/4527) [`3d739d6`](https://github.com/finos/legend-studio/commit/3d739d6bc8090f46a2c29c323fc22d91bd76d2ac) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make query description optional when creating new query

## 13.7.153

## 13.7.152

### Patch Changes

- [#4516](https://github.com/finos/legend-studio/pull/4516) [`0e55924`](https://github.com/finos/legend-studio/commit/0e55924e39e2586b7e0952d341b137c932ab0dda) ([@kelly-thai](https://github.com/kelly-thai)) - Update title of release notes manager modal

## 13.7.151

## 13.7.150

### Patch Changes

- [#4485](https://github.com/finos/legend-studio/pull/4485) [`28cc9f3`](https://github.com/finos/legend-studio/commit/28cc9f3261d2934bd017b837947804d96f80bca4) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - query: add description while saving query

## 13.7.149

## 13.7.148

## 13.7.147

## 13.7.146

## 13.7.145

## 13.7.144

## 13.7.143

## 13.7.142

## 13.7.141

## 13.7.140

## 13.7.139

## 13.7.138

## 13.7.137

## 13.7.136

### Patch Changes

- [#4388](https://github.com/finos/legend-studio/pull/4388) [`b16899b`](https://github.com/finos/legend-studio/commit/b16899b1935b08bcbbc0f8dba5e110b7e7ebf51c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - default to new TDS for any dataspaces using new lakehouse runtime

## 13.7.135

## 13.7.134

## 13.7.133

## 13.7.132

## 13.7.131

## 13.7.130

## 13.7.129

## 13.7.128

## 13.7.127

## 13.7.126

## 13.7.125

## 13.7.124

## 13.7.123

## 13.7.122

## 13.7.121

## 13.7.120

## 13.7.119

## 13.7.118

## 13.7.117

## 13.7.116

## 13.7.115

### Patch Changes

- [#4263](https://github.com/finos/legend-studio/pull/4263) [`3cf0305`](https://github.com/finos/legend-studio/commit/3cf0305d7188c2141e787dc292ce684bb56a608f) ([@AFine-gs](https://github.com/AFine-gs)) - add initial version of lineage viewer

## 13.7.114

## 13.7.113

## 13.7.112

## 13.7.111

## 13.7.110

## 13.7.109

## 13.7.108

## 13.7.107

## 13.7.106

## 13.7.105

## 13.7.104

## 13.7.103

## 13.7.102

## 13.7.101

## 13.7.100

## 13.7.99

## 13.7.98

## 13.7.97

## 13.7.96

## 13.7.95

## 13.7.94

## 13.7.93

## 13.7.92

## 13.7.91

## 13.7.90

## 13.7.89

## 13.7.88

### Patch Changes

- [#4116](https://github.com/finos/legend-studio/pull/4116) [`4d91e20`](https://github.com/finos/legend-studio/commit/4d91e208c8c8f6538c84a94bfdf6b8cd0d38f904) ([@gs-gunjan](https://github.com/gs-gunjan)) - query: fixing value preservation of date params while calling saved queries

## 13.7.87

## 13.7.86

## 13.7.85

## 13.7.84

## 13.7.83

## 13.7.82

## 13.7.81

### Patch Changes

- [#4086](https://github.com/finos/legend-studio/pull/4086) [`b4ea16d`](https://github.com/finos/legend-studio/commit/b4ea16d18f9e8b87e043a70b024794a2ff22e816) ([@travisstebbins](https://github.com/travisstebbins)) - Move EXTERNAL_APPLICATION_NAVIGATION\_\_generateStudioProjectViewUrl function to @finos/legend-application

## 13.7.80

## 13.7.79

## 13.7.78

## 13.7.77

### Patch Changes

- [#4055](https://github.com/finos/legend-studio/pull/4055) [`b2b969d`](https://github.com/finos/legend-studio/commit/b2b969d1edd26ffc151d32326af52c979c23ecd4) ([@travisstebbins](https://github.com/travisstebbins)) - Extract light mode styling

## 13.7.76

## 13.7.75

## 13.7.74

## 13.7.73

## 13.7.72

## 13.7.71

## 13.7.70

## 13.7.69

### Patch Changes

- [#4009](https://github.com/finos/legend-studio/pull/4009) [`35992a6`](https://github.com/finos/legend-studio/commit/35992a61ef21a30a3edf1d250ff368ea05119fcf) ([@yash0024](https://github.com/yash0024)) - Add queryId to ClassQueryBuilderState sourceInfo

## 13.7.68

### Patch Changes

- [#4001](https://github.com/finos/legend-studio/pull/4001) [`5f76d17`](https://github.com/finos/legend-studio/commit/5f76d17241a7a10831acd06716269e57518e3886) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add queryId to legend query runQuery clientSpan

## 13.7.67

## 13.7.66

## 13.7.65

## 13.7.64

## 13.7.63

### Patch Changes

- [#3972](https://github.com/finos/legend-studio/pull/3972) [`419298f`](https://github.com/finos/legend-studio/commit/419298f76a6921b5a8a178b5f3bd68febef36c30) ([@yash0024](https://github.com/yash0024)) - Add more Analytics for DataCube

## 13.7.62

## 13.7.61

## 13.7.60

## 13.7.59

### Patch Changes

- [#3948](https://github.com/finos/legend-studio/pull/3948) [`47c9874`](https://github.com/finos/legend-studio/commit/47c9874ade0e23843be8d21d5b995dedfbe946bb) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up Hosted DataCube workflow on Query

## 13.7.58

## 13.7.57

## 13.7.56

## 13.7.55

## 13.7.54

## 13.7.53

## 13.7.52

## 13.7.51

## 13.7.50

## 13.7.49

## 13.7.48

## 13.7.47

## 13.7.46

## 13.7.45

## 13.7.44

## 13.7.43

### Patch Changes

- [#3856](https://github.com/finos/legend-studio/pull/3856) [`80971ca`](https://github.com/finos/legend-studio/commit/80971cabf2b52b695e5e46b538692883f46d8b6e) ([@kelly-thai](https://github.com/kelly-thai)) - Update error message if Legend DataCube URL could not be generated

## 13.7.42

### Patch Changes

- [#3849](https://github.com/finos/legend-studio/pull/3849) [`3fc168e`](https://github.com/finos/legend-studio/commit/3fc168ebe789d83dc3b7d9fee0c0b618092745dd) ([@kelly-thai](https://github.com/kelly-thai)) - Add integration between Query and DataCube, allow users to now open their saved query results in DataCube via a link provided by Query.

## 13.7.41

## 13.7.40

## 13.7.39

## 13.7.38

## 13.7.37

## 13.7.36

## 13.7.35

## 13.7.34

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 13.7.33

## 13.7.32

## 13.7.31

## 13.7.30

## 13.7.29

## 13.7.28

## 13.7.27

## 13.7.26

## 13.7.25

## 13.7.24

## 13.7.23

## 13.7.22

## 13.7.21

## 13.7.20

## 13.7.19

## 13.7.18

## 13.7.17

## 13.7.16

## 13.7.15

## 13.7.14

## 13.7.13

## 13.7.12

### Patch Changes

- [#3693](https://github.com/finos/legend-studio/pull/3693) [`85053ba`](https://github.com/finos/legend-studio/commit/85053ba06ef38f4017499b09e0b78fda1e12e6b8) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Add queryChatState in QueryBuilderState for aborting previous API requests

## 13.7.11

### Patch Changes

- [#3688](https://github.com/finos/legend-studio/pull/3688) [`2e059b8`](https://github.com/finos/legend-studio/commit/2e059b89c7777d64c74024ae055054549be137e5) ([@kelly-thai](https://github.com/kelly-thai)) - Data Product now on one line

## 13.7.10

### Patch Changes

- [#3683](https://github.com/finos/legend-studio/pull/3683) [`42b374c`](https://github.com/finos/legend-studio/commit/42b374c56646f89003d49201efcafb69f5555d1d) ([@kelly-thai](https://github.com/kelly-thai)) - Changing instances of Data Space to Data Product in UI

## 13.7.9

## 13.7.8

## 13.7.7

## 13.7.6

## 13.7.5

### Patch Changes

- [#3660](https://github.com/finos/legend-studio/pull/3660) [`9dd4bf6`](https://github.com/finos/legend-studio/commit/9dd4bf64fdbcfb16e010c9aa6bf89e79aa3c3109) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - leverage minimal graph to build query builder with datsapaces

## 13.7.4

## 13.7.3

## 13.7.2

## 13.7.1

## 13.7.0

### Minor Changes

- [#3488](https://github.com/finos/legend-studio/pull/3488) [`2fa496b`](https://github.com/finos/legend-studio/commit/2fa496bfce04a1bc42d75f2c31febc48a938bcbc) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Use PMCD returned by mapping analysis to build minimal graph for query

## 13.6.9

## 13.6.8

## 13.6.7

## 13.6.6

### Patch Changes

- [#3611](https://github.com/finos/legend-studio/pull/3611) [`850de72`](https://github.com/finos/legend-studio/commit/850de72098173a36371d1c22835191c6c23e92dd) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add test coverage for dataspace analytics result

## 13.6.5

## 13.6.4

## 13.6.3

## 13.6.2

## 13.6.1

## 13.6.0

### Minor Changes

- [#3563](https://github.com/finos/legend-studio/pull/3563) [`7800906`](https://github.com/finos/legend-studio/commit/78009064cf30dc2b9a49e66877b58bde51f3e150) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Incorporate data cube viewer with route `/edit/{id}/cube`.

## 13.5.56

## 13.5.55

## 13.5.54

## 13.5.53

## 13.5.52

## 13.5.51

## 13.5.50

## 13.5.49

## 13.5.48

## 13.5.47

## 13.5.46

## 13.5.45

## 13.5.44

## 13.5.43

## 13.5.42

### Patch Changes

- [#3485](https://github.com/finos/legend-studio/pull/3485) [`03ec0a3`](https://github.com/finos/legend-studio/commit/03ec0a350d388759f2249ab75fb4e0c25e114056) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Adding conditions for Legend AI button and exporting DataSpaceQuerySetupState.

## 13.5.41

## 13.5.40

## 13.5.39

## 13.5.38

## 13.5.37

## 13.5.36

## 13.5.35

## 13.5.34

## 13.5.33

## 13.5.32

## 13.5.31

## 13.5.30

## 13.5.29

## 13.5.28

## 13.5.27

### Patch Changes

- [#3407](https://github.com/finos/legend-studio/pull/3407) [`ee89917`](https://github.com/finos/legend-studio/commit/ee89917bcc334ac868f3d2711cd71253072ff965) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Adding Legend AI button at the top bar.

## 13.5.26

### Patch Changes

- [#3394](https://github.com/finos/legend-studio/pull/3394) [`3e857e6`](https://github.com/finos/legend-studio/commit/3e857e6f483822bbf4047f25a4f7357b452fc1c6) ([@travisstebbins](https://github.com/travisstebbins)) - Add link button to share data space

## 13.5.25

## 13.5.24

## 13.5.23

## 13.5.22

## 13.5.21

## 13.5.20

## 13.5.19

## 13.5.18

## 13.5.17

### Patch Changes

- [#3347](https://github.com/finos/legend-studio/pull/3347) [`cf588c5`](https://github.com/finos/legend-studio/commit/cf588c552a78ca67e9d24affe8a8bc33f679df8f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support opening query with default url param values using the url query key `p:{param}`.

## 13.5.16

## 13.5.15

## 13.5.14

### Patch Changes

- [#3204](https://github.com/finos/legend-studio/pull/3204) [`aef6560`](https://github.com/finos/legend-studio/commit/aef656034324424171c33cabf9ba470bceb31b8c) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add sortby dropdown in Query Loader

## 13.5.13

## 13.5.12

## 13.5.11

## 13.5.10

## 13.5.9

## 13.5.8

### Patch Changes

- [#3295](https://github.com/finos/legend-studio/pull/3295) [`6ff62bf`](https://github.com/finos/legend-studio/commit/6ff62bfcac2490292ff56fa47a407df169249e02) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Disable `Curated Template Query` when condition is not applied.

  Add `Open in Taxonomy` button in `About Dataspace`.

  Fix visit project link in `About Dataspace`.

## 13.5.7

## 13.5.6

### Patch Changes

- [#3273](https://github.com/finos/legend-studio/pull/3273) [`c1430ff`](https://github.com/finos/legend-studio/commit/c1430ff3deb14d3aa63f3897c1d48ff860c27334) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display connection and runtime info in `About Dataspace`

## 13.5.5

## 13.5.4

## 13.5.3

### Patch Changes

- [#3212](https://github.com/finos/legend-studio/pull/3212) [`2373444`](https://github.com/finos/legend-studio/commit/237344409fa6c17f26fac529e73a1355ca3bf85d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display 10 default queries when there is no recently reivewed query

- [#3257](https://github.com/finos/legend-studio/pull/3257) [`04afcbe`](https://github.com/finos/legend-studio/commit/04afcbe555d63351dd3158931bba76b80b770b6e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improve Help button in Query Builder

## 13.5.2

## 13.5.1

## 13.5.0

### Minor Changes

- [#3239](https://github.com/finos/legend-studio/pull/3239) [`4b8c6d0`](https://github.com/finos/legend-studio/commit/4b8c6d0b306ed95983b82df4273ed1afd8b6b17c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Clean up creator application query routes. Will not change routes on change of dataspace and will hold all dataspace navigations to `/query`. Continue to read legacy routes and open corresponding datasapaces but remove route.

## 13.4.21

## 13.4.20

## 13.4.19

## 13.4.18

## 13.4.17

### Patch Changes

- [#3208](https://github.com/finos/legend-studio/pull/3208) [`603ee53`](https://github.com/finos/legend-studio/commit/603ee53a5c0e28e30dbefc7863675b92183d8068) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add recently visited dataspaces. Redirect dataspace to most recent dataspace. Show recently visited datasapces on top of selector.

- [#3202](https://github.com/finos/legend-studio/pull/3202) [`45f97a9`](https://github.com/finos/legend-studio/commit/45f97a94ce0187445bc388c7446f8c59581052e1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add saved dataspaces to LegendQueryUserDataHelper

- [#3200](https://github.com/finos/legend-studio/pull/3200) [`5459b23`](https://github.com/finos/legend-studio/commit/5459b2327a87b098812daae8e7fa094bd73fde5e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show release notes up until the last opened version

## 13.4.16

### Patch Changes

- [#3179](https://github.com/finos/legend-studio/pull/3179) [`43b16a3`](https://github.com/finos/legend-studio/commit/43b16a3ba3ef66d4dd1583f2b79741460d3946c1) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - enable new query button in query create flow

## 13.4.15

## 13.4.14

### Patch Changes

- [#3161](https://github.com/finos/legend-studio/pull/3161) [`843496b`](https://github.com/finos/legend-studio/commit/843496b63ec7d1e621bc7677991cc2177e1f3e20) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Group Legend Query Application header buttons with Query Builder buttons

## 13.4.13

### Patch Changes

- [#3094](https://github.com/finos/legend-studio/pull/3094) [`1289579`](https://github.com/finos/legend-studio/commit/12895798774e0123463a96d94799bc676020ec1f) ([@travisstebbins](https://github.com/travisstebbins)) - Disable save/save as buttons if query can't be built

- [#3146](https://github.com/finos/legend-studio/pull/3146) [`45fd4af`](https://github.com/finos/legend-studio/commit/45fd4afe2484a1ac8eecd9f06668fc7094137b52) ([@travisstebbins](https://github.com/travisstebbins)) - Update query builder setup to use text instead of icons

- [#3132](https://github.com/finos/legend-studio/pull/3132) [`68c383c`](https://github.com/finos/legend-studio/commit/68c383ce8c7e1cb04c98d641608a2bd7f91dd4be) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Aggregate Legend Query Application header actions with Query Builder Header actions

- [#3155](https://github.com/finos/legend-studio/pull/3155) [`98dc893`](https://github.com/finos/legend-studio/commit/98dc893935497060ab6a5c26cd20f18c4dbc7d42) ([@travisstebbins](https://github.com/travisstebbins)) - Sort selectors for DataSpaceQuerySetup component

## 13.4.12

## 13.4.11

## 13.4.10

### Patch Changes

- [#3133](https://github.com/finos/legend-studio/pull/3133) [`1ffeda30a`](https://github.com/finos/legend-studio/commit/1ffeda30afeffd83e37c3d2fdc513e3f651082e2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make light theme default in application-query.

## 13.4.9

## 13.4.8

## 13.4.7

## 13.4.6

## 13.4.5

## 13.4.4

## 13.4.3

## 13.4.2

## 13.4.1

## 13.4.0

### Minor Changes

- [#3073](https://github.com/finos/legend-studio/pull/3073) [`1ce2ea7a4`](https://github.com/finos/legend-studio/commit/1ce2ea7a442c887eceb4d3780e48ca5cd1e04eb0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add 'New Query` to existing query action.

### Patch Changes

- [#3076](https://github.com/finos/legend-studio/pull/3076) [`6c3f18e4d`](https://github.com/finos/legend-studio/commit/6c3f18e4d3f784eb5c3108cab89d998bfa089e8f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Redirect root legend query app to dataSpace creator view.

## 13.3.3

## 13.3.2

## 13.3.1

## 13.3.0

### Minor Changes

- [#3042](https://github.com/finos/legend-studio/pull/3042) [`5ea34a9af`](https://github.com/finos/legend-studio/commit/5ea34a9af28454cff201a061f4880364e80582ca) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Persist grid config in local mode when running TDS queries.

## 13.2.20

## 13.2.19

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 13.2.18

## 13.2.17

## 13.2.16

### Patch Changes

- [#2947](https://github.com/finos/legend-studio/pull/2947) [`897d3de3b`](https://github.com/finos/legend-studio/commit/897d3de3b76af2c0516df990550e46078634cbb3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Provide a way to update version if query is incompatible with current version

## 13.2.15

### Patch Changes

- [#3005](https://github.com/finos/legend-studio/pull/3005) [`3b6e37db4`](https://github.com/finos/legend-studio/commit/3b6e37db47beb28f86cfa5c4ac2cf4e8620f1e20) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Uplift query search and include owner in search.

## 13.2.14

## 13.2.13

## 13.2.12

## 13.2.11

## 13.2.10

## 13.2.9

## 13.2.8

## 13.2.7

## 13.2.6

## 13.2.5

## 13.2.4

### Patch Changes

- [#2919](https://github.com/finos/legend-studio/pull/2919) [`31d516c1e`](https://github.com/finos/legend-studio/commit/31d516c1e8e095c8655fe2effea74d900c0932c8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Provide query information to users and make query version changeable

## 13.2.3

## 13.2.2

## 13.2.1

## 13.2.0

### Minor Changes

- [#2923](https://github.com/finos/legend-studio/pull/2923) [`f557af7b1`](https://github.com/finos/legend-studio/commit/f557af7b1ce0bfe879703c0ada0bd038bbec86c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable ServiceWork in Studio and Query Application Launching.

## 13.1.51

## 13.1.50

## 13.1.49

## 13.1.48

## 13.1.47

## 13.1.46

## 13.1.45

## 13.1.44

## 13.1.43

## 13.1.42

## 13.1.41

## 13.1.40

## 13.1.39

## 13.1.38

## 13.1.37

## 13.1.36

## 13.1.35

## 13.1.34

## 13.1.33

## 13.1.32

## 13.1.31

## 13.1.30

## 13.1.29

## 13.1.28

## 13.1.27

## 13.1.26

## 13.1.25

## 13.1.24

## 13.1.23

## 13.1.22

## 13.1.21

## 13.1.20

## 13.1.19

## 13.1.18

## 13.1.17

## 13.1.16

## 13.1.15

## 13.1.14

## 13.1.13

## 13.1.12

## 13.1.11

## 13.1.10

## 13.1.9

## 13.1.8

## 13.1.7

## 13.1.6

## 13.1.5

## 13.1.4

## 13.1.3

## 13.1.2

## 13.1.1

## 13.1.0

### Minor Changes

- [#2570](https://github.com/finos/legend-studio/pull/2570) [`aada85b52`](https://github.com/finos/legend-studio/commit/aada85b524ce21856f73bc8d160afce362d0ca1a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `queryBuidlerConfig` and add config to `LegendQueryApplicationConfig` and `LegendStudioApplicationConfig`. Disable QueryChat with `TEMPORARY__disableQueryBuilderChat` flag.

## 13.0.57

## 13.0.56

## 13.0.55

## 13.0.54

## 13.0.53

## 13.0.52

## 13.0.51

## 13.0.50

## 13.0.49

## 13.0.48

## 13.0.47

## 13.0.46

## 13.0.45

## 13.0.44

## 13.0.43

## 13.0.42

## 13.0.41

## 13.0.40

## 13.0.39

## 13.0.38

## 13.0.37

## 13.0.36

## 13.0.35

## 13.0.34

## 13.0.33

## 13.0.32

## 13.0.31

## 13.0.30

## 13.0.29

## 13.0.28

### Patch Changes

- [#2355](https://github.com/finos/legend-studio/pull/2355) [`da96b9922`](https://github.com/finos/legend-studio/commit/da96b99223e9bcac566bcb5e3f7b9840109998ae) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use existing query metadata when saving over (save as) to new query.

## 13.0.27

## 13.0.26

## 13.0.25

## 13.0.24

## 13.0.23

## 13.0.22

## 13.0.21

## 13.0.20

## 13.0.19

## 13.0.18

### Patch Changes

- [#2213](https://github.com/finos/legend-studio/pull/2213) [`be6268234`](https://github.com/finos/legend-studio/commit/be62682340e48aa1420e75f743ff6f5471d95c34) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for default parameter values to saved query.

## 13.0.17

## 13.0.16

## 13.0.15

## 13.0.14

## 13.0.13

## 13.0.12

## 13.0.11

## 13.0.10

## 13.0.9

## 13.0.8

## 13.0.7

## 13.0.6

## 13.0.5

## 13.0.4

## 13.0.3

## 13.0.2

## 13.0.1

## 13.0.0

### Major Changes

- [#2058](https://github.com/finos/legend-studio/pull/2058) [`b407f6d66`](https://github.com/finos/legend-studio/commit/b407f6d66aff1a38f3f31df122101ad9d753b3cf) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** renamed `LegendQueryApplicationPlugin.getExtraQueryEditorHelpMenuEntries()` to `getExtraQueryEditorHelpMenuActionConfigurations().`

### Patch Changes

- [#2058](https://github.com/finos/legend-studio/pull/2058) [`b407f6d66`](https://github.com/finos/legend-studio/commit/b407f6d66aff1a38f3f31df122101ad9d753b3cf) ([@gayathrir11](https://github.com/gayathrir11)) - Make query loader interface consistent for various query workflows

## 12.0.9

## 12.0.8

### Patch Changes

- [#1994](https://github.com/finos/legend-studio/pull/1994) [`33e05b833`](https://github.com/finos/legend-studio/commit/33e05b833318df21cc9a8d51f71b5d83e021e03c) ([@xannem](https://github.com/xannem)) - Consolidate filter operations and track usage

## 12.0.7

## 12.0.6

## 12.0.5

## 12.0.4

## 12.0.3

## 12.0.2

## 12.0.1

## 12.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE**: Adapted to use new `LegendApplication` platform injection mechanism; testing utilities have been adjusted accordingly.

## 11.0.16

## 11.0.15

## 11.0.14

## 11.0.13

## 11.0.12

## 11.0.11

## 11.0.10

## 11.0.9

## 11.0.8

## 11.0.7

### Patch Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - Support relative URLs in application configuration.

## 11.0.6

## 11.0.5

## 11.0.4

## 11.0.3

## 11.0.2

## 11.0.1

## 11.0.0

### Major Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `*Telemetry` and `*EventService` wrappers around `TelemetryService` and `EventService` respectively to `*TelemetryHelper` and `*EventHelper` respectively.

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `TEMPORARY__enableThemeSwitcher` application config, as now support different theming option (though only partial support for light themes).

## 10.0.5

## 10.0.4

## 10.0.3

## 10.0.2

## 10.0.1

## 10.0.0

### Major Changes

- [#1937](https://github.com/finos/legend-studio/pull/1937) [`176371264`](https://github.com/finos/legend-studio/commit/176371264c6b3af8a14cbe4ce6d2d75a50691173) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed event `query-editor.view-query -> query-editor.view-query.success`.

### Patch Changes

- [#1939](https://github.com/finos/legend-studio/pull/1939) [`a6cb0d1c7`](https://github.com/finos/legend-studio/commit/a6cb0d1c7b35ac0b71fd29473d3e84d0bf2161e6) ([@xannem](https://github.com/xannem)) - Increase readability of query builder icon option buttons

## 9.1.0

### Minor Changes

- [#1940](https://github.com/finos/legend-studio/pull/1940) [`5febc1969`](https://github.com/finos/legend-studio/commit/5febc19692f6a766cc0b85615b8f98b440ff3d1c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Set `sdlc` to `PureModel` when building graph to avoid unnecessary calls.

### Patch Changes

- [#1916](https://github.com/finos/legend-studio/pull/1916) [`66aebc576`](https://github.com/finos/legend-studio/commit/66aebc57678dd65024ade037932dc9b0fd3b402a) ([@xannem](https://github.com/xannem)) - Display name of query upon loading query builder.

## 9.0.37

## 9.0.36

## 9.0.35

## 9.0.34

## 9.0.33

## 9.0.32

## 9.0.31

## 9.0.30

## 9.0.29

## 9.0.28

## 9.0.27

## 9.0.26

## 9.0.25

## 9.0.24

## 9.0.23

## 9.0.22

## 9.0.21

## 9.0.20

## 9.0.19

## 9.0.18

## 9.0.17

## 9.0.16

## 9.0.15

## 9.0.14

## 9.0.13

## 9.0.12

## 9.0.11

## 9.0.10

## 9.0.9

## 9.0.8

## 9.0.7

## 9.0.6

## 9.0.5

## 9.0.4

## 9.0.3

## 9.0.2

## 9.0.1

## 9.0.0

### Major Changes

- [#1565](https://github.com/finos/legend-studio/pull/1565) [`ebe9acf9`](https://github.com/finos/legend-studio/commit/ebe9acf9bc01234849e64df792693e493c95cb8f) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Reworked query setup page, the list of option is not partitioned based on various dimensions: is it create/edit action? is it advanced mode, who is the target audience, etc. In particular, we replaced `QuerySetupOptionRendererConfiguration` by `QuerySetupActionConfiguration`

  ```ts
  type QuerySetupActionConfiguration = {
    key: string;
    isCreateAction: boolean;
    isAdvanced: boolean;
    tag?: string;
    label: string;
    icon: React.ReactNode;
    className?: string | undefined;
    action: (setupStore: QuerySetupStore) => Promise<void>;
  };
  ```

### Minor Changes

- [#1565](https://github.com/finos/legend-studio/pull/1565) [`ebe9acf9`](https://github.com/finos/legend-studio/commit/ebe9acf9bc01234849e64df792693e493c95cb8f) ([@akphi](https://github.com/akphi)) - Add a new query setup mode from `taxonomy`, this requires modification to `Legend Query` config to also include `url` of `Legend Taxonomy`.

## 8.1.3

## 8.1.2

### Patch Changes

- [#1554](https://github.com/finos/legend-studio/pull/1554) [`bbf54fb1`](https://github.com/finos/legend-studio/commit/bbf54fb13ff5957cf8f9a1391388782e1a308501) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Reset query loader state on closing.

## 8.1.1

## 8.1.0

### Minor Changes

- [#1509](https://github.com/finos/legend-studio/pull/1509) [`8cbd17f0`](https://github.com/finos/legend-studio/commit/8cbd17f0d6b4854525adcdbb974d0c7a0fe4a564) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use data space analytics result cached in `Depot` server whenever possible to speed up loading of data spaces

## 8.0.0

### Major Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `Legend Query` application config now requires `SDLC` entries configuration to enable the app to reason about the `SLDC` and `Studio` project/instance corresponding to a versioned project from the `Depot` server, this enables more seamless integration between `Legend Query` and `Legend Studio`, opening up avenues for new query edition modes. The new config looks like this:

  ```jsonc
  {
    ... // existing config content
    "studio": {
      "url": "http://localhost:9000/studio",
      "instances": [
        {
          "sdlcProjectIDPrefix": "PROD",
          "url": "http://localhost:9000/studio"
        }
      ]
    }
  }
  ```

### Minor Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Add a new query setup mode `Edit existing service query` which will allow editing query of a service which is currently in `SDLC` via `Legend Studio`. Improve existing `Load query service` mode to allow loading a service in `Legend Studio`

### Patch Changes

- [#1497](https://github.com/finos/legend-studio/pull/1497) [`f10a68e`](https://github.com/finos/legend-studio/commit/f10a68e15185b58fc9d90fb55ad2a83263aa13b7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Correct the generated `url` and the `mine-only` filter of query editor's query loader.

- [#1497](https://github.com/finos/legend-studio/pull/1497) [`f10a68e1`](https://github.com/finos/legend-studio/commit/f10a68e15185b58fc9d90fb55ad2a83263aa13b7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Minor Query Loader improvements: Correct the url for loading a new query and improve the logic for searching `mine` queries.

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Remove `depot.TEMPORARY__useLegacyDepotServerAPIRoutes` config flag.

## 7.0.1

## 7.0.0

### Major Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move core `query-builder` logic out to `@finos/legend-query-builder`.

### Minor Changes

- [#1436](https://github.com/finos/legend-studio/pull/1436) [`df810467`](https://github.com/finos/legend-studio/commit/df810467d81f7317b78f12aa69c52df8f72fe5ea) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Allow loading existing queries from within of query editor ([#1435](https://github.com/finos/legend-studio/issues/1435)).

## 6.0.0

### Major Changes

- [#1457](https://github.com/finos/legend-studio/pull/1457) [`ddc2a034`](https://github.com/finos/legend-studio/commit/ddc2a034d8fe25d1eaf52058353d644f29c3da23) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Update route patterns for query editor modes: `/query/create/...` -> `/query/create/manual/...`, `/query/service/...` -> `/query/create/create-from-service`.

## 5.2.8

### Patch Changes

- [#1468](https://github.com/finos/legend-studio/pull/1468) [`d837cb7a`](https://github.com/finos/legend-studio/commit/d837cb7ae67e4de1deae98b46a4d22a298f887b9) ([@gayathrir11](https://github.com/gayathrir11)) - Propagate default milestoning dates for aggregate operations in projection

## 5.2.7

## 5.2.6

### Patch Changes

- [#1367](https://github.com/finos/legend-studio/pull/1367) [`0504cca7`](https://github.com/finos/legend-studio/commit/0504cca78844e74915cb74de045f4eed608af249) ([@gayathrir11](https://github.com/gayathrir11)) - Highlight already used properties in the explorer tree of query builder ([#1344](https://github.com/finos/legend-studio/issues/1344)).

## 5.2.5

## 5.2.4

### Patch Changes

- [#1439](https://github.com/finos/legend-studio/pull/1439) [`376a0bd5`](https://github.com/finos/legend-studio/commit/376a0bd58961b92101a401d07d5d24eb86f04106) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug that fails to display subtypes if a propertyMapping of type parent directly points to a child classMapping ([#1437](https://github.com/finos/legend-studio/issues/1437)).

## 5.2.3

### Patch Changes

- [#1423](https://github.com/finos/legend-studio/pull/1423) [`4dacd372`](https://github.com/finos/legend-studio/commit/4dacd372db55f0998a8852855871d693b1d08374) ([@gayathrir11](https://github.com/gayathrir11)) - Fix propagating of default date for milestoned properties from association ([#1422](https://github.com/finos/legend-studio/issues/1422)).

## 5.2.2

## 5.2.1

### Patch Changes

- [#1392](https://github.com/finos/legend-studio/pull/1392) [`8be89c97`](https://github.com/finos/legend-studio/commit/8be89c970ac30f551842fc96f901900c7475016c) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where default value of `date` type will throw a cast error ([#1391](https://github.com/finos/legend-studio/issues/1391)).

## 5.2.0

### Minor Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - Add basic support for a light-themed mode for query editor. This will be available only to standalone mode (i.e. `Legend Query`) instead of embedded query builder since we want the embedded builder to have consistent look and field with the host app ([#1374](https://github.com/finos/legend-studio/issues/1374)). By the default, this mode will not be available in query editor, to enable it, configure the core option of query builder `extensions: { core: { TEMPORARY__enableThemeSwitcher: true }}` in `Legend Query` application config.

### Patch Changes

- [#1408](https://github.com/finos/legend-studio/pull/1408) [`823d16f8`](https://github.com/finos/legend-studio/commit/823d16f848da1bd90f7d8572762320d6a9a58dd4) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Disable options to hide parameter/post filter panel when they are not empty and deletion of aggregation projection columns if they are used in post filters. ([#1314](https://github.com/finos/legend-studio/pull/1314)).

## 5.1.0

### Minor Changes

- [#1386](https://github.com/finos/legend-studio/pull/1386) [`b73263b9`](https://github.com/finos/legend-studio/commit/b73263b9866624cbf184261603001caeb2d13685) ([@xannem](https://github.com/xannem)) - Warn when there are no projections in query-builder ([#1385](https://github.com/finos/legend-studio/issues/1385)).

* [#1381](https://github.com/finos/legend-studio/pull/1381) [`7a892e6b`](https://github.com/finos/legend-studio/commit/7a892e6b3906b7429ee89ee0fe573e4215553fbf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add typeahead search for filter and post filter string values ([#1382](https://github.com/finos/legend-studio/issues/1382)).

## 5.0.2

### Patch Changes

- [#1350](https://github.com/finos/legend-studio/pull/1350) [`4e50f73c`](https://github.com/finos/legend-studio/commit/4e50f73cd3baa6707e776b833ca3facfff88c31d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Allow DnD columns from projection to filter panel ([#1349](https://github.com/finos/legend-studio/issues/1349)).

* [#1359](https://github.com/finos/legend-studio/pull/1359) [`91274e40`](https://github.com/finos/legend-studio/commit/91274e40ab236f4f3898a30df9f6b817e4119778) ([@gayathrir11](https://github.com/gayathrir11)) - Block certain actions when query is not valid([#1345](https://github.com/finos/legend-studio/issues/1345)).

- [#1336](https://github.com/finos/legend-studio/pull/1336) [`de50c294`](https://github.com/finos/legend-studio/commit/de50c29416214de49b16f208bbc11925b496ea43) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Check type compatibility when dragging and dropping parameters into `filter/post-filter` panel ([#1335](https://github.com/finos/legend-studio/issues/1335)).

* [#1383](https://github.com/finos/legend-studio/pull/1383) [`846953d5`](https://github.com/finos/legend-studio/commit/846953d59c5df8136d4d516be3fba5087936671d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Alert user about changing fetch-structure would cause a query builder state reset ([#1380](https://github.com/finos/legend-studio/issues/1380)).

- [#1358](https://github.com/finos/legend-studio/pull/1358) [`1119c45b`](https://github.com/finos/legend-studio/commit/1119c45bb8616de9d655da4fef62b8b2b7b65445) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Allow cancelling query execution ([#1357](https://github.com/finos/legend-studio/issues/1357)).

* [#1180](https://github.com/finos/legend-studio/pull/1180) [`c2c308a4`](https://github.com/finos/legend-studio/commit/c2c308a470f92bb0dfcce55d823d3da3da25b2ea) ([@gayathrir11](https://github.com/gayathrir11)) - Fix recursive viewing of parent class in explorer tree for associations ([#1172](https://github.com/finos/legend-studio/issues/1172)).

## 5.0.1

### Patch Changes

- [#1327](https://github.com/finos/legend-studio/pull/1327) [`f278124`](https://github.com/finos/legend-studio/commit/f278124133d77345ba06a1d67a664b957a475d6b) ([@gayathrir11](https://github.com/gayathrir11)) - Fix creating new milestoned query from dataspace ([#1315](https://github.com/finos/legend-studio/pull/1325)).

* [#1338](https://github.com/finos/legend-studio/pull/1338) [`72362d50`](https://github.com/finos/legend-studio/commit/72362d500dd62d529b4fd493dd6adb09a729f94e) ([@gayathrir11](https://github.com/gayathrir11)) - Mute node actions for a property node when not hovering over them

- [#1343](https://github.com/finos/legend-studio/pull/1343) [`c7d8f47e`](https://github.com/finos/legend-studio/commit/c7d8f47ed439ee782c32fd1a85f72ab9c08ab81d) ([@akphi](https://github.com/akphi)) - Use `Run Query` instead of `Execute` as button labels to be more user-friendly.

## 5.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed package from `@finos/legend-query` to `@finos/legend-application-query`
