# @finos/legend-extension-dsl-data-product

## 0.2.23

### Patch Changes

- [#6036](https://github.com/finos/legend-studio/pull/6036) [`ccdbd31`](https://github.com/finos/legend-studio/commit/ccdbd31d097893a7ffb4d8dbce2c9bab598027d8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Data Product Viewer now resolves an access point's compute platforms from its access point group's `targets` when the group declares any, as Lakehouse deploys them, instead of only from the access point's own `targetEnvironment`. A group targeting only Databricks (or another platform the viewer cannot query) now gets the not-supported message in its DataCube, SQL Playground, Legend Query and Power BI tabs, and each of its platforms shows as a chip; a group that targets Snowflake among others keeps those tabs, with the JDBC connection string on Snowflake.

- [#6037](https://github.com/finos/legend-studio/pull/6037) [`d0dd7ee`](https://github.com/finos/legend-studio/commit/d0dd7eedc90868e07e20471f0cc29b01dd9bb158) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create New Subscription in the marketplace data product viewer can now create a Databricks subscription, to a Databricks account and workspace, suggested from the existing Databricks subscriptions. It offers only the target types the access point group is deployed to, and says so when it can create none. A typed Snowflake account is now sent without pressing Enter, and is always the one the field shows. The subscriptions grids name each target type, and show what each subscription delivers to in one Target column (a Snowflake account with its region and network, or a Databricks account and workspace), whose tooltip names each part, in place of the Snowflake Account ID, Region and Network columns. The auto-created subscription of a data access request names its Databricks workspace.

## 0.2.22

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

- [#6019](https://github.com/finos/legend-studio/pull/6019) [`e61ef67`](https://github.com/finos/legend-studio/commit/e61ef67f427f5e2c16a12fe59d44baec8a4bc48b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fix clicking a "Submitted for approvals" access point group button not opening the request viewer for an RMS request.

- [#6032](https://github.com/finos/legend-studio/pull/6032) [`dd643f3`](https://github.com/finos/legend-studio/commit/dd643f3e06cfce411fe4b621f7e60d3c38e7136f) ([@ad-gs](https://github.com/ad-gs)) - Added Manage Computes to the access point group menu in the marketplace data product viewer, to link your computes to the access point group. It shows the environment of each compute.

## 0.2.21

## 0.2.20

## 0.2.19

### Patch Changes

- [#5985](https://github.com/finos/legend-studio/pull/5985) [`11ce034`](https://github.com/finos/legend-studio/commit/11ce034fff5e52e7bd84947c516fb5587ab77f6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The access point definition flow says when the steps after a function Cube doesn't know the columns of aren't checked, and its telemetry names the relation functions a definition calls.

## 0.2.18

### Patch Changes

- [#5988](https://github.com/finos/legend-studio/pull/5988) [`5d1a7d4`](https://github.com/finos/legend-studio/commit/5d1a7d4abb4426955673fab5ebdfe7c662471ebc) ([@yash0024](https://github.com/yash0024)) - The data product viewer now fetches only the user's contracts on the data product being viewed, fetches those contracts in a single call without their members, and fetches approved workforce users for all access point groups in a single call. Refreshing a data access request viewer now reloads it once instead of up to three times.

## 0.2.17

### Patch Changes

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's Definition flow draws SQL, `#SQL{…}#`, as the steps its SQL says, in a container, from the engine's tree of the SQL: a click on one shows the SQL. SQL the engine can't parse stays one step.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's Definition flow draws SQL, `#SQL{…}#`, as one step where it showed only the Pure: a click on the step shows its SQL under the flow, and a note says the steps after it aren't checked.

- [#5974](https://github.com/finos/legend-studio/pull/5974) [`6f733d6`](https://github.com/finos/legend-studio/commit/6f733d66014305f42078260c7aede87d94324f13) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Speed up the `DataProductViewer` tests by resolving only inline styles in `getComputedStyle`.

- [#5974](https://github.com/finos/legend-studio/pull/5974) [`6f733d6`](https://github.com/finos/legend-studio/commit/6f733d66014305f42078260c7aede87d94324f13) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Split the `DataProductViewer` tests into four files, so Jest runs them in parallel and each starts on a fresh page.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow no longer says a materialized view's columns couldn't be loaded. `readCubeDefinition` lists the views a definition reads apart (`materializedViews`), as Cube doesn't type a view yet, and `describeCubeDefinitionMaterializedViews` gives the note for them; a view's tooltip says so too. An access point's Definition panel (Marketplace, and Studio's data product preview) and the ingest definition Overview show that note, and keep "Couldn't load the columns" for a data set whose ingest definition the host doesn't have. The access point flow's telemetry lists the views (`materializedViews`).

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Producer Info shows the data product's owners which ingest data sets are materialized views, and a view's Flow opens its function in a side panel, as Legend Cube's read-only flow or as Pure, with the calls of user-defined functions opened into containers. Each ingest definition is loaded from Depot once, shared with the access points' flows.

## 0.2.16

### Patch Changes

- [#5968](https://github.com/finos/legend-studio/pull/5968) [`26d3a33`](https://github.com/finos/legend-studio/commit/26d3a33688b3a8a24eb6868398ef3f922515f39e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Reverting Sync status usage on entitlements closed dashboard to display sync chips on state column.

## 0.2.15

## 0.2.14

### Patch Changes

- [#5956](https://github.com/finos/legend-studio/pull/5956) [`2db7d6d`](https://github.com/finos/legend-studio/commit/2db7d6d037db2907d2c41e1b86aa3115c84c2e7e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Show the approved users of an access point group to everyone viewing the data product, include its approved system accounts in the list, and tell them apart from human users with a robot avatar and a System tag.

- [#5955](https://github.com/finos/legend-studio/pull/5955) [`c16a0cd`](https://github.com/finos/legend-studio/commit/c16a0cd192e7b1e198a547deffb231460a1ada26) ([@TharunRajeev](https://github.com/TharunRajeev)) - Show whether approved access has actually been applied on the My Closed Requests tab. Each approved contract or completed data request now shows an access status next to its state: `Active` when the sync status is fully synced, `Setting up` while the approved access is still being applied, `Needs attention` when there is no subscription or syncing reported failures, and `Not checked` when the sync status is not available. The sync status is only fetched for approved contracts and completed data requests that are on screen, at most 5 at a time so the contract server is not overloaded, and a request that has not started is dropped when its row scrolls away or the page is left. Opening a contract or data request reuses the sync status that was fetched for its row, and refreshing it in the viewer fetches it again. The State column also uses the readable state labels instead of raw state names, and sorts and filters on the state alone.

  Show the contract errors (missing ingests and unsynced entities) for RMS data requests as well as contracts, on the My Pending Requests, My Closed Requests and My Approvals tabs. A long list of items in the contract errors, such as the unsynced users of a large RMS org node, scrolls within its area instead of stretching it.

## 0.2.13

## 0.2.12

## 0.2.11

### Patch Changes

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's definition flow opens the calls of user-defined functions (PLAN §11.33): the viewer state takes a `loadFunctions` action, beside `loadIngestDefinition`, and Marketplace gives it `createDepotFunctionLoader`, which reads every function of the data product's project and its dependencies from Depot in one request, kept for the page. The functions load before the ingest definitions, as a function's body may read some; a function's Pure shows under the flow; a line says when a function drawn as one box leaves the steps after it unchecked; and the flow's telemetry counts the calls opened and the ones drawn as one box, by why.

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The function loader of an access point's definition flow reads Depot's answer into Depot's `ProjectVersionEntities` and `StoredEntity`, asks for `CORE_PURE_PATH.FUNCTION` and names a dependency with `generateGAVCoordinates`; a function's Pure is printed through the graph manager's `entitiesToPureCode`; the loader's type is Cube's `CubeDefinitionFunctionLoader` (the `DataProductFunctionLoader` alias, never released, is gone).

## 0.2.10

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`d61ffa4`](https://github.com/finos/legend-studio/commit/d61ffa49c3e6ab2ae9605eab2ae0efd486cb70d7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads queries of an ingest data set's batch metadata, `#I{ingest.dataSet|metadata}#`. It draws them read-only, in the data product viewer and in Studio's ingest definition Overview, and opens them in its editor, Edit in Cube included. Their columns are the batch metadata's, as legend-graph types them, and Cube writes the accessor back with its qualifier. Its Ingest tab can add a data set's batch metadata as a source too: **Read: Batch metadata**. Cube refuses a qualifier it can't type yet, e.g. `incoming`, naming it, where it used to read the data set's rows instead. legend-graph exports the batch metadata's relation type as protocol, `V1_getIngestMetadataRelationType`, for a reader with no graph.

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add a Lakehouse data product quality ("AI Readiness") badge to the Data Product viewer header, mirroring the DataSpace viewer's badge: it sits in the upper-right corner next to the Version/environment badges, with the title truncating (ellipsis, full name via tooltip) instead of overlapping it when the AI chat panel is open and resized.

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Share the AI-readiness badge, its tier roadmap and its styles between the data product and data space viewers, take the data product quality level and breakdown types from the quality response model, and count a data product whose columns can't be found as 0% documented, not 100%, so it isn't promoted to Diamond.

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`caa7ca0`](https://github.com/finos/legend-studio/commit/caa7ca0fe8d65650c49c64ad57d4b2ae502cb9d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Definition tab of an ingest definition opens on an Overview, with an Overview | Pure switch. On top, the definition's own section: its name, its doc and the settings every data set follows unless it sets its own (owner, read mode, write mode, data set group, compute), the rest one click away. Below, its materialized views and data sets: a list down the left, each view with its number of steps and each data set with its number of columns, and the picked one on the right. A view shows the classification of its data, its own Edit in Cube and Lineage, then its Flow, drawn read-only by Legend Cube's definition flow, which loads the first time it shows (a view Cube can't draw says why and shows its own Pure), or its Metadata: its key, the data sets it reads, how it is written and stored. A data set shows its Schema, its columns read-only in View SQL's table with their descriptions, then, muted, those its write mode adds, or its Metadata: its key and governance, the views that read it, how it is written, stored and read, a setting it takes from the definition saying so. The names a view reads and the views that read a data set link to each other. While the Overview shows, the header keeps View SQL and Create MatView; Pure is the whole definition's Pure, under the header as it was. A definition without views opens on the Overview too, without loading Cube. Everything the tab shows is read from the definition's specification (`IngestDefinitionEditorState.specification`), rebuilt when its content changes; a definition whose content can't be read shows only its Pure, and says so. Once the documentation registry has entries for them, a help icon beside Overview | Pure opens the Legend Studio guide's page on ingest definitions (`dsl-ingest.concept.element.ingest-definition`), and one in Legend Cube's header, while it builds or edits a materialized view, its section on building a view (`dsl-ingest.concept.element.materialized-view`). The lineage dialog names the view whose lineage it shows. `describeDefinitionFlowRefusal` is exported, for hosts of the flow to say why Cube can't draw a definition.

  legend-graph: `getIngestWriteModeColumns` gives the columns a write mode of an ingest definition's specification adds, in the order the engine returns them (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, then `LAKE_FROM`, `LAKE_THRU`), and `V1_getMilestoningColumnsForWriteMode` gives them in that order too, so an ingest data set's relation type, e.g. in the query builder and Data Cube, lists them in it; `getIngestDatasetWriteMode` gives a data set's write mode, its own else its definition's. `graphManager.getIngestDatasetsReadByRawLambda` gives the ingest data sets a lambda reads, `#I{definition.dataSet}#`, with no engine call. `getRelationColumnTypeLabel` gives a relation column's type with its parameters, e.g. `Varchar(32)`, which the query builder's relation explorer and View SQL's schema now use.

## 0.2.9

### Patch Changes

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`60a8953`](https://github.com/finos/legend-studio/commit/60a89538bf9552a8aee76f7169bd03d304586be5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The definition flow draws an access point definition that takes parameters. A filter on a parameter reads as a filter by expression, and a new column's expression may read one too. The flow shows each parameter as a dashed box above the steps, with its type, wired into the steps that read it. A parameter anywhere else, such as a limit's size or a join's condition, is still refused as `parameters`, now naming the function. `splitCubeLambda` reads parameters only when asked (`readsParameters`), so the editor still refuses a lambda that takes them. A drawn filter by expression now shows its condition, as Cube prints it, where it used to show "Not set", and counts as checked, so the steps after it are checked too. The data product viewer's line for a `parameters` refusal now says where the parameter is, e.g. "it uses a parameter in its limit()".

- [#5893](https://github.com/finos/legend-studio/pull/5893) [`5024886`](https://github.com/finos/legend-studio/commit/50248863819d2168a438e77a826f3b0935a3cf3c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The data product viewer's Pure code boxes (the Pure Query tab's accessor and example, and the access point's definition) are now as tall as their code once long lines wrap, so a wrapped line no longer hides the last line in a narrow panel; the definition still scrolls past 20 lines. `CodeEditor` takes an `onContentHeightChange` callback for that: the height of the editor's content, once laid out and whenever it changes.

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`0603105`](https://github.com/finos/legend-studio/commit/06031056f9fbe1fb0378e337647a857c81d9cc32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's definition opens as Legend Cube's flow, read-only, with a Flow | Pure switch; Copy still copies the Pure. Cube's code loads the first time a definition opens (`import()` in a chunk named `cube-flow`), and reading the definition calls no engine. When Cube can't draw a definition, the panel shows its Pure and says why in one line, with Cube's own words under Details. Every failure stays inside the panel, with the Pure one click away: Cube's code not loading, the canvas failing while drawing, the Pure or the function missing. A host gives the ingest definitions that type the data sets' columns through the viewer state's `loadIngestDefinition` action (`createDepotIngestDefinitionLoader` reads them from Depot, at the data product's version); without them, the data sets show by name, with a line saying their columns couldn't be loaded. Telemetry counts the flows shown, the definitions Cube refuses, by reason, and the flows that fail, by kind. A definition flow's canvas takes React Flow's colours from Cube's theme tokens, as its steps do, so it follows the theme class around it whatever `colorMode` says.

## 0.2.8

## 0.2.7

## 0.2.6

### Patch Changes

- [#5837](https://github.com/finos/legend-studio/pull/5837) [`4d7a17d`](https://github.com/finos/legend-studio/commit/4d7a17d679e82212a707757eecfea6bcfc719084) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The data product viewer's access point tabs: **Grammar** becomes **Pure Query**, which shows the `#P{<data product>.<access point>}#` accessor that queries the access point (a parameterized access point names its parameters in parentheses, with their types in a caption) and an example, for every compute target; **Query** becomes **Legend Query**. The access point's definition moves into **Column Specifications**, behind a quiet "View definition", and is fetched when first opened. Each code block copies with one click, with the outcome in its tooltip, and follows the app's light or dark theme.

  In **Column Specifications**, a column without a description or sample values shows a quiet "—". The data product's owners, and the producer in Studio's preview, read when no column has a description, or there are no sample values, with links to how to add them: the documentation entries `dsl-dataproduct.column-descriptions` and `dsl-dataproduct.sample-values`, when configured. Anyone else without access reads that sample values show once they have it.

- [#5852](https://github.com/finos/legend-studio/pull/5852) [`42b9c93`](https://github.com/finos/legend-studio/commit/42b9c93f0edcf3c4f238574f08b309e0acf36bf3) ([@yash0024](https://github.com/yash0024)) - The data product viewer now fetches the data product's data requests once and shares them across access point groups, and fetches only the data product entity it needs from depot. It also fetches approved users for system account contracts and completed data requests once per data product instead of once per access point group, and no longer fetches the user's access status separately when it is already known from the user's contracts. When the data product is not present on the project version, or the version can't be loaded from depot, the error now says so.

- [#5835](https://github.com/finos/legend-studio/pull/5835) [`5964290`](https://github.com/finos/legend-studio/commit/5964290ae09881468276d635c4bdb887c676bbbd) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The data product viewer shows IDs next to the titles, and one click copies an ID: beside the title, the deployed data product ID and the deployment ID (DID), which move under it when a long title leaves no room; after each access point group and access point title, its ID. An ID that the title already shows is not repeated, and the header shows no IDs without a deployment (as in Studio's preview). A description that only repeats its title (ignoring case and spacing) is no longer shown, for the data product, its access point groups and its access points. Access point groups no longer show the LAKEHOUSE badge: it was the same on every group.

## 0.2.5

## 0.2.4

### Patch Changes

- [#5756](https://github.com/finos/legend-studio/pull/5756) [`bd6317c`](https://github.com/finos/legend-studio/commit/bd6317ceaff851051a1ae19b0fcb0ab5493de8db) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix code editors turning dark in the light theme after the SQL Playground opens: the playground now follows the application theme, and every code editor uses the same light theme, since a Monaco theme applies to every editor on the page.

## 0.2.3

### Patch Changes

- [#5740](https://github.com/finos/legend-studio/pull/5740) [`f884158`](https://github.com/finos/legend-studio/commit/f884158d5137cc4c0b406935f3139210a87f4c86) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Lakehouse Deployment compute documentation.

## 0.2.2

### Patch Changes

- [#5721](https://github.com/finos/legend-studio/pull/5721) [`3bc202a`](https://github.com/finos/legend-studio/commit/3bc202acbe562acedd5ebde8cb572c69e8505442) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Stub `ResizeObserver` in the `DataProductViewer` tests, whose polyfill took most of their time and made them time out on slower machines.

- [#5719](https://github.com/finos/legend-studio/pull/5719) [`7002c11`](https://github.com/finos/legend-studio/commit/7002c11228f2b75ef88edbae013e9af7882d4cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Update dependencies to address security advisories (`swiper`, `fast-xml-parser`, `axios`, `lodash`, `lodash-es`, `dompurify`, `postcss`, `fastify`) and refresh transitive dependencies in the lockfile.

- [#5713](https://github.com/finos/legend-studio/pull/5713) [`2749e96`](https://github.com/finos/legend-studio/commit/2749e96cc404ac00ad05496adedc46fb575d6a31) ([@jackp5150](https://github.com/jackp5150)) - Fix related dataspaces url for studio preview

- [#5714](https://github.com/finos/legend-studio/pull/5714) [`16e9da1`](https://github.com/finos/legend-studio/commit/16e9da1fbce9cb47ed0ea2eb9822ef3bda857529) ([@TharunRajeev](https://github.com/TharunRajeev)) - 1. **Cross-APG status leak** (`DataProductAPGState.ts`,
  `fetchDataRequestAccessFallback`): this fallback fetches every data
  request for the whole data product, but never filtered the list down to
  the current APG before matching on org membership. The first request
  where the user's org happened to match was blindly attributed to
  whichever APG ran the fallback, regardless of which APG the request was
  actually for.

  2. **Duplicate requests not ranked** (same method): once filtered to the
     correct APG, the fallback also stopped at the _first_ org-matched request
     instead of picking the most advanced one among duplicates (e.g. an
     earlier denied request vs. a newer pending one) — unlike the existing,
     correct handling for duplicate _contracts_ elsewhere in the same file.
  3. **Wrong popup on click** (`DataProductAPGState.ts`,
     `handleContractClick`): the click handler opened the contract viewer
     whenever _any_ contract existed for the APG, regardless of whether it was
     stale/denied, instead of checking which source (contract vs.
     request) actually produced the currently-displayed access status.
  4. **Missing per-APG guard on the request dialog**
     (`DataProductAPGAccessRequestControl.tsx`): the request viewer dialog
     read off state shared across all APGs in the list, without the same
     per-APG ownership check the contract viewer already had.
  5. **Backdrop blackout** (`DataAccessRequestViewer.tsx`): the dialog used
     MUI's default opaque backdrop for the pending/in-progress data access
     request popup.

     Fix APG-specific access status resolution, request dialog ownership/routing, and pending request viewer backdrop behavior for data products.

## 0.2.1

### Patch Changes

- [#5706](https://github.com/finos/legend-studio/pull/5706) [`d31659a`](https://github.com/finos/legend-studio/commit/d31659a629ad2cc845cfc2473156390defec51bd) ([@TharunRajeev](https://github.com/TharunRajeev)) - Isolate completed-data-request lookup and scope to APG in approved users fetch

  Error from the new completed-data-request calls no longer discards the
  already-fetched contract-based approved users list, and completed
  requests are now filtered to the current access point group instead of
  the whole data product.

## 0.2.0

### Minor Changes

- [#5680](https://github.com/finos/legend-studio/pull/5680) [`f659470`](https://github.com/finos/legend-studio/commit/f6594709fdfef186855ee0991d7374828ed2ae15) ([@TharunRajeev](https://github.com/TharunRajeev)) - Support subscriptions for approved data requests: list them in the Data Product Subscriptions viewer and allow creating them manually from the approved data requests alongside approved contracts.

### Patch Changes

- [#5699](https://github.com/finos/legend-studio/pull/5699) [`bfdcc73`](https://github.com/finos/legend-studio/commit/bfdcc7303668920929d6884a45f8cb97a2c55a19) ([@bojja-gs](https://github.com/bojja-gs)) - Bump dompurify to 3.4.17 to fix a known vulnerability (sonatype-2026-009251).

- [#5671](https://github.com/finos/legend-studio/pull/5671) [`ab198ca`](https://github.com/finos/legend-studio/commit/ab198cab7f09587165430bbe0d4e505637a7173e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Replace GET /datacontracts/{id}/approvedUsers (one call per contract)
  with POST /datacontracts/approvedUsers, sending all contract ids in
  the request body in a single call.

- [#5691](https://github.com/finos/legend-studio/pull/5691) [`a8532a2`](https://github.com/finos/legend-studio/commit/a8532a256966c6a0420e7d3f206c6ce04be86c1d) ([@jackp5150](https://github.com/jackp5150)) - Updated telemetry logging in datacube for different entry points, consumer types.
  Added additional metadata to existing logs for data products.

## 0.1.6

## 0.1.5

### Patch Changes

- [#5635](https://github.com/finos/legend-studio/pull/5635) [`8e9cc0e`](https://github.com/finos/legend-studio/commit/8e9cc0ece7e55589e82c4ac7719b8bf27d1bf83d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Modified Request Viewer header for Invalidation Requests.

## 0.1.4

### Patch Changes

- [#5612](https://github.com/finos/legend-studio/pull/5612) [`2477706`](https://github.com/finos/legend-studio/commit/247770683d4fcf3a48c9568f8589f0339a4517c7) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add RMS Data requests approved users to Approved users list on Data product viewer page on Marketplace.

- [#5622](https://github.com/finos/legend-studio/pull/5622) [`2f5dfa3`](https://github.com/finos/legend-studio/commit/2f5dfa362cde42cbc52f544d2bb669800b32fdd1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Read the `resourceBuilder` of a data product artifact access point implementation as a list, matching the new artifact schema. Artifacts generated before the change, which have a single resource builder, still load. A single resource builder is read as a one-element list, and a missing or `null` one as an empty list. A resource builder of an unknown type is read as a `V1_UnknownResourceBuilder` that keeps its raw JSON, so new backend types no longer fail the whole artifact. LegendAI now joins the scripts of all `databaseDDL` resource builders of an access point.

## 0.1.3

### Patch Changes

- [#5593](https://github.com/finos/legend-studio/pull/5593) [`627f9a2`](https://github.com/finos/legend-studio/commit/627f9a2e8082582fcf375b335015189844358f5f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix batch lambda relation typing: read the engine's `result` map (not `results`), which made every `lambdaRelationType/batch` call throw, and share one parser between the graph manager and direct engine-client callers.

- [#5601](https://github.com/finos/legend-studio/pull/5601) [`d2ee319`](https://github.com/finos/legend-studio/commit/d2ee31915ede4d32250b8b0fb1147f69858ad509) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Handle data product access point relation type failures: the Studio data product editor no longer sticks a false "returns a Relation type" warning after a failed engine call (it retries, logs the failure, and shows the engine's per access point error), and the data product viewer no longer lets a failed engine lookup hide the artifact's columns or swallow the error.

## 0.1.2

### Patch Changes

- [#5579](https://github.com/finos/legend-studio/pull/5579) [`a28d0df`](https://github.com/finos/legend-studio/commit/a28d0df28d532d6fe22ebc17613824a85930e015) ([@yash0024](https://github.com/yash0024)) - Allow the access request dialog to submit contracts and workflow requests for multiple Access Point Groups at once, and let callers customize the dialog header.

## 0.1.1

### Patch Changes

- [#5553](https://github.com/finos/legend-studio/pull/5553) [`4139dc2`](https://github.com/finos/legend-studio/commit/4139dc24f2c2d539240791cc5a8a3cc4999307ee) ([@yash0024](https://github.com/yash0024)) - Add `resolveEntitlementsDataProductByDID`, which resolves a Data Product from a Lakehouse deployment id supplied by the caller instead of looking one up from the depot artifact generation. Removes the now-unused `resolveEntitlementsDataProductFromSDLC`.

## 0.1.0

### Minor Changes

- [#5551](https://github.com/finos/legend-studio/pull/5551) [`00766a5`](https://github.com/finos/legend-studio/commit/00766a5ef9815b7b43176d259939fde64671b749) ([@bojja-gs](https://github.com/bojja-gs)) - Expand telemetry coverage across the Lakehouse Entitlements flow.

  - New `marketplace.click.entitlements.tab` event when switching between the My Approvals / My Pending Requests / My Closed Requests tabs.
  - New `marketplace.toggle.show-requests-for-others` event when toggling the "Show my requests for others" switch on the pending and closed requests dashboards (includes which dashboard).
  - New `marketplace.action.single-task` event for the single-task approve/deny buttons on the contract task, permit, and workflow data-access-request pages (previously only the bulk approve/deny action on the My Approvals dashboard was tracked).
  - New shared `marketplace.escalate.data-access-request`, `marketplace.invalidate.data-access-request` (close/delete request), `marketplace.refresh.data-access-request`, and `marketplace.copy.data-access-request-field` events on `DataAccessRequestViewer`, covering the Escalate, Close/Invalidate, Refresh, and Copy (task link, eTask link, request ID, missing-ingest item) buttons. These are shared by the Marketplace entitlements dashboards and the Lakehouse Admin contracts dashboard.

### Patch Changes

- [#5542](https://github.com/finos/legend-studio/pull/5542) [`8d8cf1e`](https://github.com/finos/legend-studio/commit/8d8cf1edc623669a797b6d11fab5bb84e3cd2b74) ([@jackp5150](https://github.com/jackp5150)) - Adds a new single collapse class 'CollapseState' to provide apis to wiki sections to toggle collapsing. Added a component to bundle all collapsing functionality into the chevron icon.

  Deduplicate dataspace functions by having DataSpaceViewerState extend BaseViewerState.

## 0.0.117

## 0.0.116

## 0.0.115

## 0.0.114

### Patch Changes

- [#5504](https://github.com/finos/legend-studio/pull/5504) [`18e2d85`](https://github.com/finos/legend-studio/commit/18e2d8516c5c5739250599495cc1ccb22c1aa240) ([@jackp5150](https://github.com/jackp5150)) - Adds a CollapseState to DataSpaceLayoutState which is accessible by each wiki section through the DataSpaceViewerState. This class manages the collapse state for each wiki section of the DataSpaceViewer.

## 0.0.113

### Patch Changes

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Extract the "Request Access" control from `DataProductDataAccess` into a standalone `DataProductAPGAccessRequestControl` so it can be reused outside the data-access panel (the data space viewer now renders it next to a mapping-provider–backed execution context).

  Add `SDLCDataProductResolver` to resolve a legacy SDLC-hosted data product to its Lakehouse deployment, so mapping-provider references from a data space can be opened as a Lakehouse data product from any consumer.

- [#5489](https://github.com/finos/legend-studio/pull/5489) [`0e936bc`](https://github.com/finos/legend-studio/commit/0e936bc972082784597b0eef9af7588dd6fd8b98) ([@TharunRajeev](https://github.com/TharunRajeev)) - Disable Open in Query and Open in Datacube for parameterized access points.

## 0.0.112

## 0.0.111

## 0.0.110

### Patch Changes

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Keep the Legend AI metadata prompt bounded on data products with hundreds of access points, where it previously assembled a prompt the LLM gateway rejected.

  Access point and service relationships are paired through an inverted column index that skips near-universal columns, metadata questions carry only the access points ranked most relevant, and conversation history is capped so prompt size no longer grows with the conversation.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Resolve access point schemas for the Intelligence & Agents tab from the data product element and its artifact instead of opening a product viewer, typing only the access points the artifact does not cover through the engine.

  Access point sample values now fall back to the artifact's relation element, so the data product page shows sample values on columns that previously had none.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Legend Marketplace **Intelligence & Agents** tab: route data product and data space questions through the shared Legend AI pipeline for query generation, execution and analysis, auto-routing to the Legend AI Orchestrator when a SQL attempt dead-ends, and protect the `/agents` route so its OIDC token stays refreshed.

  Adds question-driven value grounding, a join overlap probe, a deterministic access point catalog, Python and Open-in-DataCube actions, and telemetry. The probe runs wherever the shared pipeline runs, so the data product and data space pages pay it too.

## 0.0.109

## 0.0.108

## 0.0.107

### Patch Changes

- [#5449](https://github.com/finos/legend-studio/pull/5449) [`3d09d32`](https://github.com/finos/legend-studio/commit/3d09d3286e482e835ae80e7b12883cb039e3ebd9) ([@jackp5150](https://github.com/jackp5150)) - Added batching for lambdaRelationType in DataProductViewerState

- [#5450](https://github.com/finos/legend-studio/pull/5450) [`91fc2ea`](https://github.com/finos/legend-studio/commit/91fc2ea3b602d53b0327e0e61c83a275932c592d) ([@yash0024](https://github.com/yash0024)) - Make diagrams optional and omit empty featuredElements/diagrams from serialized json

## 0.0.106

### Patch Changes

- [#5443](https://github.com/finos/legend-studio/pull/5443) [`e0a1c79`](https://github.com/finos/legend-studio/commit/e0a1c79ab73453ca40aed3c653717c0a012ee6d5) ([@TharunRajeev](https://github.com/TharunRajeev)) - Improve subscription contract selection by showing completed contracts and adding searchable filtering in the create dialog.

## 0.0.105

### Patch Changes

- [#5432](https://github.com/finos/legend-studio/pull/5432) [`2409086`](https://github.com/finos/legend-studio/commit/24090864a31395eb3941759253c7ff937789adef) ([@TharunRajeev](https://github.com/TharunRajeev)) - Enable "User" and "Permit" as a request-access consumer type for Enterprise Access Point Groups.

## 0.0.104

### Patch Changes

- [#5412](https://github.com/finos/legend-studio/pull/5412) [`21903b4`](https://github.com/finos/legend-studio/commit/21903b4ded183a57a02f620b2d8296d2641fec70) ([@TharunRajeev](https://github.com/TharunRajeev)) - Disabled DataCube, SQL Playground, Legend Query, and Power BI tabs in the Data Product Viewer for access points whose target environment isn't Snowflake (e.g. Databricks, BigQuery, DuckDb), showing a not-supported message instead. The Data Product Viewer's auto-generated Lakehouse runtime only ever synthesizes a Snowflake connection, so non-Snowflake access points would otherwise fail at query time.

- [#5417](https://github.com/finos/legend-studio/pull/5417) [`b7312d7`](https://github.com/finos/legend-studio/commit/b7312d781d6080a7903dca1cd6c006d9385039f5) ([@bojja-gs](https://github.com/bojja-gs)) - Make the Legend AI chat launcher a floating, draggable button so it can be moved clear of transient notifications in the bottom-right corner. The launcher docks to the nearest viewport corner when dropped, re-clamps itself on window resize, distinguishes a drag from a click, and opens the chat on a plain click. Long data product names are now truncated with an ellipsis in the chat header (so the minimize/close actions stay visible) and in the launcher's hover label.

## 0.0.103

### Patch Changes

- [#5398](https://github.com/finos/legend-studio/pull/5398) [`4761612`](https://github.com/finos/legend-studio/commit/47616129f7f70c177d7089ea82aee3dc9cbbd528) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Refactor `DataProductConfig` to group producer-side settings under a new optional `producer: DataProductProducerConfig` field (breaking-shape change on the config JSON — callers must nest `operationalUrl` and `deploymentLegendServiceUrl` under `producer`). Add a required `deploymentViewUrl` on `DataProductProducerConfig` used to deep-link an AppDir deployment id.

  Consolidate producer environment metadata in the Producer Info section into a single info card rendered once above the per-APG groups (via the new exported `DataProductProducerEnvironmentInfo` component), replacing the previous per-row `Producer Environment` / `AppDir ID` columns in the ingestion datasets grid. Resolve AppDir deployment ids to human-readable deployment names via a single `executeLegendUserService` call per data product, and render each AppDir as a link to `${producer.deploymentViewUrl}/${deploymentId}` when configured.

- [#5399](https://github.com/finos/legend-studio/pull/5399) [`fffac27`](https://github.com/finos/legend-studio/commit/fffac2771cc2aae8e27c548e70badc1897033485) ([@jackp5150](https://github.com/jackp5150)) - Refactor missing ingest flow in data product viewer to remove duplicate api calls

- [#5396](https://github.com/finos/legend-studio/pull/5396) [`6016f91`](https://github.com/finos/legend-studio/commit/6016f91da73b5643cfe4919cf620007d3545b43a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `renderOrganizationalScopeConsumer`, a JSX-returning counterpart to `stringifyOrganizationalScope` which prefers a plugin-provided `organizationalScopeTypeDetailsRenderer` (allowing richer content such as a link) and otherwise falls back to the plain-text stringified scope. Use it for the inline consumer display in the Data Access Request Viewer ("Ordered For") and the entitlements data grid consumer cell, so plugin-contributed organizational scope types can render clickable content instead of plain text.

- [#5397](https://github.com/finos/legend-studio/pull/5397) [`fd37444`](https://github.com/finos/legend-studio/commit/fd37444b0ef470dcf738dc31b5bf4ea1c3f65ae6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace per-ingest-environment fan-out for Snowflake account options with a single `GET /subscriptions/targets` call. Adds `V1_DataSubscriptionTargetsResponse` (with `V1_dataSubscriptionTargetsResponseModelSchema` and `V1_deserializeDataSubscriptionTargetsResponse`), exposes `LakehouseContractServerClient.getSubscriptionTargets`, and wires a new `subscriptionTargets` observable on `DataProductDataAccessState` that is lazily populated (once per store instance) when the Create Subscription dialog is opened. Removes the `lakehouseIngestEnvironmentDetails` state and `fetchLakehouseIngestEnvironmentDetails` fan-out from `DataProductDataAccessState`, and drops the URN-based "Suggested Accounts" grouping in the subscription creator in favor of a flat list sourced from the targets API. Also renames the internal helper `V1_deseralizeDataSubscriptionTarget` to `V1_deserializeDataSubscriptionTarget` (now exported).

## 0.0.102

### Patch Changes

- [#5388](https://github.com/finos/legend-studio/pull/5388) [`a7f9492`](https://github.com/finos/legend-studio/commit/a7f9492d1a42d08938c00576e90a956638772cc9) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed marketplace users getting unauthorized errors after their ~5 minute OIDC access token expired. Removed a duplicate silent token renewal in `LegendTokenSync` that raced with the OIDC library's own automatic renewal and could wipe out a valid token, and switched approve/deny, refresh, and request-access action handlers to read the latest token via a ref instead of one captured at render time.

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

- [#5384](https://github.com/finos/legend-studio/pull/5384) [`2a7a2d2`](https://github.com/finos/legend-studio/commit/2a7a2d27b8674084562dbaff47d9e3af5c905657) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Make the `Producer Environment` and `Ingest Definition` columns in the data product Producer Info section deep-link to the external operational-view application when configured:

  - Add an optional `operationalUrl` field to `DataProductConfig` — the base URL of the external operational-view app used to inspect a producer environment (and optionally a producer / ingest definition within it).
  - Add `DataProductDataAccessState.generateOperationalUrlForIngestUrn(producerUrn?, ingestDefinitionUrn?)` which resolves `DataProductConfig.operationalUrl` + `lakehouseIngestEnv.ingestEnvironmentUrn` and returns `undefined` when either is missing (so callers can disable the click) or when `ingestDefinitionUrn` is supplied without a `producerUrn`.
  - Extract the URL builder into a reusable `openOperationUrlLink(operationalUrl, ingestEnvironmentUrn, producerUrn?, ingestDefinitionUrn?)` utility in `DataProductIngestUtils`. The URL shape is `${operationalUrl}/environment/{ingestEnvironmentUrn}[/producer/{producerUrn}[/ingestDefinition/{ingestDefinitionUrn}]]`.
  - Compute the best-guess `ingestDefinitionUrn` per ingestion dataset row (via `buildIngestDefinitionUrnFromDataset`) whenever the ingest env config is available, and use it to make the `Ingest Definition` cell clickable. The internal marketplace operations link remains as a PROD-only fallback.

## 0.0.101

### Patch Changes

- [#5362](https://github.com/finos/legend-studio/pull/5362) [`05a4adb`](https://github.com/finos/legend-studio/commit/05a4adb762548e2803f85ef81537f18f35ca9e19) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fix Marketplace access point group status showing a stale "pending" state when a user has multiple contracts for the same access point group (e.g. a duplicate request submitted by someone else on their behalf). The contract furthest along in the approval process is now always used, so an approved contract is never masked by a pending duplicate.

## 0.0.100

### Patch Changes

- [#5350](https://github.com/finos/legend-studio/pull/5350) [`3f0d50a`](https://github.com/finos/legend-studio/commit/3f0d50aae254a0026ca93ea9b168c4b90f9e72ef) ([@TharunRajeev](https://github.com/TharunRajeev)) - Revamp Owner list view on Data product page.

## 0.0.99

## 0.0.98

## 0.0.97

### Patch Changes

- [#5335](https://github.com/finos/legend-studio/pull/5335) [`b73c430`](https://github.com/finos/legend-studio/commit/b73c4302c600846f3d588c593eaba41b9c215a96) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed Data Contract get time line steps for contracts, Permit requests, Producer flow.

## 0.0.96

### Patch Changes

- [#5327](https://github.com/finos/legend-studio/pull/5327) [`afa2101`](https://github.com/finos/legend-studio/commit/afa21014369fcc765dd6b496180d59c73ab9ee88) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fix entitlements timeline to correctly match tasks for non-AdhocTeam consumers, cascade denial from PM to subsequent steps, fall back to contract state when tasks are absent, and recognize all terminal task statuses as complete.

## 0.0.95

### Patch Changes

- [#5322](https://github.com/finos/legend-studio/pull/5322) [`4f26b84`](https://github.com/finos/legend-studio/commit/4f26b84f698bfbbeaa2e3d6f312cb0da162b144d) ([@kelly-thai](https://github.com/kelly-thai)) - Use Vendor External stereotype to determine internal/external tag display in Marketplace UI, rather than data product type

- [#5318](https://github.com/finos/legend-studio/pull/5318) [`9973d05`](https://github.com/finos/legend-studio/commit/9973d05d7ac130d9323b61fa7701cd77003bc74e) ([@bojja-gs](https://github.com/bojja-gs)) - Add optional `onLogTelemetryEvent` hook on `LegendAIChat` and emit `legend-ai.*` events (assistant opened, question asked, response received, feedback submitted) from the data product and data space viewers. Only non-sensitive metadata is logged — never the raw question text or queried values.

- [#5320](https://github.com/finos/legend-studio/pull/5320) [`4781035`](https://github.com/finos/legend-studio/commit/47810354130f34911088a6c8aae12b071cb6e9fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Restrict the producer-side "Open in Legend Query" action on ingest definitions to data product owners. Non-owners now see the action disabled with an explanatory tooltip, and the Producer Info section shows an informational notice with a `Learn more` link (backed by the new `PRODUCER_QUERYING_ENTITLEMENTS` documentation key) pointing to querying-entitlements documentation.

- [#5311](https://github.com/finos/legend-studio/pull/5311) [`73a9cbb`](https://github.com/finos/legend-studio/commit/73a9cbb8cc6c4ef08db17247437cb36dca16c941) ([@jackp5150](https://github.com/jackp5150)) - Added user option for MAPG contract creation in marketplace

- [#5320](https://github.com/finos/legend-studio/pull/5320) [`4781035`](https://github.com/finos/legend-studio/commit/47810354130f34911088a6c8aae12b071cb6e9fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Refactor `UserRenderer`: `userId` is now required, and the presentation props (`className`, `appendComma`, `disableOnClick`, `onFinishedLoadingCallback`) have been grouped under a new `options` prop of type `UserRendererOptions`. Add a new `hideIfNotFound` option to render nothing when the user cannot be resolved via `getOrFetchUser`.

## 0.0.94

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a `Producer Info` section to the data product viewer that lists ingestion datasets per access point group (APG), with a clickable ingest definition link (for SDLC-deployed data products), producer environment, and a `Query` action that opens the dataset in Legend Query via the new `INGEST_QUERY` route. Show an `Owner` label when the current user is in `dataProductOwners`.

- [#5304](https://github.com/finos/legend-studio/pull/5304) [`94396ff`](https://github.com/finos/legend-studio/commit/94396ff55594add48bce91c17ae16c43bbf961b4) ([@mrudula-gs](https://github.com/mrudula-gs)) - Fix zipkin for AP as REST endpoint with a valid server

## 0.0.93

### Patch Changes

- [#5303](https://github.com/finos/legend-studio/pull/5303) [`ffae4ed`](https://github.com/finos/legend-studio/commit/ffae4ed432fde501ffbfac818cdda80ed5a23b11) ([@TharunRajeev](https://github.com/TharunRajeev)) - Removed WorkflowGuid from task schema

- [#5293](https://github.com/finos/legend-studio/pull/5293) [`1a9b8d4`](https://github.com/finos/legend-studio/commit/1a9b8d45cbe07b09757cda297bc5c65e77917a0a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Org membership check after RMS data access request creation for Request button state update.

- [#5297](https://github.com/finos/legend-studio/pull/5297) [`f07d638`](https://github.com/finos/legend-studio/commit/f07d638e0ecd5db3847bebd597cf37cfaee4af23) ([@TharunRajeev](https://github.com/TharunRajeev)) - Improve Legend Marketplace AI and Legend AI orchestrator with access point querying, better model context enrichment, and deterministic entity resolution.
  Improve AP queries with advanced analytics embedded on results and ML implementations to pick better AP.

- [#5296](https://github.com/finos/legend-studio/pull/5296) [`262684e`](https://github.com/finos/legend-studio/commit/262684e92e611cb1d6910b58ba2b7796b3de9c27) ([@TharunRajeev](https://github.com/TharunRajeev)) - Support RMS entitlements flow when Org Admin is the data owner.

## 0.0.92

### Patch Changes

- [#5280](https://github.com/finos/legend-studio/pull/5280) [`106a8a5`](https://github.com/finos/legend-studio/commit/106a8a5f6f49644543b2bfe1ee13a52d66f4adeb) ([@jackp5150](https://github.com/jackp5150)) - Add missing ingest visibility to data product and contract viewer pages

## 0.0.91

### Patch Changes

- [#5270](https://github.com/finos/legend-studio/pull/5270) [`b5cf8d5`](https://github.com/finos/legend-studio/commit/b5cf8d5f288d6376c228fc930e1341b969303396) ([@bojja-gs](https://github.com/bojja-gs)) - Add column description support for data product access points. Columns now show documentation sourced from the description field or doc tagged values, with proper fallback handling for older Engine responses.

## 0.0.90

### Patch Changes

- [#5272](https://github.com/finos/legend-studio/pull/5272) [`e804887`](https://github.com/finos/legend-studio/commit/e804887b2cf7e107c27b0451a0e7197ce25ffe7a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Disable Create button if values necessary to the data request tab are not present.

## 0.0.89

### Patch Changes

- [#5260](https://github.com/finos/legend-studio/pull/5260) [`b68dc3f`](https://github.com/finos/legend-studio/commit/b68dc3f1b9ab590f4194804b90bbde445386138c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added condition that checks for pending contracts to render the request access button

- [#5256](https://github.com/finos/legend-studio/pull/5256) [`243426a`](https://github.com/finos/legend-studio/commit/243426ac6427a49c84c451737dedee1a98ac07cb) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added warning for Lakehouse not supporting multi region resiliency.

## 0.0.88

### Patch Changes

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Data product viewer: add Legend AI integration panel with resize handle, keyboard accessibility, and AI chat wiring.

- [#5250](https://github.com/finos/legend-studio/pull/5250) [`1c0152a`](https://github.com/finos/legend-studio/commit/1c0152a0aba54bab248b7f53f8aa6115d498ed90) ([@TharunRajeev](https://github.com/TharunRajeev)) - Made Permit and Workflow URL optional.

- [#5244](https://github.com/finos/legend-studio/pull/5244) [`ed80d2d`](https://github.com/finos/legend-studio/commit/ed80d2d10e6f129a5ea295f543b48f4aaebb94f9) ([@TharunRajeev](https://github.com/TharunRajeev)) - Update DataAccessRequestViewer to use initialization state for rendering

- [#5245](https://github.com/finos/legend-studio/pull/5245) [`af6a423`](https://github.com/finos/legend-studio/commit/af6a42375b32906ae6d33e71c79f2b933bc17a3a) ([@mrudula-gs](https://github.com/mrudula-gs)) - Add Service tab to access points showing a cURL command for the REST API endpoint, a copy button, and an Open in Zipkin button for trace viewing.

## 0.0.87

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 0.0.86

### Patch Changes

- [#5220](https://github.com/finos/legend-studio/pull/5220) [`414b610`](https://github.com/finos/legend-studio/commit/414b610f882ecd231e7085f5e61ab539cfdb9590) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

- [#5227](https://github.com/finos/legend-studio/pull/5227) [`eefc7dd`](https://github.com/finos/legend-studio/commit/eefc7dd4a99a7a54b79a79c0977b9eaa7e93bcfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add permit data access request support with live task overlay, marketplace and eTask timeline links, standalone permit page, and escalation handling.
  Added Permit Workflow client.

## 0.0.85

## 0.0.84

### Patch Changes

- [#5204](https://github.com/finos/legend-studio/pull/5204) [`431d6fd`](https://github.com/finos/legend-studio/commit/431d6fdb79b4a759bab3786be4901054fa1a6e5d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

- [#5205](https://github.com/finos/legend-studio/pull/5205) [`d485724`](https://github.com/finos/legend-studio/commit/d485724f64627e9288aa03f08b7fb0f773964cfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add permit data access request support with live task overlay, marketplace and eTask timeline links, standalone permit page, and escalation handling.
  Added Permit Workflow client.

## 0.0.83

### Patch Changes

- [#5196](https://github.com/finos/legend-studio/pull/5196) [`6a1171a`](https://github.com/finos/legend-studio/commit/6a1171a15ffadb4d01073ad2de713fd522069bee) ([@jackp5150](https://github.com/jackp5150)) - Refactored contract viewer error modal to combine all contract errors in one modal.

## 0.0.82

### Patch Changes

- [#5187](https://github.com/finos/legend-studio/pull/5187) [`d44b7cd`](https://github.com/finos/legend-studio/commit/d44b7cd541ce3a48c89a12db794ba3016e55b69c) ([@jackp5150](https://github.com/jackp5150)) - Add warning label to contract viewer when missing ingests

## 0.0.81

## 0.0.80

### Patch Changes

- [#5168](https://github.com/finos/legend-studio/pull/5168) [`c141ad8`](https://github.com/finos/legend-studio/commit/c141ad8b51c815e54a7f4d047b0b5b3c36106c9c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Deployment check while displaying entitlements on a data product.

## 0.0.79

## 0.0.78

## 0.0.77

### Patch Changes

- [#5149](https://github.com/finos/legend-studio/pull/5149) [`1c1342e`](https://github.com/finos/legend-studio/commit/1c1342eb1e13f8d6758e04adfa62b56a6900bf6f) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented Legend Marketplace AI in Data Space and Data Product viewer with Legend AI LLM integration.

## 0.0.76

### Patch Changes

- [#5147](https://github.com/finos/legend-studio/pull/5147) [`9f10362`](https://github.com/finos/legend-studio/commit/9f10362e053e752d639c770ea57d00989f092cc0) ([@kelly-thai](https://github.com/kelly-thai)) - Improve performance by fetching the user's lite contracts only once per data product (shared across all access point groups) instead of once per access point group.

## 0.0.75

### Patch Changes

- [#5143](https://github.com/finos/legend-studio/pull/5143) [`bb78bb6`](https://github.com/finos/legend-studio/commit/bb78bb6017f096b42fc370897499c783991d97f8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix filtering of user lite contracts on the current data product so that contracts are matched on both the access point group name and the data product name (not just the access point group name).

- [#5140](https://github.com/finos/legend-studio/pull/5140) [`af56117`](https://github.com/finos/legend-studio/commit/af5611740c55f5145848b714caa12c26181f8524) ([@yash0024](https://github.com/yash0024)) - Add openSampleQuery in DataProductViewerState

- [#5139](https://github.com/finos/legend-studio/pull/5139) [`8069dcc`](https://github.com/finos/legend-studio/commit/8069dcc7658bc59a4500dde7b6d2daa8b3c4c6da) ([@arpithpotti-gs](https://github.com/arpithpotti-gs)) - Disable Open in SQL Playground, Open in Power BI, and Open in Datacube buttons when user does not have access to the APG.

## 0.0.74

## 0.0.73

### Patch Changes

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

## 0.0.72

### Patch Changes

- [#5105](https://github.com/finos/legend-studio/pull/5105) [`691bff1`](https://github.com/finos/legend-studio/commit/691bff10a07a4a789de2a9fe0a2b822b3b5886e0) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up contract fetch by getting contracts by user then filter by apg, move fetchSubscription to DataProductSubscriptionViewer for lazy loading

## 0.0.71

## 0.0.70

## 0.0.69

### Patch Changes

- [#5054](https://github.com/finos/legend-studio/pull/5054) [`18dd838`](https://github.com/finos/legend-studio/commit/18dd8384ae2b54eb9fc6b357d557e664bbdfbaa5) ([@jackp5150](https://github.com/jackp5150)) - Added a field in the data contract modal/page metadata that distinguishes whether the data product included in the contract is associated with the prod or prod-parallel environments

## 0.0.68

### Patch Changes

- [#5018](https://github.com/finos/legend-studio/pull/5018) [`8201650`](https://github.com/finos/legend-studio/commit/8201650640c2fd435bab930e472639773a7cfe3c) ([@travisstebbins](https://github.com/travisstebbins)) - Improve data product viewer performance

## 0.0.67

### Patch Changes

- [#5004](https://github.com/finos/legend-studio/pull/5004) [`784a284`](https://github.com/finos/legend-studio/commit/784a28460fc29b213105c849693c4d5d1674aa73) ([@travisstebbins](https://github.com/travisstebbins)) - Handle new workflow-based data access requests

## 0.0.66

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

## 0.0.65

### Patch Changes

- [#4993](https://github.com/finos/legend-studio/pull/4993) [`36e5ac1`](https://github.com/finos/legend-studio/commit/36e5ac13d46bb79ac24a36560e59dc4ca8aaf83d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `TEMPORARY_PlaygroundTDSResultGrid` component to SQL playground and refactor SQL execution result handling to use typed result classes (`QueryExecutionResult`, `CsvSqlExecutionResult`) instead of plain CSV objects

## 0.0.64

### Patch Changes

- [#4988](https://github.com/finos/legend-studio/pull/4988) [`a80b65b`](https://github.com/finos/legend-studio/commit/a80b65baade8e73213f597c6247e503484e3bf50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data product query flow support

  - Add `DataProductAnalysis` and `DataProductAnalysisQueryResult` to `legend-graph` for analysing data product model access points
  - Add `DataProductQueryCreator` component and `DataProductQueryCreatorStore` / `DataProductSelectorState` to `legend-application-query` to allow users to create queries directly from a data product's model access points
  - Add `DataProductInfo` panel and `LegendQueryDataProductQueryBuilder` component to `legend-application-query`
  - Update `QueryEditorStore` to support launching the query editor from a data product context
  - Update `DataProductQueryBuilder` and `QueryBuilderResultState` in `legend-query-builder` for data product execution context handling
  - Update `DataProductViewerState` in `legend-extension-dsl-data-product` and `ModelDocumentationViewer` in `legend-lego` with related fixes
  - Update marketplace navigation and product viewer store in `legend-application-marketplace`

## 0.0.63

### Patch Changes

- [#4983](https://github.com/finos/legend-studio/pull/4983) [`f66bdf1`](https://github.com/finos/legend-studio/commit/f66bdf1692f9e9dfab68cd5d60d055c430ef806c) ([@kelly-thai](https://github.com/kelly-thai)) - Remove User flow from MAPG data contract request modal

- [#4977](https://github.com/finos/legend-studio/pull/4977) [`435dfee`](https://github.com/finos/legend-studio/commit/435dfee0498dcda28821fe3d62fdb658a97dcf76) ([@kelly-thai](https://github.com/kelly-thai)) - Add openGovernance implementation to navigate to registration from access point viewer

## 0.0.62

## 0.0.61

## 0.0.60

### Patch Changes

- [#4952](https://github.com/finos/legend-studio/pull/4952) [`78bb6d6`](https://github.com/finos/legend-studio/commit/78bb6d688982f1addb66c9b9c51178f2f296d332) ([@gs-jp1](https://github.com/gs-jp1)) - fix the sql connection string geneated for data products

## 0.0.59

### Patch Changes

- [#4918](https://github.com/finos/legend-studio/pull/4918) [`4b79740`](https://github.com/finos/legend-studio/commit/4b797404f52a596547948d1affef68893a4586cb) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor contract viewer to handle new data access request types

## 0.0.58

### Patch Changes

- [#4933](https://github.com/finos/legend-studio/pull/4933) [`9975b4b`](https://github.com/finos/legend-studio/commit/9975b4bf4c518e540780a597b0dd8d263aac0ec6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Explorer to LegendSQL Playground in Marketplace and Studio.

## 0.0.57

### Patch Changes

- [#4922](https://github.com/finos/legend-studio/pull/4922) [`9d80625`](https://github.com/finos/legend-studio/commit/9d806252956ab54ba07053067af72c5e85fad5db) ([@gs-gunjan](https://github.com/gs-gunjan)) - fixing package error dependencies

## 0.0.56

### Patch Changes

- [#4917](https://github.com/finos/legend-studio/pull/4917) [`efe4c3c`](https://github.com/finos/legend-studio/commit/efe4c3c6f87474b74653467f87a58e2080143bc8) ([@travisstebbins](https://github.com/travisstebbins)) - Fix contract viewer bug

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Update DataProduct SampleQueries UI and add Data Access section

- [#4914](https://github.com/finos/legend-studio/pull/4914) [`d69c41d`](https://github.com/finos/legend-studio/commit/d69c41d25d51730b7e987919e74030806e0a0aac) ([@yash0024](https://github.com/yash0024)) - ModelApg in marletplace for SDLC deployed data products

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Marketplace DataProduct flow for those without deploymentId

## 0.0.55

### Patch Changes

- [#4900](https://github.com/finos/legend-studio/pull/4900) [`82a6050`](https://github.com/finos/legend-studio/commit/82a60502a471a17b94177cefd2dc380d213c7db9) ([@kelly-thai](https://github.com/kelly-thai)) - Add tests for UI display after fetching from registry server client

## 0.0.54

## 0.0.53

### Patch Changes

- [#4868](https://github.com/finos/legend-studio/pull/4868) [`f4d6050`](https://github.com/finos/legend-studio/commit/f4d6050830222ac60eef3191c00fa22dc96ea02a) ([@travisstebbins](https://github.com/travisstebbins)) - Show entitlements sync status in DataProductDataAccess

- [#4879](https://github.com/finos/legend-studio/pull/4879) [`4e25d13`](https://github.com/finos/legend-studio/commit/4e25d13badd23c8b460ad03bb8f59a9aabadc42f) ([@kelly-thai](https://github.com/kelly-thai)) - Add DataProductTelemetryHelper and log Request Access clicks, and SQL, DataCube, PowerBi usages

## 0.0.52

## 0.0.51

## 0.0.50

### Patch Changes

- [#4856](https://github.com/finos/legend-studio/pull/4856) [`1f9a666`](https://github.com/finos/legend-studio/commit/1f9a666208a439073a9201fc220f633efd804d87) ([@travisstebbins](https://github.com/travisstebbins)) - Show Lakehouse env and owners on DataProduct search result cards and DataProduct viewer

## 0.0.49

### Patch Changes

- [#4844](https://github.com/finos/legend-studio/pull/4844) [`f2dddfe`](https://github.com/finos/legend-studio/commit/f2dddfeaab5552378900a5231726fa84e5cb9fd7) ([@kelly-thai](https://github.com/kelly-thai)) - Use RegistryServerClient to add ADS/PDE tags to Access Points

## 0.0.48

## 0.0.47

### Patch Changes

- [#4818](https://github.com/finos/legend-studio/pull/4818) [`d8706e0`](https://github.com/finos/legend-studio/commit/d8706e0c3cbf9c4e95da2b0c22a3c4482c184405) ([@kelly-thai](https://github.com/kelly-thai)) - Update Access Point viewer with Lineage tab

## 0.0.46

## 0.0.45

## 0.0.44

## 0.0.43

### Patch Changes

- [#4784](https://github.com/finos/legend-studio/pull/4784) [`11521ea`](https://github.com/finos/legend-studio/commit/11521eae2d4eb60634dca69f9d039c8690e2a88d) ([@jackp5150](https://github.com/jackp5150)) - Refactor existing functions to use V1_LiteDataContract instead of V1_DataContract

## 0.0.42

### Patch Changes

- [#4773](https://github.com/finos/legend-studio/pull/4773) [`2addf62`](https://github.com/finos/legend-studio/commit/2addf625f4aadafb5ab93b1351fc25c069e4b116) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added button to copy connection string.

- [#4769](https://github.com/finos/legend-studio/pull/4769) [`7775eb5`](https://github.com/finos/legend-studio/commit/7775eb5d1687d5f1ba0b078adc0b03d808c7f11c) ([@jackp5150](https://github.com/jackp5150)) - Collapse all or individual apgs in marketplace

- [#4778](https://github.com/finos/legend-studio/pull/4778) [`8cb8c1c`](https://github.com/finos/legend-studio/commit/8cb8c1c28369163c7fb6b1febbb6856ce98a7fa9) ([@jackp5150](https://github.com/jackp5150)) - Added date created to contract viewer and entitlements page

- [#4781](https://github.com/finos/legend-studio/pull/4781) [`60406ba`](https://github.com/finos/legend-studio/commit/60406ba88e4328422c0d28e7ec15b67ef0158630) ([@travisstebbins](https://github.com/travisstebbins)) - Fix UserRenderer bugs and update isApprovalStatusTerminal to support V1_EnrichedUserApprovalStatus

## 0.0.41

### Patch Changes

- [#4762](https://github.com/finos/legend-studio/pull/4762) [`3e260c2`](https://github.com/finos/legend-studio/commit/3e260c224fd5ef024c01161d7ecd1de6e254345d) ([@jackp5150](https://github.com/jackp5150)) - Fixed link copying, direction on loading, and added APG anchors

- [#4760](https://github.com/finos/legend-studio/pull/4760) [`6e9b475`](https://github.com/finos/legend-studio/commit/6e9b4757832511890705b3885ae37f951ac69cf9) ([@jackp5150](https://github.com/jackp5150)) - Refactored Entitlements contract viewer to separate modal content from page for individual contract rendering

- [#4764](https://github.com/finos/legend-studio/pull/4764) [`f4c4141`](https://github.com/finos/legend-studio/commit/f4c41417235ca750373379ad9dda3d0277737168) ([@jackp5150](https://github.com/jackp5150)) - Determines the furthest contract to show in marketplace

- [#4755](https://github.com/finos/legend-studio/pull/4755) [`8336e04`](https://github.com/finos/legend-studio/commit/8336e0483fc0fb8e67e34aae06757f7b3840c31c) ([@yash0024](https://github.com/yash0024)) - DataProduct viewer - sampleQueries and model documentation

## 0.0.40

### Patch Changes

- [#4741](https://github.com/finos/legend-studio/pull/4741) [`caf4bc6`](https://github.com/finos/legend-studio/commit/caf4bc65a86f9b98cfdadd6973a83124375e0753) ([@travisstebbins](https://github.com/travisstebbins)) - Add ability to invalidate Marketplace lakehouse contract

- [#4751](https://github.com/finos/legend-studio/pull/4751) [`e36cc27`](https://github.com/finos/legend-studio/commit/e36cc279eea927f0891475eb892f250f1d4a6845) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added test for Sql playground Tab.

- [#4758](https://github.com/finos/legend-studio/pull/4758) [`28b6fdb`](https://github.com/finos/legend-studio/commit/28b6fdbf5e708d41e43a3b22187ebf128be0275c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added sql playground on a full screen overlay.

## 0.0.39

### Patch Changes

- [#4738](https://github.com/finos/legend-studio/pull/4738) [`bce6f96`](https://github.com/finos/legend-studio/commit/bce6f963cc57633ada56bb03a07e94fc38b6469d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Adding Sql playground to marketplace and creating a util file for executing sql query, fetching sample values.

- [#4734](https://github.com/finos/legend-studio/pull/4734) [`5838cda`](https://github.com/finos/legend-studio/commit/5838cda2521247fd56a6cb1a0433c4ec0206d943) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: limiting result to 200

- [#4733](https://github.com/finos/legend-studio/pull/4733) [`9582fd7`](https://github.com/finos/legend-studio/commit/9582fd783542095facd1a5eed26b73e6a301120e) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: make sure unique sample values are shown in marketplace

## 0.0.38

## 0.0.37

## 0.0.36

### Patch Changes

- [#4711](https://github.com/finos/legend-studio/pull/4711) [`69b20fe`](https://github.com/finos/legend-studio/commit/69b20feebb4a2a32f85423fe31aa4b32f14f0b5b) ([@jackp5150](https://github.com/jackp5150)) - Show contract id in subscription viewer

## 0.0.35

### Patch Changes

- [#4712](https://github.com/finos/legend-studio/pull/4712) [`8d905ce`](https://github.com/finos/legend-studio/commit/8d905ce72a29c190cb495425957d7c4b40eaa067) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented dark theme and light theme with toggle throughout marketplace app

- [#4713](https://github.com/finos/legend-studio/pull/4713) [`20c88d0`](https://github.com/finos/legend-studio/commit/20c88d010d4192af3ce9234b7b10e496490555d7) ([@kelly-thai](https://github.com/kelly-thai)) - Add labels for 'Copy' and 'Escalate' icons

## 0.0.34

### Patch Changes

- [#4707](https://github.com/finos/legend-studio/pull/4707) [`84e50cb`](https://github.com/finos/legend-studio/commit/84e50cb42fcd513f915ea774de317c1a26e2c362) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Clean up data product access point tabs + add extension mechanism.

## 0.0.33

### Patch Changes

- [#4691](https://github.com/finos/legend-studio/pull/4691) [`590c24d`](https://github.com/finos/legend-studio/commit/590c24d92886138a1a90b144b51d6f09f729e8e1) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: adding support for querying sample data

## 0.0.32

### Patch Changes

- [#4695](https://github.com/finos/legend-studio/pull/4695) [`ec8e75e`](https://github.com/finos/legend-studio/commit/ec8e75ed8d2d23d2412bf25635b57f04a8df82b1) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with handleIsValidChange for producer contracts

## 0.0.31

### Patch Changes

- [#4684](https://github.com/finos/legend-studio/pull/4684) [`8dc3a37`](https://github.com/finos/legend-studio/commit/8dc3a37fb653af43adc425d306f9863f9b50d363) ([@travisstebbins](https://github.com/travisstebbins)) - Fix model documentation state creation

## 0.0.30

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 0.0.29

### Patch Changes

- [#4671](https://github.com/finos/legend-studio/pull/4671) [`0acfaac`](https://github.com/finos/legend-studio/commit/0acfaac4961a2f779ba92002fe9c102e99cbf259) ([@travisstebbins](https://github.com/travisstebbins)) - Fix create producer contract input being prefilled with user ID

- [#4666](https://github.com/finos/legend-studio/pull/4666) [`0bdc8b8`](https://github.com/finos/legend-studio/commit/0bdc8b828069759124dbb3a5ec2db0206f9a7d28) ([@travisstebbins](https://github.com/travisstebbins)) - Improve handling of errors when fetching access point relation type

- [#4675](https://github.com/finos/legend-studio/pull/4675) [`f60b1ae`](https://github.com/finos/legend-studio/commit/f60b1aee9f775bf03a33a44a4c6b6ceb8ec58638) ([@kelly-thai](https://github.com/kelly-thai)) - Update tags CSS

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Added diagram viewer/state logic

- [#4670](https://github.com/finos/legend-studio/pull/4670) [`5681691`](https://github.com/finos/legend-studio/commit/5681691e4eb4457f0c2f577083d833c96ea4dda6) ([@travisstebbins](https://github.com/travisstebbins)) - Improve producer contract rendering

## 0.0.28

### Patch Changes

- [#4654](https://github.com/finos/legend-studio/pull/4654) [`4d4bd54`](https://github.com/finos/legend-studio/commit/4d4bd54333c2d05e5e9e20627083d03e7021fa8c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Removed Python tab

- [#4663](https://github.com/finos/legend-studio/pull/4663) [`41f3d67`](https://github.com/finos/legend-studio/commit/41f3d676e5ae1a0db29c597a0fac041ba79138b2) ([@travisstebbins](https://github.com/travisstebbins)) - Fix handling data access documentation

## 0.0.27

### Patch Changes

- [#4653](https://github.com/finos/legend-studio/pull/4653) [`185e6cb`](https://github.com/finos/legend-studio/commit/185e6cb2e2a4fd111e3b3bbd1c7905e7daf2045f) ([@travisstebbins](https://github.com/travisstebbins)) - Enable producer contract request for enterprise APGs

- [#4646](https://github.com/finos/legend-studio/pull/4646) [`9f77df4`](https://github.com/finos/legend-studio/commit/9f77df4a7e1ddff7446197981dbe3248d3986b70) ([@jackp5150](https://github.com/jackp5150)) - Added ModelDocumentation viewing to ProductWiki

## 0.0.26

### Patch Changes

- [#4638](https://github.com/finos/legend-studio/pull/4638) [`80904a4`](https://github.com/finos/legend-studio/commit/80904a41f08ee55bd1ae802797ad12e342865b4b) ([@kelly-thai](https://github.com/kelly-thai)) - Update operational metadata roundtrip in studio

- [#4637](https://github.com/finos/legend-studio/pull/4637) [`2f99ad0`](https://github.com/finos/legend-studio/commit/2f99ad0660f45e4467f73b899731d0e4f66ee1e7) ([@travisstebbins](https://github.com/travisstebbins)) - Show message when Marketplace subscription is auto-created

## 0.0.25

### Patch Changes

- [#4624](https://github.com/finos/legend-studio/pull/4624) [`8926940`](https://github.com/finos/legend-studio/commit/8926940ce7f86ec907147c57db54315aef4bb738) ([@kelly-thai](https://github.com/kelly-thai)) - Add tags and expertise to data product viewer

## 0.0.24

## 0.0.23

## 0.0.22

### Patch Changes

- [#4608](https://github.com/finos/legend-studio/pull/4608) [`7fda83e`](https://github.com/finos/legend-studio/commit/7fda83e746d4b76681ee40fee4afec94b82f3425) ([@travisstebbins](https://github.com/travisstebbins)) - Fix Marketplace "My Closed Requests" view

## 0.0.21

### Patch Changes

- [#4602](https://github.com/finos/legend-studio/pull/4602) [`8c9e370`](https://github.com/finos/legend-studio/commit/8c9e3702d76fe82a0089b00a81ecac5a78c62c94) ([@travisstebbins](https://github.com/travisstebbins)) - Add contract escalation feature for Marketplace Lakehouse entitlements requests

## 0.0.20

### Patch Changes

- [#4593](https://github.com/finos/legend-studio/pull/4593) [`aaaa81c`](https://github.com/finos/legend-studio/commit/aaaa81c4a5d0ecfcc54f061fa95b9f6f25bef8a5) ([@yash0024](https://github.com/yash0024)) - New column for sampleValues in marketplace

## 0.0.19

## 0.0.18

### Patch Changes

- [#4590](https://github.com/finos/legend-studio/pull/4590) [`6520522`](https://github.com/finos/legend-studio/commit/652052207031fc696a0da4668672ef5bc9b7acaf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `getUserEntitlementEnvs` for entitlements environment and leverage for open in data cube.

- [#4589](https://github.com/finos/legend-studio/pull/4589) [`a4b7ab1`](https://github.com/finos/legend-studio/commit/a4b7ab18f06648bbd202a54a993a0938a69a19c5) ([@travisstebbins](https://github.com/travisstebbins)) - Fix fetching DataProduct subscriptions

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 0.0.17

## 0.0.16

### Patch Changes

- [#4577](https://github.com/finos/legend-studio/pull/4577) [`5c30065`](https://github.com/finos/legend-studio/commit/5c300651e63b569dbb3f569833bf70723a6c2540) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: add telemetry for opening datacube and powerbi from marketplace

## 0.0.15

### Patch Changes

- [#4571](https://github.com/finos/legend-studio/pull/4571) [`7ab2dde`](https://github.com/finos/legend-studio/commit/7ab2dde288b8ca18494e5c819354518e0554ca2c) ([@jackp5150](https://github.com/jackp5150)) - Added terminal request flow to UI

## 0.0.14

## 0.0.13

### Patch Changes

- [#4521](https://github.com/finos/legend-studio/pull/4521) [`289f34f`](https://github.com/finos/legend-studio/commit/289f34f9aad0b36fa3fad3cf832642bdbf4a590f) ([@jackp5150](https://github.com/jackp5150)) - Added table and access sections to terminal UI

- [#4562](https://github.com/finos/legend-studio/pull/4562) [`c6471ce`](https://github.com/finos/legend-studio/commit/c6471ceb4d647d0ded577e610e07f4d428acd440) ([@TharunRajeev](https://github.com/TharunRajeev)) - Datacube navigation for AdHoc Dataproducts from marketplace.

## 0.0.12

### Patch Changes

- [#4551](https://github.com/finos/legend-studio/pull/4551) [`69bc7f2`](https://github.com/finos/legend-studio/commit/69bc7f270080b56414da6525aca51b61a2a83cbf) ([@travisstebbins](https://github.com/travisstebbins)) - Use DataProduct artifact to display access point column names/types

## 0.0.11

## 0.0.10

## 0.0.9

### Patch Changes

- [#4520](https://github.com/finos/legend-studio/pull/4520) [`23ffa90`](https://github.com/finos/legend-studio/commit/23ffa90163194793f5c8e8ce422ac4b07fde7951) ([@TharunRajeev](https://github.com/TharunRajeev)) - Open Data Product Access Point in Data Cube

- [#4525](https://github.com/finos/legend-studio/pull/4525) [`2c5d267`](https://github.com/finos/legend-studio/commit/2c5d267f7bd9ca9d21278c6f51872900f7301f6e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Redirection to Power BI from marketplace.

## 0.0.8

## 0.0.7

### Patch Changes

- [#4488](https://github.com/finos/legend-studio/pull/4488) [`bc14406`](https://github.com/finos/legend-studio/commit/bc144069d63896b9ca6a5fabecaad31df8545e3c) ([@travisstebbins](https://github.com/travisstebbins)) - Add Data Product preview to DataProductEditor

## 0.0.6

## 0.0.5

### Patch Changes

- [#4500](https://github.com/finos/legend-studio/pull/4500) [`fed96f8`](https://github.com/finos/legend-studio/commit/fed96f83fd0cd99f4e90e798667145ec6c867173) ([@travisstebbins](https://github.com/travisstebbins)) - Fix access point table height

## 0.0.4

### Patch Changes

- [#4490](https://github.com/finos/legend-studio/pull/4490) [`4db55db`](https://github.com/finos/legend-studio/commit/4db55db273f7d2f0e670a90093485509955aced2) ([@yash0024](https://github.com/yash0024)) - Add entitlement analytics: creating a contract or subscription

## 0.0.3

### Patch Changes

- [#4487](https://github.com/finos/legend-studio/pull/4487) [`5f218cc`](https://github.com/finos/legend-studio/commit/5f218ccdbb026912e0e2239b7ecfe2824a12b326) ([@jackp5150](https://github.com/jackp5150)) - Added producer requests to data products

- [#4483](https://github.com/finos/legend-studio/pull/4483) [`7200acf`](https://github.com/finos/legend-studio/commit/7200acf72171e053ff3b6438b4b8ed95756ad465) ([@TharunRajeev](https://github.com/TharunRajeev)) - Modified UI for data product screen in marketplace to support new tabs.

## 0.0.2

### Patch Changes

- [#4457](https://github.com/finos/legend-studio/pull/4457) [`4a26d6b`](https://github.com/finos/legend-studio/commit/4a26d6b85a00880801c5bcb089eee632bd8e2aae) ([@travisstebbins](https://github.com/travisstebbins)) - Create legend-extension-dsl-data-product package"
