# @finos/legend-application-studio

## 28.22.19

## 28.22.18

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

- [#6023](https://github.com/finos/legend-studio/pull/6023) [`63b9ec5`](https://github.com/finos/legend-studio/commit/63b9ec52c1e0ba9e79d8ef778fb357ba18949467) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Local mode: the function activators' list (`functionActivator/list`), which the editor asks when it opens a project, can go to a local engine, the first call outside `pure/v1/` that can. A call outside `pure/v1/` goes local only if Studio lists it (`LOCAL_ENGINE_ROUTES_OUTSIDE_PURE_V1`), and the deployment and the engine list it too; it is named by its path below the engine's base URL. The current user stays on the engine server, as Studio uses it as the user's id there.

## 28.22.17

## 28.22.16

## 28.22.15

### Patch Changes

- [#5985](https://github.com/finos/legend-studio/pull/5985) [`11ce034`](https://github.com/finos/legend-studio/commit/11ce034fff5e52e7bd84947c516fb5587ab77f6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest editor's view flows say when the steps after a function Cube doesn't know the columns of aren't checked.

- [#5996](https://github.com/finos/legend-studio/pull/5996) [`cf2af6e`](https://github.com/finos/legend-studio/commit/cf2af6ed6faa817462fc436fd65e1a2da99c5dbc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Local mode: where plugins provide several local engines, the Dev Tool panel chooses among them for this browser (`engine.local.engine` stays the default). A local engine can skip the WebAssembly GC check (`requiresWebAssemblyGC: false`) and show its own fields in the Dev Tool panel (`renderDevToolSettings`), e.g. for a credential; their `retry()` returns the session to local mode.

## 28.22.14

### Patch Changes

- [#5989](https://github.com/finos/legend-studio/pull/5989) [`e643e9f`](https://github.com/finos/legend-studio/commit/e643e9f9d42455dc65530474eb5e36e18ff50fd7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Local mode in the project viewer and the showcase viewer: their engine client is given the local engine router, as the workspace editor's is, so the calls the deployment lists in `engine.local` go to the local engine there too.

## 28.22.13

### Patch Changes

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow no longer says a materialized view's columns couldn't be loaded. `readCubeDefinition` lists the views a definition reads apart (`materializedViews`), as Cube doesn't type a view yet, and `describeCubeDefinitionMaterializedViews` gives the note for them; a view's tooltip says so too. An access point's Definition panel (Marketplace, and Studio's data product preview) and the ingest definition Overview show that note, and keep "Couldn't load the columns" for a data set whose ingest definition the host doesn't have. The access point flow's telemetry lists the views (`materializedViews`).

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Open the calls of user-defined functions into containers in Legend Cube's definition flows: the data product preview and the ingest definition Overview's materialized views read the functions from Studio's graph, the dependencies' included, once it is fully built.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest Overview's flow of a materialized view written with SQL, `#SQL{…}#`, draws the SQL as the steps it says, from the engine's tree of the SQL.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest Overview's flow of a materialized view written with SQL, `#SQL{…}#`, says the steps after the SQL aren't checked.

## 28.22.12

## 28.22.11

### Patch Changes

- [#5962](https://github.com/finos/legend-studio/pull/5962) [`e61c509`](https://github.com/finos/legend-studio/commit/e61c5091eceeec64c8d0b52e642744605a0e4fc9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add local mode: a plugin can provide a local engine (`LegendStudioApplicationPlugin.getExtraLocalEngines`) that answers some engine calls in the browser instead of the engine server, and `engine.local` in Studio's `config.json` turns it on for the listed routes (`mode: on`, `routes`). The engine client (`V1_EngineServerClient`) sends those calls to a `LocalEngineRouter` before compression and reads the local answer with the same response handling as the server's (`processResponse`, now exported from `@finos/legend-shared`). A refusal reruns the call on the engine server and ends local mode for the session; the Dev Tool panel can turn local mode off for a browser. Each local call records `engine.local-engine.call` telemetry: route, engine key, duration and outcome, never content.

## 28.22.10

### Patch Changes

- [#5953](https://github.com/finos/legend-studio/pull/5953) [`4dea6dd`](https://github.com/finos/legend-studio/commit/4dea6dde0f87410082338bee31ae65e9d702cc81) ([@kelly-thai](https://github.com/kelly-thai)) - Fix showcase navigation URL encoding to handle special characters

## 28.22.9

### Patch Changes

- [#5950](https://github.com/finos/legend-studio/pull/5950) [`b5d5344`](https://github.com/finos/legend-studio/commit/b5d534484c176f39e211e2222fe0b9be4dcb7be3) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `react-router` and `react-router-dom` to `7.18.5`. `generatePath()` now percent-encodes interpolated params (e.g. `:` as `%3A`), so tests that assert on generated paths expect the encoded form.

- [#5946](https://github.com/finos/legend-studio/pull/5946) [`88c5720`](https://github.com/finos/legend-studio/commit/88c5720c60c603c2d0d52fa89e5a35df6315abba) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add `accessibilityJurisdictions` to Data Product operational metadata (metamodel, V1 protocol, and Studio editor).

- [#5947](https://github.com/finos/legend-studio/pull/5947) [`469a1db`](https://github.com/finos/legend-studio/commit/469a1db7453ed23b3e9b19a5cdba7a23f675a538) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads every qualifier of an ingest data set, not only `|metadata`: `#I{…|incoming}#`, `#I{…|milestoned}#` and `#I{…|incomingMilestoned}#` too, as an incremental materialized view's function reads them, so Edit MatView, Import Pure and a definition's flow open it, and Save MatView keeps the qualifier (`IngestDatasetQualifier`). A qualifier it doesn't know is still refused. `milestoned` and `incomingMilestoned` are typed as the data set's rows are, as the engine types them; `incoming` by its append log (`CubeIngestDataSet.incomingSchema`): the digest when the write mode keeps one, `LAKE_BATCH_ID` and `LAKE_APPEND_TIME`, and `LAKE_IN_Z` and `LAKE_OUT_Z` when the data set keeps them. A host's `CubeIngestCatalog.resolveSchemas` reads each source's `qualifier` (`CubeIngestDataSetLocation`), by `getCubeIngestSourceSchema`. The Ingest tab still offers rows and batch metadata only.

- [#5937](https://github.com/finos/legend-studio/pull/5937) [`842b4c6`](https://github.com/finos/legend-studio/commit/842b4c6496313c520dad97dced62bebd539b5522) ([@Divisha-Singh](https://github.com/Divisha-Singh)) - Support SingleStore computes: `SinglestoreComputeSpecification` (a required `clusterSize`, `S_00` to `S_64`) is read, written and change-tracked like the Snowflake and Databricks specifications, and the compute editor shows a cluster-size selector for it instead of the "not supported in form mode" message.

## 28.22.8

## 28.22.7

### Patch Changes

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest definition Overview shows a column's documentation, its `doc.doc` tagged value, under its name in a data set's Schema.

## 28.22.6

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`d61ffa4`](https://github.com/finos/legend-studio/commit/d61ffa49c3e6ab2ae9605eab2ae0efd486cb70d7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads queries of an ingest data set's batch metadata, `#I{ingest.dataSet|metadata}#`. It draws them read-only, in the data product viewer and in Studio's ingest definition Overview, and opens them in its editor, Edit in Cube included. Their columns are the batch metadata's, as legend-graph types them, and Cube writes the accessor back with its qualifier. Its Ingest tab can add a data set's batch metadata as a source too: **Read: Batch metadata**. Cube refuses a qualifier it can't type yet, e.g. `incoming`, naming it, where it used to read the data set's rows instead. legend-graph exports the batch metadata's relation type as protocol, `V1_getIngestMetadataRelationType`, for a reader with no graph.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`cdbcbad`](https://github.com/finos/legend-studio/commit/cdbcbad19d23cca8e30de68e2937a0fc7d9ead5a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An ingest definition's content can now be read, for viewing only, into a fully modelled `IngestDefinitionSpecification` (read and write modes, owner, data sets with their sources, columns, formats, partitions, lookup indexes, preprocessors and classification, batch logic, references and annotations), with `graphManager.getOrBuildIngestDefinitionSpecification`. It reads older versions of the protocol as the protocol reader does, keeps a type it doesn't know as an unknown node, and is built on demand: graph building is unchanged, the content stays what is saved, and content that can't be read leaves the specification undefined with a warning. The ingest definition editor state builds it when the editor opens, with its lambdas as Pure. Relation columns built from their protocol (`V1_buildRelationTypeFromV1RelationType`, `V1_buildResolvedRelationTypeFromV1RelationType`) now keep their `description`.

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`fd34d59`](https://github.com/finos/legend-studio/commit/fd34d59aefb2cee08de985f0dc8ed16ce60dff6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Say what a query reads of an ingest data set other than its rows, e.g. `EOD_POSITIONS (batch metadata)` for `#I{…|metadata}#`. In Studio's ingest definition Overview, a view's Reads and a data set's Read by say so. In the query builder, the source's label in the explorer and in the Dataset picked say so, and its path ends with the qualifier, e.g. `…EOD_POSITIONS|metadata`. legend-graph's ingest data set references keep the qualifier, and `getIngestAccessorQualifierLabel` and `getIngestDatasetReadLabel` word it.

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`caa7ca0`](https://github.com/finos/legend-studio/commit/caa7ca0fe8d65650c49c64ad57d4b2ae502cb9d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Definition tab of an ingest definition opens on an Overview, with an Overview | Pure switch. On top, the definition's own section: its name, its doc and the settings every data set follows unless it sets its own (owner, read mode, write mode, data set group, compute), the rest one click away. Below, its materialized views and data sets: a list down the left, each view with its number of steps and each data set with its number of columns, and the picked one on the right. A view shows the classification of its data, its own Edit in Cube and Lineage, then its Flow, drawn read-only by Legend Cube's definition flow, which loads the first time it shows (a view Cube can't draw says why and shows its own Pure), or its Metadata: its key, the data sets it reads, how it is written and stored. A data set shows its Schema, its columns read-only in View SQL's table with their descriptions, then, muted, those its write mode adds, or its Metadata: its key and governance, the views that read it, how it is written, stored and read, a setting it takes from the definition saying so. The names a view reads and the views that read a data set link to each other. While the Overview shows, the header keeps View SQL and Create MatView; Pure is the whole definition's Pure, under the header as it was. A definition without views opens on the Overview too, without loading Cube. Everything the tab shows is read from the definition's specification (`IngestDefinitionEditorState.specification`), rebuilt when its content changes; a definition whose content can't be read shows only its Pure, and says so. Once the documentation registry has entries for them, a help icon beside Overview | Pure opens the Legend Studio guide's page on ingest definitions (`dsl-ingest.concept.element.ingest-definition`), and one in Legend Cube's header, while it builds or edits a materialized view, its section on building a view (`dsl-ingest.concept.element.materialized-view`). The lineage dialog names the view whose lineage it shows. `describeDefinitionFlowRefusal` is exported, for hosts of the flow to say why Cube can't draw a definition.

  legend-graph: `getIngestWriteModeColumns` gives the columns a write mode of an ingest definition's specification adds, in the order the engine returns them (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, then `LAKE_FROM`, `LAKE_THRU`), and `V1_getMilestoningColumnsForWriteMode` gives them in that order too, so an ingest data set's relation type, e.g. in the query builder and Data Cube, lists them in it; `getIngestDatasetWriteMode` gives a data set's write mode, its own else its definition's. `graphManager.getIngestDatasetsReadByRawLambda` gives the ingest data sets a lambda reads, `#I{definition.dataSet}#`, with no engine call. `getRelationColumnTypeLabel` gives a relation column's type with its parameters, e.g. `Varchar(32)`, which the query builder's relation explorer and View SQL's schema now use.

## 28.22.5

### Patch Changes

- [#5882](https://github.com/finos/legend-studio/pull/5882) [`6d5aa23`](https://github.com/finos/legend-studio/commit/6d5aa23d60d24cae7225f63f2851e88ac3d7c25e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio reads the data products of the project's dependencies as well as its own. Create MatView lists them, and Edit MatView reopens a view that reads one, e.g. joined with the project's ingest data set. Before, it said "Cube finds no data product …". The workspace with its dependencies counts as one project, so a dependency's data product joins the project's ingest data sets as the project's own does.

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`0603105`](https://github.com/finos/legend-studio/commit/06031056f9fbe1fb0378e337647a857c81d9cc32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Hosts of an access point's definition flow: Legend Marketplace loads Legend Cube's stylesheet and gives the viewer the ingest definitions from Depot, at the data product's version (an ad-hoc deployment has none, and its flows draw their data sets by name); Legend Studio's data product preview gives them from its graph, as the workspace holds them. Marketplace's build keeps the flow's libraries (React Flow, dagre) in a `cube-flow-vendor` chunk loaded only with the flow, instead of the `async-vendor` chunk every lazy page loads.

- [#5886](https://github.com/finos/legend-studio/pull/5886) [`6ea84a0`](https://github.com/finos/legend-studio/commit/6ea84a070de3b3f01c773ba59921cb069005e1be) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Depot dashboard: the grids keep their sort when the flatten modal opens, and sort and filter rows again as they fill in after Refresh; a snapshot opens at the head of its project instead of at a `master-SNAPSHOT` version; once Flatten has opened a review, the row links to it in GitLab and in Studio in place of Flatten, through Refresh. `generateViewEntityRoute` is exported.

## 28.22.4

## 28.22.3

### Patch Changes

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`c41170f`](https://github.com/finos/legend-studio/commit/c41170f9a752c953772ec447dcc7b9ca1caa98b7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: one cube can read data products and ingest data sets together when they come from the same project, in one Mode.

  - In Studio's Create/Edit MatView, the Ingest tab adds a project's data sets to a data product cube, with Mode and warehouse locked to the cube's. The Data Product tab turns an ingest cube into a data product cube of the same Mode and warehouse, in one undo step.
  - Edit MatView reopens a view that reads both.
  - Hosts whose ingest catalog can't list a data product's project's definitions keep the two apart, with the same message as before.
  - Studio's tabs start on the Mode of the ingest definition Cube was opened from.
  - Edit MatView refuses an access point that reads the view being edited.
  - A disabled source's tooltip names the cube's kind of source.
  - New in `@finos/legend-cube`: `lakehouseSourcesAreApart` and `getSourceKindName`.
  - New in `@finos/legend-cube-builder`: `CubeIngestCatalog.listProjectDefinitions` and `CubeHost.queryRules`.

- [#5862](https://github.com/finos/legend-studio/pull/5862) [`3c55f44`](https://github.com/finos/legend-studio/commit/3c55f4492a547897bbb69e79d7faf42e56da1c1e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support `extendedIngestDefinition` and `ExtendedAvailability` elements: they are now built as `ExtendedIngestDefinition` / `ExtendedAvailability` (subtypes of `IngestDefinition` / `Availability`, so Studio opens the existing editors for them) and their `_type` is preserved on roundtrip.

- [#5868](https://github.com/finos/legend-studio/pull/5868) [`949b40d`](https://github.com/finos/legend-studio/commit/949b40dbac1fa2633e603cdff44c72f38dd99a44) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The editor's landing page (no tab open) fills the editor area instead of a centered column at most 960px wide, and the sections under the action tiles line up with the tiles' columns: 6, 3, 2 or 1 of them, by the width of the editor area. In the status bar, the rings that show a compile or generate running keep turning, slower, when the system asks for reduced motion, as Windows does when its animation effects are off; only the sliding line stops.

## 28.22.2

### Patch Changes

- [#5844](https://github.com/finos/legend-studio/pull/5844) [`6915d5c`](https://github.com/finos/legend-studio/commit/6915d5cdcbead5abcd73cb24adcb33b17b63ebd5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Developer Tools: show "Change Backend Servers..." and the two project grammar downloads as real buttons, so they're visible, look clickable and can be reached by keyboard.

- [#5832](https://github.com/finos/legend-studio/pull/5832) [`0d8da59`](https://github.com/finos/legend-studio/commit/0d8da59a9665ace6aa72e4b0ac97729c60a02272) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fail model generation, before the generation graph is updated, when a generation element generates an element whose path is already taken in the graph or was already generated by another generation element.

- [#5818](https://github.com/finos/legend-studio/pull/5818) [`9cc0733`](https://github.com/finos/legend-studio/commit/9cc073398e20d13e8acc61459ba86e46ed0e3532) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Data space editor: a header with the data space's title, path and status (verified, in development, external, deprecated), and execution context and executable counts in the sidebar. Home is in sections, with diagrams and elements as tables (elements show their type and an Included/Excluded switch) and support info as contacts and links, now including the support URL and a way to clear it. Execution contexts and executables use cards, the default context is a toggle, and executable tabs say whether each is a service, a function or a query. The Info tab shows statuses, the deprecation notice with a preview, and related data spaces. Studio exports `EditorForm` and `EditorFormSection`, whose sections take header actions.

- [#5847](https://github.com/finos/legend-studio/pull/5847) [`c16d6a4`](https://github.com/finos/legend-studio/commit/c16d6a43c509879fcb6b22de46874372258bf6ae) ([@kelly-thai](https://github.com/kelly-thai)) - Add ability to regenerate expected test results for services and mappings

- [#5823](https://github.com/finos/legend-studio/pull/5823) [`4c850a0`](https://github.com/finos/legend-studio/commit/4c850a0955a96ffa196957cac53a8f30d335bd62) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show compile (F9) and generate (F10) while they run: the status bar says what is running (and the generation step) and for how long, and a ring turns around the running action's icon in place of the flame-rise and hammer-wiggle animations. A generation the user runs now says what it produced when it succeeds ("Generated 2 elements and 6 files", or "Nothing to generate"); compile results are notified as before.

- [#5817](https://github.com/finos/legend-studio/pull/5817) [`e1eb542`](https://github.com/finos/legend-studio/commit/e1eb542ecf49f7ff91ae68775e026d9706c944e6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace the editor's empty state (no tab open) with a landing page: the project and workspace at a glance (element count, unpushed changes, last compile), clickable tiles for the common actions with their keyboard shortcuts, the elements changed in the workspace, and the Learn links this deployment has.

- [#5750](https://github.com/finos/legend-studio/pull/5750) [`cbee1a1`](https://github.com/finos/legend-studio/commit/cbee1a14fe48ed87e4fa720649d8fc0f3a778c2c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - When viewing a project, download its dependencies at the same time as its entities instead of after them.

## 28.22.1

### Patch Changes

- [#5814](https://github.com/finos/legend-studio/pull/5814) [`bc2daa4`](https://github.com/finos/legend-studio/commit/bc2daa45222097e7269c80864d69c32ca4c777b3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name Cube's run controls with one word, Run. Run Query, in Legend Query's green at the right end of the results bar beside the row limit, runs the query up to the output step, which a plain Output label marks; Set as output picks that step, and Run history lists the latest runs. Studio's MatView button names the output step too.

- [#5784](https://github.com/finos/legend-studio/pull/5784) [`fbfef79`](https://github.com/finos/legend-studio/commit/fbfef794e6e565cefdfeb76b16ae9952fcc031bf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fixed the file generation editor crashing Studio to a blank page when the engine has no configuration description for the file generation's type, for example when the engine doesn't support it or its available generations request fails. The editor now shows a notice in place of the configuration properties, the scope and output path stay editable, and opening it no longer tries to generate files with an unknown generation mode.

- [#5804](https://github.com/finos/legend-studio/pull/5804) [`acecc53`](https://github.com/finos/legend-studio/commit/acecc53256e64fcb5bc981a2c70ad7d13ea6a40d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Flatten a `GenerationSpecification` into one stage from its editor, so every generation runs together against one compiled model - one recompile instead of one per stage. It is an action the author takes, never a suggestion: a generation that needs another one's output then fails on its card, which offers to move it back into a stage of its own. Stages that share an element cannot be flattened, since one stage cannot run the same element twice, and a read-only specification offers no flatten.

- [#5767](https://github.com/finos/legend-studio/pull/5767) [`eb540d5`](https://github.com/finos/legend-studio/commit/eb540d5174edb6e126e973a4d99175bbe25ef981) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Author a `GenerationSpecification` node that holds several generation elements. The generation specification editor shows each node as a stage of cards, with the recompile that separates one stage from the next labelled on the divider and the specification's cost ("N stages, N recompiles") in the header. Dropping an element on a stage adds it to that stage, so generations that do not need each other run against one compiled graph by default; dropping it on the strip at the end gives it a stage of its own. A stage exists only while something is in it, and a generation that fails is reported on the card that caused it, which offers to move it into a stage of its own.

  Remove `GenerationSpecification.findGenerationElementById`, which nothing calls: it was written when a node held a single element, and for a node holding several it returned only the first.

- [#5799](https://github.com/finos/legend-studio/pull/5799) [`2393731`](https://github.com/finos/legend-studio/commit/23937317cfdea24d0cd3ed36025d40dd9befc99f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Project configuration: the Platform Configurations and Advanced tabs are laid out as form sections, like the project structure tab. Platform versions are either the latest or frozen, chosen with two labelled options; each frozen version shows its own status and can be moved to the latest version on its own, and versions entered by hand only apply when frozen (Cancel drops them). The Advanced tab shows dependency tests as a labelled checkbox and the project type as Managed and Embedded cards with the current one marked; changing the type says that it is saved straight away. Every control there is disabled in viewer mode.

- [#5798](https://github.com/finos/legend-studio/pull/5798) [`5d1a2ac`](https://github.com/finos/legend-studio/commit/5d1a2ac3aaacf40529be00f0839aece00f72535e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show a summary of the project's dependencies on the Project Dependencies tab: how many are direct, how many projects are in the whole tree and how many conflicts it has, each conflict in its own banner. The dependency table gets column headings and an empty state, and a dependency on an older released version offers the newest one in one click.

- [#5794](https://github.com/finos/legend-studio/pull/5794) [`8c24f45`](https://github.com/finos/legend-studio/commit/8c24f45bb4d80674c2ec42adc0835a7613348925) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Project configuration: the project structure tab shows the project's coordinates and structure version as sections, with the published coordinates, an inline warning when the coordinates change, and an up-to-date or update-available status. The header's update button is now "Update configuration" and stands out only when there are unsaved changes.

- [#5785](https://github.com/finos/legend-studio/pull/5785) [`15e2866`](https://github.com/finos/legend-studio/commit/15e2866c0edcce2e9f3dd900658ea445fa000ac7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fixed the "Validate" and "Deploy to Sandbox" buttons of the function activator editors (hosted service, Snowflake app, MemSQL function and Snowflake M2M UDF) having dark text on their blue background in the light theme: their text now uses the on-accent color in both themes.

- [#5786](https://github.com/finos/legend-studio/pull/5786) [`557cc40`](https://github.com/finos/legend-studio/commit/557cc40b8aa86068f3fdf8b81575ee62c28c7ead) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fixed the low-contrast type and path tags of the connection options in the SQL playground connection picker and the Snowflake app's connection field, in both the light and dark themes.

- [#5808](https://github.com/finos/legend-studio/pull/5808) [`b97702c`](https://github.com/finos/legend-studio/commit/b97702c6580a25a841e9e921d1e9fba1235b7ff6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix layout, contrast and keyboard bugs on the Studio home page: the main card no longer cuts off its buttons and the page scrolls when the window is short; the title no longer overlaps the first heading; text is sized in `rem` instead of by the window; the dropdown arrows and the project's "view" chip are readable in both themes; recent workspace tiles no longer nest a button in a button, and their remove button shows on keyboard focus; Clear recents, the project chip's buttons and the assistant toggle can be reached with Tab; Escape closes the project menu.

- [#5797](https://github.com/finos/legend-studio/pull/5797) [`17799b5`](https://github.com/finos/legend-studio/commit/17799b5a88520766e92b6a15af42706de16b6a80) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Text mode shows an element outline: the declaration of the element being read stays pinned at the top while scrolling, the quick outline (Ctrl/Cmd + Shift + O) lists the elements, and the header shows the element under the cursor. Studio's Monaco bundle now includes the `documentSymbols`, `stickyScroll` and `quickOutline` features.

- [#5793](https://github.com/finos/legend-studio/pull/5793) [`374cfab`](https://github.com/finos/legend-studio/commit/374cfab8d6130c280aabe4d07d522e729ce11453) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Entering text mode puts the cursor on the element whose form editor was open, instead of line 1.

## 28.22.0

### Minor Changes

- [#5753](https://github.com/finos/legend-studio/pull/5753) [`4ff0a22`](https://github.com/finos/legend-studio/commit/4ff0a22bf8e4b0998c8faf4f196fcee3b4c5d3c4) ([@gs-gunjan](https://github.com/gs-gunjan)) - Data space Suggest with AI now fills the data space title and description along with the descriptions of its execution contexts, diagrams, and executables. Suggestions open in a review dialog that shows each current value next to the suggested one: pick, edit, or deselect them before applying, or regenerate every field.

### Patch Changes

- [#5756](https://github.com/finos/legend-studio/pull/5756) [`bd6317c`](https://github.com/finos/legend-studio/commit/bd6317ceaff851051a1ae19b0fcb0ab5493de8db) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix code editors turning dark in the light theme after the SQL Playground opens: the playground now follows the application theme, and every code editor uses the same light theme, since a Monaco theme applies to every editor on the page.

- [#5732](https://github.com/finos/legend-studio/pull/5732) [`d680fd1`](https://github.com/finos/legend-studio/commit/d680fd125099f60876df776c78a034b81a482b76) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - When a workspace opens, fetch the project's dependencies at the same time as the workspace entities instead of after them: they only need the project configuration, which is already loaded.

- [#5762](https://github.com/finos/legend-studio/pull/5762) [`06fc327`](https://github.com/finos/legend-studio/commit/06fc327d8f24011f3d4ab230c1beb85dd32e7e8e) ([@ywiamnog](https://github.com/ywiamnog)) - Remove timezone Z from DEFAULT_INGEST_COMPLETED_TS_UTC for availability test suite

- [#5766](https://github.com/finos/legend-studio/pull/5766) [`386b289`](https://github.com/finos/legend-studio/commit/386b289ba04522997848d464684e2d676c177aba) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep a `GenerationSpecification` node that holds several generation elements. A node written with `generationElements` loads, round-trips and generates as written, instead of failing to build the graph; a node written with the singular `generationElement` keeps that form on save. The elements of one node generate against the same graph, which is updated once the node is done.

- [#5710](https://github.com/finos/legend-studio/pull/5710) [`022f425`](https://github.com/finos/legend-studio/commit/022f425d36688d95a6eaf3e71ed9cf8399e72f25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Studio declares its backend servers (SDLC, engine, engine query, depot, showcase, lakehouse contract, Legend AI) so they can be overridden from the backend servers dialog, reached from Developer Tools' new Backend Servers section; overriding the SDLC server also points SDLC authorization at it. The local development config enables backend overrides.

- [#5757](https://github.com/finos/legend-studio/pull/5757) [`bfcea9e`](https://github.com/finos/legend-studio/commit/bfcea9e2161d8b61bf598c67e2f96587fae4e24d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace hardcoded dark palette colors with theme tokens so the light theme no longer shows dark blocks in the data space execution contexts and executables, the function editor result grid, the data product access point group tabs and test parameters, the AI suggestion dismiss buttons, and the data quality row limit and Suggest Validations button. The data space Mapping / Mapping Provider toggle's active tab is now legible in both themes.

- [#5763](https://github.com/finos/legend-studio/pull/5763) [`3645313`](https://github.com/finos/legend-studio/commit/36453132ea191fe1294fd773140cdf191ebf426c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix inputs and labels that were unreadable or off-theme in the light and dark themes. Enumeration value inputs and profile tag and stereotype inputs now use the theme's input colors instead of the browser's white box. In the database editor, primary keys, foreign keys and schema names keep their yellow, blue and purple but use a shade per theme. Counts, nullable columns and join formulas use muted text instead of disabled text. The diagram's edge labels and minimap follow the theme.

- [#5755](https://github.com/finos/legend-studio/pull/5755) [`8de8fca`](https://github.com/finos/legend-studio/commit/8de8fca003c398a24b0d553940a0c2d01f9c22bf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix unreadable text in the light and dark themes by pairing text and background tokens: the selected row in Local Changes, Review and Update Workspace; the diff view's revision labels (and drop the duplicate label that followed the chip); the hover state of class, enumeration, association and profile editor tabs; the service editor's "query" and "context" chips; and the welcome screen's documentation link.

- [#5733](https://github.com/finos/legend-studio/pull/5733) [`7fcbc64`](https://github.com/finos/legend-studio/commit/7fcbc6470d1d4344a8e88b27140c3c7b2440fa44) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - When viewing a project, fetch its current revision and latest version at the same time, and fetch its dependencies without waiting for the project versions and authorized actions, which only feed the side panels.

## 28.21.55

### Patch Changes

- [#5739](https://github.com/finos/legend-studio/pull/5739) [`e2ec249`](https://github.com/finos/legend-studio/commit/e2ec24983cdf3ba2793bc323990aa914f44209bb) ([@yash0024](https://github.com/yash0024)) - Update the function test editor to work with `BaseDataResolver` test data; reference data resolvers in a function test suite are preserved but not listed in the editor.

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Take Legend Cube out of Legend Query: Legend Analytics runs it as an application of its own, and Legend Studio opens it from an ingest definition's editor. Query drops the `/query/cube` route (shown only with `NonProductionFeatureFlag`), its Cube host and page, Cube's shortcuts and stylesheet, the `@finos/legend-cube-builder` dependency, and the config only Cube read: `marketplace.serverUrl`, `lakehouse.platformUrl` and `extensions.core.dataProductConfig`, with its exported classes `LegendQueryDataProductConfig` and `LegendQueryDataProductProducerConfig`, which configured the experimental Cube page alone. A deployment's config may keep those keys: Query ignores them.

## 28.21.54

### Patch Changes

- [#5719](https://github.com/finos/legend-studio/pull/5719) [`7002c11`](https://github.com/finos/legend-studio/commit/7002c11228f2b75ef88edbae013e9af7882d4cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Update dependencies to address security advisories (`swiper`, `fast-xml-parser`, `axios`, `lodash`, `lodash-es`, `dompurify`, `postcss`, `fastify`) and refresh transitive dependencies in the lockfile.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Let the Ingest tab of Legend Cube read any ingest environment, production or production parallel, from one dropdown that starts on the viewer's own production environment; a cube on another environment saves its name, while one left on the viewer's own saves none, so each viewer reads theirs.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Let Legend Cube in Studio run ingest data sets and data products in production or production parallel, picked in each tab (Mode), starting on production parallel unless the ingest definition Cube was opened from names only a production DID. With the lakehouse contract server configured, runs use the viewer's lakehouse environment from their entitlements, `-pp` added in production parallel, and need no lakehouse runtime in the project; without it, they use the project runtime's environment as before.

- [#5713](https://github.com/finos/legend-studio/pull/5713) [`2749e96`](https://github.com/finos/legend-studio/commit/2749e96cc404ac00ad05496adedc46fb575d6a31) ([@jackp5150](https://github.com/jackp5150)) - Fix related dataspaces url for studio preview

- [#5717](https://github.com/finos/legend-studio/pull/5717) [`a508703`](https://github.com/finos/legend-studio/commit/a508703011415cbaaf562d40b92d8aa5f00ad104) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Configure the lakehouse contract server in Legend Studio (`lakehouse.url`, as Legend Query configures it), and give the editor a client of it, for reading the viewer's lakehouse environment.

## 28.21.53

### Patch Changes

- [#5697](https://github.com/finos/legend-studio/pull/5697) [`bcbea2a`](https://github.com/finos/legend-studio/commit/bcbea2a1d38f50f0503d98673a3e5e838f44e77f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: a materialized view's primary key leaves out the milestoning columns a write mode adds (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, `LAKE_FROM`, `LAKE_THRU`), in Add MatView and when Save MatView asks again, and Save MatView asks again for a key that has one.

- [#5702](https://github.com/finos/legend-studio/pull/5702) [`3079fd4`](https://github.com/finos/legend-studio/commit/3079fd48e907d33b0ff7c503d8fa24e03a1d775a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest definition editor's Create MatView button, which opens Legend Cube, is now shown in production: it no longer depends on `NonProductionFeatureFlag` (the builder's hosting guide says so).

## 28.21.52

### Patch Changes

- [#5694](https://github.com/finos/legend-studio/pull/5694) [`dd0b62a`](https://github.com/finos/legend-studio/commit/dd0b62af9bf179f2c20e55462ed0c3c4e6e0e8a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads a lambda back into steps (Import Pure): the engine's or Cube's JSON of a lambda to Cube's IR, a run's own parts taken off, lambdas compared as the same Pure, and the relation read into steps, each checked by writing it again. `CubeEditor` opens on a host's lambda (`initialLambda`); Studio's Create MatView with Cube button is now Create MatView, and it lists the definition's materialized views to edit: Cube opens on the view, read back, and Save MatView replaces it in place, first asking again for its data's classification when it has none and for its primary key when a key column is gone. The Cube menu's Import Pure reads a pasted Pure query, or its JSON, into steps in place of the cube.

- [#5694](https://github.com/finos/legend-studio/pull/5694) [`dd0b62a`](https://github.com/finos/legend-studio/commit/dd0b62af9bf179f2c20e55462ed0c3c4e6e0e8a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create MatView loads Legend Cube on its first opening, so Cube stays out of Studio's main bundle.

- [#5690](https://github.com/finos/legend-studio/pull/5690) [`b33fba5`](https://github.com/finos/legend-studio/commit/b33fba599d8bb530d1587ff7c564e3f8dfa81afe) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: an ingest definition's editor offers Create MatView with Cube (behind `NonProductionFeatureFlag`). Cube opens full screen over Studio and reads only the project's own ingest definitions and data products, as the workspace holds them: the source dialog lists them by name, each path muted beside it, with no class, deployment or search to pick, and runs use the workspace and the project's lakehouse runtime, as Studio's own queries do. Add as MatView adds the step that runs to the definition as a materialized view (a `FunctionSource` data set). Cube's host can now name the one project its sources come from (`CubeHost.project`), turn off its sample data and examples, give the engine its own ingest definitions and data product model, and add buttons to the header; the floating step editor stays above a dialog that hosts the page; the Ingest tab picks the only producer deployment and starts on the environment's warehouse; a dialog's primary button is an accent button in every theme; and the canvas keeps its controls' colours where React Flow 11's stylesheet is loaded too.

- [#5695](https://github.com/finos/legend-studio/pull/5695) [`3e5ec86`](https://github.com/finos/legend-studio/commit/3e5ec8622b5af70381a906ede4684c1906ddce22) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create MatView with Cube: Add as MatView asks for the classification of the view's data (one of the data product classifications Studio's config gives, or typed when it gives none) and its primary key, among the columns of the step that runs, and writes the data set with `privacyClassification: { sensitivity }`, the primary key and the empty lists the engine gives every data set it parses. A view without a classification failed with a NullPointerException.

## 28.21.51

### Patch Changes

- [#5651](https://github.com/finos/legend-studio/pull/5651) [`c3618c1`](https://github.com/finos/legend-studio/commit/c3618c1c0adb70d18d262d51b2a09e5dd887116b) ([@jackp5150](https://github.com/jackp5150)) - Added a relatedDataspaces section to DataSpaceEditor in Studio that allows users to select related dataspace via text input/dropdown.
  Added redirection to marketplace from Studio dataspace preview.
  Add info tab to DataSpaceViewer to change in-development/verified values in marketplace.

## 28.21.50

### Patch Changes

- [#5639](https://github.com/finos/legend-studio/pull/5639) [`2389939`](https://github.com/finos/legend-studio/commit/23899390fd68c22c8a120e9280c73d03411b4955) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Updated project package versions

## 28.21.49

### Patch Changes

- [#5625](https://github.com/finos/legend-studio/pull/5625) [`6816ff6`](https://github.com/finos/legend-studio/commit/6816ff619d66f4406dbd03d38237fc9611f7da0c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the database editor rendering its formula copy button (a `<button>`) inside the clickable join, filter, and view-column rows (also `<button>`s), and make the database editor test settle the formula loading deterministically.

## 28.21.48

## 28.21.47

### Patch Changes

- [#5590](https://github.com/finos/legend-studio/pull/5590) [`622a065`](https://github.com/finos/legend-studio/commit/622a0658b06d069630773e976dc5caa477c80b88) ([@yash0024](https://github.com/yash0024)) - Remove native model access from the data product query builder so it no longer appears when querying a data product from Studio.

- [#5601](https://github.com/finos/legend-studio/pull/5601) [`d2ee319`](https://github.com/finos/legend-studio/commit/d2ee31915ede4d32250b8b0fb1147f69858ad509) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle data product access point relation type failures: the Studio data product editor no longer sticks a false "returns a Relation type" warning after a failed engine call (it retries, logs the failure, and shows the engine's per access point error), and the data product viewer no longer lets a failed engine lookup hide the artifact's columns or swallow the error.

- [#5588](https://github.com/finos/legend-studio/pull/5588) [`2f1ad2c`](https://github.com/finos/legend-studio/commit/2f1ad2c75f3bbe89c65cfcbdad380b1699946c12) ([@nikhitabokaria](https://github.com/nikhitabokaria)) - Add support for `LakehouseSingleStoreRuntime` and recognize it as a lakehouse runtime everywhere it matters:

  - Introduce `LakehouseSingleStoreRuntime` (SingleStore, `environment` only) alongside the existing `LakehouseRuntime` (Snowflake, `environment` + `warehouse`, or a `connection`), sharing a new `LakehouseBaseRuntime`/`V1_LakehouseBaseRuntime` base that carries only `environment` -- matching the backend engine's own `LakehouseBaseRuntime` class hierarchy. `warehouse` and `connectionPointer` remain exclusive to `LakehouseRuntime`.
  - Add V1 transformation, builder and serialization support for the new type in `legend-graph`, including a fix to `V1_serializeRuntime`/`V1_deserializeRuntime`'s dispatch order (Lakehouse subtypes must be checked before the generic `V1_EngineRuntime` check, since `V1_LakehouseRuntime` extends it and would otherwise be misclassified).
  - Broaden lakehouse-runtime recognition that's generic to _any_ Lakehouse runtime (mapping-compatibility exemption, change-detection/hashing, compatible-runtime filtering in `legend-query-builder`/`legend-extension-dsl-data-space`, info-modal guards) to `instanceof LakehouseBaseRuntime`, while keeping narrow `instanceof LakehouseRuntime` checks only where behavior genuinely differs (the warehouse field, the connection picker, the type-selector UI, and runtime labels).
  - Split the Studio runtime editor (state + component) into a shared `LakehouseBaseRuntimeEditorState`/`LakehouseBaseRuntimeEditor` plus `LakehouseSingleStoreRuntimeEditorState`/`LakehouseSingleStoreRuntimeEditor` (environment field only) and `LakehouseRuntimeEditorState`/`LakehouseRuntimeEditor` (adds the type toggle, warehouse field and connection picker), and extend new-element creation, `FunctionTestableState` and change-detection to recognize the new type.
  - Extend `LakehouseRuntimeConfigModal` to support editing a `LakehouseSingleStoreRuntime` (environment only, no warehouse field), while preserving the user's previously-persisted Snowflake warehouse preference when applying an env-only change on a single-store runtime, since the persisted user-data blob is fully overwritten rather than merged.
  - Guard against `useAuth()` returning `undefined` (e.g. when rendered outside an `AuthProvider`) before accessing `auth.user?.access_token` in the lakehouse runtime editor, to avoid a runtime crash.
  - Add import-resolution roundtrip tests for `LakehouseRuntime` and `LakehouseSingleStoreRuntime`, and fix the `createModelSchema` field order for both (`environment`/`warehouse` were declared after `mappings`), which violated the ASCII-alphabetical field-ordering convention expected for backend Jackson/GSON compatibility.

- [#5582](https://github.com/finos/legend-studio/pull/5582) [`a4ca606`](https://github.com/finos/legend-studio/commit/a4ca60613a7f2a1ea3a9b9805a15d35f47f374fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a unified `editor.legendai-suggest.{exposure,launch,success,failure,apply,discard,abandon,persisted}` telemetry family for the LegendAI "Suggest with AI" flows in the service, dataspace and data product editors. Events carry a `surface` discriminator, the element path (plus `accessPointGroupId` for data products) and a `suggestionId` / `attempt` so one suggestion can be followed from request to push. New signals include request latency, typed failures (`stage`, `errorKind`, `httpStatus` — e.g. entitlement 401/403 vs server errors vs empty responses), model confidence, edits made while a request was pending, suggestions abandoned by leaving the editor, data product apply details (match strategy, renamed / sanitized access points), and whether applied text survived to the next push (`retention`, `editRatio`).

  The lifecycle is implemented once in `LegendAISuggestTelemetryTracker` (exposed with the `useLegendAISuggestTelemetry` hook and the `LEGENDAI_SUGGEST_*` enums). The existing per-surface `editor.<surface>.legendai-suggest.*` events are still emitted unchanged. An empty LegendAI response now shows a warning instead of silently doing nothing.

- [#5597](https://github.com/finos/legend-studio/pull/5597) [`914f030`](https://github.com/finos/legend-studio/commit/914f03054fbe9c356e7e84bba29a8f5454dbe978) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix how Studio maps relational column types to primitive types for the database builder column preview and for generated test data: `DOUBLE` and `REAL` now map to `Float` (were `Integer`), `BIT` to `Boolean` (was `String`), `DATE` to `StrictDate` (was `Date`), `NUMERIC` to `Decimal` like `DECIMAL` (was `Number`), and `BIGINT` to `Integer` (was unmapped, so its value was missing from mock table data). `JSON`, semi-structured, binary and other types fall back to `String`.

- [#5582](https://github.com/finos/legend-studio/pull/5582) [`a4ca606`](https://github.com/finos/legend-studio/commit/a4ca60613a7f2a1ea3a9b9805a15d35f47f374fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Studio telemetry so each launch ends in exactly one terminal event:

  - **Global generation** (`editor.generation.*`): `generateModels` / `generateArtifacts` / the deprecated file generation now return their (already handled) errors instead of emitting their own failure events, and `globalGenerate` emits a single `success` or `failure`. Previously a failed run emitted a `failure` and then a `success`.
  - **Workflow job cancel** (`workflow-manager.job-action.*`): the cancel call is now awaited, so a rejected cancel reports `failure` instead of an unconditional `success` and an unhandled rejection.
  - **Service registration** (`editor.service-editor.registration.*`): success / failure payloads now carry `registeredCount` / `failedCount` (and `activationFailedCount` for bulk). A bulk run where no service registered emits `failure` instead of `success`. Bulk post-registration activations are now awaited (`Promise.allSettled`) instead of fire-and-forget.
  - **Registration precheck** (`editor.service-editor.registration-check.*`): per-env errors are aggregated into `errorCount` / `failedEnvs`; `failure` is emitted once per run, only when no env could be probed, instead of once per failing env.
  - **Form-mode compilation** (`editor.form-mode.compilation.failure`): non-engine errors now emit a failure with `errorKind: 'other'` before being re-thrown, and the failure is emitted before the text-mode fallback runs so it is recorded even if the mode switch fails.

- [#5587](https://github.com/finos/legend-studio/pull/5587) [`4e5cd58`](https://github.com/finos/legend-studio/commit/4e5cd58f23b47773b275608e56bdcd5bed7a7519) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add transformation for targets for acces point groups and model access points

## 28.21.46

### Patch Changes

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add editor tab lifecycle telemetry (`editor.tab.open` / `editor.tab.close`). Fires on every open (including cache-restore after graph rebuild) and every close (single, close-others, close-all, cache-and-close). Close events carry cumulative active-tab dwell time. Payloads bucket tabs by `tabKind` (`element`, `entity-diff`, `artifact-generation`, `model-importer`, `project-configuration`, `end-to-end-workflow`, `other`) and, for element tabs, further by `elementKind` (`class`, `mapping`, `service`, ...). See [studio-telemetry.md](docs/technical/studio-telemetry.md#editor-tabs) for the full shape.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a structured `editor.project-overview.action.{launch,success,failure}`
  lifecycle around the project overview sidebar's SDLC writes: delete
  workspace, update project metadata, cut a release version, release a patch
  branch, open a new patch branch (which also creates its initial workspace).

  Payload carries `action`, `projectId`, `patchReleaseVersionId?` (release /
  create patch), `workspaceType?` (delete workspace / create patch), plus
  `durationMs` on success and `errorMessage` on failure. Fires from inside
  the workspace editor, so `sourceInfo` is populated. The
  `SDLC_MANAGER_FAILURE` developer log stays in place alongside the new
  failure event.

  Read paths on `ProjectOverviewState` (fetch workspaces / patches / latest
  version / revision / reviews) continue to log through
  `SDLC_MANAGER_FAILURE` — they are background reads, not user-triggered
  actions.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add structured launch + success telemetry for service registration precheck (`editor.service-editor.registration-check.launch` / `.success`) and generation (`editor.generation.launch` / `.success`). The pre-existing `.failure` events remain and are now also emitted through the telemetry service, tagged with the same payload keys (`servicePath` / `env` for the precheck; `mode` / `elementPath?` / `generationType?` for generation) so error rates are queryable alongside launches and successes.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a structured `sdlc.review.action.{launch,success,failure}` telemetry
  lifecycle around SDLC review actions (create / commit / close / reopen /
  approve). Fires from both the workspace author side (WorkspaceReviewState —
  carries `sourceInfo` from the workspace editor) and the reviewer side
  (ProjectReviewerStore — no editor mode, so `sourceInfo` is undefined;
  `projectId`, `patchReleaseVersionId?`, and `reviewId` are carried on the
  payload so reviewer-side events remain sliceable).

  Payloads carry `action`, `role` (`author` / `reviewer`), `projectId`,
  `patchReleaseVersionId?`, plus `reviewId` (optional on `create` launch /
  failure, populated everywhere else), `durationMs` on success, and
  `errorMessage` on failure. The existing `sdlc.manager.failure` developer
  error log is left in place for backward compatibility.

  Guardrail early-returns (snapshot dependencies, sandbox project, conflict
  resolution mode) do not emit a `launch`, so `launch` counts remain a fair
  denominator for `success + failure`.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a dedicated `sdlc.workspace-create.{launch,success,failure}` lifecycle
  around the ad-hoc "Create workspace" recovery prompt that fires when a user
  deep-links to a workspace that doesn't exist yet. Distinct from
  `setup.action.create-workspace` (setup screen callsite) — this is the
  in-editor bootstrap callsite with its own error-handling and legacy
  `WORKSPACE_SETUP_FAILURE` log bucket, which stays in place.

  Payload carries `projectId`, `workspaceId`, `workspaceType`, and
  `hasPatchReleaseVersion`, plus `durationMs` on success and `errorMessage`
  on failure. `sourceInfo` is omitted — no editor mode is active at this
  point.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add structured `editor.service-editor.test-suite-run.{launch,success,failure}` telemetry around the service editor's testable panel run flows (`Run Suite` / `Run Failing`). Payloads carry `sourceInfo?`, `servicePath`, `suiteId`, `mode`, `testCount`, plus `durationMs` and pass / fail / error result counts on success, complementing the existing generic `editor.service-editor.test-runner.failure` bucket.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add structured telemetry lifecycles around two more SDLC-adjacent surfaces:

  **Workspace setup** — new `setup.action.{launch,success,failure}` family
  covering `create-sandbox-project`, `create-project`, `import-project`, and
  `create-workspace`. Payload carries `action`, `projectId?`, `workspaceType?`
  (create-workspace), `hasPatchReleaseVersion?` (create-workspace), plus
  `durationMs` on success and `errorMessage` on failure. `create-project` and
  `import-project` previously emitted no telemetry at all; `create-workspace`
  and `create-sandbox-project` were failure-only via `WORKSPACE_SETUP_FAILURE`
  / `ENGINE_MANAGER_FAILURE` buckets, which are left in place for backward
  compatibility. Setup runs before any editor mode, so `sourceInfo` is always
  `undefined`.

  **Project configuration update** — new
  `editor.project-config.update.{launch,success,failure}` family covering
  `update-configs` (dependency add/remove, platform configurations,
  run-dependency-tests toggle), `update-to-latest-structure` (structure
  version bump), and `change-project-type` (managed / embedded toggle). All
  three funnel through `updateProjectConfiguration`, where the lifecycle is
  emitted with the `action` discriminator so dashboards can slice per entry
  point. Carries `sourceInfo`.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Complete the launch/success/failure lifecycle for three Studio editor operations that previously had success telemetry only, so their error rates become measurable without grepping the generic failure buckets.

  - New `editor.form-mode.compilation.failure` event with `sourceInfo?`, `errorKind` (`compilation` / `engine` / `other`), `errorMessage`, and `fallbackToTextMode` (whether Studio auto-redirected to text mode because the error could not be revealed inline).
  - New `editor.test.test-data-generation.failure` event with `sourceInfo?` and `errorMessage`, fired from the two `-ForDatabaseConnection` codepaths that already emit the matching `launch` and `success` events.
  - New `graph-manager.initialize-graph.launch` and `graph-manager.initialize-graph.failure` events; the failure payload carries `errorKind` (`dependency` / `deserialization` / `network` / `other`), `errorMessage`, and `fallbackToTextMode`.

  Enums `FORM_MODE_COMPILATION_ERROR_KIND` and `GRAPH_INITIALIZATION_ERROR_KIND` are exported from `LegendStudioTelemetryHelper`.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Structure service-registration telemetry so registration success rate, latency, and error rate are measurable per entry point.

  - New `editor.service-editor.registration.launch` and `editor.service-editor.registration.success` events. Both carry `sourceInfo?`, `trigger` (`single` / `bulk` / `service-query-editor`), `executionMode?` (raw `ServiceExecutionMode`), `serviceCount`, and `activatePostRegistration`. Success additionally carries `durationMs` (activation call included when opted in).
  - The existing `editor.service-editor.registration.failure` string constant is now emitted through the telemetry service (in addition to the developer-console `logService.error` call), with the same structured payload plus `errorMessage`.
  - Wired into all three registration codepaths: `ServiceRegistrationState.registerService` (`single`), `BulkServiceRegistrationState.registerServices` (`bulk`), and `ServiceQueryEditorStore.registerService` in the `dsl-service` extension (`service-query-editor`).

  Enum `SERVICE_REGISTRATION_TRIGGER` is exported from `@finos/legend-application-studio` for downstream consumers.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a unified `editor.testable.run.{launch,success,failure}` telemetry lifecycle
  around the shared testable editors (mapping, data product, ingest, function
  activator, availability). Instrumented run entry points cover suite runs,
  run-failing, run-testable, run-all-failing, single-test runs from the per-test
  editor, and single-test / suite / testable runs launched from the global test
  runner sidebar. Payloads carry `testableKind`, `testablePath`, `suiteId`,
  `mode` (run-suite / run-failing / run-testable / run-all-failing / run-test),
  `testCount`, plus `durationMs` and passed/failed/errored counts on success.

  Also add a `global-test-runner.run.{launch,success,failure}` lifecycle for the
  sidebar "run all tests" and "run dependencies tests" flows (cross-testable),
  with `scope` (all / dependencies) and `testableCount` on every event.

  The existing service test-suite events are left unchanged for backward
  compatibility.

- [#5570](https://github.com/finos/legend-studio/pull/5570) [`8dc8e4c`](https://github.com/finos/legend-studio/commit/8dc8e4ce7812cd6e5e307c1910f193c52736e2a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add telemetry for the workflow manager: panel open/close (with dwell), workflows and jobs fetch launch/success/failure (with duration, counts and status breakdown), workflow expand/refresh, job actions retry/cancel/run-manual (launch/success/failure with `jobName`, `jobStatus` and `action`), and job-logs viewer open/close/refresh/fetch events. All events carry an optional `sourceInfo` and a `scope` discriminator (`workspace` / `project` / `project-version`) so dashboards can slice pipeline health per surface without joining on `sourceInfo.sourceType`.

## 28.21.45

## 28.21.44

### Patch Changes

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enrich Legend Studio `LegendSourceInfo` payloads so downstream telemetry can join workspace-edit, project-view, and GAV-view traffic:

  - `WorkspaceProjectQuerySDLC` (from `StandardEditorMode.getSourceInfo`) now includes `patchReleaseVersionId` when the workspace is on a patch branch, letting dashboards separate patch-workspace activity from mainline-workspace activity.
  - `LegendProjectIdSourceInfo` (from `ProjectViewerEditorMode.getSourceInfo`, project-id branch) now optionally carries `groupId` / `artifactId` (from the project configuration) and `versionId` (from the pinned version or revision the viewer is showing). This means project-id-URL viewer traffic can be correlated with GAV-URL viewer traffic on the same project, and revision / version viewing can be sliced without inferring from the URL.

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Emit `application.extension-page.access` telemetry when a route contributed by an application plugin (via `getExtraApplicationPageEntries`) is mounted, and `application.route.not-found` when the fallback 404 page is shown in Legend Studio. Extension pages are wrapped in a shared `ExtensionPageBoundary` from `@finos/legend-application` so every host app gets consistent visibility into which plugin-registered pages are visited (by `key` and `pattern`) without each extension having to opt in to telemetry itself.

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix bugs in `LegendSourceInfo` discriminators and Legend Studio source info emission:

  - `LegendGAVSourceInfo` and `LegendProjectIdSourceInfo` declared a `type` field for the source-type discriminator, but the base `LegendSourceInfo` uses `sourceType` and runtime call sites populate `sourceType`. The typed `type` field was dead. Both are now correctly declared as `sourceType`, matching the wire payload dashboards receive.
  - `StandardEditorMode.getSourceInfo()` (`WorkspaceProjectQuerySDLC`) used the field name `WorkspaceType` (capitalized) and never populated the `sourceType` discriminator at runtime. The field is now `workspaceType` (matching every other SDLC consumer), and `sourceType: LegendStudioSourceType.PROJECT_WORKSPACE` is set on the returned payload so telemetry consumers can reliably discriminate workspace-edit events from project-view / GAV-view / showcase events.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove the unused Lakehouse deploy paths from the ingest-definition and data-product editors.

  - `IngestDefinitionEditorState.deploy` / `init_with_deploy` and `DataProductEditorState.deploy` are removed, along with their supporting state (`deploymentState`, `validateAndDeployResponse` / `setValidateAndDeployResponse`, `deploymentResponse` computed, `ingestionManager` getter, `validForDeployment`, `validationMessage` / `deployValidationMessage`, `appDirDeployment`, `associatedIngest`, `deployResponse` / `setDeployResponse`) and the `DataProductDeploymentResponseModal` UI in `DataProductEditor`.
  - Removes the four telemetry events these paths emitted: `editor.ingestion.deployment.success.urn`, `editor.ingestion.deployment.failure`, `editor.data-product.deployment.success`, `editor.data-product.deployment.failure` (and their `logEvent_LakehouseDeployIngest` / `logEvent_LakehouseDeployIngestFailure` / `logEvent_LakehouseDeployDataProduct` / `logEvent_LakehouseDeployDataProductFailure` helpers on `LegendStudioTelemetryHelper`).
  - `deployOnOpen` state, the `generateUrlToDeployOnOpen` URL helper, and the `EditorInitialConfiguration` deploy-on-open flag are intentionally kept so the editor-config surface is untouched; they no longer trigger anything today.

- [#5543](https://github.com/finos/legend-studio/pull/5543) [`6c16fed`](https://github.com/finos/legend-studio/commit/6c16fedfed805de4b103e1852c697839b0b9eb2c) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add an optional `useCookieAuthOnly` flag to `SDLCServerClientConfig` (exposed via Studio's `sdlc.useCookieAuthOnly` config field), mirroring the existing `engine.useCookieAuthOnly` flag. Some SDLC deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the SDLC client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Expand Showcase manager telemetry so the funnel is measurable end-to-end.

  - `showcase.manager.launch` and `showcase.manager.showcase.project.launch` now carry an `entryPoint` (activity bar vs. workspace-setup card for the manager; explorer / search-showcase-match / search-code-match / deep-link for the project launch). The launch event also now includes `title`, `isDevelopment`, and (for search-code-match) the `lineNumber` the user landed on.
  - New `showcase.viewer.close` event with `showcasePath` and `dwellMs` — pairs with `showcase.manager.showcase.project.launch` / `showcase.viewer.launch` so we can measure per-showcase engagement.
  - New `showcase.manager.search.completed` event with `resultCount`, `showcaseMatchCount`, `textMatchCount`, `durationMs`, and `hadResults` — enables zero-result-rate and search-latency dashboards.
  - `showcase.viewer.launch` is now actually fired (from the deep-link `/showcase/:path` route in `ShowcaseViewerStore`); previously the viewer store was misfiring the manager launch event, making the two paths indistinguishable.
  - Split the single `showcase.manager.failure` generic bucket into three specific events — `showcase.manager.init.failure`, `showcase.manager.open.failure` (carries `showcasePath`), and `showcase.manager.search.failure` (carries `searchText`).

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a "Was this helpful?" thumbs-up / thumbs-down feedback widget to the Legend Studio showcase viewer.

  The widget renders in two places: the deep-link viewer's status bar (`/showcase/:path`) and the assistant panel's in-panel showcase viewer. Each vote emits a `showcase.viewer.feedback.submit` telemetry event carrying `showcasePath`, `title?`, `vote` (`up` / `down`), and the `surface` the vote came from (`deep-link-viewer` or `assistant-panel`). After voting, the widget briefly shows a "Thanks for the feedback!" acknowledgement and then unmounts. The user's vote is cached in `UserDataService` (localStorage, capped at 200 entries) so the widget is suppressed on subsequent visits to the same showcase — telemetry remains the source of truth for aggregate analysis and there is no backend write today.

  Also exposes `ThumbsUpIcon` / `ThumbsDownIcon` from `@finos/legend-art`.

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Thread `LegendSourceInfo` (workspace / project-viewer / GAV-viewer / showcase) into the remaining Legend Studio telemetry events so downstream analytics can slice every editor-context event by where it happened.

  All helper methods gain a trailing optional `sourceInfo?: LegendSourceInfo` parameter (non-breaking), and every editor-context call site now passes `editorStore.editorMode.getSourceInfo()`:

  - `editor.compilation.compile-graph.launch` / `editor.form-mode.compilation.success`
  - `editor.compilation.compile-text.launch` / `editor.text-mode.compilation.success`
  - `editor.test.test-data-generation.launch` / `editor.test.test-data-generation.success` (both direct + seed-data variants)
  - `graph-manager.initialize-graph.success` — from the workspace editor, the project viewer, and the showcase viewer
  - `editor.service-editor.legendai-suggest.launch` / `.apply` / `.discard` / `.failure`
  - `editor.dataspace.legendai-suggest.launch` / `.apply` / `.discard` / `.failure`
  - `editor.data-product.legendai-suggest.launch` / `.apply` / `.discard` / `.failure`

  Virtual assistant and showcase manager events intentionally do not attach `sourceInfo` because they can fire outside any editor context (workspace setup page, home, viewer routes, etc.). Lakehouse deploy and dev-metadata push already carried `sourceInfo` and are unchanged.

- [#5549](https://github.com/finos/legend-studio/pull/5549) [`d8c44ce`](https://github.com/finos/legend-studio/commit/d8c44cea8c3089330cc58db7a42730add381740d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `queryClientName` to `ServerClientConfig`/`V1_EngineServerClient`: when set, it's attached as a `client_name` query parameter on requests made against `queryBaseUrl` (not `baseUrl`), letting a deployment select a specific pac4j client on the query-server (e.g. `onegsauthaws`) without affecting main engine calls. Wired through each app's config (`engine.queryClientName`, resolved to `engineQueryClientName`) and every call site that builds `clientConfig` for `graphManager.initialize()`/`V1_RemoteEngine` across Query, DataCube, and Studio (including its `legend-extension-dsl-data-space-studio` and `legend-extension-dsl-service` call sites). Not added to Marketplace — it never calls a query-server endpoint today, so `queryBaseUrl` there is already unused.

## 28.21.43

### Patch Changes

- [#5534](https://github.com/finos/legend-studio/pull/5534) [`b027ff7`](https://github.com/finos/legend-studio/commit/b027ff701a8dbc8a4b897c55ca86e88c394759a1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add an optional `useCookieAuthOnly` flag to `V1_EngineServerClientConfig` (exposed via each application's `engine.useCookieAuthOnly` config field). Some Engine deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the Engine client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

- [#5532](https://github.com/finos/legend-studio/pull/5532) [`44f05e6`](https://github.com/finos/legend-studio/commit/44f05e62bcb456cd36efe4b7e7599444707155a4) ([@yash0024](https://github.com/yash0024)) - Extract a shared sample values editor for data product access points and data space executables

## 28.21.42

### Patch Changes

- [#5521](https://github.com/finos/legend-studio/pull/5521) [`1038e65`](https://github.com/finos/legend-studio/commit/1038e65772fa54bb68878a95cdc853e683d2cdf2) ([@ad-gs](https://github.com/ad-gs)) - Add a form-mode editor for the `Compute` packageable element (Snowflake specifications), along with the create-new-element flow and the Compute element icon. The form offers only the properties the selected warehouse type permits; non-Snowflake specifications fall back to text mode.

- [#5521](https://github.com/finos/legend-studio/pull/5521) [`1038e65`](https://github.com/finos/legend-studio/commit/1038e65772fa54bb68878a95cdc853e683d2cdf2) ([@ad-gs](https://github.com/ad-gs)) - Share `AppDirOwner` between `Compute` and `DataProduct` instead of mirroring it. The serialized form is unchanged.

## 28.21.41

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Each app's base store no longer needs to register `AbstractServerClient.setDefaultAuthenticationTokenProvider()` itself — `ApplicationStore` now does it once in its own constructor (see the `@finos/legend-application` changeset), so when `enableTokenClient` is on, every server client any app builds authenticates via OAuth Bearer token with no per-app or per-client wiring.

  DataCube also folds its separate `AuthStore` token cache into `ApplicationStore.getAccessToken()`.

## 28.21.40

### Patch Changes

- [#5415](https://github.com/finos/legend-studio/pull/5415) [`da7767b`](https://github.com/finos/legend-studio/commit/da7767bfdd79297edc76de264a4660fa46ea58c7) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add secureViews support to ModelAccessPointGroup in DataProduct

- [#5501](https://github.com/finos/legend-studio/pull/5501) [`667910b`](https://github.com/finos/legend-studio/commit/667910b8986c7acf4149b1da6dd929eecbce11b5) ([@ad-gs](https://github.com/ad-gs)) - Add Compute graph-modifier setters: `appDirComputeOwner_*` for the owner, and one per modelled Snowflake specification property. Each accepts `undefined` so a property can be cleared through the same action that writes it. These land ahead of the form-mode editor that calls them.

- [#5505](https://github.com/finos/legend-studio/pull/5505) [`ab67d1b`](https://github.com/finos/legend-studio/commit/ab67d1b4ff5e197c6928c37b53fc6d599317fde3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataSpace operational metadata end-to-end support and align DataProduct/DataSpace operational metadata models around shared `OperationalMetadata` types across metamodel and V1 protocol transformations.

## 28.21.39

## 28.21.38

## 28.21.37

## 28.21.36

## 28.21.35

## 28.21.34

## 28.21.33

### Patch Changes

- [#5450](https://github.com/finos/legend-studio/pull/5450) [`91fc2ea`](https://github.com/finos/legend-studio/commit/91fc2ea3b602d53b0327e0e61c83a275932c592d) ([@yash0024](https://github.com/yash0024)) - Remove diagrams and featuredElements from modelAPG studio form-mode

## 28.21.32

### Patch Changes

- [#5439](https://github.com/finos/legend-studio/pull/5439) [`dcab0ed`](https://github.com/finos/legend-studio/commit/dcab0ed1bca3f488d0f211309df93638377dbbd6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Optimize "download project grammar with dependency" in the developer tools panel: dependency grammar is now fetched from Depot as a single `V1_PureModelContextData` payload and transformed to Pure code in one engine call, instead of building a metamodel graph and round-tripping element-by-element. Adds `DepotServerClient.collectDependencyEntitiesAsPureModelContextData` and `AbstractPureGraphManager.protocolToPureCode` (backed by the engine's `transformProtocolGraphToCode`). Also makes the entire download-grammar action row (icon + label) clickable.

- [#5440](https://github.com/finos/legend-studio/pull/5440) [`6c85092`](https://github.com/finos/legend-studio/commit/6c850924de24587e14e4686905216708f17c0c58) ([@Rakan1837](https://github.com/Rakan1837)) - Add form-mode editor for the Availability lakehouse element, including a Definition tab (grammar view) and a Testing tab backed by the shared testable framework, with graph/protocol support for `Availability` roundtrip.

## 28.21.31

## 28.21.30

### Patch Changes

- [#5409](https://github.com/finos/legend-studio/pull/5409) [`2f7fb59`](https://github.com/finos/legend-studio/commit/2f7fb59993fc1eb11383fe9a2fef6f05bf2d4a9d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `IngestionDefinitionArtifactViewer` for viewing generated ingest definition artifacts (mat view explorer, schema grid, SQL sub-tabs for view function / barrier / select, JSON view, fullscreen toggle). Wire a "View SQL" action into the Ingest Definition editor that generates and caches the artifact by hash. Extend `tryToFormatSql` with an optional `language` parameter (defaults to `mysql`) so the viewer can format Snowflake SQL.

- [#5400](https://github.com/finos/legend-studio/pull/5400) [`7c7ddd6`](https://github.com/finos/legend-studio/commit/7c7ddd60830d0eeed54a889ee36c64e9479451c0) ([@Vithesh-Reddy](https://github.com/Vithesh-Reddy)) - Add support for lambda-based relation function class mapping (`~src` sourceLambda on class mapping, expression-based `valueFn` on property mapping).

- [#5413](https://github.com/finos/legend-studio/pull/5413) [`14da71f`](https://github.com/finos/legend-studio/commit/14da71fa602c229f2804570f88bdcd482e4bb2e3) ([@jackp5150](https://github.com/jackp5150)) - Added bulk lambda api to DataProductEditor to retrieve all monaco editor lambdas in one api call

## 28.21.29

### Patch Changes

- [#5386](https://github.com/finos/legend-studio/pull/5386) [`e6bea2c`](https://github.com/finos/legend-studio/commit/e6bea2cdf653ebbc0c316b712750f5ac96d0e3ef) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add "Suggest with AI" button to the DataSpace editor description field, mirroring the existing pattern in the service and data product editors:

## 28.21.28

### Patch Changes

- [#5376](https://github.com/finos/legend-studio/pull/5376) [`3514904`](https://github.com/finos/legend-studio/commit/35149049434f0005816abe0d7b3855f9eb88f07e) ([@gs-gunjan](https://github.com/gs-gunjan)) - Improve the Legend AI suggestion experience across the service editor, data product editor, and query editors (create and rename dialogs):

  - Log AI suggestion failures via telemetry with the error message (and the element path in Studio), so failures can be monitored. The error is still surfaced to the user as before; telemetry is added without changing existing behavior.
  - When an AI suggestion fails with a 401 or 403 HTTP status, append an entitlements documentation link to the error message (driven by the shared `legend-ai.how-to-get-entitlements` documentation key) so users can discover how to resolve authorization issues.

- [#5382](https://github.com/finos/legend-studio/pull/5382) [`58a8a9c`](https://github.com/finos/legend-studio/commit/58a8a9c416ff639dfc81c9d9ff234f297d569a52) ([@Rakan1837](https://github.com/Rakan1837)) - Fix a regression in Data Product Testing where access point test parameters were no longer shown after the shared Lakehouse test editor refactor. Restore parameter controls in the Assertion view (above Expected/Result), preserve type/content-type editing behavior, and align formatting with the previous Data Product test UI.

## 28.21.27

## 28.21.26

### Patch Changes

- [#5361](https://github.com/finos/legend-studio/pull/5361) [`aba503e`](https://github.com/finos/legend-studio/commit/aba503e6d337051cd1eb0fc6123b4543e42735d3) ([@kelly-thai](https://github.com/kelly-thai)) - Add reconciliation oidc config to studio config serializer

## 28.21.25

## 28.21.24

### Patch Changes

- [#5345](https://github.com/finos/legend-studio/pull/5345) [`2a6625f`](https://github.com/finos/legend-studio/commit/2a6625f852eedd474306ea52da0a54b248545d8d) ([@Rakan1837](https://github.com/Rakan1837)) - Add form-mode testing support for Ingest definitions in Studio, including a new Testing tab and MatView dataset-focused test suite/test flows.

  Extend `legend-graph` ingest protocol/metamodel handling so ingest test suites and tests roundtrip correctly between form mode and serialized content

- [#5332](https://github.com/finos/legend-studio/pull/5332) [`fc6fc3c`](https://github.com/finos/legend-studio/commit/fc6fc3c19bf42c069a89d5d919f2a24bd64ca417) ([@jackp5150](https://github.com/jackp5150)) - Added search by gitlab id for studio projects and uplifted existing UI/UX bugs.
  Added session-bound search cache to instantly surface previous search results

- [#5340](https://github.com/finos/legend-studio/pull/5340) [`dd4648e`](https://github.com/finos/legend-studio/commit/dd4648e97c724ca27017e9d6f69c557d12c67412) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix unreadable (black-on-black) text in the mapping editor source panel in dark
  theme: source tree node labels (class properties, relational columns, flat-data
  fields) inherited the browser-default black once the panel background was
  tokenized to follow the theme; the panel content now sets a themed text color.
  Also fix the property multiplicity badge, which paired `--color-text-inverted`
  with `--color-bg-tag` (dark-on-dark in dark theme).

- [#5348](https://github.com/finos/legend-studio/pull/5348) [`223c9c4`](https://github.com/finos/legend-studio/commit/223c9c440700779a8e8603ea2c6a26874c32e9ba) ([@yash0024](https://github.com/yash0024)) - Allow creating function tests when the runtime is a LakehouseRuntime

- [#5340](https://github.com/finos/legend-studio/pull/5340) [`dd4648e`](https://github.com/finos/legend-studio/commit/dd4648e97c724ca27017e9d6f69c557d12c67412) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix cramped spacing in testable test explorers (mapping tests, function tests):
  the run/stop action buttons nested inside a test row's label rendered flush
  against the test name; they are now pushed to the right edge of the row with a
  minimum gap, and long test names ellipsize instead of pushing the buttons out.

- [#5346](https://github.com/finos/legend-studio/pull/5346) [`bc0d8af`](https://github.com/finos/legend-studio/commit/bc0d8af29c0ea28a0098211e2d9a30d5777a7b82) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Expose the color theme toggle (moon/sun) in the showcase viewer, project
  viewer, and project review viewer activity bars, matching the main editor and
  workspace setup page.

## 28.21.23

## 28.21.22

## 28.21.21

## 28.21.20

### Patch Changes

- [#5312](https://github.com/finos/legend-studio/pull/5312) [`b22aa28`](https://github.com/finos/legend-studio/commit/b22aa287bcd88fabb079d54307b321009bc5e7bb) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding telemetry for ai suggestion buttons

- [#5314](https://github.com/finos/legend-studio/pull/5314) [`e3c5423`](https://github.com/finos/legend-studio/commit/e3c54233aca91aa21dbf0ecba957bcc49951af27) ([@jackp5150](https://github.com/jackp5150)) - Adds optimizations to DataProductEditor APG viewer to handle rendering 600+ aps in an access point group while preventing crashes and high latency.

- [#5319](https://github.com/finos/legend-studio/pull/5319) [`3940acf`](https://github.com/finos/legend-studio/commit/3940acf9ae66585751c958fd28f5e34b23c41b6a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Light-theme visual fixes for Query Builder (hosted in Studio):

  - `legend-art`: form input / textarea and the `input--dark` compat alias now use `--color-border-default` for their border instead of `--color-bg-input` (which is white in light theme and made fields invisible on modal / elevated surfaces).
  - `legend-art`: light-theme `--color-text-disabled` remapped from `light-grey-400` to `dark-grey-500` so disabled controls stay perceptibly "off" while remaining legible on `bg-panel` and `bg-elevated`.
  - `legend-query-builder`: header `Advanced` / `Help...` pills, the selected Fetch-Structure mode pill, and `QueryBuilderPanelIssueCountBadge` now use `--color-text-on-accent` for text sitting on saturated fills (was `--color-text-secondary` / `--color-text-primary`, unreadable in light theme).
  - `legend-application-studio`: promoted the moon/sun `ColorThemeToggle` to production. Removed the now-unused `STUDIO_NON_PRODUCTION_COLOR_THEMES` gating and the `NonProductionFeatureFlag` check in the toggle — light theme is enabled for all users.

- [#5313](https://github.com/finos/legend-studio/pull/5313) [`c12ac4b`](https://github.com/finos/legend-studio/commit/c12ac4b0d57c66f71beba9fd4fbfb61d3917e6e5) ([@ad-gs](https://github.com/ad-gs)) - Add Studio support for the `Compute` packageable element (classifier and editor graph-state wiring).

## 28.21.19

### Patch Changes

- [#5299](https://github.com/finos/legend-studio/pull/5299) [`d0887f7`](https://github.com/finos/legend-studio/commit/d0887f7ed749ceb55926087226f4cb565f0ec18a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the profile/stereotype and profile/tag dropdowns in the UML editors (class, association, enumeration, property) rendering with a white menu in dark theme. These `CustomSelectorInput`s relied on a `darkTheme` prop that no caller passed, so they were always stuck in light mode; they now derive their dark/light mode from the active application theme.

## 28.21.18

### Patch Changes

- [#5300](https://github.com/finos/legend-studio/pull/5300) [`e216b5c`](https://github.com/finos/legend-studio/commit/e216b5c7ed80c1469debbbae006ac9effd9018d7) ([@yash0024](https://github.com/yash0024)) - Remove runtime or accessors requirement from adding function tests

## 28.21.17

### Patch Changes

- [#5283](https://github.com/finos/legend-studio/pull/5283) [`8c77683`](https://github.com/finos/legend-studio/commit/8c776832718440a3af85d19c30493e7a1bc2e090) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix dark-theme rendering in the Class Editor: pass `darkMode` to the supertype, profile, tagged-value, stereotype, and property-detail-panel (property aggregation / tagged values / stereotype) `CustomSelectorInput`s so they no longer render as white dropdowns; and restyle `&__multiplicity-bound` (enabled, `[disabled]`, and `*` upper-bound) to use semantic input/panel/text tokens so the lower/upper bound digits stay readable.

- [#5284](https://github.com/finos/legend-studio/pull/5284) [`1032694`](https://github.com/finos/legend-studio/commit/103269463fa8be9ae03aee8232ce0c081e22071e) ([@lisaknbur](https://github.com/lisaknbur)) - blocking cyclical project selection for dependency and exclusion viewer

## 28.21.16

## 28.21.15

### Patch Changes

- [#5255](https://github.com/finos/legend-studio/pull/5255) [`28983b0`](https://github.com/finos/legend-studio/commit/28983b07c011b922ef76aa8bbe267f2d5a5e2041) ([@AFine-gs](https://github.com/AFine-gs)) - add re auth flow for SDC server

## 28.21.14

### Patch Changes

- [#5247](https://github.com/finos/legend-studio/pull/5247) [`babd70f`](https://github.com/finos/legend-studio/commit/babd70f5cb1f87aa4bce5d182a369c10c1430428) ([@Rakan1837](https://github.com/Rakan1837)) - Add Data Product access point test parameter support in Studio, including form-mode editing and round-trip preservation for test parameters.

## 28.21.13

### Patch Changes

- [#5243](https://github.com/finos/legend-studio/pull/5243) [`53360a4`](https://github.com/finos/legend-studio/commit/53360a4b20113fcd3be425e646e1f66dd8b338c3) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding ai integrations on studio and query

- [#5237](https://github.com/finos/legend-studio/pull/5237) [`b7e3fe9`](https://github.com/finos/legend-studio/commit/b7e3fe97b3e4c1e895302c794145aa1905241206) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a one-click dark/light color theme toggle (moon/sun icon) to the Studio activity bar so users no longer have to open the Settings menu to switch themes. The toggle is also surfaced on the workspace setup page and respects existing theme gating, so it only appears when both the default dark and default light themes are exposed in the current environment.

  The redundant Color Theme list has been removed from the Settings (cog) menu — theme switching is now exclusively driven by the new toggle.

  Also reworks the activity bar to use a flex-column layout, replacing the brittle `calc(100% - 13.4rem)` reservation that hid the Settings cog whenever a new bottom button was added.

- [#5236](https://github.com/finos/legend-studio/pull/5236) [`27c60b9`](https://github.com/finos/legend-studio/commit/27c60b9c3253acd4cbb0dcc3cb146c9c4584aabf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - feat: add `excludeTag` parameter to `SDLCServerClient.getProjects` and exclude sandbox projects from project search

  `SDLCServerClient.getProjects` now accepts an `excludeTag: string[] | undefined` parameter (positioned between `tag` and `limit`) which filters out projects carrying any of the given SDLC tags.

  Workspace setup, query productionization, and update-project-service-query flows now pass `[SANDBOX_SDLC_TAG]` as `excludeTag` so that other users' sandbox projects no longer appear in the main project search/typeahead. The current user's own sandbox project is still fetched via the dedicated sandbox lookup and is now pinned to the top of the workspace setup project picker with a `(sandbox)` label suffix.

## 28.21.12

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 28.21.11

## 28.21.10

## 28.21.9

### Patch Changes

- [#5199](https://github.com/finos/legend-studio/pull/5199) [`3c8840b`](https://github.com/finos/legend-studio/commit/3c8840b0d5bedc9615956e2d4ae03f1c6fb32ddd) ([@Rakan1837](https://github.com/Rakan1837)) - feat: infer #SQL i()/p() accessors for DataProduct test-data setup

- [#5203](https://github.com/finos/legend-studio/pull/5203) [`bcaa473`](https://github.com/finos/legend-studio/commit/bcaa473a66b6a70bf898f8485ac0ce23aa015937) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: add ai suggester for services
  query: inline ai suggestions

## 28.21.8

### Patch Changes

- [#5193](https://github.com/finos/legend-studio/pull/5193) [`70bc5c3`](https://github.com/finos/legend-studio/commit/70bc5c3a16628cbc39644990169140d2f5f99719) ([@yash0024](https://github.com/yash0024)) - Updates to call now async functions

- [#5194](https://github.com/finos/legend-studio/pull/5194) [`967056b`](https://github.com/finos/legend-studio/commit/967056b8fdd159226a22a8252487f3fe979b0a66) ([@Rakan1837](https://github.com/Rakan1837)) - enable production flag for dataproduct testing editor

## 28.21.7

### Patch Changes

- [#5182](https://github.com/finos/legend-studio/pull/5182) [`affe5f3`](https://github.com/finos/legend-studio/commit/affe5f3ba94656cbb11fe6bc07a496a6089a2de6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Speed up the workspace setup screen with three further changes:

  - **Sandbox access + project id caching.** Cache per-user sandbox-access boolean + sandbox project id (24h TTL, persisted via the user data service) so the sandbox section can render without re-running the prototype-access graph manager call and the sandbox-tag project search on every mount. Cache self-invalidates on 404, on user switch, and after a freshly-created sandbox.
  - **Richer recent project metadata.** Persist project `description`, `webUrl`, and `tags` alongside the existing `projectId` / `name` on each recents entry. Recent tiles surface the description as a hover tooltip and render the first two tags as chips; the project dropdown stub built from a recents entry now carries real metadata instead of empty placeholders.
  - **Cleanup.** Remove the dead `showAdvancedWorkspaceFilterOptions` flag from `WorkspaceSetupStore` (defined but never read or toggled by any UI).

## 28.21.6

### Patch Changes

- [#5179](https://github.com/finos/legend-studio/pull/5179) [`46301e8`](https://github.com/finos/legend-studio/commit/46301e8611a897acd0f38c5733d65edc67c77c99) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cache recently-opened projects and workspaces on the workspace setup screen so users can re-open common work without waiting for project search to round-trip to SDLC. Recents are written from the editor at the moment a workspace is successfully opened (covers both Go-button and direct deep-link opens), persisted via the user data service, capped (10 projects / 20 workspaces, LRU), pruned automatically when the editor cannot find a referenced project or workspace, and can be cleared via a "Clear recents" action. Patch-based workspaces are intentionally excluded.

- [#5177](https://github.com/finos/legend-studio/pull/5177) [`0e1c71c`](https://github.com/finos/legend-studio/commit/0e1c71cf3d3bea4bb43e71b8b64250d1a3c7ef2b) ([@bojja-gs](https://github.com/bojja-gs)) - add OIDC token renewal to prevent session expiry errors in using legend AI LLM service and orchestartor

- [#5178](https://github.com/finos/legend-studio/pull/5178) [`9a18ff8`](https://github.com/finos/legend-studio/commit/9a18ff8d224a087b2d360c0e7b05938994b69fb2) ([@yash0024](https://github.com/yash0024)) - Fix small bug with columns not showing on empty test data. Ensure all RelationElement flows don't show column definitions. Make column name editable

## 28.21.5

### Patch Changes

- [#5173](https://github.com/finos/legend-studio/pull/5173) [`da94187`](https://github.com/finos/legend-studio/commit/da9418732563c5f9f855cf1f36e04e6b54387bae) ([@Rakan1837](https://github.com/Rakan1837)) - DataProduct test-data editor refresh: use table-based row/column rendering with hover-reveal column delete, move top controls to written label-plus-icon actions (Add Column/Add Row/Upload CSV), keep Export CSV written out at the footer right, keep clear-data at the footer left, and streamline column-definition visibility for test/assertion flows.

- [#5167](https://github.com/finos/legend-studio/pull/5167) [`7aa5924`](https://github.com/finos/legend-studio/commit/7aa59247dbf1b542adbe4536438b0fcff4960cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Improve Push to Dev panel UX: collapsible info callout, "Compare with Dev" button to diff the current workspace against the deployed `1.0.0-SNAPSHOT` snapshot, copy-to-clipboard for deployment phase logs, clickable phase nodes, brighter success status color, fixed key/value alignment in the build override editor, and a more visible deployment status legend.

- [#5172](https://github.com/finos/legend-studio/pull/5172) [`b92003f`](https://github.com/finos/legend-studio/commit/b92003fea0a76de4b6c83d64a897974118e29a85) ([@yash0024](https://github.com/yash0024)) - Changes to FunctionTestableEditor and DataProductTestableEditor -- use same componants for test data and test assertions. Show red warning when no elements are added to test data. Allow users to add/delete elements
  and datasets/access points to test data. For FunctionTestableEditor, new tests use the new Relation assertion if the return type is TDS/Relation

## 28.21.4

### Patch Changes

- [#5159](https://github.com/finos/legend-studio/pull/5159) [`d86894d`](https://github.com/finos/legend-studio/commit/d86894dc3571c0fccc851e9b4336ab5022415471) ([@Rakan1837](https://github.com/Rakan1837)) - Add DataProduct test suite support with relation assertions. Update Function testSuites form mode -- support adding test data for functions with ingest/dataProduct accessors irrespective of whether runtime is present or not (infer ingest and dataProduct accessors and add columns from ingest dataset or engine api for access points). Use Relation assertions for new tests on functions with Relation and TabularDataset return types. For Relation in particular, also fetch the RelationType columns from engine and them to the expected table

## 28.21.3

## 28.21.2

## 28.21.1

## 28.21.0

### Minor Changes

- [#5135](https://github.com/finos/legend-studio/pull/5135) [`d7704e0`](https://github.com/finos/legend-studio/commit/d7704e08f18ae3f0acb657affd03bab69367665e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - MVP of Database Viewer:
  View database in react flow canvas. Support Schema/Tables/Views and Simple Joins (Table to Table).

### Patch Changes

- [#5138](https://github.com/finos/legend-studio/pull/5138) [`6f05aee`](https://github.com/finos/legend-studio/commit/6f05aee03a774b3c755e703db0e9302e10fa9167) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Database viewer improvements:

  - **Theme**: optional light theme toggle (sun/moon button in the tab header) scoped to this editor only, including the ReactFlow canvas; preference persists per-user via `UserDataService`.

- [#5142](https://github.com/finos/legend-studio/pull/5142) [`27a3d78`](https://github.com/finos/legend-studio/commit/27a3d7881a463ba493ce048fc91560a4b1599f45) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove deploy button from Ingest Definition Editor and Data Product Editor

## 28.20.0

### Minor Changes

- [#5130](https://github.com/finos/legend-studio/pull/5130) [`d54f9c8`](https://github.com/finos/legend-studio/commit/d54f9c81bbee92b97ccac855abeb635cd7ff3985) ([@ad-gs](https://github.com/ad-gs)) - Add Data Product owner to metamodel. Add owner management UI to the Data Product editor.

### Patch Changes

- [#5126](https://github.com/finos/legend-studio/pull/5126) [`a09b2a3`](https://github.com/finos/legend-studio/commit/a09b2a3623db87a37711f3a28fcf4b67e594d694) ([@kelly-thai](https://github.com/kelly-thai)) - Enable editing access point lambdas with query builder, clean up DataProductEditor CSS

- [#5128](https://github.com/finos/legend-studio/pull/5128) [`5f8f974`](https://github.com/finos/legend-studio/commit/5f8f97448b6b26800a608cc10ca39514a9942665) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support saving queries coming from query-builder in functions

## 28.19.117

### Patch Changes

- [#5122](https://github.com/finos/legend-studio/pull/5122) [`7e77d89`](https://github.com/finos/legend-studio/commit/7e77d89bedf1b1e3a888bb5615cd86d13c9a78be) ([@TharunRajeev](https://github.com/TharunRajeev)) - Show per-environment deployment links on the Registration tab for registered services.

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

## 28.19.116

### Patch Changes

- [#5109](https://github.com/finos/legend-studio/pull/5109) [`2688ab1`](https://github.com/finos/legend-studio/commit/2688ab1976bed967fbf72b5323d27891a67f6760) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - add \_\_OWNER to AccessPointGroup to AccessPoint

## 28.19.115

## 28.19.114

### Patch Changes

- [#5072](https://github.com/finos/legend-studio/pull/5072) [`ace04e8`](https://github.com/finos/legend-studio/commit/ace04e8004eb61e91b52bdc2d69cc7ae82ce455f) ([@jackp5150](https://github.com/jackp5150)) - Added telemetry logging for studio assistant to track usage across tabs and searches. Added callbacks that other usages of assistant can provide to include logging for their assistant.

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

- [#4998](https://github.com/finos/legend-studio/pull/4998) [`a77054d`](https://github.com/finos/legend-studio/commit/a77054d48c6108d5c58120bcedfae7d37b22c757) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: adding title to service specification

## 28.19.113

## 28.19.112

### Patch Changes

- [#5041](https://github.com/finos/legend-studio/pull/5041) [`50ad3dc`](https://github.com/finos/legend-studio/commit/50ad3dc8a572b3257b32b3ab24ea8f54b68b8791) ([@jackp5150](https://github.com/jackp5150)) - Redirect to correctly formatted pct report instead of using iframe

## 28.19.111

### Patch Changes

- [#5021](https://github.com/finos/legend-studio/pull/5021) [`38f1b71`](https://github.com/finos/legend-studio/commit/38f1b71a59d520ce6e64a9684e1b938f769f3e3d) ([@gs-saurabh](https://github.com/gs-saurabh)) - Add `client_name` parameter to authorize callback URL and create legend-access-token cookie via `LegendTokenSync`

## 28.19.110

### Patch Changes

- [#5011](https://github.com/finos/legend-studio/pull/5011) [`318a4f8`](https://github.com/finos/legend-studio/commit/318a4f86a4d9ba77713f2f1c7170aaac1b079186) ([@yash0024](https://github.com/yash0024)) - Remove 'Generate Diagram' button from mappings. On the MAPG editor, use only classes in the mapping present in the featured classes if the latter set is non-empty

## 28.19.109

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

## 28.19.108

### Patch Changes

- [#4993](https://github.com/finos/legend-studio/pull/4993) [`36e5ac1`](https://github.com/finos/legend-studio/commit/36e5ac13d46bb79ac24a36560e59dc4ca8aaf83d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `TEMPORARY_PlaygroundTDSResultGrid` component to SQL playground and refactor SQL execution result handling to use typed result classes (`QueryExecutionResult`, `CsvSqlExecutionResult`) instead of plain CSV objects

## 28.19.107

### Patch Changes

- [#4991](https://github.com/finos/legend-studio/pull/4991) [`5fa05ea`](https://github.com/finos/legend-studio/commit/5fa05ea3e3dc2a7c0227f6e352cf3578c86cc735) ([@jackp5150](https://github.com/jackp5150)) - Add export for service registration editor

## 28.19.106

### Patch Changes

- [#4985](https://github.com/finos/legend-studio/pull/4985) [`f962216`](https://github.com/finos/legend-studio/commit/f96221649fd8b3c231de9a572d98ea2bd858e472) ([@yash0024](https://github.com/yash0024)) - Generate Diagram from Mapping

- [#4984](https://github.com/finos/legend-studio/pull/4984) [`4cf5183`](https://github.com/finos/legend-studio/commit/4cf5183bc9b42c8405adccf5f5abf1f39996d147) ([@gs-saurabh](https://github.com/gs-saurabh)) - Pass `client_name` as a query parameter on all SDLC API requests when configured, by overriding `request()` in `SDLCServerClient`. Remove `client_name` from `authorizeCallbackUrl` static method since it is now included automatically.

## 28.19.105

### Patch Changes

- [#4970](https://github.com/finos/legend-studio/pull/4970) [`827a804`](https://github.com/finos/legend-studio/commit/827a804d2d4b5079544954b41a703cefc00e76f7) ([@kelly-thai](https://github.com/kelly-thai)) - Allow both ModelAccessPointGroup and AccessPointGroup in one DataProduct

## 28.19.104

## 28.19.103

## 28.19.102

## 28.19.101

### Patch Changes

- [#4942](https://github.com/finos/legend-studio/pull/4942) [`7f73388`](https://github.com/finos/legend-studio/commit/7f73388cc483f41bda5ba336d88d3df57ba837a3) ([@gs-saurabh](https://github.com/gs-saurabh)) - fix: cookie domain issue

- [#4910](https://github.com/finos/legend-studio/pull/4910) [`2a27cbe`](https://github.com/finos/legend-studio/commit/2a27cbe801af221caeabde1cce83992035b0b845) ([@travisstebbins](https://github.com/travisstebbins)) - Fix test util imports

## 28.19.100

### Patch Changes

- [#4925](https://github.com/finos/legend-studio/pull/4925) [`4f18266`](https://github.com/finos/legend-studio/commit/4f1826681b4b04de5784154390ac1f8ac7f7f7f1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Improve data product editor flow for modeled access point groups.

- [#4933](https://github.com/finos/legend-studio/pull/4933) [`9975b4b`](https://github.com/finos/legend-studio/commit/9975b4bf4c518e540780a597b0dd8d263aac0ec6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Explorer to LegendSQL Playground in Marketplace and Studio.

- [#4927](https://github.com/finos/legend-studio/pull/4927) [`eb8e8c4`](https://github.com/finos/legend-studio/commit/eb8e8c4e408ef627e2ed6bb75443837b54dd88eb) ([@gs-saurabh](https://github.com/gs-saurabh)) - Add OAuth access-token cookie support

## 28.19.99

## 28.19.98

### Patch Changes

- [#4916](https://github.com/finos/legend-studio/pull/4916) [`a4a347c`](https://github.com/finos/legend-studio/commit/a4a347c39d2f764ac95b01bdb5d3aff0ee389d00) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up MAPG form; fix diagrams bug, remove access points, update MAPG error checking

## 28.19.97

## 28.19.96

## 28.19.95

### Patch Changes

- [#4880](https://github.com/finos/legend-studio/pull/4880) [`f10a917`](https://github.com/finos/legend-studio/commit/f10a917b0c87f34b7e02679b27aba67dd5cc99ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable querying on MAPG in data product in legend-studio

## 28.19.94

### Patch Changes

- [#4874](https://github.com/finos/legend-studio/pull/4874) [`8b17ebd`](https://github.com/finos/legend-studio/commit/8b17ebd9891ae6f6e798d374f92cf041ab154569) ([@jackp5150](https://github.com/jackp5150)) - Added exports for usage for test/graph utils

## 28.19.93

## 28.19.92

### Patch Changes

- [#4855](https://github.com/finos/legend-studio/pull/4855) [`e6ee632`](https://github.com/finos/legend-studio/commit/e6ee6323bba3caf59c9edff18fa696070e71ca7e) ([@kelly-thai](https://github.com/kelly-thai)) - Update FunctionTest hashCode to include assertions

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataProductQueryBuilderState and support querying native access points within studio. Disable fetching data products for now in Legend Query.

## 28.19.91

### Patch Changes

- [#4846](https://github.com/finos/legend-studio/pull/4846) [`bf65198`](https://github.com/finos/legend-studio/commit/bf65198856e0e15453ca57cbcbb3bc9f1e1bc9f4) ([@jackp5150](https://github.com/jackp5150)) - Added extensions for sidebar/activity bar rendering

## 28.19.90

## 28.19.89

### Patch Changes

- [#4820](https://github.com/finos/legend-studio/pull/4820) [`23a74e8`](https://github.com/finos/legend-studio/commit/23a74e83216d774addcd48932e8457d042351f3b) ([@yash0024](https://github.com/yash0024)) - Reset type arguments on changing param type

## 28.19.88

## 28.19.87

### Patch Changes

- [#4790](https://github.com/finos/legend-studio/pull/4790) [`e07e346`](https://github.com/finos/legend-studio/commit/e07e3469e6de6c8ea85f2b913cbcb5ea3a6cf9e1) ([@lisaknbur](https://github.com/lisaknbur)) - Added exclusions to dependency config and functionality to resolve compatible dependencies from dependency tree viewer

## 28.19.86

## 28.19.85

## 28.19.84

## 28.19.83

## 28.19.82

### Patch Changes

- [#4739](https://github.com/finos/legend-studio/pull/4739) [`988cb22`](https://github.com/finos/legend-studio/commit/988cb22f6dc4d28e64c6b51d20a769e9ebf62d36) ([@gs-saurabh](https://github.com/gs-saurabh)) - Adding config to bring optional client_name query param for sdlc auth call

- [#4747](https://github.com/finos/legend-studio/pull/4747) [`5dc3e4f`](https://github.com/finos/legend-studio/commit/5dc3e4f655fee9c09b0c9cad9723c9b38fde76dc) ([@kelly-thai](https://github.com/kelly-thai)) - Add tests for Operational Metadata

## 28.19.81

## 28.19.80

### Patch Changes

- [#4725](https://github.com/finos/legend-studio/pull/4725) [`c4ff034`](https://github.com/finos/legend-studio/commit/c4ff034e7e0e5ba7fac58403b8401d38a4fa22d5) ([@jackp5150](https://github.com/jackp5150)) - Removed runtime references from modelAPGs to reflect alloy-lakehouse model

- [#4730](https://github.com/finos/legend-studio/pull/4730) [`517a732`](https://github.com/finos/legend-studio/commit/517a732a5babd906f178c5ba18bda4129a2d4eae) ([@kelly-thai](https://github.com/kelly-thai)) - Add Operational Metadata to Data Product form on studio

## 28.19.79

## 28.19.78

## 28.19.77

## 28.19.76

## 28.19.75

## 28.19.74

## 28.19.73

## 28.19.72

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 28.19.71

### Patch Changes

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Updated editor logic to handle diagram conversion

- [#4674](https://github.com/finos/legend-studio/pull/4674) [`39abe54`](https://github.com/finos/legend-studio/commit/39abe5448d229945415f6aa49ca8f0f74c2776ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add feedback to dev push panel and log viewing

## 28.19.70

## 28.19.69

### Patch Changes

- [#4649](https://github.com/finos/legend-studio/pull/4649) [`bc522d3`](https://github.com/finos/legend-studio/commit/bc522d303197e1e07cc08ac617c3f082c9fd07f5) ([@kelly-thai](https://github.com/kelly-thai)) - Fix Release Notes Modal to persist after redirect call

## 28.19.68

## 28.19.67

### Patch Changes

- [#4641](https://github.com/finos/legend-studio/pull/4641) [`f28c30e`](https://github.com/finos/legend-studio/commit/f28c30e988912cfe5502b55535698b11b6ba9b23) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Dev Mode Push to studio

## 28.19.66

### Patch Changes

- [#4624](https://github.com/finos/legend-studio/pull/4624) [`8926940`](https://github.com/finos/legend-studio/commit/8926940ce7f86ec907147c57db54315aef4bb738) ([@kelly-thai](https://github.com/kelly-thai)) - Add user search config to studio

## 28.19.65

## 28.19.64

## 28.19.63

## 28.19.62

### Patch Changes

- [#4610](https://github.com/finos/legend-studio/pull/4610) [`9aff881`](https://github.com/finos/legend-studio/commit/9aff881f84fa41ec30e1e47eb973f636c0b42196) ([@yash0024](https://github.com/yash0024)) - Add test to check 'View Conflicts' page doesn't crash if there are a large number of conflict paths

- [#4611](https://github.com/finos/legend-studio/pull/4611) [`5dabccf`](https://github.com/finos/legend-studio/commit/5dabccf9ddbdb87a58d339a07ce3f1764df8ef6b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Data Product Dashboard to studio application extension

## 28.19.61

## 28.19.60

### Patch Changes

- [#4593](https://github.com/finos/legend-studio/pull/4593) [`aaaa81c`](https://github.com/finos/legend-studio/commit/aaaa81c4a5d0ecfcc54f061fa95b9f6f25bef8a5) ([@yash0024](https://github.com/yash0024)) - Form mode for DataProduct sampleValues

## 28.19.59

## 28.19.58

### Patch Changes

- [#4582](https://github.com/finos/legend-studio/pull/4582) [`6e19be8`](https://github.com/finos/legend-studio/commit/6e19be87755ab88bf8ef79b328890a3d5a517b3c) ([@jackp5150](https://github.com/jackp5150)) - Add lineage viewer to ingest defnitions

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 28.19.57

## 28.19.56

## 28.19.55

## 28.19.54

### Patch Changes

- [#4572](https://github.com/finos/legend-studio/pull/4572) [`05b5718`](https://github.com/finos/legend-studio/commit/05b5718588247878906f1f6d0824676737ac11b9) ([@kelly-thai](https://github.com/kelly-thai)) - Add Data product Type, Access Point title, Access Point Group title to Data Product editor in form mode

## 28.19.53

## 28.19.52

### Patch Changes

- [#4557](https://github.com/finos/legend-studio/pull/4557) [`c9a4869`](https://github.com/finos/legend-studio/commit/c9a4869a463a710ca3b26a9a1c3cde9cdf90c408) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Converter for DataSpace to DataProduct Transformation

- [#4551](https://github.com/finos/legend-studio/pull/4551) [`69bc7f2`](https://github.com/finos/legend-studio/commit/69bc7f270080b56414da6525aca51b61a2a83cbf) ([@travisstebbins](https://github.com/travisstebbins)) - Use DataProduct artifact to display access point column names/types

- [#4556](https://github.com/finos/legend-studio/pull/4556) [`fee0279`](https://github.com/finos/legend-studio/commit/fee0279f308a4ad9d73d179e02d4605af7f0b3f8) ([@kelly-thai](https://github.com/kelly-thai)) - Add Expertise to Data Product model and form mode

## 28.19.51

### Patch Changes

- [#4539](https://github.com/finos/legend-studio/pull/4539) [`1b098b7`](https://github.com/finos/legend-studio/commit/1b098b7e9d843aab8e067d366dbd9367210e07d2) ([@yash0024](https://github.com/yash0024)) - Support RelationElementsData in form mode

## 28.19.50

## 28.19.49

### Patch Changes

- [#4522](https://github.com/finos/legend-studio/pull/4522) [`86edd91`](https://github.com/finos/legend-studio/commit/86edd91723b2fa6fe8d1856b68facdb57a0f7830) ([@jackp5150](https://github.com/jackp5150)) - Converter for DataSpace to DataProduct Transformation

## 28.19.48

## 28.19.47

### Patch Changes

- [#4488](https://github.com/finos/legend-studio/pull/4488) [`bc14406`](https://github.com/finos/legend-studio/commit/bc144069d63896b9ca6a5fabecaad31df8545e3c) ([@travisstebbins](https://github.com/travisstebbins)) - Add Data Product preview to DataProductEditor

- [#4498](https://github.com/finos/legend-studio/pull/4498) [`ae725b1`](https://github.com/finos/legend-studio/commit/ae725b157e1cc0271837e2c9fff4485bf22abb3b) ([@yash0024](https://github.com/yash0024)) - Rename occurences of FunctionStoreTestData to FunctionTestData as in engine

## 28.19.46

## 28.19.45

### Patch Changes

- [#4491](https://github.com/finos/legend-studio/pull/4491) [`472b86e`](https://github.com/finos/legend-studio/commit/472b86ef554750c0e4b70958e485986657a9335f) ([@yash0024](https://github.com/yash0024)) - Rename occurences of FunctionStoreTestData to FunctionTestData as in engine

## 28.19.44

## 28.19.43

### Patch Changes

- [#4457](https://github.com/finos/legend-studio/pull/4457) [`4a26d6b`](https://github.com/finos/legend-studio/commit/4a26d6b85a00880801c5bcb089eee632bd8e2aae) ([@travisstebbins](https://github.com/travisstebbins)) - Move DataProductConfig to LegendApplicationConfig

## 28.19.42

### Patch Changes

- [#4444](https://github.com/finos/legend-studio/pull/4444) [`341e668`](https://github.com/finos/legend-studio/commit/341e668da9116ca700838d94f0382a53d32e5cb3) ([@AFine-gs](https://github.com/AFine-gs)) - update lineage viewer

## 28.19.41

## 28.19.40

## 28.19.39

## 28.19.38

## 28.19.37

## 28.19.36

### Patch Changes

- [#4410](https://github.com/finos/legend-studio/pull/4410) [`d47b91d`](https://github.com/finos/legend-studio/commit/d47b91de64f7fd4705135141c6b6f331c423d962) ([@kelly-thai](https://github.com/kelly-thai)) - Support Model Access Point Groups in form mode

## 28.19.35

### Patch Changes

- [#4401](https://github.com/finos/legend-studio/pull/4401) [`9ea40b0`](https://github.com/finos/legend-studio/commit/9ea40b08a23052cd81748343baeb4917892c4d7a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Turn on fromExpression if using typed TDS

## 28.19.34

## 28.19.33

## 28.19.32

## 28.19.31

## 28.19.30

## 28.19.29

### Patch Changes

- [#4350](https://github.com/finos/legend-studio/pull/4350) [`74ae874`](https://github.com/finos/legend-studio/commit/74ae874018cb9a82e18b14cc8bb6ed17faa1ad16) ([@travisstebbins](https://github.com/travisstebbins)) - Add icon/image components to DataProductEditor

## 28.19.28

### Patch Changes

- [#4373](https://github.com/finos/legend-studio/pull/4373) [`1e9d4d7`](https://github.com/finos/legend-studio/commit/1e9d4d7abb6da0c9a7dace84256bc73251e4418f) ([@RakanHamoury](https://github.com/RakanHamoury)) - fix(EqualToAssertFailViewer): Preserve native types for accepted values

  Previously, accepting actual values for primitive types like integers and floats incorrectly stored them as strings. This commit ensures `EqualToAssertFailViewer` parses and sets these values to their correct native types (number or boolean) based on the expected

## 28.19.27

### Patch Changes

- [#4366](https://github.com/finos/legend-studio/pull/4366) [`2924fca`](https://github.com/finos/legend-studio/commit/2924fca057083e1436c3ca81981d1c4fcf10bc33) ([@RakanHamoury](https://github.com/RakanHamoury)) - Created diff view tables for regular non-JSON objects and added "accept" button functionality to update expected test results with actual function output.

  This change enhances the testing workflow by:

  - Displaying visual diff tables for non-JSON object comparisons
  - Providing an "accept" button to quickly update expected results
  - Streamlining the process of updating test expectations when function behavior changes

## 28.19.26

### Patch Changes

- [#4353](https://github.com/finos/legend-studio/pull/4353) [`6d018c3`](https://github.com/finos/legend-studio/commit/6d018c3b75a1d48392ed45fc52860f6b2b308f9e) ([@kelly-thai](https://github.com/kelly-thai)) - Updating Support Info section in Data Product editor to support URL labels

## 28.19.25

## 28.19.24

## 28.19.23

### Patch Changes

- [#4336](https://github.com/finos/legend-studio/pull/4336) [`0dea4aa`](https://github.com/finos/legend-studio/commit/0dea4aa13716b3d5309fe5c9a35974d9f1c188e8) ([@kelly-thai](https://github.com/kelly-thai)) - Add access point plan generation feature

- [#4339](https://github.com/finos/legend-studio/pull/4339) [`10ede1b`](https://github.com/finos/legend-studio/commit/10ede1b6cad2c353c791f1b2686449529b668feb) ([@kelly-thai](https://github.com/kelly-thai)) - Update Data Product form to be more user-friendly

## 28.19.22

## 28.19.21

### Patch Changes

- [#4319](https://github.com/finos/legend-studio/pull/4319) [`43ff186`](https://github.com/finos/legend-studio/commit/43ff186272fbd000135405540996f73736b10e16) ([@kelly-thai](https://github.com/kelly-thai)) - Add a markdown preview in Data Product form and allow users to resize description textbox

- [#4322](https://github.com/finos/legend-studio/pull/4322) [`df6995a`](https://github.com/finos/legend-studio/commit/df6995ae0ef50c0042870e066c445cb60d071111) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Added render artifact button in activator that creates a dialog to display json for the artifact.

## 28.19.20

### Patch Changes

- [#4315](https://github.com/finos/legend-studio/pull/4315) [`c84ff80`](https://github.com/finos/legend-studio/commit/c84ff8038a37a105c53e8d6d3f7144702af2952b) ([@kelly-thai](https://github.com/kelly-thai)) - Add checkbox in Data Product form to allow users to flag Access Points as reproducible

- [#4317](https://github.com/finos/legend-studio/pull/4317) [`f6f0dcd`](https://github.com/finos/legend-studio/commit/f6f0dcddc19cde67b5770cae21adc683e835ebda) ([@kelly-thai](https://github.com/kelly-thai)) - Fix bug to allow lambdas to take parameters when switching from text to form mode

- [#4311](https://github.com/finos/legend-studio/pull/4311) [`c4dd622`](https://github.com/finos/legend-studio/commit/c4dd6222765b66ba76d554c32d2e6d2d8f2186cd) ([@travisstebbins](https://github.com/travisstebbins)) - Move StereotypeConfig to legend-application

## 28.19.19

## 28.19.18

### Patch Changes

- [#4298](https://github.com/finos/legend-studio/pull/4298) [`336fd73`](https://github.com/finos/legend-studio/commit/336fd732a68727833a575735463387d710135478) ([@gs-rpant1729](https://github.com/gs-rpant1729)) - Support Processing Snapshot milestoning, Semi-structured data on Relation Function class mappings.

## 28.19.17

### Patch Changes

- [#4294](https://github.com/finos/legend-studio/pull/4294) [`a0129e0`](https://github.com/finos/legend-studio/commit/a0129e0b2f4e33a6aeaed4b148c409897c3f7b31) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: fixing relational property graph

- [#4299](https://github.com/finos/legend-studio/pull/4299) [`0638a15`](https://github.com/finos/legend-studio/commit/0638a155062b08fb7070ebf31641de7e3f78f1a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle return type type variables (specific with RelationType).

## 28.19.16

## 28.19.15

### Patch Changes

- [#4273](https://github.com/finos/legend-studio/pull/4273) [`045674f`](https://github.com/finos/legend-studio/commit/045674f0944cd7f0acd1d30348b06bfd150e5d9d) ([@kelly-thai](https://github.com/kelly-thai)) - Revamping Data Product Form based on wireframe

## 28.19.14

## 28.19.13

## 28.19.12

## 28.19.11

### Patch Changes

- [#4263](https://github.com/finos/legend-studio/pull/4263) [`3cf0305`](https://github.com/finos/legend-studio/commit/3cf0305d7188c2141e787dc292ce684bb56a608f) ([@AFine-gs](https://github.com/AFine-gs)) - add initial version of lineage viewer

## 28.19.10

## 28.19.9

### Patch Changes

- [#4251](https://github.com/finos/legend-studio/pull/4251) [`f36cee8`](https://github.com/finos/legend-studio/commit/f36cee8d67afa5974624e680e32b0a3100cfbcea) ([@vijaylather](https://github.com/vijaylather)) - Text change in form for SnowflakeM2MUdf Function Activator

- [#4256](https://github.com/finos/legend-studio/pull/4256) [`53add29`](https://github.com/finos/legend-studio/commit/53add295c45ff51258373af42ad11f01a00fc04c) ([@gs-gunjan](https://github.com/gs-gunjan)) - use observer context for relation mapping editor

- [#4250](https://github.com/finos/legend-studio/pull/4250) [`68e54f3`](https://github.com/finos/legend-studio/commit/68e54f32f0142278db48765c80abc7fa020d56b0) ([@gs-gunjan](https://github.com/gs-gunjan)) - relation function mapping editor

## 28.19.8

### Patch Changes

- [#4246](https://github.com/finos/legend-studio/pull/4246) [`c1b1a98`](https://github.com/finos/legend-studio/commit/c1b1a98d39908d47f5a05d17921e5ed4e3baebe2) ([@yash0024](https://github.com/yash0024)) - Minor fixes to DataProductEditor

## 28.19.7

### Patch Changes

- [#4244](https://github.com/finos/legend-studio/pull/4244) [`e21f370`](https://github.com/finos/legend-studio/commit/e21f370ef4caef69f34c8a7e35f3ad9165dd5a74) ([@kelly-thai](https://github.com/kelly-thai)) - Data Product form improvements: description box changed to multiline, added pop up confirmation for deleting access point groups

- [#4238](https://github.com/finos/legend-studio/pull/4238) [`8144ada`](https://github.com/finos/legend-studio/commit/8144ada4de73c76fb6c99fdd82e16384b8e563bc) ([@travisstebbins](https://github.com/travisstebbins)) - Add MOCK\_\_reactOIDCContext object

## 28.19.6

### Patch Changes

- [#4235](https://github.com/finos/legend-studio/pull/4235) [`2e95657`](https://github.com/finos/legend-studio/commit/2e956570d49b8d577ebc77e4fba9dc08543bdbb3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add trace to EngineError and include in compilation error notification.

- [#4232](https://github.com/finos/legend-studio/pull/4232) [`661d7b3`](https://github.com/finos/legend-studio/commit/661d7b370dc85e864189c04c52f28b4f3a1422eb) ([@kelly-thai](https://github.com/kelly-thai)) - Added UI Integration test for Lakehouse Data Product form editor

- [#4229](https://github.com/finos/legend-studio/pull/4229) [`9ac96d0`](https://github.com/finos/legend-studio/commit/9ac96d0bb4a531d97e4495a32d7a0ed8d1f4672c) ([@yash0024](https://github.com/yash0024)) - Allow users to add dataProduct supportInfo in form mode

## 28.19.5

## 28.19.4

### Patch Changes

- [#4217](https://github.com/finos/legend-studio/pull/4217) [`506cf8f`](https://github.com/finos/legend-studio/commit/506cf8f7a9945e6069e67ec206a8404f3379d3f5) ([@vijaylather](https://github.com/vijaylather)) - Modelling changes for SnowflakeM2MUdf Function Activator

## 28.19.3

### Patch Changes

- [#4213](https://github.com/finos/legend-studio/pull/4213) [`9c07691`](https://github.com/finos/legend-studio/commit/9c076912666fc6c61b985e49976a91c6ec6e6965) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add workflow support for creating lakehouse runtime

## 28.19.2

## 28.19.1

## 28.19.0

### Minor Changes

- [#4198](https://github.com/finos/legend-studio/pull/4198) [`c225f84`](https://github.com/finos/legend-studio/commit/c225f84d440760fc78e0745d586e6dd75d06e0be) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: support opening datacube from functions with parameters

### Patch Changes

- [#4175](https://github.com/finos/legend-studio/pull/4175) [`707dc46`](https://github.com/finos/legend-studio/commit/707dc465a9ac8442fa1ef670dc5e899dbcc6060e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Enable Mem SQL Function Activator

- [#4202](https://github.com/finos/legend-studio/pull/4202) [`1fdebe7`](https://github.com/finos/legend-studio/commit/1fdebe717eff274873f986387e8aeb0d4ad955e4) ([@kelly-thai](https://github.com/kelly-thai)) - Update Lakehouse Data Product form editor to allow for access point group editing

## 28.18.148

### Patch Changes

- [#4189](https://github.com/finos/legend-studio/pull/4189) [`2a084cb`](https://github.com/finos/legend-studio/commit/2a084cbe72c50a0fde3e7cae5e35fe2dd87419aa) ([@kelly-thai](https://github.com/kelly-thai)) - Add title and description to Lakehouse Data Product create modal

- [#4186](https://github.com/finos/legend-studio/pull/4186) [`3bc5403`](https://github.com/finos/legend-studio/commit/3bc5403793b05f515c34cd31a86c2eef5e9145b5) ([@kelly-thai](https://github.com/kelly-thai)) - Update editors to support undefined stores in RelationalDatabaseConnections

## 28.18.147

### Patch Changes

- [#4178](https://github.com/finos/legend-studio/pull/4178) [`7317402`](https://github.com/finos/legend-studio/commit/7317402f1f96dab73909e8122d5a938bcf477d70) ([@kelly-thai](https://github.com/kelly-thai)) - Add improvements to the Lakehouse Data Product form editor; fixed splash screen, added group descriptions to form, and fixed CSS for expanded lambda editors

## 28.18.146

## 28.18.145

## 28.18.144

## 28.18.143

## 28.18.142

## 28.18.141

## 28.18.140

### Patch Changes

- [#4150](https://github.com/finos/legend-studio/pull/4150) [`aec79bc`](https://github.com/finos/legend-studio/commit/aec79bc61d62fb9965f9feec1c7b922edec69348) ([@kelly-thai](https://github.com/kelly-thai)) - Update grouping bug fix

- [#4148](https://github.com/finos/legend-studio/pull/4148) [`03ec59a`](https://github.com/finos/legend-studio/commit/03ec59a841155086d5ab6e9ea30bf6603cec1757) ([@kelly-thai](https://github.com/kelly-thai)) - Fix grouping bug so that access points are displayed by the correct gorup

## 28.18.139

### Patch Changes

- [#4142](https://github.com/finos/legend-studio/pull/4142) [`9249c23`](https://github.com/finos/legend-studio/commit/9249c235bf029c3f23469158d3e8c67db078c590) ([@kelly-thai](https://github.com/kelly-thai)) - Add dropdown to change target environment for access points in Data Product editor

## 28.18.138

### Patch Changes

- [#4140](https://github.com/finos/legend-studio/pull/4140) [`60649ea`](https://github.com/finos/legend-studio/commit/60649ea582d307327a04d2617ac0d955836c075f) ([@kelly-thai](https://github.com/kelly-thai)) - Added Access Point groups, removed Title from Lakehouse Data Product element driver, and added Title and Description to Data Product form

## 28.18.137

### Patch Changes

- [#4120](https://github.com/finos/legend-studio/pull/4120) [`2d74694`](https://github.com/finos/legend-studio/commit/2d74694b8f23a6ec585dc63c9c1208857c19f7a0) ([@kelly-thai](https://github.com/kelly-thai)) - Add descriptions to Access points in Data Product editor

- [#4135](https://github.com/finos/legend-studio/pull/4135) [`edd3639`](https://github.com/finos/legend-studio/commit/edd36393b11c8c9434e3b66260f5429638b2d510) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: adding loader component for oidc redirect

## 28.18.136

## 28.18.135

## 28.18.134

### Patch Changes

- [#4121](https://github.com/finos/legend-studio/pull/4121) [`de02189`](https://github.com/finos/legend-studio/commit/de02189a3a45b9c7d09bd82ab8d0410029a23a92) ([@gs-gunjan](https://github.com/gs-gunjan)) - studio: setting oauth token at the beginning of studio session

## 28.18.133

## 28.18.132

### Patch Changes

- [#4113](https://github.com/finos/legend-studio/pull/4113) [`33544d8`](https://github.com/finos/legend-studio/commit/33544d87e6d5a5e1ab119ee8e46fadcc14d93c51) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable adhoc deployment of data products

## 28.18.131

### Patch Changes

- [#4107](https://github.com/finos/legend-studio/pull/4107) [`0a1e923`](https://github.com/finos/legend-studio/commit/0a1e9236da2428648cead56019d4272a1f282cb7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable type ahead in function editor as well as data product editor.
  Add TypeAheadEnable option for global setting of type ahead.

  Improve data product editor by asking for title in creation.

## 28.18.130

## 28.18.129

## 28.18.128

### Patch Changes

- [#4098](https://github.com/finos/legend-studio/pull/4098) [`3d3a491`](https://github.com/finos/legend-studio/commit/3d3a4910de9652757b2bb48cda46a6e11ab3d890) ([@travisstebbins](https://github.com/travisstebbins)) - Enable generation flow in text mode

## 28.18.127

## 28.18.126

### Patch Changes

- [#4085](https://github.com/finos/legend-studio/pull/4085) [`e76e33b`](https://github.com/finos/legend-studio/commit/e76e33b5d7dccbcb0a93ac2340871f6786e2b42e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Added `updateDeploymentSchema` in EditorState for SnowflakeApp

- [#4090](https://github.com/finos/legend-studio/pull/4090) [`dc98546`](https://github.com/finos/legend-studio/commit/dc98546fa21764aab8f8db1e61793441da5c704c) ([@travisstebbins](https://github.com/travisstebbins)) - Support mutli application ID in deployment ingestion.
  Show full validation error to users for ingestion deployment.

## 28.18.125

### Patch Changes

- [#4084](https://github.com/finos/legend-studio/pull/4084) [`34835a0`](https://github.com/finos/legend-studio/commit/34835a0b8ea4996554755b385fd3b2efcb957274) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `oidc-client-ts` and `react-oidc-context` for application-studio to make oAuth calls.

- [#4084](https://github.com/finos/legend-studio/pull/4084) [`34835a0`](https://github.com/finos/legend-studio/commit/34835a0b8ea4996554755b385fd3b2efcb957274) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `editorConfig` for query params as encoded string param value to be able to open studio with preloaded configs

- [#4084](https://github.com/finos/legend-studio/pull/4084) [`34835a0`](https://github.com/finos/legend-studio/commit/34835a0b8ea4996554755b385fd3b2efcb957274) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add basic `IngestDefinitionEditor` which renders the ingest config + deployment button to find ingest deploy server + validate using said server + deploy using said server

## 28.18.124

## 28.18.123

## 28.18.122

## 28.18.121

## 28.18.120

## 28.18.119

### Patch Changes

- [#4026](https://github.com/finos/legend-studio/pull/4026) [`49641bc`](https://github.com/finos/legend-studio/commit/49641bc741f6f11912a88959001bec7990d5094b) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support for Post Deployment Actions in Function Activators

## 28.18.118

## 28.18.117

### Patch Changes

- [#4025](https://github.com/finos/legend-studio/pull/4025) [`6f389ae`](https://github.com/finos/legend-studio/commit/6f389ae9e10d5a5773ed0ccb8d645cbf3d1a6ae6) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support for tabular functions

## 28.18.116

## 28.18.115

## 28.18.114

### Patch Changes

- [#4013](https://github.com/finos/legend-studio/pull/4013) [`b11c369`](https://github.com/finos/legend-studio/commit/b11c3698da37d0af502556365f13aec5c62d4729) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add editor of data proudct (lakehouse)

## 28.18.113

## 28.18.112

## 28.18.111

## 28.18.110

## 28.18.109

## 28.18.108

## 28.18.107

## 28.18.106

## 28.18.105

## 28.18.104

## 28.18.103

## 28.18.102

## 28.18.101

### Patch Changes

- [#3938](https://github.com/finos/legend-studio/pull/3938) [`18f0d86`](https://github.com/finos/legend-studio/commit/18f0d86ae5eb43c791ea8f3a5637d5211f0486d5) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with toggling form mode making editors not respond to changes

## 28.18.100

## 28.18.99

## 28.18.98

## 28.18.97

## 28.18.96

## 28.18.95

## 28.18.94

## 28.18.93

## 28.18.92

## 28.18.91

## 28.18.90

## 28.18.89

## 28.18.88

## 28.18.87

## 28.18.86

### Patch Changes

- [#3837](https://github.com/finos/legend-studio/pull/3837) [`a851990`](https://github.com/finos/legend-studio/commit/a8519901c85cdd5f6f2200ee6eea0fe5a7ed2a88) ([@gs-rpant1729](https://github.com/gs-rpant1729)) - Support Relation Function class mapping in Studio.

## 28.18.85

## 28.18.84

## 28.18.83

## 28.18.82

### Patch Changes

- [#3813](https://github.com/finos/legend-studio/pull/3813) [`2f5a670`](https://github.com/finos/legend-studio/commit/2f5a6705e5767cbb4e7ea41812729d40b392ffa5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cache tab manager opened tabs

## 28.18.81

## 28.18.80

## 28.18.79

## 28.18.78

### Patch Changes

- [#3794](https://github.com/finos/legend-studio/pull/3794) [`0aafaa7`](https://github.com/finos/legend-studio/commit/0aafaa7e249e2cf06ab8412d4be6aed9965a5dfc) ([@kelly-thai](https://github.com/kelly-thai)) - Fixing bug where 'View Project' and 'View SDLC Project' were not working when right clicking on explorer tree

## 28.18.77

### Patch Changes

- [#3788](https://github.com/finos/legend-studio/pull/3788) [`0cb9701`](https://github.com/finos/legend-studio/commit/0cb97012611d686014fd926c7b182f2adf9283d9) ([@aziemchawdhary-gs](https://github.com/aziemchawdhary-gs)) - Support primtive types as source of Pure mappings

## 28.18.76

## 28.18.75

## 28.18.74

## 28.18.73

## 28.18.72

## 28.18.71

## 28.18.70

## 28.18.69

## 28.18.68

## 28.18.67

## 28.18.66

## 28.18.65

## 28.18.64

## 28.18.63

### Patch Changes

- [#3710](https://github.com/finos/legend-studio/pull/3710) [`58df540`](https://github.com/finos/legend-studio/commit/58df540c31c8293bb3d23de36edf8a56e5d0cc4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add query timeout to database connection

## 28.18.62

## 28.18.61

## 28.18.60

## 28.18.59

## 28.18.58

## 28.18.57

## 28.18.56

## 28.18.55

## 28.18.54

## 28.18.53

## 28.18.52

## 28.18.51

### Patch Changes

- [#3649](https://github.com/finos/legend-studio/pull/3649) [`eb47276`](https://github.com/finos/legend-studio/commit/eb47276e446c5291fe94a5fff8f0e7cdfbf0533a) ([@travisstebbins](https://github.com/travisstebbins)) - Fix project setup view button

## 28.18.50

## 28.18.49

## 28.18.48

## 28.18.47

## 28.18.46

## 28.18.45

### Patch Changes

- [#3612](https://github.com/finos/legend-studio/pull/3612) [`5f661e5`](https://github.com/finos/legend-studio/commit/5f661e5c223d08b3d4c9cec5b550ad1fa93d1c52) ([@kelly-thai](https://github.com/kelly-thai)) - Successfully deployed activators will now receive a pop-up alert that includes the link to the deployed activator.

- [#3614](https://github.com/finos/legend-studio/pull/3614) [`b475c57`](https://github.com/finos/legend-studio/commit/b475c57fc4737d127d43d73aa93163da0b1fdc8e) ([@kelly-thai](https://github.com/kelly-thai)) - Added a new tab for Lambdas in function editor that displays all the lambdas for that function as well as navigation to those lambdas.

## 28.18.44

### Patch Changes

- [#3602](https://github.com/finos/legend-studio/pull/3602) [`b452026`](https://github.com/finos/legend-studio/commit/b45202646258dff30e5b38dbf06db76ad92bcc7e) ([@kelly-thai](https://github.com/kelly-thai)) - Changed ownership form on function activators so that the ownership type will default to deployment, and if it is of type user list a button has been added to change directly to deployment. There is no longer a dropdown and only a textbox for the deployment ID.

## 28.18.43

### Patch Changes

- [#3598](https://github.com/finos/legend-studio/pull/3598) [`b5b32c7`](https://github.com/finos/legend-studio/commit/b5b32c782dfb59bbe9286e9f8fa5acf6e95f3ffc) ([@kelly-thai](https://github.com/kelly-thai)) - Adding ability to add stereotypes and tagged values to function activators. New tabs have been added to the activator form and changes from text mode will be reflected as well.

## 28.18.42

## 28.18.41

## 28.18.40

## 28.18.39

## 28.18.38

## 28.18.37

## 28.18.36

### Patch Changes

- [#3546](https://github.com/finos/legend-studio/pull/3546) [`ca407e7`](https://github.com/finos/legend-studio/commit/ca407e77e566c17bae0689adaebbd0c5bf3b81b6) ([@Yasirmod17](https://github.com/Yasirmod17)) - Fix Typo

## 28.18.35

## 28.18.34

## 28.18.33

## 28.18.32

## 28.18.31

## 28.18.30

## 28.18.29

## 28.18.28

## 28.18.27

### Patch Changes

- [#3498](https://github.com/finos/legend-studio/pull/3498) [`a28e377`](https://github.com/finos/legend-studio/commit/a28e377905c62014ee8101949e5d464f4ba3b57d) ([@kelly-thai](https://github.com/kelly-thai)) - Adding a sidebar on the right hand side of studio to display showcases, with resizable and button functionality as well as saving the state of it in local storage so that users can refresh the page and it will remain opened/closed.

## 28.18.26

## 28.18.25

## 28.18.24

## 28.18.23

## 28.18.22

## 28.18.21

## 28.18.20

## 28.18.19

### Patch Changes

- [#3445](https://github.com/finos/legend-studio/pull/3445) [`ffdcd1b`](https://github.com/finos/legend-studio/commit/ffdcd1b1826eab8e6891fb82548818aa6680996b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Release Log/Notification to studio.
  Improve error message for commiting with snapshot dependencies.

## 28.18.18

## 28.18.17

## 28.18.16

## 28.18.15

### Patch Changes

- [#3425](https://github.com/finos/legend-studio/pull/3425) [`66b7195`](https://github.com/finos/legend-studio/commit/66b71959d2a314405bd857a137a24c268486817e) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with unwrapping executionResult from ExecutionResultWithMetadata

## 28.18.14

## 28.18.13

## 28.18.12

## 28.18.11

## 28.18.10

## 28.18.9

## 28.18.8

## 28.18.7

### Patch Changes

- [#3371](https://github.com/finos/legend-studio/pull/3371) [`9c343c7`](https://github.com/finos/legend-studio/commit/9c343c780f117a258fa62ee820603941773816a9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for snowflake temp table and schema specification in relational connection.

## 28.18.6

## 28.18.5

## 28.18.4

## 28.18.3

## 28.18.2

## 28.18.1

### Patch Changes

- [#3337](https://github.com/finos/legend-studio/pull/3337) [`c9fb799`](https://github.com/finos/legend-studio/commit/c9fb7994e5c8d89622faa0a3b761eedd2d8562e1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use exact search on first filtering of load projects.

## 28.18.0

### Minor Changes

- [#3265](https://github.com/finos/legend-studio/pull/3265) [`beb5599`](https://github.com/finos/legend-studio/commit/beb5599ea58831487321c4bcaf08a19ac8f9af75) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add debug option in mapping tests which shows execution plan and debug log + error when generating exec plan.

## 28.17.18

## 28.17.17

## 28.17.16

## 28.17.15

## 28.17.14

## 28.17.13

### Patch Changes

- [#3285](https://github.com/finos/legend-studio/pull/3285) [`2dd80ef`](https://github.com/finos/legend-studio/commit/2dd80efd96c6cdaf8e3923c1d7587f1cabfbffaf) ([@travisstebbins](https://github.com/travisstebbins)) - Fix typo in component prop name

## 28.17.12

## 28.17.11

### Patch Changes

- [#3279](https://github.com/finos/legend-studio/pull/3279) [`f314481`](https://github.com/finos/legend-studio/commit/f314481604d7e63c1570294c84a61549eb905c3d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make store in connection metamodel optional.

## 28.17.10

## 28.17.9

## 28.17.8

## 28.17.7

## 28.17.6

### Patch Changes

- [#3238](https://github.com/finos/legend-studio/pull/3238) [`54862a7`](https://github.com/finos/legend-studio/commit/54862a73a432f35577c542b429f66854d3894d7f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix showcase explorer panel scroll bar

## 28.17.5

## 28.17.4

## 28.17.3

## 28.17.2

## 28.17.1

## 28.17.0

### Minor Changes

- [#3189](https://github.com/finos/legend-studio/pull/3189) [`85fd2ed`](https://github.com/finos/legend-studio/commit/85fd2ed3f03acb1734b770e2924f5e8f82040438) ([@PaulWorkStuff](https://github.com/PaulWorkStuff)) - Handle unknown entity type

## 28.16.26

## 28.16.25

## 28.16.24

### Patch Changes

- [#3155](https://github.com/finos/legend-studio/pull/3155) [`98dc893`](https://github.com/finos/legend-studio/commit/98dc893935497060ab6a5c26cd20f18c4dbc7d42) ([@travisstebbins](https://github.com/travisstebbins)) - Sort selectors for IsolatedQueryDatabase component

- [#3094](https://github.com/finos/legend-studio/pull/3094) [`1289579`](https://github.com/finos/legend-studio/commit/12895798774e0123463a96d94799bc676020ec1f) ([@travisstebbins](https://github.com/travisstebbins)) - Update Testable code to pass new enableInitializingDefaultValue param to buildDefaultInstanceValue function

- [#3146](https://github.com/finos/legend-studio/pull/3146) [`45fd4af`](https://github.com/finos/legend-studio/commit/45fd4afe2484a1ac8eecd9f06668fc7094137b52) ([@travisstebbins](https://github.com/travisstebbins)) - Update query builder setup to use text instead of icons

## 28.16.23

## 28.16.22

## 28.16.21

## 28.16.20

## 28.16.19

## 28.16.18

## 28.16.17

## 28.16.16

### Patch Changes

- [#3103](https://github.com/finos/legend-studio/pull/3103) [`2071deb70`](https://github.com/finos/legend-studio/commit/2071deb70aac956efa7e042a887f2d83b2895ca2) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - add error indicator for invalid artifactId

- [#3105](https://github.com/finos/legend-studio/pull/3105) [`93a0c3876`](https://github.com/finos/legend-studio/commit/93a0c387663e659ef6d6a9a2a4c4f335dfd7be2e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add an info icon to elucidate the meaning of the class's properties

## 28.16.15

## 28.16.14

## 28.16.13

## 28.16.12

## 28.16.11

## 28.16.10

## 28.16.9

### Patch Changes

- [#3046](https://github.com/finos/legend-studio/pull/3046) [`de2945713`](https://github.com/finos/legend-studio/commit/de2945713111d47798406033e70128e307c04bf4) ([@travisstebbins](https://github.com/travisstebbins)) - Handle long project names in explorer

## 28.16.8

## 28.16.7

## 28.16.6

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 28.16.5

## 28.16.4

## 28.16.3

## 28.16.2

## 28.16.1

## 28.16.0

### Minor Changes

- [#2999](https://github.com/finos/legend-studio/pull/2999) [`58aa24644`](https://github.com/finos/legend-studio/commit/58aa246443117c20e4e5e32cf294cb89063abbce) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Execute service post validation

## 28.15.12

## 28.15.11

## 28.15.10

### Patch Changes

- [#2977](https://github.com/finos/legend-studio/pull/2977) [`09a8094ae`](https://github.com/finos/legend-studio/commit/09a8094aee79d28ebe65bb62207c4784066534ca) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enhance SQL Playground grid

## 28.15.9

## 28.15.8

## 28.15.7

## 28.15.6

### Patch Changes

- [#2946](https://github.com/finos/legend-studio/pull/2946) [`880066812`](https://github.com/finos/legend-studio/commit/88006681272341159dc952887317aebc834af28b) ([@janeenyamak1](https://github.com/janeenyamak1)) - Enable and support hosted service

## 28.15.5

### Patch Changes

- [#2959](https://github.com/finos/legend-studio/pull/2959) [`75d25e499`](https://github.com/finos/legend-studio/commit/75d25e499a1179ef08e0b20fe89adcab681b723a) ([@PaulWorkStuff](https://github.com/PaulWorkStuff)) - Show JSON content for unknown entity in JSON view

## 28.15.4

### Patch Changes

- [#2939](https://github.com/finos/legend-studio/pull/2939) [`2a544332a`](https://github.com/finos/legend-studio/commit/2a544332ac776e61cfcf41e75a62c58f9b00b813) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add ownership to snowflake app

## 28.15.3

## 28.15.2

## 28.15.1

## 28.15.0

### Minor Changes

- [#2923](https://github.com/finos/legend-studio/pull/2923) [`f557af7b1`](https://github.com/finos/legend-studio/commit/f557af7b1ce0bfe879703c0ada0bd038bbec86c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable ServiceWork in Studio and Query Application Launching.

## 28.14.9

## 28.14.8

## 28.14.7

### Patch Changes

- [#2906](https://github.com/finos/legend-studio/pull/2906) [`273d1d28f`](https://github.com/finos/legend-studio/commit/273d1d28f842ccfaaf5f97a8c5664eede4fc38d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Check sandbox access before creating sandbox project.

- [#2840](https://github.com/finos/legend-studio/pull/2840) [`0e376262b`](https://github.com/finos/legend-studio/commit/0e376262b3bd65bb7fee4a170e7235136b9c2c7e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove Type From native App metamodel

## 28.14.6

## 28.14.5

## 28.14.4

### Patch Changes

- [#2892](https://github.com/finos/legend-studio/pull/2892) [`0c295a30a`](https://github.com/finos/legend-studio/commit/0c295a30ac37a9aeb2b3e6eac332c389279f23ab) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Go to snapshot version of a workspace if there is one when creating an Ad-hoc query

- [#2887](https://github.com/finos/legend-studio/pull/2887) [`ddc1b9d2c`](https://github.com/finos/legend-studio/commit/ddc1b9d2cf551bec8908cb2c293e1350f122d190) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix zoom in/out css issues for landing page and splash screen

## 28.14.3

### Patch Changes

- [#2881](https://github.com/finos/legend-studio/pull/2881) [`4ae25db2e`](https://github.com/finos/legend-studio/commit/4ae25db2ee616cc1032a0bf39adc9a162e1d19b6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add ability to create sandbox projects

## 28.14.2

### Patch Changes

- [#2877](https://github.com/finos/legend-studio/pull/2877) [`2aed15179`](https://github.com/finos/legend-studio/commit/2aed151796f60392995be873037850c3d58cd7b1) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add option to generate OpenApi during service registration

## 28.14.1

## 28.14.0

### Minor Changes

- [#2862](https://github.com/finos/legend-studio/pull/2862) [`6ecf5906f`](https://github.com/finos/legend-studio/commit/6ecf5906f872161d2582a9ede4482fb929af362d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Move setting of errors/wordWrap and warnings into useEffect in GrammarTextEditor

### Patch Changes

- [#2863](https://github.com/finos/legend-studio/pull/2863) [`725583359`](https://github.com/finos/legend-studio/commit/72558335936a3956b66bbd619710f33b72a50d34) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add basic support for go to element (Ctlr + B). Clean up buttons from icons in text mode.

## 28.13.15

## 28.13.14

### Patch Changes

- [#2850](https://github.com/finos/legend-studio/pull/2850) [`24799bfcf`](https://github.com/finos/legend-studio/commit/24799bfcff705e0011aa8ff18163d70da7cf8295) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add telemetry logging for showcase projects.

## 28.13.13

### Patch Changes

- [#2821](https://github.com/finos/legend-studio/pull/2821) [`b0ce7db86`](https://github.com/finos/legend-studio/commit/b0ce7db86b0c5366a2bc5eb687747f6d2cf2c24b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add mapping migration tool with to migrate legacy mapping test to new framework.

## 28.13.12

## 28.13.11

## 28.13.10

## 28.13.9

## 28.13.8

## 28.13.7

### Patch Changes

- [#2805](https://github.com/finos/legend-studio/pull/2805) [`3a7a0a6f6`](https://github.com/finos/legend-studio/commit/3a7a0a6f6676d4b63b9bda4682bff83fb410506b) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improve Studio landing page and splash screen

## 28.13.6

### Patch Changes

- [#2815](https://github.com/finos/legend-studio/pull/2815) [`01c73d6de`](https://github.com/finos/legend-studio/commit/01c73d6deb3042e081e76c8c9fd61f5b4b403035) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove function activator type for snowflakeApp from UI

## 28.13.5

### Patch Changes

- [#2804](https://github.com/finos/legend-studio/pull/2804) [`c5954ebaa`](https://github.com/finos/legend-studio/commit/c5954ebaab8015fac6f05e0466641510578b7c53) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Minor function activator improvements

## 28.13.4

### Patch Changes

- [#2800](https://github.com/finos/legend-studio/pull/2800) [`bd598f8d6`](https://github.com/finos/legend-studio/commit/bd598f8d667b287725c9c8e0c3612b2a79f630e6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove runtime store index check + hard non empty string checks on connections to match engine compiler.

## 28.13.3

### Patch Changes

- [#2792](https://github.com/finos/legend-studio/pull/2792) [`5cf2330f1`](https://github.com/finos/legend-studio/commit/5cf2330f117ee2f4548ff561e57f7114fd6e5cba) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove `Activator` button in function editor

## 28.13.2

## 28.13.1

## 28.13.0

### Minor Changes

- [#2775](https://github.com/finos/legend-studio/pull/2775) [`a4036a6da`](https://github.com/finos/legend-studio/commit/a4036a6da36b88056a9ee30ab5846af3e9e59c18) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle multi service executions using exec env.

### Patch Changes

- [#2770](https://github.com/finos/legend-studio/pull/2770) [`3b9f2334f`](https://github.com/finos/legend-studio/commit/3b9f2334f690c5fc0e587cbcaffbf1c8ac7c9a25) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support function activator workflow

## 28.12.1

## 28.12.0

### Minor Changes

- [#2760](https://github.com/finos/legend-studio/pull/2760) [`07664090d`](https://github.com/finos/legend-studio/commit/07664090d33239fbab4beb8f0a24d45c9e6d9d08) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `LegendStudioUserDataHelper` to store legend studio user data in browser.

- [#2760](https://github.com/finos/legend-studio/pull/2760) [`07664090d`](https://github.com/finos/legend-studio/commit/07664090d33239fbab4beb8f0a24d45c9e6d9d08) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add dependencies testable view in global test runner.

## 28.11.4

## 28.11.3

## 28.11.2

## 28.11.1

## 28.11.0

### Minor Changes

- [#2734](https://github.com/finos/legend-studio/pull/2734) [`21d6469f6`](https://github.com/finos/legend-studio/commit/21d6469f6f79dd237a1029d31805d893bcbe7c82) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Allow running dependency tests on build pipeline using project config.

## 28.10.2

## 28.10.1

## 28.10.0

### Minor Changes

- [#2705](https://github.com/finos/legend-studio/pull/2705) [`89428545c`](https://github.com/finos/legend-studio/commit/89428545c6f3fbd49c58deb60af7fe22f7c04067) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable query from connection workflow

### Patch Changes

- [#2709](https://github.com/finos/legend-studio/pull/2709) [`897d43371`](https://github.com/finos/legend-studio/commit/897d4337182c5c891cc3d3491884fd32394b2a1a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Copy Button next to launch for showcase to copy showcase grammar. Add keyboard shortcut F7 to show showcases. Add open showcases to splash screen. Add showcase icon to activity panel.

- [#2708](https://github.com/finos/legend-studio/pull/2708) [`532fbc82e`](https://github.com/finos/legend-studio/commit/532fbc82ecabb17b7939a75394e871f3e684fb12) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Hide showcase projects in development from tree.

## 28.9.0

### Minor Changes

- [#2698](https://github.com/finos/legend-studio/pull/2698) [`fe4551640`](https://github.com/finos/legend-studio/commit/fe45516404a2f0bdd9e4faacb40d6b88b4aad856) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enhance viewer modes to show all supported status icons such as terminal, compilation generation etc.

- [#2698](https://github.com/finos/legend-studio/pull/2698) [`fe4551640`](https://github.com/finos/legend-studio/commit/fe45516404a2f0bdd9e4faacb40d6b88b4aad856) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `/studio/showcase` route to showcase project viewer.

## 28.8.0

### Minor Changes

- [#2680](https://github.com/finos/legend-studio/pull/2680) [`4cd67547f`](https://github.com/finos/legend-studio/commit/4cd67547f44e77750c5aea79ce8408808eef6071) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - **BREAKING** remove `TEMPORARY__enableRawSQLExecutor` and include raw executor as a default feature.

- [#2676](https://github.com/finos/legend-studio/pull/2676) [`f813d192e`](https://github.com/finos/legend-studio/commit/f813d192e2ccb60474d204a00ef3f5636e529e22) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add preview data to databse builder from connection.

### Patch Changes

- [#2686](https://github.com/finos/legend-studio/pull/2686) [`9c25a0159`](https://github.com/finos/legend-studio/commit/9c25a01590db489c2f5257da9d162fa2aeb90fd1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Query Database using model generation.

- [#2688](https://github.com/finos/legend-studio/pull/2688) [`6bc2a3cde`](https://github.com/finos/legend-studio/commit/6bc2a3cdec3195267bcb90f94e8a4ae0cbeefed7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle more than one compatible connections in query db.

## 28.7.1

## 28.7.0

### Minor Changes

- [#2666](https://github.com/finos/legend-studio/pull/2666) [`d1c0756ba`](https://github.com/finos/legend-studio/commit/d1c0756baaeb5e1250c690956813308041a043f0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add authorized actions and access role checks in create/commit reviews + create version

### Patch Changes

- [#2670](https://github.com/finos/legend-studio/pull/2670) [`2294346f0`](https://github.com/finos/legend-studio/commit/2294346f024cdffa5904321055c2b59bec61265c) ([@Yasirmod17](https://github.com/Yasirmod17)) - Bypass owner size check for services using ownership

- [#2663](https://github.com/finos/legend-studio/pull/2663) [`03c3c495e`](https://github.com/finos/legend-studio/commit/03c3c495eac3222d485bfff0ad2317b77a2e62cf) ([@siaka-Akash](https://github.com/siaka-Akash)) - fixed dataGeneration for milestoned class

## 28.6.0

### Minor Changes

- [#2606](https://github.com/finos/legend-studio/pull/2606) [`8460bc2a5`](https://github.com/finos/legend-studio/commit/8460bc2a5ea29d11eac501b85f87f9765e869443) ([@Yasirmod17](https://github.com/Yasirmod17)) - Service Element Ownership Uplift

## 28.5.9

### Patch Changes

- [#2648](https://github.com/finos/legend-studio/pull/2648) [`b27267f04`](https://github.com/finos/legend-studio/commit/b27267f04ec011ffbccc5cb81b17f85f44a61a0b) ([@AFine-gs](https://github.com/AFine-gs)) - Add developer option to set dev protocol version

## 28.5.8

### Patch Changes

- [#2643](https://github.com/finos/legend-studio/pull/2643) [`ddaf77c4c`](https://github.com/finos/legend-studio/commit/ddaf77c4c7b6ba56fc1b314049450f3b4b353ddd) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add tests for testing project viewer mode to increase stability

## 28.5.7

## 28.5.6

## 28.5.5

## 28.5.4

### Patch Changes

- [#2542](https://github.com/finos/legend-studio/pull/2542) [`4e37a901e`](https://github.com/finos/legend-studio/commit/4e37a901ea05a8da0eff46fa762828a2329373dd) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable choose runtime when creating a new service

- [#2627](https://github.com/finos/legend-studio/pull/2627) [`eada42c72`](https://github.com/finos/legend-studio/commit/eada42c72a3a62585a21b596ffa74ae7b349b0c7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - minor improvement - pretty pure grammar

- [#2626](https://github.com/finos/legend-studio/pull/2626) [`52b18c884`](https://github.com/finos/legend-studio/commit/52b18c884338a54cde65e805be8dc977598e0fed) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - use pretty pure grammar in entity diff view

- [#2628](https://github.com/finos/legend-studio/pull/2628) [`d3217adef`](https://github.com/finos/legend-studio/commit/d3217adefda1cb636c757c2e5b5f1dfd4f663266) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add database config with target package to build model/mapping from database.

## 28.5.3

### Patch Changes

- [#2620](https://github.com/finos/legend-studio/pull/2620) [`292066eaa`](https://github.com/finos/legend-studio/commit/292066eaae08b06be938fe5b2f4f2f3082604e1c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Improve getAvailableTables for seed data input to include more runtime types and included stores.

## 28.5.2

## 28.5.1

## 28.5.0

### Minor Changes

- [#2555](https://github.com/finos/legend-studio/pull/2555) [`99cb86a04`](https://github.com/finos/legend-studio/commit/99cb86a04894a5fae77e3e576840c2423eac2c8d) ([@gayathrir11](https://github.com/gayathrir11)) - Support patch release

## 28.4.4

### Patch Changes

- [#2588](https://github.com/finos/legend-studio/pull/2588) [`617e6dd94`](https://github.com/finos/legend-studio/commit/617e6dd9419200ac4f221507a7faed85ef4cde33) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - render service test data with different function forms of `getRuntimeWithModelQueryConnection`

## 28.4.3

## 28.4.2

## 28.4.1

### Patch Changes

- [#2492](https://github.com/finos/legend-studio/pull/2492) [`e3f48d05d`](https://github.com/finos/legend-studio/commit/e3f48d05d6975a5c6e14f6e0e523e01ec89571de) ([@mohamed-abead](https://github.com/mohamed-abead)) - Added the code to auto-fold components upon the form mode to text switch, and added an extension mechanism to get Auto-Folding candidates.

## 28.4.0

### Minor Changes

- [#2570](https://github.com/finos/legend-studio/pull/2570) [`aada85b52`](https://github.com/finos/legend-studio/commit/aada85b524ce21856f73bc8d160afce362d0ca1a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `queryBuidlerConfig` and add config to `LegendQueryApplicationConfig` and `LegendStudioApplicationConfig`. Disable QueryChat with `TEMPORARY__disableQueryBuilderChat` flag.

## 28.3.5

### Patch Changes

- [#2562](https://github.com/finos/legend-studio/pull/2562) [`1892f9d7c`](https://github.com/finos/legend-studio/commit/1892f9d7cdadd569988f9ad30bd5c6edd191e835) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - support generate test data with seed data input

- [#2561](https://github.com/finos/legend-studio/pull/2561) [`753e0eb46`](https://github.com/finos/legend-studio/commit/753e0eb4687ab3d642b3dfc3321ae00641d2af13) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add right click `Query...` for service.

## 28.3.4

## 28.3.3

### Patch Changes

- [#2543](https://github.com/finos/legend-studio/pull/2543) [`a15914d9f`](https://github.com/finos/legend-studio/commit/a15914d9fa6c04a1a09bf7842b2f8b06ac3b701e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Default to only showing tables in the source dropdown when drag and drop store to mapping source

## 28.3.2

### Patch Changes

- [#2538](https://github.com/finos/legend-studio/pull/2538) [`8960e7b82`](https://github.com/finos/legend-studio/commit/8960e7b8225da76de452ccf4829d552660132210) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Remove execution context editor for inline service queries

## 28.3.1

## 28.3.0

### Minor Changes

- [#2513](https://github.com/finos/legend-studio/pull/2513) [`c4adb7fdc`](https://github.com/finos/legend-studio/commit/c4adb7fdc7871ec7e3f871bff85b2227dbcae087) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - **BREAKING CHANGES** Group new element dropdown by category

## 28.2.7

### Patch Changes

- [#2524](https://github.com/finos/legend-studio/pull/2524) [`6ca491d29`](https://github.com/finos/legend-studio/commit/6ca491d2953a1aea6c5a8bbab8fbd2b1b66d9d09) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add a button in dev-tools tab to download project grammar with/without dependency projects

## 28.2.6

## 28.2.5

### Patch Changes

- [#2515](https://github.com/finos/legend-studio/pull/2515) [`e1eb01b25`](https://github.com/finos/legend-studio/commit/e1eb01b25026f4a5543ca1a4a83a804af7e07a3c) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where failing to generate function signature as the name of ConcreteFunctionDefinition after saving query as a function

## 28.2.4

### Patch Changes

- [#2497](https://github.com/finos/legend-studio/pull/2497) [`fe3cda274`](https://github.com/finos/legend-studio/commit/fe3cda274192425c45373e96d79351b250bbc769) ([@yash0024](https://github.com/yash0024)) - Added support to fetch valid Database Authentication Flows from the backend, displaying a warning on selecting invalid Database Authentication Flows in Text mode

## 28.2.3

### Patch Changes

- [#2498](https://github.com/finos/legend-studio/pull/2498) [`1021a6ccb`](https://github.com/finos/legend-studio/commit/1021a6ccbea7ef9ef00a54d17d648182a0512ce3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - pass in executable query to the TestDataGeneration API

## 28.2.2

### Patch Changes

- [#2495](https://github.com/finos/legend-studio/pull/2495) [`b98d44d0e`](https://github.com/finos/legend-studio/commit/b98d44d0eb35af2625d328a964b3d39be6beb940) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Pass in executable query to the TestDataGeneration API

## 28.2.1

### Patch Changes

- [#2487](https://github.com/finos/legend-studio/pull/2487) [`246fa969e`](https://github.com/finos/legend-studio/commit/246fa969e5a540d66939f81a557a3cc9a9ab98c6) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - support generating schemas/tables from query without authentication

## 28.2.0

### Minor Changes

- [#2444](https://github.com/finos/legend-studio/pull/2444) [`7f4c5c03d`](https://github.com/finos/legend-studio/commit/7f4c5c03db01e2f5adaa529926c46eb1129825cd) ([@gayathrir11](https://github.com/gayathrir11)) - Remove handling of legacy dependencies

- [#2417](https://github.com/finos/legend-studio/pull/2417) [`e788d13e9`](https://github.com/finos/legend-studio/commit/e788d13e97d4f0e620a70ad4fbac88378df11f30) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Edit supported lambdas (from() lambdas) in function editor via embedded query builder.

## 28.1.4

## 28.1.3

## 28.1.2

## 28.1.1

## 28.1.0

### Minor Changes

- [#2455](https://github.com/finos/legend-studio/pull/2455) [`05fa748a4`](https://github.com/finos/legend-studio/commit/05fa748a49d0a4dc76a441f14c570b05a2927099) ([@jake-kim1](https://github.com/jake-kim1)) - Support generating models from relational database.

## 28.0.5

## 28.0.4

## 28.0.3

## 28.0.2

## 28.0.1

## 28.0.0

### Major Changes

- [#2433](https://github.com/finos/legend-studio/pull/2433) [`ee14b1c3a`](https://github.com/finos/legend-studio/commit/ee14b1c3adae154e8d6e9701a24b9c7d08d029a9) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `getExtraEditorExtensionStateCreators()` and `EditorExtensionStateCreator` to `getExtraEditorExtensionStateBuilders()` and `EditorExtensionStateBuilder` respectively. Renamed `getExtraTestRunnerTabConfigurations()` and `TestRunnerTabConfiguration` to `getExtraTestRunnerViewConfigurations()` and `TestRunnerViewConfiguration` respectively.

## 27.1.11

### Patch Changes

- [#2432](https://github.com/finos/legend-studio/pull/2432) [`e87dea1d2`](https://github.com/finos/legend-studio/commit/e87dea1d2ce3315c58a362420854919d7158057c) ([@gayathrir11](https://github.com/gayathrir11)) - Remove `TEMPORARY__enableNewServiceRegistrationInputCollectorMechanism` from the studio config.

## 27.1.10

## 27.1.9

## 27.1.8

## 27.1.7

## 27.1.6

## 27.1.5

## 27.1.4

### Patch Changes

- [#1704](https://github.com/finos/legend-studio/pull/1704) [`8e25a9357`](https://github.com/finos/legend-studio/commit/8e25a9357aff4ca97978fe56454c7fd060b4df8a) ([@gayathrir11](https://github.com/gayathrir11)) - Fix clearing of compilation errors when we expand the lambda editor ([#1703](https://github.com/finos/legend-studio/issues/1703)).

## 27.1.3

### Patch Changes

- [#2371](https://github.com/finos/legend-studio/pull/2371) [`6a1fad74c`](https://github.com/finos/legend-studio/commit/6a1fad74cae4cfafe93be9c5326fde280f241baf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable switching to/from EMBEDDED and MANAGED project types. Disable platform version configuration and releasing for EMBEDDED project types.

## 27.1.2

### Patch Changes

- [#2365](https://github.com/finos/legend-studio/pull/2365) [`f1dc0d520`](https://github.com/finos/legend-studio/commit/f1dc0d520ae2fc380659221961f319a1524527b3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enhance function editor to run function other than execution results.

- [#2369](https://github.com/finos/legend-studio/pull/2369) [`5540660e8`](https://github.com/finos/legend-studio/commit/5540660e8fbc4e7a3b0fe9370629f83548bb33c1) ([@gs-gunjan](https://github.com/gs-gunjan)) - Implementing trigger to run manual jobs in a workflow

## 27.1.1

### Patch Changes

- [#2323](https://github.com/finos/legend-studio/pull/2323) [`7730ad3ed`](https://github.com/finos/legend-studio/commit/7730ad3ed1fe21f6ae2ef04052ed6f85baada568) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Revamp mapping suites to be driven by query with multiple tests each with its own test data.

## 27.1.0

### Minor Changes

- [#2354](https://github.com/finos/legend-studio/pull/2354) [`7b1d19977`](https://github.com/finos/legend-studio/commit/7b1d19977cc39371413a2fd1af1bbc0528673b9f) ([@akphi](https://github.com/akphi)) - Add temporary support for creating local connection, right now this is a PoC aim to demonstrate the support for `SnowflakeApp`, this can be enabled by setting the config flag `TEMPORARY__enableLocalConnectionBuilder=true`.

## 27.0.0

### Major Changes

- [#2329](https://github.com/finos/legend-studio/pull/2329) [`131a8f06d`](https://github.com/finos/legend-studio/commit/131a8f06d7c1f3a5519f7d98bce46cd241970278) ([@xannem](https://github.com/xannem)) - **BREAKING CHANGE:** Removed `getExtraTestRunnerTabClassifiers` and renamed to `getExtraTestRunnerTabEditorRenderer` to `getExtraTestRunnerTabConfigurations` and put tab name directly in `TestRunnerTabConfiguration`

### Patch Changes

- [#2333](https://github.com/finos/legend-studio/pull/2333) [`f00a00823`](https://github.com/finos/legend-studio/commit/f00a00823753bc54fa945ceb8939ab543d01b0bf) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add support for using the new external format biding service test parameter UI for type Byte

- [#2344](https://github.com/finos/legend-studio/pull/2344) [`09556cbfb`](https://github.com/finos/legend-studio/commit/09556cbfb084404fe81d93257ccb5cfabff07560) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use northWind proc as default relational connection to provide sample data for users.

## 26.1.11

## 26.1.10

### Patch Changes

- [#2327](https://github.com/finos/legend-studio/pull/2327) [`448d4ba4f`](https://github.com/finos/legend-studio/commit/448d4ba4fcb1de3c46dd1c1bf62ecf4d3b92e61c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show generated artifacts triggered by artifact extensions in engine. Include flag to enable this as part of generation flow.

## 26.1.9

### Patch Changes

- [#2319](https://github.com/finos/legend-studio/pull/2319) [`660f96c39`](https://github.com/finos/legend-studio/commit/660f96c392d86344b58676a7217aabd0ef6a7940) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Minor improvements in service test editor for services with one connection and date parameters. Add Import CSV option for relational csv data.

- [#2317](https://github.com/finos/legend-studio/pull/2317) [`ba835606f`](https://github.com/finos/legend-studio/commit/ba835606fd6883651b9f4055f79bff884757b3bf) ([@abhishoya-gs](https://github.com/abhishoya-gs)) - Add field enableQueryTags to SnowflakeDatasourceSpec

## 26.1.8

## 26.1.7

### Patch Changes

- [#2269](https://github.com/finos/legend-studio/pull/2269) [`95d55d317`](https://github.com/finos/legend-studio/commit/95d55d317d8f55f6337ffb7730aba63fc27c8dbb) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where fail to open tree node in the explorer tree for elements from dependencies when seaching using shortcuts(ctr + p)

## 26.1.6

### Patch Changes

- [#2288](https://github.com/finos/legend-studio/pull/2288) [`b70aac127`](https://github.com/finos/legend-studio/commit/b70aac127471cbf250f870e9bdee745f13dc9d67) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Uplift editor for specifying parameter data in service tests ([#2255](https://github.com/finos/legend-studio/issues/2255)).

## 26.1.5

### Patch Changes

- [#2289](https://github.com/finos/legend-studio/pull/2289) [`f8e54ebdb`](https://github.com/finos/legend-studio/commit/f8e54ebdb206b743fd576dea5267ce24a340e0cd) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `showcaseUrl` to documentation config.

- [#2293](https://github.com/finos/legend-studio/pull/2293) [`96220509d`](https://github.com/finos/legend-studio/commit/96220509d1c90a99ac6d4919ab547d5e2c377693) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add documentation link entries to support linking to application info links.

## 26.1.4

## 26.1.3

## 26.1.2

## 26.1.1

### Patch Changes

- [#2268](https://github.com/finos/legend-studio/pull/2268) [`666276d0e`](https://github.com/finos/legend-studio/commit/666276d0e857f61568b6478c5f2b5165fd096ec7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove `TEMPORARY__enableTestDataGenerationNewFlow` to enable new flow (parameterValue) for service test data auto generation.

## 26.1.0

### Minor Changes

- [#2237](https://github.com/finos/legend-studio/pull/2237) [`85c8e5ad3`](https://github.com/finos/legend-studio/commit/85c8e5ad39112e9b87e1c984008b7567061dacae) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support test data generation for services with parameters.

## 26.0.4

## 26.0.3

## 26.0.2

## 26.0.1

## 26.0.0

### Major Changes

- [#2226](https://github.com/finos/legend-studio/pull/2226) [`58f3818ad`](https://github.com/finos/legend-studio/commit/58f3818ada62b957ec569652a7aa84583b70c7c6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `LegendStudioApplicationPlugin.getExtraPureGrammarParserNames()` and `LegendStudioApplicationPlugin.getExtraPureGrammarElementLabelers()`.

### Patch Changes

- [#2227](https://github.com/finos/legend-studio/pull/2227) [`6f047730d`](https://github.com/finos/legend-studio/commit/6f047730d20db8deea796a5a42f38b325344b3a6) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Utilize the `cancelUserExecution` API to cancel query execution both on the server's and client's side.

## 25.0.7

## 25.0.6

## 25.0.5

## 25.0.4

### Patch Changes

- [#2199](https://github.com/finos/legend-studio/pull/2199) [`9c6a8bfe5`](https://github.com/finos/legend-studio/commit/9c6a8bfe53936a56c9813b302c3591e371242e35) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support service registration on branch snapshots published to metadata

## 25.0.3

## 25.0.2

### Patch Changes

- [#2185](https://github.com/finos/legend-studio/pull/2185) [`918152f6b`](https://github.com/finos/legend-studio/commit/918152f6bb2912f4ddc676411920cd384a88df56) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where fail to view SDLC project of master-snapshot

## 25.0.1

## 25.0.0

### Major Changes

- [#2165](https://github.com/finos/legend-studio/pull/2165) [`d932f709e`](https://github.com/finos/legend-studio/commit/d932f709e88eef5f7b2423273908718171894a4a) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Merged `STO_ProjectOverview_LegendStudioApplicationPlugin_Extension` into `LegendStudioApplicationPlugin`

### Minor Changes

- [#2186](https://github.com/finos/legend-studio/pull/2186) [`204cd4fb1`](https://github.com/finos/legend-studio/commit/204cd4fb161982db8b680c64092613857fd18edc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add promote query to function support for embedded query builder.

## 24.2.0

### Minor Changes

- [#2177](https://github.com/finos/legend-studio/pull/2177) [`64532adc5`](https://github.com/finos/legend-studio/commit/64532adc53428ca254fd1f322508a05764f5e982) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add post validation editor to service editor.

### Patch Changes

- [#2058](https://github.com/finos/legend-studio/pull/2058) [`b407f6d66`](https://github.com/finos/legend-studio/commit/b407f6d66aff1a38f3f31df122101ad9d753b3cf) ([@gayathrir11](https://github.com/gayathrir11)) - Make query loader interface consistent for various query workflows

## 24.1.4

## 24.1.3

## 24.1.2

### Patch Changes

- [#2097](https://github.com/finos/legend-studio/pull/2097) [`931cb2882`](https://github.com/finos/legend-studio/commit/931cb2882eaf9ae1a5298a581e70bd05190e3357) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add cherry picking for bulk service registration

- [#2166](https://github.com/finos/legend-studio/pull/2166) [`becbe1d71`](https://github.com/finos/legend-studio/commit/becbe1d716f7473f9485bfc70a63703ea8e13538) ([@janeenyamak1](https://github.com/janeenyamak1)) - Reverting previous Optional Lineage Feature In Service Registration

## 24.1.1

## 24.1.0

### Minor Changes

- [#2149](https://github.com/finos/legend-studio/pull/2149) [`e050727dc`](https://github.com/finos/legend-studio/commit/e050727dc7a2ffb6f1676e780b8b7f72f86038b7) ([@horbe](https://github.com/horbe)) - Add support for `JSON` relational type.

## 24.0.5

## 24.0.4

## 24.0.3

## 24.0.2

## 24.0.1

## 24.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved `CodeDiffView`, `JSONDiffView`, and `getClassPropertyIcon()` to `@finos/legend-lego/graph-editor`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE**: Adapted to use new `LegendApplication` platform injection mechanism; testing utilities have been adjusted accordingly.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved all test utils to a separate export path `@finos/legend-application-studio/test`;

## 23.1.12

## 23.1.11

### Patch Changes

- [#2111](https://github.com/finos/legend-studio/pull/2111) [`3743dcdf3`](https://github.com/finos/legend-studio/commit/3743dcdf3ddabdffb38a2b6056cbbad9f74ffdb0) ([@sprisha](https://github.com/sprisha)) - Revert "adding Optional Service Lineage Feature to Registration (#2100)"

## 23.1.10

## 23.1.9

## 23.1.8

## 23.1.7

### Patch Changes

- [#2059](https://github.com/finos/legend-studio/pull/2059) [`c92fcefee`](https://github.com/finos/legend-studio/commit/c92fcefee837e33c0dabbf185e1f790a422e479f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Default service panel to execution tab.

## 23.1.6

## 23.1.5

### Patch Changes

- [#1993](https://github.com/finos/legend-studio/pull/1993) [`65dffc460`](https://github.com/finos/legend-studio/commit/65dffc460e64fe89045ea766755bfde3bfff5b91) ([@xannem](https://github.com/xannem)) - Enable drag-and-drop only when the handler is grabbed

## 23.1.4

## 23.1.3

### Patch Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - Support relative URLs in application configuration.

## 23.1.2

## 23.1.1

## 23.1.0

### Minor Changes

- [#2032](https://github.com/finos/legend-studio/pull/2032) [`08afbd705`](https://github.com/finos/legend-studio/commit/08afbd705fee75b20ba52bdc62a7e1a32fdb85d2) ([@janeenyamak1](https://github.com/janeenyamak1)) - Enhance servie bulk registration modal

## 23.0.3

### Patch Changes

- [#1992](https://github.com/finos/legend-studio/pull/1992) [`247dd6c1f`](https://github.com/finos/legend-studio/commit/247dd6c1f8c778fe5d5e30e795b1801762979469) ([@jinanisha](https://github.com/jinanisha)) - Add support for Trino connector

## 23.0.2

## 23.0.1

## 23.0.0

### Major Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `*Telemetry` and `*EventService` wrappers around `TelemetryService` and `EventService` respectively to `*TelemetryHelper` and `*EventHelper` respectively.

### Patch Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - Fix a bug where selecting a relational database store when trying to create a new connection crashes the app ([#2015](https://github.com/finos/legend-studio/issues/2015)).

## 22.6.0

### Minor Changes

- [#2010](https://github.com/finos/legend-studio/pull/2010) [`cf33b0229`](https://github.com/finos/legend-studio/commit/cf33b0229922932be2502ad8ea5b9b27b7bc6fe7) ([@janeenyamak1](https://github.com/janeenyamak1)) - Enable Global Bulk Service Registration

## 22.5.0

### Minor Changes

- [#1987](https://github.com/finos/legend-studio/pull/1987) [`28ca8adae`](https://github.com/finos/legend-studio/commit/28ca8adaec6eb5e2cd850d247685489b21a5bfbb) ([@akphi](https://github.com/akphi)) - Add support for generating sample data (i.e. mock data) for classes (can be triggered via explorer context menu).

### Patch Changes

- [#1941](https://github.com/finos/legend-studio/pull/1941) [`cda3e0bcb`](https://github.com/finos/legend-studio/commit/cda3e0bcb94464d52ac88d59ce6c725c9a8b1e27) ([@xannem](https://github.com/xannem)) - Add warning for users changing project's group ID or artifact ID

- [#1874](https://github.com/finos/legend-studio/pull/1874) [`04a31ba2f`](https://github.com/finos/legend-studio/commit/04a31ba2f2790937cc2289b29fc89f4e59e351d2) ([@gayathrir11](https://github.com/gayathrir11)) - Persist user preferences for `wrapText` and `enableStrictMode`.

## 22.4.8

### Patch Changes

- [#1950](https://github.com/finos/legend-studio/pull/1950) [`0958b5eda`](https://github.com/finos/legend-studio/commit/0958b5edaafdbc043365e0391348760ecd4a32dd) ([@xannem](https://github.com/xannem)) - Add tab plugin extension for test runner tab.

## 22.4.7

## 22.4.6

### Patch Changes

- [#1946](https://github.com/finos/legend-studio/pull/1946) [`90230b9d9`](https://github.com/finos/legend-studio/commit/90230b9d9446c94badfc6825d38c0a00bd7c6028) ([@xannem](https://github.com/xannem)) - Add option to edit text of H2 database table in expanded modal.

## 22.4.5

### Patch Changes

- [#1939](https://github.com/finos/legend-studio/pull/1939) [`a6cb0d1c7`](https://github.com/finos/legend-studio/commit/a6cb0d1c7b35ac0b71fd29473d3e84d0bf2161e6) ([@xannem](https://github.com/xannem)) - Increase readability of query builder icon option buttons

## 22.4.4

### Patch Changes

- [#1935](https://github.com/finos/legend-studio/pull/1935) [`03b78099b`](https://github.com/finos/legend-studio/commit/03b78099bfa4abacc4140145735125f81132f7a6) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Use strategic test suite for service code snippets.

## 22.4.3

## 22.4.2

### Patch Changes

- [#1909](https://github.com/finos/legend-studio/pull/1909) [`130d068d0`](https://github.com/finos/legend-studio/commit/130d068d0932dde5786ecf8de6dacf2bffcc6143) ([@xannem](https://github.com/xannem)) - Replace brush icon with trash icon

## 22.4.1

### Patch Changes

- [#1849](https://github.com/finos/legend-studio/pull/1849) [`725d21e90`](https://github.com/finos/legend-studio/commit/725d21e9031dc41935a2a623e93f4b32dc6d913a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where fail to navigate to function element in text mode after clicking on the explorer tree ([#1848](https://github.com/finos/legend-studio/issues/1848)).

- [#1899](https://github.com/finos/legend-studio/pull/1899) [`23f0b763c`](https://github.com/finos/legend-studio/commit/23f0b763c2c1fb3603ac74a4fb40dc66f8c68243) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - fix: toogle text mode shortcut in view/archive mode

## 22.4.0

### Minor Changes

- [#1876](https://github.com/finos/legend-studio/pull/1876) [`27aec4ed0`](https://github.com/finos/legend-studio/commit/27aec4ed06e99701c5b4e080312417af4d2b8899) ([@xannem](https://github.com/xannem)) - Add project dependants tab for project config

### Patch Changes

- [#1882](https://github.com/finos/legend-studio/pull/1882) [`87c71c559`](https://github.com/finos/legend-studio/commit/87c71c5592e4d1cbcc04ef9d915d7ac2f072ad1f) ([@xannem](https://github.com/xannem)) - Minor modal and panel styling edits.

- [#1847](https://github.com/finos/legend-studio/pull/1847) [`6d34797a0`](https://github.com/finos/legend-studio/commit/6d34797a02e86da3c3022e48ca3adb61da1463bd) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where packageableElement in the explorer tree can't be renamed ([#1846](https://github.com/finos/legend-studio/issues/1846)).

## 22.3.8

## 22.3.7

### Patch Changes

- [#1833](https://github.com/finos/legend-studio/pull/1833) [`ef7e8fa6d`](https://github.com/finos/legend-studio/commit/ef7e8fa6d693848ac71a5a2f54db421f9d45fde3) ([@gayathrir11](https://github.com/gayathrir11)) - Add warnings when associations reference system elements. ([#282](https://github.com/finos/legend-studio/issues/282))

## 22.3.6

### Patch Changes

- [#1865](https://github.com/finos/legend-studio/pull/1865) [`1ceda36e8`](https://github.com/finos/legend-studio/commit/1ceda36e80d74c381a7124bf0af99a1c3c04e869) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix rendering of service editor on archive mode.

## 22.3.5

## 22.3.4

## 22.3.3

### Patch Changes

- [#1819](https://github.com/finos/legend-studio/pull/1819) [`675d88bb1`](https://github.com/finos/legend-studio/commit/675d88bb120e8c6015afcfd08f3847b6dfe8c2df) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Group actions in the service execution tab and support opening current service query in `Legend Query`.

## 22.3.2

### Patch Changes

- [#1823](https://github.com/finos/legend-studio/pull/1823) [`798ab319e`](https://github.com/finos/legend-studio/commit/798ab319ea6c1b8819f7f361891bb52475183451) ([@gayathrir11](https://github.com/gayathrir11)) - Modify the label and fix the copy link functionality for dependependency tree elements

## 22.3.1

### Patch Changes

- [#1825](https://github.com/finos/legend-studio/pull/1825) [`1b128c0c7`](https://github.com/finos/legend-studio/commit/1b128c0c768637665b1043cb3e6b797292650e71) ([@gayathrir11](https://github.com/gayathrir11)) - Fix creating default custom runtime for services with nested M2M mapping. ([#1824](https://github.com/finos/legend-studio/issues/1824)).

## 22.3.0

### Minor Changes

- [#1803](https://github.com/finos/legend-studio/pull/1803) [`713a04ce0`](https://github.com/finos/legend-studio/commit/713a04ce07e1d7adb6de4da08f3f8d5d0059445e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable testing and execution via service editor for inline queries.

### Patch Changes

- [#1801](https://github.com/finos/legend-studio/pull/1801) [`6921fd220`](https://github.com/finos/legend-studio/commit/6921fd220c69aee176d6eb8bef524b1864074eba) ([@gayathrir11](https://github.com/gayathrir11)) - Fix global test runner not showing status of test run for services with multi execution.

- [#1809](https://github.com/finos/legend-studio/pull/1809) [`06c85020b`](https://github.com/finos/legend-studio/commit/06c85020bb18d390607540bfd5fa556f34c67d8e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add external format schema generation to element generation dropdowns.

- [#1685](https://github.com/finos/legend-studio/pull/1685) [`50120dbef`](https://github.com/finos/legend-studio/commit/50120dbef670a71010726f44dfb03b8a65b9b5ff) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support a searchable dropdown for adding service owners ([#1683](https://github.com/finos/legend-studio/issues/1683)).

- [#1785](https://github.com/finos/legend-studio/pull/1785) [`4b50e4cb0`](https://github.com/finos/legend-studio/commit/4b50e4cb0f9e39efc8ed17ac966f279c67d65a19) ([@gayathrir11](https://github.com/gayathrir11)) - Show dependency project information in explorer panel.

- [#1808](https://github.com/finos/legend-studio/pull/1808) [`7552ac698`](https://github.com/finos/legend-studio/commit/7552ac698a91c2ab1fca753d19b26ce889f91aff) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support opening query builder by double-clicking the read-only query in the service execution tab.

## 22.2.1

## 22.2.0

### Minor Changes

- [#1693](https://github.com/finos/legend-studio/pull/1693) [`bf2487fbb`](https://github.com/finos/legend-studio/commit/bf2487fbb590bc2c025f746d2393785762b71434) ([@gayathrir11](https://github.com/gayathrir11)) - Remove graph building from text mode ([#966](https://github.com/finos/legend-studio/issues/966)).

### Patch Changes

- [#1789](https://github.com/finos/legend-studio/pull/1789) [`47ced9dd2`](https://github.com/finos/legend-studio/commit/47ced9dd2278dc8e3bbd527b9f77356b4e1a6cd6) ([@gayathrir11](https://github.com/gayathrir11)) - Fix a bug with unable to open file generation tree data after hitting F10

- [#1791](https://github.com/finos/legend-studio/pull/1791) [`70c785e5b`](https://github.com/finos/legend-studio/commit/70c785e5bb2011b6b71d4b70e6291464466933d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add tree view for dependency conflicts in dependency editor.

## 22.1.6

### Patch Changes

- [#1766](https://github.com/finos/legend-studio/pull/1766) [`dc9ed1590`](https://github.com/finos/legend-studio/commit/dc9ed1590cbcdefe23d1c4f166bad9db55d2fbf8) ([@hardikmaheshwari](https://github.com/hardikmaheshwari)) - Fix `NewPackageableConnectionEditor`.

## 22.1.5

### Patch Changes

- [#1775](https://github.com/finos/legend-studio/pull/1775) [`0c8443b7b`](https://github.com/finos/legend-studio/commit/0c8443b7b8eb05a6a3cb1327899e4ca7e7bb5812) ([@xannem](https://github.com/xannem)) - fix: model importer tab behavior

## 22.1.4

### Patch Changes

- [`a68882116`](https://github.com/finos/legend-studio/commit/a68882116104914fb1f0edfe45d818d0b35f350a) ([@gayathrir11](https://github.com/gayathrir11)) - Fix bug when opening dependency element does not open corresponding element tree node in the dependency explorer

## 22.1.3

## 22.1.2

## 22.1.1

## 22.1.0

### Minor Changes

- [#1755](https://github.com/finos/legend-studio/pull/1755) [`58e35aae8`](https://github.com/finos/legend-studio/commit/58e35aae8c126e700407db368efaa6c7975c6d6b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce dependency explorer to lazily explore dependency through tree or flatten view.

## 22.0.0

### Major Changes

- [#1747](https://github.com/finos/legend-studio/pull/1747) [`65cae8687`](https://github.com/finos/legend-studio/commit/65cae8687c5a35371438d372f18a41f4c7df549f) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved `getInlineSnippetSuggestions()`, `PureGrammarTextSuggestion` and `ElementEmbeddedContentSnippetSuggestion` types to `@finos/legend-application`.

### Minor Changes

- [#1570](https://github.com/finos/legend-studio/pull/1570) [`324ef980b`](https://github.com/finos/legend-studio/commit/324ef980be7258f28508f14d46cdccde4c303610) ([@gs-gunjan](https://github.com/gs-gunjan)) - Support service queries with optional runtime and mapping.

### Patch Changes

- [#1736](https://github.com/finos/legend-studio/pull/1736) [`a2ff10b0d`](https://github.com/finos/legend-studio/commit/a2ff10b0d09b9ac84e057208f64673cf4ecf4f5a) ([@gayathrir11](https://github.com/gayathrir11)) - Add default serialization format for service tests.

## 21.0.1

### Patch Changes

- [#1740](https://github.com/finos/legend-studio/pull/1740) [`510f517df`](https://github.com/finos/legend-studio/commit/510f517df4b0979887a8bb2c4b8a122b292e66bf) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - View dependency SDLC project with selected version.

## 21.0.0

### Major Changes

- [#1455](https://github.com/finos/legend-studio/pull/1455) [`b9a3a0ea9`](https://github.com/finos/legend-studio/commit/b9a3a0ea9aa7ba09cd58a3b52f5d3238a53544e5) ([@gs-gunjan](https://github.com/gs-gunjan)) - Extending testing framework for mapping

### Patch Changes

- [#1735](https://github.com/finos/legend-studio/pull/1735) [`44fe24048`](https://github.com/finos/legend-studio/commit/44fe240486b32de01cf17aeb80969f9aaae9a576) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where the `keys` dropdown is not updated correctly when switching tests.

## 20.2.0

### Minor Changes

- [#1711](https://github.com/finos/legend-studio/pull/1711) [`b0c0e5053`](https://github.com/finos/legend-studio/commit/b0c0e50534162f23ac1430c707226ad4d9bddbb5) ([@xannem](https://github.com/xannem)) - Allow re-arranging editor tabs by drag-and-drop and opening last closed editor tab #130 ([#1474](https://github.com/finos/legend-studio/pull/1474)).

## 20.1.2

## 20.1.1

### Patch Changes

- [#1717](https://github.com/finos/legend-studio/pull/1717) [`c641e0781`](https://github.com/finos/legend-studio/commit/c641e0781eb76100ee2ce6cac4b0bd16736ab20e) ([@gayathrir11](https://github.com/gayathrir11)) - Fix with `Studio` not closing editor tabs for deleted elements

- [#1719](https://github.com/finos/legend-studio/pull/1719) [`52c69421f`](https://github.com/finos/legend-studio/commit/52c69421f39e9677da261200ba226bd95a93b8fe) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support env keys selection for each test in multiexec services([#1718](https://github.com/finos/legend-studio/issues/1718)).

## 20.1.0

### Minor Changes

- [#1511](https://github.com/finos/legend-studio/pull/1511) [`9311cd4ba`](https://github.com/finos/legend-studio/commit/9311cd4bab703c65e590f1b1eed6cd89a5387d4d) ([@gayathrir11](https://github.com/gayathrir11)) - Improve user experience when they import gitlab projects in studio

## 20.0.10

## 20.0.9

### Patch Changes

- [#1697](https://github.com/finos/legend-studio/pull/1697) [`44b5ff5ab`](https://github.com/finos/legend-studio/commit/44b5ff5ab1a187176f2dd8991b05241c40429361) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Remove Service's parameter icon and added the prompt below the header.

- [#1679](https://github.com/finos/legend-studio/pull/1679) [`478092e7c`](https://github.com/finos/legend-studio/commit/478092e7c55da1a96380d2c7815958d5310898e8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support contextual documentation for service test and data element editor, and add a doc icon for connection test data.

## 20.0.8

## 20.0.7

### Patch Changes

- [#1658](https://github.com/finos/legend-studio/pull/1658) [`b4bbdb774`](https://github.com/finos/legend-studio/commit/b4bbdb7742d3ae3b7952cecedeee4694840c4345) ([@xannem](https://github.com/xannem)) - fix: toggle text mode shortcut in viewer mode

- [#1676](https://github.com/finos/legend-studio/pull/1676) [`eb12c94ae`](https://github.com/finos/legend-studio/commit/eb12c94ae243c01c9ee86d563caa081349c3a771) ([@gayathrir11](https://github.com/gayathrir11)) - Add project configuration panel shortcut to project explorer action panel.

## 20.0.6

### Patch Changes

- [#1673](https://github.com/finos/legend-studio/pull/1673) [`8f2ad24a`](https://github.com/finos/legend-studio/commit/8f2ad24a458365a55f69b6189de304c9a3107f50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Move building execution lambdas and parameter values to `legend-query-builder`.

- [#1668](https://github.com/finos/legend-studio/pull/1668) [`e63ee326`](https://github.com/finos/legend-studio/commit/e63ee3268aab39cb123b4c16d6e3d43320695b5d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fixed a regression introduced by #1572 where query execution with parameters of type `SimpleFunctionExpression` failed.
  Fixed a regression introduced by #1628 where failed to update mocked value after parameter's multiplicity is changed.

- [#1662](https://github.com/finos/legend-studio/pull/1662) [`8e084dd0`](https://github.com/finos/legend-studio/commit/8e084dd0b98c9fad7c9b6f8591df16ec4081b462) ([@xannem](https://github.com/xannem)) - Add field descriptions and element paths to create model connection modal

- [#1663](https://github.com/finos/legend-studio/pull/1663) [`e50a97ae`](https://github.com/finos/legend-studio/commit/e50a97aea214c4e5153c157c6e6269eec45286f3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add an icon to open service test doc ([#1621](https://github.com/finos/legend-studio/issues/1621)).

## 20.0.5

## 20.0.4

### Patch Changes

- [#1572](https://github.com/finos/legend-studio/pull/1572) [`cb6451c3`](https://github.com/finos/legend-studio/commit/cb6451c33e0e747ced31b631c6f5e3ba0ac6c53a) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Leverage engine to execute queries with parameters ([#1535](https://github.com/finos/legend-studio/issues/1535)).

## 20.0.3

## 20.0.2

## 20.0.1

## 20.0.0

### Major Changes

- [#1540](https://github.com/finos/legend-studio/pull/1540) [`d41811eb`](https://github.com/finos/legend-studio/commit/d41811ebff8177905ad37de45945bb12d8a8926d) ([@xannem](https://github.com/xannem)) - **BREAKING CHANGE:** Removed `ElementEditorState.hasCompilationError()`, we now have the graph compilation error at a single place in `EditorGraphState.error`.

### Minor Changes

- [#1540](https://github.com/finos/legend-studio/pull/1540) [`d41811eb`](https://github.com/finos/legend-studio/commit/d41811ebff8177905ad37de45945bb12d8a8926d) ([@xannem](https://github.com/xannem)) - Show compilation warnings in the auxiliary panel ([#941](https://github.com/finos/legend-studio/issues/941)).

- [#1540](https://github.com/finos/legend-studio/pull/1540) [`d41811eb`](https://github.com/finos/legend-studio/commit/d41811ebff8177905ad37de45945bb12d8a8926d) ([@xannem](https://github.com/xannem)) - Add a new core config option `enableGraphBuilderStrictMode` to enable strict-mode in graph builder ([#941](https://github.com/finos/legend-studio/issues/941)).

### Patch Changes

- [#1573](https://github.com/finos/legend-studio/pull/1573) [`6689b219`](https://github.com/finos/legend-studio/commit/6689b219d04cabd48a5ef59b8b52767737a9bde7) ([@akphi](https://github.com/akphi)) - Service editor: the default lambda created is now the basic lambda `|''` instead of the stubbed empty lambda ([#1588](https://github.com/finos/legend-studio/issues/1588)).

## 19.1.0

### Minor Changes

- [#1339](https://github.com/finos/legend-studio/pull/1339) [`a7b1479b`](https://github.com/finos/legend-studio/commit/a7b1479b615d65af273f3e08aefadf3be24dc1c5) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support function overloading ([#1211](https://github.com/finos/legend-studio/issues/1211)).

## 19.0.0

### Major Changes

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `StudioLambdaEditor` and `StudioCodeEditor` since there is no longer need to have these components as we have generalized our keyboard handling in the parent components. Migrate to `LambaEditor` and `CodeEditor` instead.

### Patch Changes

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - Fix a problem with element renamer where we mistakenly disallow users to rename the package to have the same name as a package from another spaces (system, dependencies, generation, etc.)

- [#1567](https://github.com/finos/legend-studio/pull/1567) [`6ff83758`](https://github.com/finos/legend-studio/commit/6ff8375811246defd3ce811bf4e22e313d16d642) ([@akphi](https://github.com/akphi)) - Fix a regression introduced by #1552 where the `Edit Workspace` button in setup screen does not result in proper navigation.

## 18.1.0

### Minor Changes

- [#1514](https://github.com/finos/legend-studio/pull/1514) [`34c29c4e`](https://github.com/finos/legend-studio/commit/34c29c4e6d0f04d3f57c42528a8cb16d05261434) ([@xannem](https://github.com/xannem)) - Support configuring project platforms [#1505](https://github.com/finos/legend-studio/issues/1505)

## 18.0.2

## 18.0.1

### Patch Changes

- [#1504](https://github.com/finos/legend-studio/pull/1504) [`02703feb`](https://github.com/finos/legend-studio/commit/02703febd5f0f1f44174baf984162a305444c546) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support showing duplicated property mappings for properties of type other than `class` (i.e. `primitive`, `enumeration`, etc.) ([#1461](https://github.com/finos/legend-studio/issues/1461)).

- [#1538](https://github.com/finos/legend-studio/pull/1538) [`34d6f9dd`](https://github.com/finos/legend-studio/commit/34d6f9dd933db20056f2e1b6ec483aafc13eb8aa) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add service parameter multiplicity validation during service registration ([#1539](https://github.com/finos/legend-studio/issues/1539)).

## 18.0.0

### Major Changes

- [#1502](https://github.com/finos/legend-studio/pull/1502) [`81757c5c`](https://github.com/finos/legend-studio/commit/81757c5c3ff514adcc532d118ec58e830938109b) ([@xannem](https://github.com/xannem)) - **BREAKING CHANGE:** Renamed `ConnectionEditor_BooleanEditor` to `PanelFormBooleanEditor`, `PanelTextEditor` to `PanelFormTextEditor`

### Minor Changes

- [#1508](https://github.com/finos/legend-studio/pull/1508) [`10b9bc4e`](https://github.com/finos/legend-studio/commit/10b9bc4e617e1f48dfad7571523394b9103dc7f6) ([@chloeminkyung](https://github.com/chloeminkyung)) - Add `TestBatch` to Testable model and incorporate into GlobalTestRunner.

- [#1506](https://github.com/finos/legend-studio/pull/1506) [`6b299d55`](https://github.com/finos/legend-studio/commit/6b299d55c603521ffdd61d9bd17d6fa58589beb7) ([@akphi](https://github.com/akphi)) - Add a new screen to support productionizing `query` into `service`.

## 17.0.0

### Major Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** No longer export `WorkspaceSetup` component and store-provider.

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Renamed `DSLGenerationSpecification_*` plugin extension to `DSLGeneration_*`

### Minor Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Rework `workspace setup` screen to use `typeahead` instead of loading all available projects, which can be expensive to load. Also remove project selector from workspace creator modal dialog.

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Allow configuring the suggested `group ID` during projection creation via the config field `extensions.core.projectCreationGroupIdSuggestion`.

### Patch Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - Fix a bug where `Measure` element cannot be created from explorer panel dropdown action and context-menu.

## 16.0.2

## 16.0.1

### Patch Changes

- [#1485](https://github.com/finos/legend-studio/pull/1485) [`b2d2281c`](https://github.com/finos/legend-studio/commit/b2d2281c40ef04724951ebac78eae940eddc290c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add viewer for dependency tree and dependency conflict in configuration editor.

## 16.0.0

### Major Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** For `LegendStudioApplicationPlugin`, renamed `getExtraElementProjectExplorerDnDTypeGetters()` to `getExtraDragElementClassifiers()` and `getExtraPureGrammarTextEditorDnDTypes()` to `getExtraPureGrammarTextEditorDragElementTypes()`. For `StoreRelational_LegendStudioApplicationPlugin_Extension`, renamed `getExtraDatasourceSpecificationTypeGetters()` to `getExtraDatasourceSpecificationClassifiers()` and `getExtraAuthenticationStrategyTypeGetters()` to `getExtraAuthenticationStrategyClassifiers()`.

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `getExtraMappingExecutionQueryEditorActionConfigurations()`, `getExtraMappingTestQueryEditorActionConfigurations()`, and `getExtraServiceQueryEditorActionConfigurations()`;

### Minor Changes

- [#1481](https://github.com/finos/legend-studio/pull/1481) [`4fd88c58`](https://github.com/finos/legend-studio/commit/4fd88c58b66dd3033db1f2f45e4cbedd0420b57e) ([@xannem](https://github.com/xannem)) - Add suggestion code snippet for relational database connection post-processor.

## 15.2.0

### Minor Changes

- [#1434](https://github.com/finos/legend-studio/pull/1434) [`138d9989`](https://github.com/finos/legend-studio/commit/138d9989b59ae3e816e19a149f842f24754ec9d9) ([@xannem](https://github.com/xannem)) - Add form editor for post-processor ([#945](https://github.com/finos/legend-studio/issues/945)).

## 15.1.0

### Minor Changes

- [#1464](https://github.com/finos/legend-studio/pull/1464) [`c8208ca6`](https://github.com/finos/legend-studio/commit/c8208ca63e3c4fefb5fc744e58d42c1715a51245) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add use `TEMPORARY__storeModel` option to `FULL_INTERACTIVE` service execution mode.

- [#1454](https://github.com/finos/legend-studio/pull/1454) [`579ab722`](https://github.com/finos/legend-studio/commit/579ab722b80baf8f59725bd42eb97302fd2663cf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `FULL_INTERACTIVE_LIGHT` as a service registration mode.

## 15.0.1

## 15.0.0

### Major Changes

- [#1445](https://github.com/finos/legend-studio/pull/1445) [`a66230e9`](https://github.com/finos/legend-studio/commit/a66230e9ce6e391572e0224cfe48ad4f411baf17) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - **BREAKING CHANGE:** Add `ExtensionModelImportRendererState` to `ModelImporterExtensionConfiguration`

## 14.0.0

### Major Changes

- [#1432](https://github.com/finos/legend-studio/pull/1432) [`10475f94`](https://github.com/finos/legend-studio/commit/10475f94fceddb4c70d370f1ea7a3e02fc67efd2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - **BREAKING CHANGE:** Rename `ModelLoaderExtensionConfiguration` to `ModelImporterExtensionConfiguration`

### Minor Changes

- [#1432](https://github.com/finos/legend-studio/pull/1432) [`10475f94`](https://github.com/finos/legend-studio/commit/10475f94fceddb4c70d370f1ea7a3e02fc67efd2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Leverage external format apis for model importing.

## 13.1.2

### Patch Changes

- [#1238](https://github.com/finos/legend-studio/pull/1238) [`650f85bd`](https://github.com/finos/legend-studio/commit/650f85bd22010b07d95d46648a5d9e2802e2f5c5) ([@jinanisha](https://github.com/jinanisha)) - Add support for middle Tier Authentication Strategy

* [#1425](https://github.com/finos/legend-studio/pull/1425) [`3fc5ab8f`](https://github.com/finos/legend-studio/commit/3fc5ab8f4b28529e096000337691c1cafb98c38f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support creation of self-referenced associations in form mode ([#1398](https://github.com/finos/legend-studio/issues/1398)).

## 13.1.1

## 13.1.0

### Minor Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - Improve project search command to show full element package path; we also allow searching for elements from dependencies and generated elements.

* [#1395](https://github.com/finos/legend-studio/pull/1395) [`4c81ab5a`](https://github.com/finos/legend-studio/commit/4c81ab5aba69220fb5c2a4ac1ea97e05492ea110) ([@xannem](https://github.com/xannem)) - Allow re-arranging sub-elements (class properties, tagged values, etc.) in UML editors ([#303](https://github.com/finos/legend-studio/pull/303)).

## 13.0.3

## 13.0.2

### Patch Changes

- [#1377](https://github.com/finos/legend-studio/pull/1377) [`4c7169e3`](https://github.com/finos/legend-studio/commit/4c7169e348887bf462830cb64812ef4b1792875c) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support execution cancellation for `mapping editor` and `service editor` ([#1376](https://github.com/finos/legend-studio/issues/1376)).

## 13.0.1

### Patch Changes

- [#1343](https://github.com/finos/legend-studio/pull/1343) [`c7d8f47e`](https://github.com/finos/legend-studio/commit/c7d8f47ed439ee782c32fd1a85f72ab9c08ab81d) ([@akphi](https://github.com/akphi)) - Use `Run Query` instead of `Execute` as button labels to be more user-friendly.

## 13.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed package from `@finos/legend-studio` to `@finos/legend-application-studio`
