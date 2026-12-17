# @finos/legend-application-marketplace

## 0.5.32

### Patch Changes

- [#6037](https://github.com/finos/legend-studio/pull/6037) [`d0dd7ee`](https://github.com/finos/legend-studio/commit/d0dd7eedc90868e07e20471f0cc29b01dd9bb158) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create New Subscription in the marketplace data product viewer can now create a Databricks subscription, to a Databricks account and workspace, suggested from the existing Databricks subscriptions. It offers only the target types the access point group is deployed to, and says so when it can create none. A typed Snowflake account is now sent without pressing Enter, and is always the one the field shows. The subscriptions grids name each target type, and show what each subscription delivers to in one Target column (a Snowflake account with its region and network, or a Databricks account and workspace), whose tooltip names each part, in place of the Snowflake Account ID, Region and Network columns. The auto-created subscription of a data access request names its Databricks workspace.

## 0.5.31

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

- [#6026](https://github.com/finos/legend-studio/pull/6026) [`235844d`](https://github.com/finos/legend-studio/commit/235844dc5cd73a443ee31e099a275a307539a13a) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add a search overview page that shows Data Products and Data Spaces side by side for the default home page search. Also fix the loading indicator of a list-view search result covering the page, where a click anywhere opened that result, and log and report a failed Data Spaces or Data Products search to telemetry, with the page it was made from. Rename the Lakehouse Access tab to Data Products, at `/dataProducts/results`; the old `/lakehouseAccess/results` URL redirects there, keeping its query and filters. Spell Data Spaces with a space throughout, as Data Products is.

- [#6031](https://github.com/finos/legend-studio/pull/6031) [`7d7e265`](https://github.com/finos/legend-studio/commit/7d7e265af78542bbcff85d245da365c7a0e7044c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Do not load a data product in a Marketplace of a different environment (e.g. a prod-parallel data product opened from the prod Marketplace). Show a not-found page that points to the Marketplace of the right environment instead.

- [#6022](https://github.com/finos/legend-studio/pull/6022) [`5bc9a6a`](https://github.com/finos/legend-studio/commit/5bc9a6a7ca290bfeba982e215dcdbf4e3f870762) ([@nguyenqchi](https://github.com/nguyenqchi)) - Sort DataSpace and Lakehouse Access search results on the server so the order holds across pages, instead of only within the current page.

- [#6022](https://github.com/finos/legend-studio/pull/6022) [`5bc9a6a`](https://github.com/finos/legend-studio/commit/5bc9a6a7ca290bfeba982e215dcdbf4e3f870762) ([@nguyenqchi](https://github.com/nguyenqchi)) - Show the "Can't find what you're looking for? Show all data products" prompt when a search returns no results, and highlight the products below the hygiene threshold that "show all" adds back.

- [#6029](https://github.com/finos/legend-studio/pull/6029) [`272b43c`](https://github.com/finos/legend-studio/commit/272b43c1d32291c59805e12b47607c0be1506539) ([@deekshith98](https://github.com/deekshith98)) - Marketplace: add a Topics filter to the Data Spaces search results page. Topics are typed in and applied with Enter (comma-separated values accepted), shown as removable chips, and sent to search as a `topics` filter; results match any of the selected topics. Topics carry over when searching for something new, while the other filters still reset; "Clear all" removes them, and the taxonomy counts refresh when they change. The selected topics are kept in the page URL as a comma-separated `topics` param, so a filtered search can be linked to (see `generateLakehouseSearchResultsRoute`).

  DataSpace viewer: show a DataSpace's topics right under its status badges (Verified, In Development, External), above the description. On Marketplace each topic is a link that opens the Data Spaces search for it in a new tab; hosts without a search, such as Studio, show them as plain text.

- [#6032](https://github.com/finos/legend-studio/pull/6032) [`dd643f3`](https://github.com/finos/legend-studio/commit/dd643f3e06cfce411fe4b621f7e60d3c38e7136f) ([@ad-gs](https://github.com/ad-gs)) - Added Manage Computes to the access point group menu in the marketplace data product viewer, to link your computes to the access point group. It shows the environment of each compute.

## 0.5.30

## 0.5.29

### Patch Changes

- [#6014](https://github.com/finos/legend-studio/pull/6014) [`6620117`](https://github.com/finos/legend-studio/commit/6620117cff5b709c885de77958f33bf9c91368fb) ([@TharunRajeev](https://github.com/TharunRajeev)) - Send a configurable `client_name` (`lakehouse.permitWorkflowClientName`) on permit workflow service requests so the query-server proxy validates the Bearer token instead of falling back to a session-cookie client.

## 0.5.28

## 0.5.27

### Patch Changes

- [#6001](https://github.com/finos/legend-studio/pull/6001) [`4da8613`](https://github.com/finos/legend-studio/commit/4da8613ce9116e531d4bdfc4dec6e9f96a4f590f) ([@nguyenqchi](https://github.com/nguyenqchi)) - Refine the Marketplace search results grid view: the DataSpace grid drops the Group ID, Artifact ID and Version columns, renames the name column to "DataSpace Name" and adds a "Studio Project ID" column linking to the Studio project (included in the CSV export); the Data Product grid adds a "Producer Environment" column and drops the Environment and Version columns.

- [#6001](https://github.com/finos/legend-studio/pull/6001) [`4da8613`](https://github.com/finos/legend-studio/commit/4da8613ce9116e531d4bdfc4dec6e9f96a4f590f) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add an AG Grid view (36 products per page) to the Lakehouse Access and DataSpaces search tabs, add the Access filter to the Lakehouse Access tab, and keep each tab's filters and view mode in the page URL so a search can be shared.

- [#6003](https://github.com/finos/legend-studio/pull/6003) [`5a449fb`](https://github.com/finos/legend-studio/commit/5a449fb3a1097abc56e0ba8128ff347dcd7a5898) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep the permit workflow server client on the session cookie when the token client is on, as the permit workflow server does not accept the OIDC token yet.

## 0.5.26

## 0.5.25

### Patch Changes

- [#5988](https://github.com/finos/legend-studio/pull/5988) [`5d1a7d4`](https://github.com/finos/legend-studio/commit/5d1a7d4abb4426955673fab5ebdfe7c662471ebc) ([@yash0024](https://github.com/yash0024)) - The entitlements dashboard now reads contract details from the pending tasks response, looks up data product environments and pending data request details in a single call each, approves or denies contract tasks with one call per batch, and refreshes a contract from a single call for its user statuses. The contract task and data access request pages no longer reload the request a second time when it is refreshed.

## 0.5.24

## 0.5.23

### Patch Changes

- [#5968](https://github.com/finos/legend-studio/pull/5968) [`26d3a33`](https://github.com/finos/legend-studio/commit/26d3a33688b3a8a24eb6868398ef3f922515f39e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Reverting Sync status usage on entitlements closed dashboard to display sync chips on state column.

## 0.5.22

### Patch Changes

- [#5965](https://github.com/finos/legend-studio/pull/5965) [`32b38b7`](https://github.com/finos/legend-studio/commit/32b38b76aa477487f4b723cde27a55b2c4c5f6ec) ([@TharunRajeev](https://github.com/TharunRajeev)) - Support Sync status on Marketplace Dark mode.

## 0.5.21

### Patch Changes

- [#5955](https://github.com/finos/legend-studio/pull/5955) [`c16a0cd`](https://github.com/finos/legend-studio/commit/c16a0cd192e7b1e198a547deffb231460a1ada26) ([@TharunRajeev](https://github.com/TharunRajeev)) - Show whether approved access has actually been applied on the My Closed Requests tab. Each approved contract or completed data request now shows an access status next to its state: `Active` when the sync status is fully synced, `Setting up` while the approved access is still being applied, `Needs attention` when there is no subscription or syncing reported failures, and `Not checked` when the sync status is not available. The sync status is only fetched for approved contracts and completed data requests that are on screen, at most 5 at a time so the contract server is not overloaded, and a request that has not started is dropped when its row scrolls away or the page is left. Opening a contract or data request reuses the sync status that was fetched for its row, and refreshing it in the viewer fetches it again. The State column also uses the readable state labels instead of raw state names, and sorts and filters on the state alone.

  Show the contract errors (missing ingests and unsynced entities) for RMS data requests as well as contracts, on the My Pending Requests, My Closed Requests and My Approvals tabs. A long list of items in the contract errors, such as the unsynced users of a large RMS org node, scrolls within its area instead of stretching it.

## 0.5.20

### Patch Changes

- [#5950](https://github.com/finos/legend-studio/pull/5950) [`b5d5344`](https://github.com/finos/legend-studio/commit/b5d534484c176f39e211e2222fe0b9be4dcb7be3) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `react-router` and `react-router-dom` to `7.18.5`. `generatePath()` now percent-encodes interpolated params (e.g. `:` as `%3A`), so tests that assert on generated paths expect the encoded form.

## 0.5.19

## 0.5.18

### Patch Changes

- [#5920](https://github.com/finos/legend-studio/pull/5920) [`bc4a926`](https://github.com/finos/legend-studio/commit/bc4a926c9d33a34bc808fe83bc435b48999b600e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Keep a closed home page banner closed. Marketplace now remembers in the browser which banners a user closed, so a closed banner no longer comes back after a reload or on the next visit. A plugin that adds banners through `getExtraHomePageBannerConfigs` should keep each banner's `id` the same, and give it a new `id` to show changed content to everyone again.

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's definition flow opens the calls of user-defined functions (PLAN §11.33): the viewer state takes a `loadFunctions` action, beside `loadIngestDefinition`, and Marketplace gives it `createDepotFunctionLoader`, which reads every function of the data product's project and its dependencies from Depot in one request, kept for the page. The functions load before the ingest definitions, as a function's body may read some; a function's Pure shows under the flow; a line says when a function drawn as one box leaves the steps after it unchecked; and the flow's telemetry counts the calls opened and the ones drawn as one box, by why.

## 0.5.17

### Patch Changes

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add a Lakehouse data product quality ("AI Readiness") badge to the Data Product viewer header, mirroring the DataSpace viewer's badge: it sits in the upper-right corner next to the Version/environment badges, with the title truncating (ellipsis, full name via tooltip) instead of overlapping it when the AI chat panel is open and resized.

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

## 0.5.16

### Patch Changes

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`0603105`](https://github.com/finos/legend-studio/commit/06031056f9fbe1fb0378e337647a857c81d9cc32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Hosts of an access point's definition flow: Legend Marketplace loads Legend Cube's stylesheet and gives the viewer the ingest definitions from Depot, at the data product's version (an ad-hoc deployment has none, and its flows draw their data sets by name); Legend Studio's data product preview gives them from its graph, as the workspace holds them. Marketplace's build keeps the flow's libraries (React Flow, dagre) in a `cube-flow-vendor` chunk loaded only with the flow, instead of the `async-vendor` chunk every lazy page loads.

## 0.5.15

### Patch Changes

- [#5873](https://github.com/finos/legend-studio/pull/5873) [`ca138c9`](https://github.com/finos/legend-studio/commit/ca138c983a806e71714ddc65c4e323b567b0967a) ([@eradityash](https://github.com/eradityash)) - Introduces mandatory add-on enhancements across catalog tiles and the subscriptions experience, plus supporting model and config updates.

## 0.5.14

## 0.5.13

### Patch Changes

- [#5848](https://github.com/finos/legend-studio/pull/5848) [`acacb2c`](https://github.com/finos/legend-studio/commit/acacb2c8a2cb09f83249e1f43dc32e16efa0520b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add a Tree tab to the Data APIs page that groups services by URL pattern and remembers only the groups the user toggled.

- [#5837](https://github.com/finos/legend-studio/pull/5837) [`4d7a17d`](https://github.com/finos/legend-studio/commit/4d7a17d679e82212a707757eecfea6bcfc719084) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The data product viewer's access point tabs: **Grammar** becomes **Pure Query**, which shows the `#P{<data product>.<access point>}#` accessor that queries the access point (a parameterized access point names its parameters in parentheses, with their types in a caption) and an example, for every compute target; **Query** becomes **Legend Query**. The access point's definition moves into **Column Specifications**, behind a quiet "View definition", and is fetched when first opened. Each code block copies with one click, with the outcome in its tooltip, and follows the app's light or dark theme.

  In **Column Specifications**, a column without a description or sample values shows a quiet "—". The data product's owners, and the producer in Studio's preview, read when no column has a description, or there are no sample values, with links to how to add them: the documentation entries `dsl-dataproduct.column-descriptions` and `dsl-dataproduct.sample-values`, when configured. Anyone else without access reads that sample values show once they have it.

- [#5852](https://github.com/finos/legend-studio/pull/5852) [`42b9c93`](https://github.com/finos/legend-studio/commit/42b9c93f0edcf3c4f238574f08b309e0acf36bf3) ([@yash0024](https://github.com/yash0024)) - Checking a contract for missing ingest definitions now reuses the contract already loaded on the entitlements dashboard, reuses a single graph manager, and fetches only the data product entity it needs from depot. The contract task page now fetches the contract once, with its members, instead of fetching it again when the contract viewer initializes. The entitlements dashboard now shares the cached pending tasks response with the header badge instead of fetching it a second time. The dashboard also caches data product details across contracts, ignores contract errors that finish loading after the selection has changed, and uses the data product lookup from the data product extension instead of its own copy.

- [#5843](https://github.com/finos/legend-studio/pull/5843) [`e4791e5`](https://github.com/finos/legend-studio/commit/e4791e5e5627a5b40ec0ad5bb6831fdcf66cda74) ([@yash0024](https://github.com/yash0024)) - Add an optional `sdlc` section to the marketplace config, create an SDLC server client from it, and add a data space SDLC service that updates data spaces on a merge request to master on behalf of the user.

- [#5834](https://github.com/finos/legend-studio/pull/5834) [`3900632`](https://github.com/finos/legend-studio/commit/39006327756c8d7e90774a6fcaa5435cbe5390c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Lakehouse Access search results show each data product's ID and deployment ID (DID) on a quiet line under the title (`TRADE_POSITIONS_EOD · DID 30455`), in tiles and list rows. A click (or Enter or Space) copies the value without opening the product; the tooltip says "Copied". An untitled product, whose title already is its ID, shows only its DID, and its title wraps after underscores. When the query is a result's data product ID (ignoring case) or its DID, that value is highlighted, the tile is outlined (the list row gets a bar on its left), and an "Exact ID match" or "Exact DID match" badge shows. An all-digit query offers "Filter on DID <n>", which adds that DID to the Deployment ID filter (never on its own). The DataSpaces tab is unchanged. With two tiles per row, a tile's chips now wrap instead of clipping the last one. New telemetry events: `marketplace.copy.data-product.id` (which ID was copied, from which page, with the same description of the data product as a card click; a failed copy is logged with its error) and `marketplace.click.filter-on.deployment-id`.

## 0.5.12

### Patch Changes

- [#5812](https://github.com/finos/legend-studio/pull/5812) [`3519a9c`](https://github.com/finos/legend-studio/commit/3519a9c58c01c587f4ad546c354f959bec04f5b3) ([@yash0024](https://github.com/yash0024)) - Bulk approving or denying pending tasks now sends requests in batches of size 50 with a single progress indicator instead of firing every request at once with a notification per task.

## 0.5.11

## 0.5.10

### Patch Changes

- [#5738](https://github.com/finos/legend-studio/pull/5738) [`da098b9`](https://github.com/finos/legend-studio/commit/da098b94aa6bdc5508e77e530394fa1ca706cb59) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `isFunction` to `@finos/legend-shared`, next to `isString` and the other type guards, and use it instead of `typeof … === 'function'` where a value may be a function.

## 0.5.9

### Patch Changes

- [#5719](https://github.com/finos/legend-studio/pull/5719) [`7002c11`](https://github.com/finos/legend-studio/commit/7002c11228f2b75ef88edbae013e9af7882d4cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Update dependencies to address security advisories (`swiper`, `fast-xml-parser`, `axios`, `lodash`, `lodash-es`, `dompurify`, `postcss`, `fastify`) and refresh transitive dependencies in the lockfile.

## 0.5.8

## 0.5.7

### Patch Changes

- [#5699](https://github.com/finos/legend-studio/pull/5699) [`bfdcc73`](https://github.com/finos/legend-studio/commit/bfdcc7303668920929d6884a45f8cb97a2c55a19) ([@bojja-gs](https://github.com/bojja-gs)) - Bump dompurify to 3.4.17 to fix a known vulnerability (sonatype-2026-009251).

- [#5691](https://github.com/finos/legend-studio/pull/5691) [`a8532a2`](https://github.com/finos/legend-studio/commit/a8532a256966c6a0420e7d3f206c6ce04be86c1d) ([@jackp5150](https://github.com/jackp5150)) - Updated telemetry logging in datacube for different entry points, consumer types.
  Added additional metadata to existing logs for data products.

## 0.5.6

### Patch Changes

- [#5651](https://github.com/finos/legend-studio/pull/5651) [`c3618c1`](https://github.com/finos/legend-studio/commit/c3618c1c0adb70d18d262d51b2a09e5dd887116b) ([@jackp5150](https://github.com/jackp5150)) - Adds logic to redirect users in marketplace to the correct url for user-defined related dataspaces from a studio model.

- [#5647](https://github.com/finos/legend-studio/pull/5647) [`fef7cd5`](https://github.com/finos/legend-studio/commit/fef7cd5578c679550dc7c70665c6e490d8861edc) ([@eradityash](https://github.com/eradityash)) - refactor: search recommended add-ons client-side instead of calling the search API

## 0.5.5

### Patch Changes

- [#5636](https://github.com/finos/legend-studio/pull/5636) [`104a011`](https://github.com/finos/legend-studio/commit/104a0112d46a315420c91900c893da00cc7455cb) ([@deekshith98](https://github.com/deekshith98)) - Marketplace: home page and DataSpaces tab search/autosuggest now query DataSpaces only, drop the stale Lakehouse Access "NEW" badge, and refresh both tabs' intro banners to reflect the split. The DataSpaces tab's banner now links directly to the Lakehouse Access tab, its result count reads "DataSpaces", and "Dataspaces" capitalization is unified to "DataSpaces" throughout. The legacy dataspace URL moves from `/dataProduct/legacy` to `/dataspace`, with the old path redirecting so existing links keep working — including Legend Query's "Open Data Space" button, which now points directly at the new `/dataspace` URL.

## 0.5.4

### Patch Changes

- [#5622](https://github.com/finos/legend-studio/pull/5622) [`2f5dfa3`](https://github.com/finos/legend-studio/commit/2f5dfa362cde42cbc52f544d2bb669800b32fdd1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Read the `resourceBuilder` of a data product artifact access point implementation as a list, matching the new artifact schema. Artifacts generated before the change, which have a single resource builder, still load. A single resource builder is read as a one-element list, and a missing or `null` one as an empty list. A resource builder of an unknown type is read as a `V1_UnknownResourceBuilder` that keeps its raw JSON, so new backend types no longer fail the whole artifact. LegendAI now joins the scripts of all `databaseDDL` resource builders of an access point.

## 0.5.3

## 0.5.2

### Patch Changes

- [#5579](https://github.com/finos/legend-studio/pull/5579) [`a28d0df`](https://github.com/finos/legend-studio/commit/a28d0df28d532d6fe22ebc17613824a85930e015) ([@yash0024](https://github.com/yash0024)) - Enable the new DataSpace Data Product Access section in the Marketplace product viewer, including light-mode styling for the section and its controls.

## 0.5.1

### Patch Changes

- [#5558](https://github.com/finos/legend-studio/pull/5558) [`9225ffc`](https://github.com/finos/legend-studio/commit/9225ffcd2ff8bc5f7cdb7fcf2030a966bc9de24c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add a quick-search box and per-column text filters (Consumer Type, Target User, Requester, Target Data Product, Target Access Point Group, Business Justification) to the Lakehouse entitlements "My Approvals" dashboard, so Privilege Managers and Data Owners can narrow a large pending-tasks queue down to specific requests instead of paging through everything.

  The "select all" header checkbox now only selects the rows currently passing a grid's active filters, not the full underlying task list, so filtering down to specific requests can never silently bulk-approve or bulk-deny hidden ones.

- [#5556](https://github.com/finos/legend-studio/pull/5556) [`903885c`](https://github.com/finos/legend-studio/commit/903885cf9eecc765ac57e447e66c508f6ede39d8) ([@eradityash](https://github.com/eradityash)) - - Subscriptions page KPI bar update and user search modifications

  - Advanced Order Search Enhancements

- [#5553](https://github.com/finos/legend-studio/pull/5553) [`4139dc2`](https://github.com/finos/legend-studio/commit/4139dc24f2c2d539240791cc5a8a3cc4999307ee) ([@yash0024](https://github.com/yash0024)) - Add light and dark theme styling for the Data Space viewer's new Data Product access panels and mapping-provider redirect message.

## 0.5.0

### Minor Changes

- [#5551](https://github.com/finos/legend-studio/pull/5551) [`00766a5`](https://github.com/finos/legend-studio/commit/00766a5ef9815b7b43176d259939fde64671b749) ([@bojja-gs](https://github.com/bojja-gs)) - Expand telemetry coverage across the Lakehouse Entitlements flow.

  - New `marketplace.click.entitlements.tab` event when switching between the My Approvals / My Pending Requests / My Closed Requests tabs.
  - New `marketplace.toggle.show-requests-for-others` event when toggling the "Show my requests for others" switch on the pending and closed requests dashboards (includes which dashboard).
  - New `marketplace.action.single-task` event for the single-task approve/deny buttons on the contract task, permit, and workflow data-access-request pages (previously only the bulk approve/deny action on the My Approvals dashboard was tracked).
  - New shared `marketplace.escalate.data-access-request`, `marketplace.invalidate.data-access-request` (close/delete request), `marketplace.refresh.data-access-request`, and `marketplace.copy.data-access-request-field` events on `DataAccessRequestViewer`, covering the Escalate, Close/Invalidate, Refresh, and Copy (task link, eTask link, request ID, missing-ingest item) buttons. These are shared by the Marketplace entitlements dashboards and the Lakehouse Admin contracts dashboard.

### Patch Changes

- [#5541](https://github.com/finos/legend-studio/pull/5541) [`c1442dc`](https://github.com/finos/legend-studio/commit/c1442dcacbc3f15c2aeac1563097a929fd810aa3) ([@jackp5150](https://github.com/jackp5150)) - When there is one execution context, the dropdown text defaults to Run Query. When there are multiple, the dropdown is still present.
  The play button now keys to launch Legend Query under the chosen execution context.
  The View Project dropdown directs to the SDLC Legend Studio project.

- [#5546](https://github.com/finos/legend-studio/pull/5546) [`5c7dd26`](https://github.com/finos/legend-studio/commit/5c7dd26cdd2093a857262f999eb97e7621c15758) ([@bojja-gs](https://github.com/bojja-gs)) - Allow the engine client to name the server-side authentication mechanism, through an optional `clientName` on its config that is sent as the `client_name` parameter on the two requests that read a user's own details: the current user lookup and the terminal lookup. Compilation, execution and every other engine request are unchanged, and the name is omitted when nothing is configured. The marketplace reads it from `engine.clientName` and resolves the signed-in user through its shared engine client rather than the standalone `getCurrentUserIDFromEngineServer` helper, so the name reaches that lookup; the lookup consequently authenticates the same way as the rest of the marketplace's engine traffic instead of always falling back to the session cookie. Studio and Query keep the standalone helper. Without a named mechanism the server applies its own default, which is not available to every user.

- [#5542](https://github.com/finos/legend-studio/pull/5542) [`8d8cf1e`](https://github.com/finos/legend-studio/commit/8d8cf1edc623669a797b6d11fab5bb84e3cd2b74) ([@jackp5150](https://github.com/jackp5150)) - Adds a new single collapse class 'CollapseState' to provide apis to wiki sections to toggle collapsing. Added a component to bundle all collapsing functionality into the chevron icon.

  Deduplicate dataspace functions by having DataSpaceViewerState extend BaseViewerState.

## 0.4.7

### Patch Changes

- [#5531](https://github.com/finos/legend-studio/pull/5531) [`36ce0a5`](https://github.com/finos/legend-studio/commit/36ce0a505791b5a244d17dafa53dadd034d12114) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add an "AI Readiness Badge" documentation-quality indicator (Bronze/Silver/Gold/Platinum/Diamond) to the legacy dataspace viewer header, with Platinum/Diamond tiers also showing an AI-Ready stamp. Quality is scored server-side via the vendor-data-marketplace `doc-quality/dataspace` endpoint.

- [#5534](https://github.com/finos/legend-studio/pull/5534) [`b027ff7`](https://github.com/finos/legend-studio/commit/b027ff701a8dbc8a4b897c55ca86e88c394759a1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add an optional `useCookieAuthOnly` flag to `V1_EngineServerClientConfig` (exposed via each application's `engine.useCookieAuthOnly` config field). Some Engine deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the Engine client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

- [#5535](https://github.com/finos/legend-studio/pull/5535) [`828d071`](https://github.com/finos/legend-studio/commit/828d071147922a7d97a9c70c2580c77765203b96) ([@eradityash](https://github.com/eradityash)) - Marketplace Subscriptions - Grouped Grid and UX Enhancements

  - Subscriptions KPI bar
  - Search and filter usability
  - Grouped grid and totals
  - Cancellation workflow improvements
  - Styling updates

- [#5528](https://github.com/finos/legend-studio/pull/5528) [`b8090ab`](https://github.com/finos/legend-studio/commit/b8090ab14010368edfa5bac83b8e4466df0e7006) ([@bojja-gs](https://github.com/bojja-gs)) - Fix the MCP server detail page's tool section, which overflowed its card and was unreadable in light mode:

  - Registry tool names are long unbroken identifiers and the MUI accordion summary row neither shrinks nor wraps, so the tool list spilled outside the page grid on laptop widths. The summary content now wraps, the tool name breaks, and the service pattern pill wraps with it.
  - Tool documentation is rendered by `MarkdownTextViewer`, whose global `.markdown-content` styles resolve against the legend-art semantic tokens whose defaults are the dark palette — leaving near-white body text on the light page. It is re-bound to the marketplace theme tokens so both themes read correctly.
  - The version chip is dropped from both the detail header and the MCP catalog card, and every viewer pill now routes through one palette hook, since the dark theme repaints `.MuiChip-root` globally at a specificity that discarded the viewer's own colours.

## 0.4.6

### Patch Changes

- [#5517](https://github.com/finos/legend-studio/pull/5517) [`168dc68`](https://github.com/finos/legend-studio/commit/168dc681897eaf3d42682ddf8f37b28e38c8cca3) ([@eradityash](https://github.com/eradityash)) - Terminals and Add-Ons:

  - Add advanced search for Terminals and Add-Ons orders.
  - Fix Select button visibility in the terminal association modal
  - Replace the "See All>" links on the Terminals & Add-Ons page with a "View more" pill button
  - Fix the "Search within results" field on the Your Orders advanced search bar rendering with a search icon and floating label that were not readable/looked broken in dark mode

- [#5517](https://github.com/finos/legend-studio/pull/5517) [`168dc68`](https://github.com/finos/legend-studio/commit/168dc681897eaf3d42682ddf8f37b28e38c8cca3) ([@eradityash](https://github.com/eradityash)) - Add EngHub URL support and event logging in Marketplace toolbar

## 0.4.5

### Patch Changes

- [#5512](https://github.com/finos/legend-studio/pull/5512) [`74eeaa6`](https://github.com/finos/legend-studio/commit/74eeaa6964ce9a2a950923ab913ecac5e1b40628) ([@bojja-gs](https://github.com/bojja-gs)) - Hide the Legend Marketplace AI agent from the Intelligence catalog while it is not ready for general use. `Agents` joins `Skills` in `UNAVAILABLE_CATALOG_TYPES`, and everything that belongs to that catalog type now follows the same switch:

  - The `Agents` option renders with the existing "Coming soon" treatment and can no longer be selected.
  - The Agents section, and with it the Legend Marketplace AI agent card, is no longer rendered.
  - The search placeholder no longer offers to search agents.
  - `IntelligenceCatalogStore.legendMcpServers` leaves out the `legend-ai-mcp` orchestrator, which only serves the agent, so it disappears from the MCP catalog, the provider filters derived from it, and its detail route (which now reports the server as not found).

  The agent chat and its card component are deliberately gated rather than deleted: removing `IntelligenceCatalogType.AGENTS` from `UNAVAILABLE_CATALOG_TYPES` restores the whole surface.

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Each app's base store no longer needs to register `AbstractServerClient.setDefaultAuthenticationTokenProvider()` itself — `ApplicationStore` now does it once in its own constructor (see the `@finos/legend-application` changeset), so when `enableTokenClient` is on, every server client any app builds authenticates via OAuth Bearer token with no per-app or per-client wiring.

  DataCube also folds its separate `AuthStore` token cache into `ApplicationStore.getAccessToken()`.

## 0.4.4

### Patch Changes

- [#5507](https://github.com/finos/legend-studio/pull/5507) [`74fa8e9`](https://github.com/finos/legend-studio/commit/74fa8e9c0ea5c108101862e1ae7aa8bd5a3d4455) ([@eradityash](https://github.com/eradityash)) - Terminals and Add-Ons:

  - Add advanced search for Terminals and Add-Ons orders.
  - Fix Select button visibility in the terminal association modal
  - Replace the "See All>" links on the Terminals & Add-Ons page with a "View more" pill button
  - Fix the "Search within results" field on the Your Orders advanced search bar rendering with a search icon and floating label that were not readable/looked broken in dark mode

## 0.4.3

### Patch Changes

- [#5490](https://github.com/finos/legend-studio/pull/5490) [`5703b61`](https://github.com/finos/legend-studio/commit/5703b617c31d41bcd42ea75337c9fd68b413ac26) ([@TharunRajeev](https://github.com/TharunRajeev)) - Made business justification optional when approving entitlement contract requests, while keeping it required when denying them.

- [#5487](https://github.com/finos/legend-studio/pull/5487) [`1f2af74`](https://github.com/finos/legend-studio/commit/1f2af746605c68f2b744e39dcdce1c74b1f21d7b) ([@eradityash](https://github.com/eradityash)) - Add telemetry for Terminals/Add-ons, Orders, and Subscriptions flows

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Wire the legacy data product (data space) viewer to the new mapping-provider access flow: `LegendMarketplaceProductViewerStore` now supplies `viewDataProduct` and `mappingProviderAccessConfig` so the viewer can render the Request Access control and open the underlying Lakehouse data product from a mapping-provider–backed execution context.

  Handle data space analytics results that are missing a `defaultExecutionContext` or `defaultRuntime` in `LegendMarketplaceProductViewerStore` and `LegendMarketplaceAIChatStore` (Query Class bails with a warning; AI chat falls back to empty values instead of throwing).

## 0.4.2

### Patch Changes

- [#5472](https://github.com/finos/legend-studio/pull/5472) [`d4b1712`](https://github.com/finos/legend-studio/commit/d4b1712006c8af46c9562cf0365434a34fe478a9) ([@eradityash](https://github.com/eradityash)) - Marketplace Terminals and Add-Ons - Owned Terminal Flow and Association Fixes

  - Owned terminal rendering and actions
  - Permission-aware add-on browsing
  - AddToCart modal and association-flow behavior fixes
  - Error handling and reliability cleanup
  - Model serialization support

- [#5478](https://github.com/finos/legend-studio/pull/5478) [`87eac9e`](https://github.com/finos/legend-studio/commit/87eac9ef6bed8b542f8cd96efd3f9fc0d971e68f) ([@eradityash](https://github.com/eradityash)) - Marketplace Terminals and Add-Ons - Order progress tracker update to reflect new approval stages

  - Order progress tracker now reflects the full Privilege Manager / Market Data First Approver / Fulfillment Approver / Business Analyst approval chain (branching on `order_type` and `bbg_terminal_flag`) with rejected/cancelled/auto-terminated terminal states
  - Track Order now links to the tracking URL of the order's _current_ workflow stage instead of always the Privilege Manager URL
  - Cancel Order is now available at any approval stage and is only disabled once the order reaches the RPM/fulfillment stage
  - Closure Information now shows the details of whichever stage actually closed the order (the rejecting stage, or the final approval/fulfillment stage) instead of always showing the Privilege Manager stage's details

- [#5481](https://github.com/finos/legend-studio/pull/5481) [`38dc221`](https://github.com/finos/legend-studio/commit/38dc2218b176a9fc09d9f2c08dc3660786f62ab5) ([@deekshith98](https://github.com/deekshith98)) - Add a dedicated "Lakehouse Access" search tab and rename Data Products tab to dataspaces

## 0.4.1

## 0.4.0

### Minor Changes

- [#5466](https://github.com/finos/legend-studio/pull/5466) [`2670b55`](https://github.com/finos/legend-studio/commit/2670b55871be4dc0af06856098a8a284b59acb34) ([@bojja-gs](https://github.com/bojja-gs)) - Add MCP servers to the Intelligence & Agents tab:

  - The tab now has an `All` / `Agents` / `MCPs` selector, with the existing agent card in the Agents section and Legend MCP servers in a new MCPs section.
  - Legend MCP servers are the ones published on the Legend execution server's MCP route, plus the Legend AI orchestrator; other applications' servers in the registry are not listed.
  - The page reuses the data product search results layout: a search bar, the section selector, a left filter panel and a card grid. Searching matches an entry's name, display name or description, and is kept in the `query` URL parameter so a filtered catalog can be linked to.
  - The filter panel lists providers as checkboxes with per-provider counts, has its own provider search, and collapses past the first eight. It is only shown for the sections that can be filtered.
  - Agents and MCP servers render through one shared catalog card so both read identically.
  - Selecting an MCP server opens a detail page at `/agents/mcp/:mcpServerName` showing its configuration, sample questions, tools, security classification, ownership and metadata. Tool documentation is rendered as markdown with the LLM grounding rules collapsed.

### Patch Changes

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Resolve access point schemas for the Intelligence & Agents tab from the data product element and its artifact instead of opening a product viewer, typing only the access points the artifact does not cover through the engine.

  Access point sample values now fall back to the artifact's relation element, so the data product page shows sample values on columns that previously had none.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Resolve data space context for the Intelligence & Agents tab from the data space analysis instead of opening a product viewer, so a failed load no longer raises a data product notification at an Agents tab user.

  The model context a data space builds now also lists its own callable functions, capped at twenty, which reaches the data space page as well.

- [#5464](https://github.com/finos/legend-studio/pull/5464) [`d32defe`](https://github.com/finos/legend-studio/commit/d32defe82740097507fa8869ea9ade00e7f84aa6) ([@eradityash](https://github.com/eradityash)) - Fix "Cancel Subscription" on the Subscriptions page sending a blank
  `kerberos` field in the cancellation request payload (causing the backend
  to reject it with a 400 "Invalid Payload" error) when the user had not
  explicitly changed the target user. `SubscriptionStore` now defaults
  `selectedUser` to the current user, consistent with
  `LegendMarketPlaceVendorDataStore`, and clearing the user search input
  resets to the current user instead of leaving `selectedUser` blank.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Legend Marketplace **Intelligence & Agents** tab: route data product and data space questions through the shared Legend AI pipeline for query generation, execution and analysis, auto-routing to the Legend AI Orchestrator when a SQL attempt dead-ends, and protect the `/agents` route so its OIDC token stays refreshed.

  Adds question-driven value grounding, a join overlap probe, a deterministic access point catalog, Python and Open-in-DataCube actions, and telemetry. The probe runs wherever the shared pipeline runs, so the data product and data space pages pay it too.

## 0.3.5

## 0.3.4

## 0.3.3

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Guard against Data Products whose execution context has no mapping or runtime when resolving the AI chat's execution context, matching the now-optional Data Product execution context model.

## 0.3.2

### Patch Changes

- [#5437](https://github.com/finos/legend-studio/pull/5437) [`85f0562`](https://github.com/finos/legend-studio/commit/85f05624141d5b115d78a1eea54763002ea62f2e) ([@eradityash](https://github.com/eradityash)) - Order Profile Add-to-Cart Fixes, Model-Aware Cart Logic & Add Service for Owned Terminals

  - Implement Order Profile Add-to-Cart Payload Fixes
  - Implement Model-Aware Cart Logic
  - Implement Order Profile Detail Modal Fixes
  - Implement "Add Service" for Owned Terminals functionality
  - Cart Drawer UI Overhaul & Refactors

## 0.3.1

### Patch Changes

- [#5432](https://github.com/finos/legend-studio/pull/5432) [`2409086`](https://github.com/finos/legend-studio/commit/24090864a31395eb3941759253c7ff937789adef) ([@TharunRajeev](https://github.com/TharunRajeev)) - Enable "User" and "Permit" as a request-access consumer type for Enterprise Access Point Groups.

## 0.3.0

### Minor Changes

- [#5425](https://github.com/finos/legend-studio/pull/5425) [`7604941`](https://github.com/finos/legend-studio/commit/76049418e1e3dba6f728a481b2a7b549b44356b2) ([@nguyenqchi](https://github.com/nguyenqchi)) - Added an "Access" filter (Enterprise, Partial Enterprise, Restricted, Undefined) to the Marketplace search filters panel, and an "Undefined" node to the Taxonomy filter tree for data products without a taxonomy tag.

### Patch Changes

- [#5414](https://github.com/finos/legend-studio/pull/5414) [`9317541`](https://github.com/finos/legend-studio/commit/931754190a05f001a4187bde72b282c2a8bbd74b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed Sql Playground result panel color.

- [#5417](https://github.com/finos/legend-studio/pull/5417) [`b7312d7`](https://github.com/finos/legend-studio/commit/b7312d781d6080a7903dca1cd6c006d9385039f5) ([@bojja-gs](https://github.com/bojja-gs)) - Make the Legend AI chat launcher a floating, draggable button so it can be moved clear of transient notifications in the bottom-right corner. The launcher docks to the nearest viewport corner when dropped, re-clamps itself on window resize, distinguishes a drag from a click, and opens the chat on a plain click. Long data product names are now truncated with an ellipsis in the chat header (so the minimize/close actions stay visible) and in the launcher's hover label.

## 0.2.37

### Patch Changes

- [#5395](https://github.com/finos/legend-studio/pull/5395) [`bd33658`](https://github.com/finos/legend-studio/commit/bd33658ab794d075c6584899009e7007be7ba976) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove the "Inventory" tab and its associated route/page from Legend Marketplace.

- [#5396](https://github.com/finos/legend-studio/pull/5396) [`6016f91`](https://github.com/finos/legend-studio/commit/6016f91da73b5643cfe4919cf620007d3545b43a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `renderOrganizationalScopeConsumer`, a JSX-returning counterpart to `stringifyOrganizationalScope` which prefers a plugin-provided `organizationalScopeTypeDetailsRenderer` (allowing richer content such as a link) and otherwise falls back to the plain-text stringified scope. Use it for the inline consumer display in the Data Access Request Viewer ("Ordered For") and the entitlements data grid consumer cell, so plugin-contributed organizational scope types can render clickable content instead of plain text.

- [#5392](https://github.com/finos/legend-studio/pull/5392) [`a172537`](https://github.com/finos/legend-studio/commit/a17253732ab5d8518455b2883fe80b18014db874) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed Admin Dashboard style for tab color in dark mode.

## 0.2.36

### Patch Changes

- [#5388](https://github.com/finos/legend-studio/pull/5388) [`a7f9492`](https://github.com/finos/legend-studio/commit/a7f9492d1a42d08938c00576e90a956638772cc9) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed marketplace users getting unauthorized errors after their ~5 minute OIDC access token expired. Removed a duplicate silent token renewal in `LegendTokenSync` that raced with the OIDC library's own automatic renewal and could wipe out a valid token, and switched approve/deny, refresh, and request-access action handlers to read the latest token via a ref instead of one captured at render time.

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

## 0.2.35

### Patch Changes

- [#5369](https://github.com/finos/legend-studio/pull/5369) [`3e7475b`](https://github.com/finos/legend-studio/commit/3e7475ba9cdd283897b84c4371decfc7da7595a3) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fix pending tasks dashboard showing all bulk-contract target users instead of the individual candidate for each approval task

## 0.2.34

## 0.2.33

## 0.2.32

## 0.2.31

## 0.2.30

## 0.2.29

### Patch Changes

- [#5311](https://github.com/finos/legend-studio/pull/5311) [`73a9cbb`](https://github.com/finos/legend-studio/commit/73a9cbb8cc6c4ef08db17247437cb36dca16c941) ([@jackp5150](https://github.com/jackp5150)) - Made timeline link blue consistent with rest of contract modal

- [#5320](https://github.com/finos/legend-studio/pull/5320) [`4781035`](https://github.com/finos/legend-studio/commit/47810354130f34911088a6c8aae12b071cb6e9fc) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Refactor `UserRenderer`: `userId` is now required, and the presentation props (`className`, `appendComma`, `disableOnClick`, `onFinishedLoadingCallback`) have been grouped under a new `options` prop of type `UserRendererOptions`. Add a new `hideIfNotFound` option to render nothing when the user cannot be resolved via `getOrFetchUser`.

## 0.2.28

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a `Producer Info` section to the data product viewer that lists ingestion datasets per access point group (APG), with a clickable ingest definition link (for SDLC-deployed data products), producer environment, and a `Query` action that opens the dataset in Legend Query via the new `INGEST_QUERY` route. Show an `Owner` label when the current user is in `dataProductOwners`.

- [#5304](https://github.com/finos/legend-studio/pull/5304) [`94396ff`](https://github.com/finos/legend-studio/commit/94396ff55594add48bce91c17ae16c43bbf961b4) ([@mrudula-gs](https://github.com/mrudula-gs)) - Fix zipkin for AP as REST endpoint with a valid server

## 0.2.27

### Patch Changes

- [#5303](https://github.com/finos/legend-studio/pull/5303) [`ffae4ed`](https://github.com/finos/legend-studio/commit/ffae4ed432fde501ffbfac818cdda80ed5a23b11) ([@TharunRajeev](https://github.com/TharunRajeev)) - Integrate pending data request tasks into the entitlements dashboard with approve/deny support via permit workflow server.

- [#5297](https://github.com/finos/legend-studio/pull/5297) [`f07d638`](https://github.com/finos/legend-studio/commit/f07d638e0ecd5db3847bebd597cf37cfaee4af23) ([@TharunRajeev](https://github.com/TharunRajeev)) - Improve Legend Marketplace AI and Legend AI orchestrator with access point querying, better model context enrichment, and deterministic entity resolution.
  Improve AP queries with advanced analytics embedded on results and ML implementations to pick better AP.

## 0.2.26

### Patch Changes

- [#5290](https://github.com/finos/legend-studio/pull/5290) [`6411f98`](https://github.com/finos/legend-studio/commit/6411f98a04d00989c6d48b5def4b4cdafbaf0fed) ([@bojja-gs](https://github.com/bojja-gs)) - Remove the Data Product Type filter section on the data products search results page.

## 0.2.25

### Patch Changes

- [#5280](https://github.com/finos/legend-studio/pull/5280) [`106a8a5`](https://github.com/finos/legend-studio/commit/106a8a5f6f49644543b2bfe1ee13a52d66f4adeb) ([@jackp5150](https://github.com/jackp5150)) - Updated entitlements dashboards to show contract errors in contract viewer

## 0.2.24

## 0.2.23

## 0.2.22

### Patch Changes

- [#5256](https://github.com/finos/legend-studio/pull/5256) [`243426a`](https://github.com/finos/legend-studio/commit/243426ac6427a49c84c451737dedee1a98ac07cb) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added warning for Lakehouse not supporting multi region resiliency.

- [#5257](https://github.com/finos/legend-studio/pull/5257) [`91262ab`](https://github.com/finos/legend-studio/commit/91262abc10f25e13ab4ad97fd66c61aa185a2341) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add URL construction for native lakehouse data products (converted from dataspace)

- [#5259](https://github.com/finos/legend-studio/pull/5259) [`9157c04`](https://github.com/finos/legend-studio/commit/9157c04213f7ec3d0ac650b6b73b4de9b60ebf1c) ([@nguyenqchi](https://github.com/nguyenqchi)) - Extract shared marketplace option selector and reuse it for radio-style toggles
  across Terminals/Add-ons and Lakehouse search result type switching (Data
  Products/Data Fields). Update related search results tests to use radio roles.

## 0.2.21

### Patch Changes

- [#5250](https://github.com/finos/legend-studio/pull/5250) [`1c0152a`](https://github.com/finos/legend-studio/commit/1c0152a0aba54bab248b7f53f8aa6115d498ed90) ([@TharunRajeev](https://github.com/TharunRajeev)) - Made Permit and Workflow URL optional.

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Legend Marketplace AI Agent and Legend AI integration updates across marketplace, lego, and data product/data space modules.

- [#5232](https://github.com/finos/legend-studio/pull/5232) [`e20ed7a`](https://github.com/finos/legend-studio/commit/e20ed7aae7e326ce5e9df32e25f6063fd529ef52) ([@eradityash](https://github.com/eradityash)) - Order Profiles feature for Terminals & Add-Ons

  - Implement Order Profile sections alongside Terminal License and Add-Ons section.
  - Implement a modal per Order Profile listing all included Vendor Profiles and Service Pricing items.

- [#5244](https://github.com/finos/legend-studio/pull/5244) [`ed80d2d`](https://github.com/finos/legend-studio/commit/ed80d2d10e6f129a5ea295f543b48f4aaebb94f9) ([@TharunRajeev](https://github.com/TharunRajeev)) - Filtered data requests by env.

## 0.2.20

## 0.2.19

### Patch Changes

- [#5222](https://github.com/finos/legend-studio/pull/5222) [`26a3c39`](https://github.com/finos/legend-studio/commit/26a3c39e97da9d67f780c37953640ec381d84bde) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cache and dedupe `/datacontracts/tasks/pending` requests across the header badge and entitlements dashboard to reduce load on the entitlements server. Cached responses are reused for 60 seconds and concurrent callers share a single in-flight request. The cache is invalidated automatically after approving or denying a task.

- [#5215](https://github.com/finos/legend-studio/pull/5215) [`3b838e5`](https://github.com/finos/legend-studio/commit/3b838e50947334416a4bfd85d09bde4c4bed3824) ([@bojja-gs](https://github.com/bojja-gs)) - updated index scss from import to forward

- [#5220](https://github.com/finos/legend-studio/pull/5220) [`414b610`](https://github.com/finos/legend-studio/commit/414b610f882ecd231e7085f5e61ab539cfdb9590) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

- [#5227](https://github.com/finos/legend-studio/pull/5227) [`eefc7dd`](https://github.com/finos/legend-studio/commit/eefc7dd4a99a7a54b79a79c0977b9eaa7e93bcfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Unify entitlements dashboards into single grids with shared `EntitlementsRow` type and a Type column.

## 0.2.18

### Patch Changes

- [#5223](https://github.com/finos/legend-studio/pull/5223) [`612fafe`](https://github.com/finos/legend-studio/commit/612fafe4aeeb2f6f7af6e251297f715f006f2d7d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Avoid redundant API calls on access-token rotation in the admin contracts and subscriptions dashboards. The AG Grid server-side datasources now take a token-provider callback instead of a token value, so the datasource is no longer recreated on every token rotation (which previously caused the grid to reset and refetch the visible page).

## 0.2.17

## 0.2.16

### Patch Changes

- [#5210](https://github.com/finos/legend-studio/pull/5210) [`3cfe994`](https://github.com/finos/legend-studio/commit/3cfe994cdb7e4519af58e09ea7c05b0ca0937b6d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Used useRef for handling token refresh.

## 0.2.15

### Patch Changes

- [#5204](https://github.com/finos/legend-studio/pull/5204) [`431d6fd`](https://github.com/finos/legend-studio/commit/431d6fdb79b4a759bab3786be4901054fa1a6e5d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

- [#5205](https://github.com/finos/legend-studio/pull/5205) [`d485724`](https://github.com/finos/legend-studio/commit/d485724f64627e9288aa03f08b7fb0f773964cfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Unify entitlements dashboards into single grids with shared `EntitlementsRow` type and a Type column.

- [#5200](https://github.com/finos/legend-studio/pull/5200) [`b244870`](https://github.com/finos/legend-studio/commit/b24487045573c8fd46f166a4fec24a9e6e3f20c5) ([@bojja-gs](https://github.com/bojja-gs)) - Fix: data fields radio to be disabled with empty query

## 0.2.14

### Patch Changes

- [#5196](https://github.com/finos/legend-studio/pull/5196) [`6a1171a`](https://github.com/finos/legend-studio/commit/6a1171a15ffadb4d01073ad2de713fd522069bee) ([@jackp5150](https://github.com/jackp5150)) - Added contract sync logic to entitlements state and consolidated contract errors in individual contract dashboards

## 0.2.13

### Patch Changes

- [#5185](https://github.com/finos/legend-studio/pull/5185) [`3ad3007`](https://github.com/finos/legend-studio/commit/3ad3007a4ecdc6d578a800da92353c0033367384) ([@nguyenqchi](https://github.com/nguyenqchi)) - Enhance Lakehouse field search results to better separate data products from datasets.

  - Add dedicated `Data Products` and `Datasets` columns in field search results.
  - Add dataset chip tooltip support and dataset click-to-query behavior for legacy products (with marketplace fallback for lakehouse products).
  - Extend field-search response models to include optional dataset metadata (`datasetDescription`, `defaultExecutionContext`) used by the UI.

- [#5187](https://github.com/finos/legend-studio/pull/5187) [`d44b7cd`](https://github.com/finos/legend-studio/commit/d44b7cd541ce3a48c89a12db794ba3016e55b69c) ([@jackp5150](https://github.com/jackp5150)) - Add ingest verification from contract id flow to EntitlementsDashboardState

## 0.2.12

### Patch Changes

- [#5177](https://github.com/finos/legend-studio/pull/5177) [`0e1c71c`](https://github.com/finos/legend-studio/commit/0e1c71cf3d3bea4bb43e71b8b64250d1a3c7ef2b) ([@bojja-gs](https://github.com/bojja-gs)) - add OIDC token renewal to prevent session expiry errors in using legend AI LLM service and orchestartor

## 0.2.11

## 0.2.10

## 0.2.9

## 0.2.8

### Patch Changes

- [#5149](https://github.com/finos/legend-studio/pull/5149) [`1c1342e`](https://github.com/finos/legend-studio/commit/1c1342eb1e13f8d6758e04adfa62b56a6900bf6f) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented Legend Marketplace AI in Data Space and Data Product viewer with Legend AI LLM integration.

## 0.2.7

## 0.2.6

### Patch Changes

- [#5140](https://github.com/finos/legend-studio/pull/5140) [`af56117`](https://github.com/finos/legend-studio/commit/af5611740c55f5145848b714caa12c26181f8524) ([@yash0024](https://github.com/yash0024)) - Add query navigation from sample queries on marketplace and split sample values from documentation

## 0.2.5

## 0.2.4

### Patch Changes

- [#5121](https://github.com/finos/legend-studio/pull/5121) [`3d5d602`](https://github.com/finos/legend-studio/commit/3d5d602989bf9af9d7e01a0dc0d651383c5ff7b8) ([@bojja-gs](https://github.com/bojja-gs)) - Terminals and addons fixes and new implementations

- [#5114](https://github.com/finos/legend-studio/pull/5114) [`9927f7b`](https://github.com/finos/legend-studio/commit/9927f7b74f181c9faf592262e2e4f65625733b25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Support Querying LakehouseAccessPoints in Legend Query. Link from marketplace to query.

- [#5124](https://github.com/finos/legend-studio/pull/5124) [`de7c62d`](https://github.com/finos/legend-studio/commit/de7c62d6d703765598cb9a84bef69cdb4cd85605) ([@bojja-gs](https://github.com/bojja-gs)) - Add field search UI for Marketplace

## 0.2.3

### Patch Changes

- [#5104](https://github.com/finos/legend-studio/pull/5104) [`fdb0673`](https://github.com/finos/legend-studio/commit/fdb0673075c636a626dc22c0dd51200d4648631c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Data APIs Items per Page options are 12/25/50/100.

- [#5100](https://github.com/finos/legend-studio/pull/5100) [`567d56c`](https://github.com/finos/legend-studio/commit/567d56c02d98e328c02cb2ef7d8efd883c8d81d4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added grid view to Data APIs tab - Marketplace

- [#5077](https://github.com/finos/legend-studio/pull/5077) [`140cd1a`](https://github.com/finos/legend-studio/commit/140cd1afb040df2411ee391f36b02e305498a2c1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added "Add to Favorites" feature to Legend Services Page.

- [#5101](https://github.com/finos/legend-studio/pull/5101) [`c689f24`](https://github.com/finos/legend-studio/commit/c689f24490481dc3d0a1154a1b6649c9ea7eca4d) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add `show_all` parameter to data product search API and set to False by default, `has_filtered_products` metadata field, and "Show all data products" telemetry event. Fall back to config file when trending endpoint returns fewer than 4 data products.

## 0.2.2

## 0.2.1

### Patch Changes

- [#5067](https://github.com/finos/legend-studio/pull/5067) [`b8805a5`](https://github.com/finos/legend-studio/commit/b8805a5ec8070e09ae3f765aa5a669f35dee451f) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added My services toggle.

- [#5070](https://github.com/finos/legend-studio/pull/5070) [`ee6e298`](https://github.com/finos/legend-studio/commit/ee6e298f6a133dcc21a674ca6dc526901898406c) ([@TharunRajeev](https://github.com/TharunRajeev)) - change Data APIs route path from /dataapis to /data-apis

## 0.2.0

### Minor Changes

- [#5066](https://github.com/finos/legend-studio/pull/5066) [`d994cb5`](https://github.com/finos/legend-studio/commit/d994cb5724218439391a4e9231bf449d09748c8c) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Data APIs, services Page with filters and 2 views.

### Patch Changes

- [#5056](https://github.com/finos/legend-studio/pull/5056) [`2bc8050`](https://github.com/finos/legend-studio/commit/2bc805026d297aeee27685f171fc6c6dae7fde0c) ([@nguyenqchi](https://github.com/nguyenqchi)) - Overwrite trending section in config with actual top clicked data products from Analytics Endpoint

  Add `hygiene_score` and `meets_hygiene_threshold` fields to `DataProductSearchResult` model to filter search results by hygiene threshold, showing only qualifying data products by default.
  Add "Show all data products" option on the last page for users who can't find their data product.

- [#5055](https://github.com/finos/legend-studio/pull/5055) [`42a0c7f`](https://github.com/finos/legend-studio/commit/42a0c7f0df0f200f15fbc539c39087fb5198ee1b) ([@jackp5150](https://github.com/jackp5150)) - Added url navigation for entitlement dashboard tabs

- [#5054](https://github.com/finos/legend-studio/pull/5054) [`18dd838`](https://github.com/finos/legend-studio/commit/18dd8384ae2b54eb9fc6b357d557e664bbdfbaa5) ([@jackp5150](https://github.com/jackp5150)) - Adds a filter to only display contracts related to the current environment(prod vs prod-par) in entitlements pages. Auto redirects to correct environment via redirection if navigated to a contract in the other environment.

- [#5064](https://github.com/finos/legend-studio/pull/5064) [`98ad0cf`](https://github.com/finos/legend-studio/commit/98ad0cfe791cd6c335349b1f0f187a8be1f213f9) ([@jackp5150](https://github.com/jackp5150)) - Add render tests for entitlement dashboards filter by env

## 0.1.85

### Patch Changes

- [#5047](https://github.com/finos/legend-studio/pull/5047) [`364e93d`](https://github.com/finos/legend-studio/commit/364e93ded13a80162955b6ae4456c902b29c9c95) ([@travisstebbins](https://github.com/travisstebbins)) - Export marketplace test utils and remove unnecessary mocks

## 0.1.84

### Patch Changes

- [#5046](https://github.com/finos/legend-studio/pull/5046) [`69d9760`](https://github.com/finos/legend-studio/commit/69d976074671776f619dd558273c8d9dc1479d1b) ([@jackp5150](https://github.com/jackp5150)) - Fallback to dataproduct name if title is empty string

- [#5036](https://github.com/finos/legend-studio/pull/5036) [`bf626c4`](https://github.com/finos/legend-studio/commit/bf626c40e01cc3f6c4df32076dd75a4d5d8a806d) ([@jackp5150](https://github.com/jackp5150)) - Add extra filter to check for null origins

- [#5045](https://github.com/finos/legend-studio/pull/5045) [`492ccb4`](https://github.com/finos/legend-studio/commit/492ccb48fd2dc3d8562648d76fa6ea4d5461ddc8) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented list view as shared component for data products and throughout the app

- [#5028](https://github.com/finos/legend-studio/pull/5028) [`722c878`](https://github.com/finos/legend-studio/commit/722c878af088fee55048a1f391e26f2181defc43) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add paginated data product fetching via `getDataProductsLitePaginated` and `getAllLiteDataProducts` to `LakehouseContractServerClient`, replacing the removed `getDataProductsLite` endpoint. Update marketplace and data-cube consumers to use the new paginated API.

## 0.1.83

## 0.1.82

### Patch Changes

- [#5004](https://github.com/finos/legend-studio/pull/5004) [`784a284`](https://github.com/finos/legend-studio/commit/784a28460fc29b213105c849693c4d5d1674aa73) ([@travisstebbins](https://github.com/travisstebbins)) - Handle new workflow-based data access requests

## 0.1.81

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

## 0.1.80

### Patch Changes

- [#5002](https://github.com/finos/legend-studio/pull/5002) [`acfe11d`](https://github.com/finos/legend-studio/commit/acfe11d2a99b25b42336a5b665225f8c3715609b) ([@bojja-gs](https://github.com/bojja-gs)) - Marketplace filters implementation with data product source, type and taxonomy (renders dynamic), and removing flag for prod release and fixed tests.

- [#5003](https://github.com/finos/legend-studio/pull/5003) [`e751dd3`](https://github.com/finos/legend-studio/commit/e751dd3a6cb879fd2ba8913a3eb54a3495bc7711) ([@bojja-gs](https://github.com/bojja-gs)) - terminals and addons minor bug fixes in see all tabs

## 0.1.79

### Patch Changes

- [#4988](https://github.com/finos/legend-studio/pull/4988) [`a80b65b`](https://github.com/finos/legend-studio/commit/a80b65baade8e73213f597c6247e503484e3bf50) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add data product query flow support

  - Add `DataProductAnalysis` and `DataProductAnalysisQueryResult` to `legend-graph` for analysing data product model access points
  - Add `DataProductQueryCreator` component and `DataProductQueryCreatorStore` / `DataProductSelectorState` to `legend-application-query` to allow users to create queries directly from a data product's model access points
  - Add `DataProductInfo` panel and `LegendQueryDataProductQueryBuilder` component to `legend-application-query`
  - Update `QueryEditorStore` to support launching the query editor from a data product context
  - Update `DataProductQueryBuilder` and `QueryBuilderResultState` in `legend-query-builder` for data product execution context handling
  - Update `DataProductViewerState` in `legend-extension-dsl-data-product` and `ModelDocumentationViewer` in `legend-lego` with related fixes
  - Update marketplace navigation and product viewer store in `legend-application-marketplace`

## 0.1.78

### Patch Changes

- [#4976](https://github.com/finos/legend-studio/pull/4976) [`00062e2`](https://github.com/finos/legend-studio/commit/00062e2f060d73412435bf6c4a9291b910bb536b) ([@travisstebbins](https://github.com/travisstebbins)) - Remove use of deprecated lakehouse contract/data product APIs

- [#4980](https://github.com/finos/legend-studio/pull/4980) [`c59abc3`](https://github.com/finos/legend-studio/commit/c59abc3e9303d2d7e0c405fee7b136d2f83ae804) ([@bojja-gs](https://github.com/bojja-gs)) - Deterministic vendor image mapping with hash-based for data product card images and home carousel images.

- [#4982](https://github.com/finos/legend-studio/pull/4982) [`1d9bed7`](https://github.com/finos/legend-studio/commit/1d9bed7005b3828ce641ef9b7f9f29640b94eaca) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add telemetry tracking for data product path in card clicks, query and service query actions, and extension tab clicks on legacy data product page

- [#4977](https://github.com/finos/legend-studio/pull/4977) [`435dfee`](https://github.com/finos/legend-studio/commit/435dfee0498dcda28821fe3d62fdb658a97dcf76) ([@kelly-thai](https://github.com/kelly-thai)) - Add openGovernance implementation to navigate to registration from access point viewer

## 0.1.77

## 0.1.76

## 0.1.75

### Patch Changes

- [#4956](https://github.com/finos/legend-studio/pull/4956) [`5e2bb42`](https://github.com/finos/legend-studio/commit/5e2bb42db175ce488c4f30b3e5ec722c824f85c1) ([@bojja-gs](https://github.com/bojja-gs)) - Enable dev flag for filters and feedback popup float

## 0.1.74

### Patch Changes

- [#4945](https://github.com/finos/legend-studio/pull/4945) [`02c6fe6`](https://github.com/finos/legend-studio/commit/02c6fe6e2a1a5fb02c21a6579fe0a7c825716412) ([@bojja-gs](https://github.com/bojja-gs)) - Refactor home page carousel to support per-section highlighted data products.

- [#4943](https://github.com/finos/legend-studio/pull/4943) [`44cb49d`](https://github.com/finos/legend-studio/commit/44cb49df9d5eed8242a53d9e10bc2336523a665b) ([@bojja-gs](https://github.com/bojja-gs)) - New terminals and addons fixes and recommended modal implementations and prod release

- [#4944](https://github.com/finos/legend-studio/pull/4944) [`2da13d4`](https://github.com/finos/legend-studio/commit/2da13d49b4ce6e7b5558fa767df1eb7b25804fce) ([@bojja-gs](https://github.com/bojja-gs)) - feedback feature implementation with tracking user, page, search query, filters

- [#4918](https://github.com/finos/legend-studio/pull/4918) [`4b79740`](https://github.com/finos/legend-studio/commit/4b797404f52a596547948d1affef68893a4586cb) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor contract viewer to handle new data access request types

- [#4910](https://github.com/finos/legend-studio/pull/4910) [`2a27cbe`](https://github.com/finos/legend-studio/commit/2a27cbe801af221caeabde1cce83992035b0b845) ([@travisstebbins](https://github.com/travisstebbins)) - Fix test util imports

## 0.1.73

### Patch Changes

- [#4932](https://github.com/finos/legend-studio/pull/4932) [`1338c93`](https://github.com/finos/legend-studio/commit/1338c93a782bac268c17e8b430b0476e8ed75e55) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented taxonomy filters feature for classic catalogue and search based filters

## 0.1.72

### Patch Changes

- [#4919](https://github.com/finos/legend-studio/pull/4919) [`8e0b7a0`](https://github.com/finos/legend-studio/commit/8e0b7a08c507fba8f4996039594a54e081bc3251) ([@jackp5150](https://github.com/jackp5150)) - Added pagination and data products to data product tab on marketplace

## 0.1.71

### Patch Changes

- [#4912](https://github.com/finos/legend-studio/pull/4912) [`073c071`](https://github.com/finos/legend-studio/commit/073c0713017bacd139ad9f7c8ad11a7034593a9d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented banner on marketplace home and new header logo update

- [#4917](https://github.com/finos/legend-studio/pull/4917) [`efe4c3c`](https://github.com/finos/legend-studio/commit/efe4c3c6f87474b74653467f87a58e2080143bc8) ([@travisstebbins](https://github.com/travisstebbins)) - Fix contract viewer bug

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Extract deploymentId directly instead of deserializing DataProduct artifact

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Methods to get extra sampleQuery TDS and Relation tabs

- [#4915](https://github.com/finos/legend-studio/pull/4915) [`6551c40`](https://github.com/finos/legend-studio/commit/6551c406cf587c441708e0fcc9480725c8de86c1) ([@yash0024](https://github.com/yash0024)) - Marketplace DataProduct flow for those without deploymentId

## 0.1.70

## 0.1.69

### Patch Changes

- [#4889](https://github.com/finos/legend-studio/pull/4889) [`2b95518`](https://github.com/finos/legend-studio/commit/2b95518660e13a5b6e5f3a092355e1972e0d9091) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented autosuggestion feature for marketplace

- [#4890](https://github.com/finos/legend-studio/pull/4890) [`8180b9b`](https://github.com/finos/legend-studio/commit/8180b9b8cbc9808d8a48cccc5080c48c09f9a2d4) ([@bojja-gs](https://github.com/bojja-gs)) - darkmode support for terminals and addons, cart view and your orders view

## 0.1.68

### Patch Changes

- [#4868](https://github.com/finos/legend-studio/pull/4868) [`f4d6050`](https://github.com/finos/legend-studio/commit/f4d6050830222ac60eef3191c00fa22dc96ea02a) ([@travisstebbins](https://github.com/travisstebbins)) - Show entitlements sync status in DataProductDataAccess

- [#4879](https://github.com/finos/legend-studio/pull/4879) [`4e25d13`](https://github.com/finos/legend-studio/commit/4e25d13badd23c8b460ad03bb8f59a9aabadc42f) ([@kelly-thai](https://github.com/kelly-thai)) - Refactor LegendMarketplaceTelemetryHelper and update search logging to only track on user action (not refreshes)

## 0.1.67

## 0.1.66

## 0.1.65

### Patch Changes

- [#4856](https://github.com/finos/legend-studio/pull/4856) [`1f9a666`](https://github.com/finos/legend-studio/commit/1f9a666208a439073a9201fc220f633efd804d87) ([@travisstebbins](https://github.com/travisstebbins)) - Show Lakehouse env and owners on DataProduct search result cards and DataProduct viewer

## 0.1.64

### Patch Changes

- [#4844](https://github.com/finos/legend-studio/pull/4844) [`f2dddfe`](https://github.com/finos/legend-studio/commit/f2dddfeaab5552378900a5231726fa84e5cb9fd7) ([@kelly-thai](https://github.com/kelly-thai)) - Use RegistryServerClient to add ADS/PDE tags to Access Points

- [#4839](https://github.com/finos/legend-studio/pull/4839) [`f573959`](https://github.com/finos/legend-studio/commit/f573959ff955700ec18aa61496942b93bfb34412) ([@jackp5150](https://github.com/jackp5150)) - Added task approval tests for single contract pages

- [#4845](https://github.com/finos/legend-studio/pull/4845) [`b1ee751`](https://github.com/finos/legend-studio/commit/b1ee751dd3c27eea2f268e04ff8636f27fa92910) ([@jackp5150](https://github.com/jackp5150)) - Fixed approve/deny button colors for contract page

- [#4838](https://github.com/finos/legend-studio/pull/4838) [`47284b1`](https://github.com/finos/legend-studio/commit/47284b16e8b2af8f7c9ad9545c7c33081467a9e3) ([@travisstebbins](https://github.com/travisstebbins)) - Fix useSyncStateAndSearchParam to handle concurrent URL param updates

## 0.1.63

### Patch Changes

- [#4824](https://github.com/finos/legend-studio/pull/4824) [`a2a2053`](https://github.com/finos/legend-studio/commit/a2a2053b8d8a3830edcf8fc497886309d181a0a8) ([@bojja-gs](https://github.com/bojja-gs)) - Added 2 tags in data product cards (license and data product source)

## 0.1.62

### Patch Changes

- [#4812](https://github.com/finos/legend-studio/pull/4812) [`1019890`](https://github.com/finos/legend-studio/commit/1019890288948fddd2bc3ba7cf8cb9aab7364e80) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug in useSyncStateAndSearchParam

- [#4813](https://github.com/finos/legend-studio/pull/4813) [`b0b19b1`](https://github.com/finos/legend-studio/commit/b0b19b15051bae5025ae88ddaa82adb7b8670944) ([@bojja-gs](https://github.com/bojja-gs)) - New backend response handling for terminal and addons with recommendations and small bug fixes

- [#4818](https://github.com/finos/legend-studio/pull/4818) [`d8706e0`](https://github.com/finos/legend-studio/commit/d8706e0c3cbf9c4e95da2b0c22a3c4482c184405) ([@kelly-thai](https://github.com/kelly-thai)) - Add Registry to config and add openLineage to DataProductViewerState

## 0.1.61

### Patch Changes

- [#4808](https://github.com/finos/legend-studio/pull/4808) [`0da4c97`](https://github.com/finos/legend-studio/commit/0da4c97a834aca9a66f29279037bf749aa11ec73) ([@jackp5150](https://github.com/jackp5150)) - Make individual contract pages handle manager and data owner approvals

## 0.1.60

## 0.1.59

## 0.1.58

### Patch Changes

- [#4788](https://github.com/finos/legend-studio/pull/4788) [`b93586e`](https://github.com/finos/legend-studio/commit/b93586ef2b3f9824940f7a5ce817a6c3f7127117) ([@travisstebbins](https://github.com/travisstebbins)) - TMP: Add extra request logging for marketplace requests

- [#4783](https://github.com/finos/legend-studio/pull/4783) [`719ae3d`](https://github.com/finos/legend-studio/commit/719ae3d033f5e76d379c7e67a5c63e89ce0d8126) ([@kelly-thai](https://github.com/kelly-thai)) - Update Marketplace telemetry logging (user navigation, light/dark theme toggle)

## 0.1.57

### Patch Changes

- [#4778](https://github.com/finos/legend-studio/pull/4778) [`8cb8c1c`](https://github.com/finos/legend-studio/commit/8cb8c1c28369163c7fb6b1febbb6856ce98a7fa9) ([@jackp5150](https://github.com/jackp5150)) - Added date created to contract viewer and entitlements page

- [#4766](https://github.com/finos/legend-studio/pull/4766) [`dd3d176`](https://github.com/finos/legend-studio/commit/dd3d176b48696821594006c9feb6af9afb6a8259) ([@bojja-gs](https://github.com/bojja-gs)) - Re adjusted home buttons inside header menu item, some spacing and bug fixes on styles

- [#4781](https://github.com/finos/legend-studio/pull/4781) [`60406ba`](https://github.com/finos/legend-studio/commit/60406ba88e4328422c0d28e7ec15b67ef0158630) ([@travisstebbins](https://github.com/travisstebbins)) - Use new user contracts apis for Lakehouse Entitlements and improve Entitlements UX

## 0.1.56

### Patch Changes

- [#4763](https://github.com/finos/legend-studio/pull/4763) [`753bcea`](https://github.com/finos/legend-studio/commit/753bceaa738458eee743654b8adccb2f14686752) ([@kelly-thai](https://github.com/kelly-thai)) - Update Marketplace Logging to track user journey

- [#4760](https://github.com/finos/legend-studio/pull/4760) [`6e9b475`](https://github.com/finos/legend-studio/commit/6e9b4757832511890705b3885ae37f951ac69cf9) ([@jackp5150](https://github.com/jackp5150)) - Added contract page, routing, and page generation callbacks

- [#4768](https://github.com/finos/legend-studio/pull/4768) [`dce0886`](https://github.com/finos/legend-studio/commit/dce08868a19f1654118764e22b8ccb9eb06be7c7) ([@bojja-gs](https://github.com/bojja-gs)) - removed background colors for coming soon pages to support dark and light themes

## 0.1.55

### Patch Changes

- [#4748](https://github.com/finos/legend-studio/pull/4748) [`d59e014`](https://github.com/finos/legend-studio/commit/d59e01425179d9e0a38a3ea05c171ad487846d60) ([@travisstebbins](https://github.com/travisstebbins)) - Reduce bundle size and improve load time performance through lazy loading and vendor chunk splitting

  - Implement lazy loading for page components using React.lazy() with dynamic imports
  - Split vendor bundle into separate chunks (monaco, mui, react, mobx) for better caching
  - Reduce initial entrypoint size from 11.4 MiB to 7.28 MiB (36% reduction)

- [#4741](https://github.com/finos/legend-studio/pull/4741) [`caf4bc6`](https://github.com/finos/legend-studio/commit/caf4bc65a86f9b98cfdadd6973a83124375e0753) ([@travisstebbins](https://github.com/travisstebbins)) - Add ability to invalidate Marketplace lakehouse contract

- [#4757](https://github.com/finos/legend-studio/pull/4757) [`7975093`](https://github.com/finos/legend-studio/commit/797509329ac35612ab2ecb12375595ed0af3f1cf) ([@bojja-gs](https://github.com/bojja-gs)) - Fixed header positioning and merge dark mode styling improvements

## 0.1.54

## 0.1.53

### Patch Changes

- [#4724](https://github.com/finos/legend-studio/pull/4724) [`1e5cad8`](https://github.com/finos/legend-studio/commit/1e5cad831a0a495705f4f6a4634824ca23d46b78) ([@travisstebbins](https://github.com/travisstebbins)) - Allow customizing Marketplace URL

## 0.1.52

### Patch Changes

- [#4706](https://github.com/finos/legend-studio/pull/4706) [`fc24976`](https://github.com/finos/legend-studio/commit/fc24976c3d93cd8bc95febe5ebb1ab6219d6181c) ([@bojja-gs](https://github.com/bojja-gs)) - Fetching pending tasks instead of pending contracts.

## 0.1.51

## 0.1.50

### Patch Changes

- [#4712](https://github.com/finos/legend-studio/pull/4712) [`8d905ce`](https://github.com/finos/legend-studio/commit/8d905ce72a29c190cb495425957d7c4b40eaa067) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented dark theme and light theme with toggle throughout marketplace app

- [#4713](https://github.com/finos/legend-studio/pull/4713) [`20c88d0`](https://github.com/finos/legend-studio/commit/20c88d010d4192af3ce9234b7b10e496490555d7) ([@kelly-thai](https://github.com/kelly-thai)) - Add labels for 'Copy' and 'Escalate' icons

## 0.1.49

## 0.1.48

## 0.1.47

### Patch Changes

- [#4687](https://github.com/finos/legend-studio/pull/4687) [`2cfd73c`](https://github.com/finos/legend-studio/commit/2cfd73cd866d1f0eb1c98d0c579a4d562dcdf10b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fetching pending tasks instead of pending contracts.

## 0.1.46

### Patch Changes

- [#4684](https://github.com/finos/legend-studio/pull/4684) [`8dc3a37`](https://github.com/finos/legend-studio/commit/8dc3a37fb653af43adc425d306f9863f9b50d363) ([@travisstebbins](https://github.com/travisstebbins)) - Fix model documentation state creation

## 0.1.45

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 0.1.44

### Patch Changes

- [#4671](https://github.com/finos/legend-studio/pull/4671) [`0acfaac`](https://github.com/finos/legend-studio/commit/0acfaac4961a2f779ba92002fe9c102e99cbf259) ([@travisstebbins](https://github.com/travisstebbins)) - Fix create producer contract input being prefilled with user ID

## 0.1.43

### Patch Changes

- [#4661](https://github.com/finos/legend-studio/pull/4661) [`96658e2`](https://github.com/finos/legend-studio/commit/96658e2c29949243eb4ef1bd9ec113c84ce128b5) ([@bojja-gs](https://github.com/bojja-gs)) - Migrated subscriptions cancellations and your orders

## 0.1.42

### Patch Changes

- [#4649](https://github.com/finos/legend-studio/pull/4649) [`bc522d3`](https://github.com/finos/legend-studio/commit/bc522d303197e1e07cc08ac617c3f082c9fd07f5) ([@kelly-thai](https://github.com/kelly-thai)) - Fix Release Notes Modal to persist after redirect call

## 0.1.41

### Patch Changes

- [#4644](https://github.com/finos/legend-studio/pull/4644) [`d13afe6`](https://github.com/finos/legend-studio/commit/d13afe62c49f096226206fc4753d8787f091bd16) ([@travisstebbins](https://github.com/travisstebbins)) - Revamp card image UI

## 0.1.40

### Patch Changes

- [#4637](https://github.com/finos/legend-studio/pull/4637) [`2f99ad0`](https://github.com/finos/legend-studio/commit/2f99ad0660f45e4467f73b899731d0e4f66ee1e7) ([@travisstebbins](https://github.com/travisstebbins)) - Show message when Marketplace subscription is auto-created

## 0.1.39

### Patch Changes

- [#4631](https://github.com/finos/legend-studio/pull/4631) [`97c1c0f`](https://github.com/finos/legend-studio/commit/97c1c0f0e9a9076196f12287457e4c488b60daea) ([@travisstebbins](https://github.com/travisstebbins)) - Show data product image/icon in search results

- [#4624](https://github.com/finos/legend-studio/pull/4624) [`8926940`](https://github.com/finos/legend-studio/commit/8926940ce7f86ec907147c57db54315aef4bb738) ([@kelly-thai](https://github.com/kelly-thai)) - Update test utils with new DataProductConfig

## 0.1.38

### Patch Changes

- [#4630](https://github.com/finos/legend-studio/pull/4630) [`e403489`](https://github.com/finos/legend-studio/commit/e40348957c4ce0eb81aa733bd0f44a63d1f150d1) ([@travisstebbins](https://github.com/travisstebbins)) - Update Marketplace search results page

## 0.1.37

### Patch Changes

- [#4598](https://github.com/finos/legend-studio/pull/4598) [`a4080ff`](https://github.com/finos/legend-studio/commit/a4080ffd3fd7d1488c910efa0084477cb80502c4) ([@travisstebbins](https://github.com/travisstebbins)) - Integrate Marketplace Search API

## 0.1.36

### Patch Changes

- [#4617](https://github.com/finos/legend-studio/pull/4617) [`0d72a88`](https://github.com/finos/legend-studio/commit/0d72a88368613e288d61a82979f28bb5d28c52a9) ([@travisstebbins](https://github.com/travisstebbins)) - Add plugin function for additional help menu items in Marketplace

## 0.1.35

### Patch Changes

- [#4608](https://github.com/finos/legend-studio/pull/4608) [`7fda83e`](https://github.com/finos/legend-studio/commit/7fda83e746d4b76681ee40fee4afec94b82f3425) ([@travisstebbins](https://github.com/travisstebbins)) - Fix Marketplace "My Closed Requests" view

## 0.1.34

### Patch Changes

- [#4602](https://github.com/finos/legend-studio/pull/4602) [`8c9e370`](https://github.com/finos/legend-studio/commit/8c9e3702d76fe82a0089b00a81ecac5a78c62c94) ([@travisstebbins](https://github.com/travisstebbins)) - Add contract escalation feature for Marketplace Lakehouse entitlements requests

## 0.1.33

### Patch Changes

- [#4599](https://github.com/finos/legend-studio/pull/4599) [`c262878`](https://github.com/finos/legend-studio/commit/c262878d4625ba9bf699bb21dd41f2096992561c) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for additional Marketplace pages via plugin

## 0.1.32

## 0.1.31

### Patch Changes

- [#4589](https://github.com/finos/legend-studio/pull/4589) [`a4b7ab1`](https://github.com/finos/legend-studio/commit/a4b7ab18f06648bbd202a54a993a0938a69a19c5) ([@travisstebbins](https://github.com/travisstebbins)) - Fix fetching DataProduct subscriptions

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 0.1.30

## 0.1.29

### Patch Changes

- [#4577](https://github.com/finos/legend-studio/pull/4577) [`5c30065`](https://github.com/finos/legend-studio/commit/5c300651e63b569dbb3f569833bf70723a6c2540) ([@gs-gunjan](https://github.com/gs-gunjan)) - marketplace: add telemetry for opening datacube and powerbi from marketplace

## 0.1.28

### Patch Changes

- [#4571](https://github.com/finos/legend-studio/pull/4571) [`7ab2dde`](https://github.com/finos/legend-studio/commit/7ab2dde288b8ca18494e5c819354518e0554ca2c) ([@jackp5150](https://github.com/jackp5150)) - Added terminal request flow to UI

## 0.1.27

## 0.1.26

### Patch Changes

- [#4521](https://github.com/finos/legend-studio/pull/4521) [`289f34f`](https://github.com/finos/legend-studio/commit/289f34f9aad0b36fa3fad3cf832642bdbf4a590f) ([@jackp5150](https://github.com/jackp5150)) - User Search service addition for user identification

- [#4507](https://github.com/finos/legend-studio/pull/4507) [`f721233`](https://github.com/finos/legend-studio/commit/f721233f26d3d6d1afb3b4820ed3bcead15a618b) ([@travisstebbins](https://github.com/travisstebbins)) - Filter data products by env in config instead of UI filters

## 0.1.25

### Patch Changes

- [#4561](https://github.com/finos/legend-studio/pull/4561) [`90aca84`](https://github.com/finos/legend-studio/commit/90aca84797103981c507716b2086b28fc155d3e2) ([@bojja-gs](https://github.com/bojja-gs)) - Integrating full UI with workflow for terminals and addons

- [#4551](https://github.com/finos/legend-studio/pull/4551) [`69bc7f2`](https://github.com/finos/legend-studio/commit/69bc7f270080b56414da6525aca51b61a2a83cbf) ([@travisstebbins](https://github.com/travisstebbins)) - Use DataProduct artifact to display access point column names/types

## 0.1.24

### Patch Changes

- [#4545](https://github.com/finos/legend-studio/pull/4545) [`a4ee199`](https://github.com/finos/legend-studio/commit/a4ee19935551193062679a7526e804b7e76f052c) ([@bojja-gs](https://github.com/bojja-gs)) - Reverted showdev feature flag to terminals and addons

## 0.1.23

### Patch Changes

- [#4541](https://github.com/finos/legend-studio/pull/4541) [`0999186`](https://github.com/finos/legend-studio/commit/099918695166c66d23396276079737cd359675fa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Complete Terminals and Addons UI and workflow migration

## 0.1.22

## 0.1.21

### Patch Changes

- [#4520](https://github.com/finos/legend-studio/pull/4520) [`23ffa90`](https://github.com/finos/legend-studio/commit/23ffa90163194793f5c8e8ce422ac4b07fde7951) ([@TharunRajeev](https://github.com/TharunRajeev)) - Open Data Product Access Point in Data Cube

- [#4525](https://github.com/finos/legend-studio/pull/4525) [`2c5d267`](https://github.com/finos/legend-studio/commit/2c5d267f7bd9ca9d21278c6f51872900f7301f6e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Redirection to Power BI from marketplace.

## 0.1.20

### Patch Changes

- [#4513](https://github.com/finos/legend-studio/pull/4513) [`a1df59a`](https://github.com/finos/legend-studio/commit/a1df59a250bada5defa8d074bffd5cf8c5427787) ([@travisstebbins](https://github.com/travisstebbins)) - Fix unnecessary re-renders on Entitlements dashboard pages

- [#4512](https://github.com/finos/legend-studio/pull/4512) [`09a3380`](https://github.com/finos/legend-studio/commit/09a33808a1f1282635b5a87d9a9ed504c3b5d754) ([@yash0024](https://github.com/yash0024)) - Add marketplace analytics for clicking header tabs and home page buttons

- [#4516](https://github.com/finos/legend-studio/pull/4516) [`0e55924`](https://github.com/finos/legend-studio/commit/0e55924e39e2586b7e0952d341b137c932ab0dda) ([@kelly-thai](https://github.com/kelly-thai)) - Add Release Notes Modal to Legend Marketplace

## 0.1.19

### Patch Changes

- [#4488](https://github.com/finos/legend-studio/pull/4488) [`bc14406`](https://github.com/finos/legend-studio/commit/bc144069d63896b9ca6a5fabecaad31df8545e3c) ([@travisstebbins](https://github.com/travisstebbins)) - Add Data Product preview to DataProductEditor

## 0.1.18

## 0.1.17

## 0.1.16

### Patch Changes

- [#4494](https://github.com/finos/legend-studio/pull/4494) [`2882baf`](https://github.com/finos/legend-studio/commit/2882bafbf5afd8a659c3db86eba19319cce8c589) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Minor CSS fixes on Search Results page

- [#4490](https://github.com/finos/legend-studio/pull/4490) [`4db55db`](https://github.com/finos/legend-studio/commit/4db55db273f7d2f0e670a90093485509955aced2) ([@yash0024](https://github.com/yash0024)) - Add analytics for Legend Marketplace: loading a DataProduct,
  using the search bar, clicking on DataProduct cards,
  actioning on contracts

## 0.1.15

### Patch Changes

- [#4489](https://github.com/finos/legend-studio/pull/4489) [`b4ea0af`](https://github.com/finos/legend-studio/commit/b4ea0afe3c36eb3f30437ac9d9f2c61c6b25bed3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - /dataproducts to data products search

## 0.1.14

### Patch Changes

- [#4479](https://github.com/finos/legend-studio/pull/4479) [`7ad81ad`](https://github.com/finos/legend-studio/commit/7ad81add981017b729ed39dfac63eac832747e75) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Home page upgrades and header fix

- [#4477](https://github.com/finos/legend-studio/pull/4477) [`38d0e13`](https://github.com/finos/legend-studio/commit/38d0e135bf09e416c1dade5b48bc3be8e9aa14aa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Addd `showDevFeatures` for WIP + dev features such as schedule a demo + Cart.

- [#4477](https://github.com/finos/legend-studio/pull/4477) [`38d0e13`](https://github.com/finos/legend-studio/commit/38d0e135bf09e416c1dade5b48bc3be8e9aa14aa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add highlighted data products to config + include legacy data products support.

- [#4469](https://github.com/finos/legend-studio/pull/4469) [`8a8c8c5`](https://github.com/finos/legend-studio/commit/8a8c8c53a3c24fcf682f107fa0044d91dacfd4e8) ([@travisstebbins](https://github.com/travisstebbins)) - Fix handling contracts with undefined eventPayload

- [#4473](https://github.com/finos/legend-studio/pull/4473) [`a6a73b0`](https://github.com/finos/legend-studio/commit/a6a73b050b5c93cbf99d6c4559746b3fba03d23f) ([@kelly-thai](https://github.com/kelly-thai)) - Update styling for filtering/sorting on Marketplace search results

- [#4457](https://github.com/finos/legend-studio/pull/4457) [`4a26d6b`](https://github.com/finos/legend-studio/commit/4a26d6b85a00880801c5bcb089eee632bd8e2aae) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor marketplace state code

## 0.1.13

### Patch Changes

- [#4463](https://github.com/finos/legend-studio/pull/4463) [`7d780a7`](https://github.com/finos/legend-studio/commit/7d780a7033e2c3d1fa1ba9db671a6e8756c21a56) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Migrated Home Page UI and Carousel to LM

- [#4466](https://github.com/finos/legend-studio/pull/4466) [`ff3a3f3`](https://github.com/finos/legend-studio/commit/ff3a3f385bc101f6098f228736e930b9f6242a09) ([@travisstebbins](https://github.com/travisstebbins)) - Fix showing marketplace search results dev ingest environment filter

- [#4456](https://github.com/finos/legend-studio/pull/4456) [`727b7c7`](https://github.com/finos/legend-studio/commit/727b7c70799da887084bf7f79a674e1cf1d38654) ([@kelly-thai](https://github.com/kelly-thai)) - Add Coming Soon pages to Marketplace

- [#4455](https://github.com/finos/legend-studio/pull/4455) [`02be6d8`](https://github.com/finos/legend-studio/commit/02be6d84bf8f49bc7a81f4327767cee666e67990) ([@kelly-thai](https://github.com/kelly-thai)) - Update Data Product cards to include images for Modeled Data Products

- [#4461](https://github.com/finos/legend-studio/pull/4461) [`5bd2208`](https://github.com/finos/legend-studio/commit/5bd220828342e12ee44c1d25d3cb07c48197f0bd) ([@kelly-thai](https://github.com/kelly-thai)) - Move entitlements mavigation from header to icon bar

## 0.1.12

### Patch Changes

- [#4448](https://github.com/finos/legend-studio/pull/4448) [`984a4df`](https://github.com/finos/legend-studio/commit/984a4df3ff0c368ec476f5b8d1a116423db22dd7) ([@kelly-thai](https://github.com/kelly-thai)) - Add 'Schedule a Demo' and 'Subscribe to our Newsletter' buttons to Marketplace home page

- [#4449](https://github.com/finos/legend-studio/pull/4449) [`d3ad298`](https://github.com/finos/legend-studio/commit/d3ad29850ea0a786a5ce489159f2618f38b62bdb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add request demo modal

## 0.1.11

### Patch Changes

- [#4440](https://github.com/finos/legend-studio/pull/4440) [`7d1569d`](https://github.com/finos/legend-studio/commit/7d1569dfe7cedbd21723d3943b2ffca57e5f7cdd) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - route /lakehouse to / routes

## 0.1.10

### Patch Changes

- [#4439](https://github.com/finos/legend-studio/pull/4439) [`b85c2e3`](https://github.com/finos/legend-studio/commit/b85c2e3e334bd9830f7cbbd1d2cbc881d429bd90) ([@kelly-thai](https://github.com/kelly-thai)) - Update Data Product Card style in search results

- [#4431](https://github.com/finos/legend-studio/pull/4431) [`ed362b6`](https://github.com/finos/legend-studio/commit/ed362b660bb2f2c2b0b2c9b506bb11de8569981e) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for legacy data products (data spaces) in Marketplace

## 0.1.9

### Patch Changes

- [#4429](https://github.com/finos/legend-studio/pull/4429) [`c833147`](https://github.com/finos/legend-studio/commit/c8331475ece3643cd0de392d9151b2b59fdac143) ([@jackp5150](https://github.com/jackp5150)) - Added redirect from /lakehouse - LAKEHOUSE to / - DEFAULT

## 0.1.8

### Patch Changes

- [#4425](https://github.com/finos/legend-studio/pull/4425) [`6c64fa6`](https://github.com/finos/legend-studio/commit/6c64fa6d73c2d22f12a884e8dc27ad06e8ee306a) ([@travisstebbins](https://github.com/travisstebbins)) - Fix LegendMarketplaceBaseStore being initialized multiple times

## 0.1.7

### Patch Changes

- [#4420](https://github.com/finos/legend-studio/pull/4420) [`7a5bd64`](https://github.com/finos/legend-studio/commit/7a5bd641161695bd50b3c1220f855ffb4e4b565f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove need to bild graph when building V1_DataProduct

- [#4369](https://github.com/finos/legend-studio/pull/4369) [`b2d8169`](https://github.com/finos/legend-studio/commit/b2d8169f9e649f2fbfa141884283fb62481df9cb) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor marketplace state code

## 0.1.6

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#4378](https://github.com/finos/legend-studio/pull/4378) [`e730da2`](https://github.com/finos/legend-studio/commit/e730da2909e9bdc9129322f16515ec4413d0fa1a) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: initial support for lakehouse consumer

### Patch Changes

- [#4375](https://github.com/finos/legend-studio/pull/4375) [`07f8059`](https://github.com/finos/legend-studio/commit/07f80595aeac2b7ba4d2fe61ab8ff97810710478) ([@travisstebbins](https://github.com/travisstebbins)) - Add Legend Marketplace data product support section

- [#4350](https://github.com/finos/legend-studio/pull/4350) [`74ae874`](https://github.com/finos/legend-studio/commit/74ae874018cb9a82e18b14cc8bb6ed17faa1ad16) ([@travisstebbins](https://github.com/travisstebbins)) - Fix handling of new DataProduct icon format

## 0.0.72

### Patch Changes

- [#4370](https://github.com/finos/legend-studio/pull/4370) [`4c40aaf`](https://github.com/finos/legend-studio/commit/4c40aafdc8e4559215c4f4009a57dfd7f30113dd) ([@jackp5150](https://github.com/jackp5150)) - Refactored terminal code to utilize data product functions

## 0.0.71

### Patch Changes

- [#4368](https://github.com/finos/legend-studio/pull/4368) [`1a6bc57`](https://github.com/finos/legend-studio/commit/1a6bc578a6cbf84f60b7260f57ae1a3604807e3e) ([@travisstebbins](https://github.com/travisstebbins)) - Fix determining if a user is a member of a contract

## 0.0.70

### Patch Changes

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Add comprehensive unit tests for LakehouseDataProduct component, covering different data product origin types (SDLC and AdHoc deployments) and contract states (no contracts, pending approvals, approved).

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Add LakehouseDataProduct tests

## 0.0.69

## 0.0.68

### Patch Changes

- [#4341](https://github.com/finos/legend-studio/pull/4341) [`f526aad`](https://github.com/finos/legend-studio/commit/f526aad608422b0485f53d6df598e0790c226d2f) ([@travisstebbins](https://github.com/travisstebbins)) - Added Terminals viewing by id

- [#4344](https://github.com/finos/legend-studio/pull/4344) [`2644280`](https://github.com/finos/legend-studio/commit/264428098cf3244f6f42c198468d1e62c92cae92) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance contracts and subscriptions UI/UX

## 0.0.67

### Patch Changes

- [#4337](https://github.com/finos/legend-studio/pull/4337) [`9d3cf25`](https://github.com/finos/legend-studio/commit/9d3cf25ddee972b9c77b21bc4302a7bbafe2f014) ([@travisstebbins](https://github.com/travisstebbins)) - Fix System Account data contract creation requests

## 0.0.66

### Patch Changes

- [#4330](https://github.com/finos/legend-studio/pull/4330) [`fc4e7b0`](https://github.com/finos/legend-studio/commit/fc4e7b0a2a844a6518490e867e0e53c449827425) ([@travisstebbins](https://github.com/travisstebbins)) - Redesign Marketplace Lakehouse home page

- [#4332](https://github.com/finos/legend-studio/pull/4332) [`24e7f03`](https://github.com/finos/legend-studio/commit/24e7f03e4536c28b8293ef71e43808d96179fe1d) ([@travisstebbins](https://github.com/travisstebbins)) - Use new lite data contracts API

## 0.0.65

## 0.0.64

### Patch Changes

- [#4289](https://github.com/finos/legend-studio/pull/4289) [`220021b`](https://github.com/finos/legend-studio/commit/220021bf415ad83f879b666813204fcad521e504) ([@travisstebbins](https://github.com/travisstebbins)) - DataProductViewer UI enhancements

- [#4311](https://github.com/finos/legend-studio/pull/4311) [`c4dd622`](https://github.com/finos/legend-studio/commit/c4dd6222765b66ba76d554c32d2e6d2d8f2186cd) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for Enterprise Access Point Groups

## 0.0.63

### Patch Changes

- [#4275](https://github.com/finos/legend-studio/pull/4275) [`b7d27c0`](https://github.com/finos/legend-studio/commit/b7d27c0f2bdf022953ce9d9c9f514a4734c7eada) ([@travisstebbins](https://github.com/travisstebbins)) - Fetch Lakehouse DataProducts from new endpoint

- [#4303](https://github.com/finos/legend-studio/pull/4303) [`f88c90f`](https://github.com/finos/legend-studio/commit/f88c90f8c591e1d96a4fca126bbec6a0d994a115) ([@travisstebbins](https://github.com/travisstebbins)) - Remove left side navigation bar from DataProduct page

- [#4292](https://github.com/finos/legend-studio/pull/4292) [`80caee6`](https://github.com/finos/legend-studio/commit/80caee66b47f8d75bd7173b09fd3fd6a01d01d27) ([@travisstebbins](https://github.com/travisstebbins)) - Contract viewer UI/UX enhancements

- [#4307](https://github.com/finos/legend-studio/pull/4307) [`4fd1c9b`](https://github.com/finos/legend-studio/commit/4fd1c9b7fa7a9c683edb87ebf7d3c0534467ce94) ([@travisstebbins](https://github.com/travisstebbins)) - Update Marketplace font

- [#4296](https://github.com/finos/legend-studio/pull/4296) [`95a871e`](https://github.com/finos/legend-studio/commit/95a871e45a7f66cc384e5caddf70040cd6787156) ([@travisstebbins](https://github.com/travisstebbins)) - Entitlements Dashboard consumer type UI/UX improvements

## 0.0.62

## 0.0.61

## 0.0.60

### Patch Changes

- [#4288](https://github.com/finos/legend-studio/pull/4288) [`5d02840`](https://github.com/finos/legend-studio/commit/5d02840b3862f4bd3983cd259605c10c87a8b2d4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix user access endpoint and DataProduct name comparison for contracts

## 0.0.59

## 0.0.58

## 0.0.57

## 0.0.56

### Patch Changes

- [#4258](https://github.com/finos/legend-studio/pull/4258) [`633cb47`](https://github.com/finos/legend-studio/commit/633cb47bcc6f7d879b87d3855e7be7f3dd8b6f5a) ([@travisstebbins](https://github.com/travisstebbins)) - Fix proprietary contract viewer

- [#4260](https://github.com/finos/legend-studio/pull/4260) [`77f3efc`](https://github.com/finos/legend-studio/commit/77f3efc5618e6894ebef3f18309295bdb55198ee) ([@travisstebbins](https://github.com/travisstebbins)) - Add comprehensive tests for LakehouseAdmin component covering contracts and subscriptions tabs

## 0.0.55

### Patch Changes

- [#4255](https://github.com/finos/legend-studio/pull/4255) [`f6c4a71`](https://github.com/finos/legend-studio/commit/f6c4a71a55ed60904efbda7a1e0eef50537604f3) ([@travisstebbins](https://github.com/travisstebbins)) - Fix showing rejected contracts and multi-target user contracts

## 0.0.54

## 0.0.53

### Patch Changes

- [#4245](https://github.com/finos/legend-studio/pull/4245) [`2d5d042`](https://github.com/finos/legend-studio/commit/2d5d0429f910b385c4c3217fb939362981617c0b) ([@travisstebbins](https://github.com/travisstebbins)) - Handle Lakehouse proprietary organizational scopes with extensions

- [#4238](https://github.com/finos/legend-studio/pull/4238) [`8144ada`](https://github.com/finos/legend-studio/commit/8144ada4de73c76fb6c99fdd82e16384b8e563bc) ([@travisstebbins](https://github.com/travisstebbins)) - Add tests for MarketplaceLakehouseHome

## 0.0.52

### Patch Changes

- [#4240](https://github.com/finos/legend-studio/pull/4240) [`7b916e4`](https://github.com/finos/legend-studio/commit/7b916e44be2884573eae25919ed153c864f41ad7) ([@travisstebbins](https://github.com/travisstebbins)) - Fix Lakehouse APG table heights

## 0.0.51

### Patch Changes

- [#4230](https://github.com/finos/legend-studio/pull/4230) [`3c87bc2`](https://github.com/finos/legend-studio/commit/3c87bc20dc05c9e5ec5aba4f1db574d2d6773ca0) ([@travisstebbins](https://github.com/travisstebbins)) - Fix V1_IngestEnvironment inheritance and errors when fetching ingest environment details

## 0.0.50

### Patch Changes

- [#4226](https://github.com/finos/legend-studio/pull/4226) [`b2bbb5f`](https://github.com/finos/legend-studio/commit/b2bbb5fdde631080dba344b5b77fadf8316af108) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse small UI improvements

- [#4222](https://github.com/finos/legend-studio/pull/4222) [`a05bd6e`](https://github.com/finos/legend-studio/commit/a05bd6e32590a254bb6d6a196a8433bd9e0e2800) ([@bojja-gs](https://github.com/bojja-gs)) - ### Major Changes:

  - **Data Products Integration**: Added functionality to fetch data products from the backend API and display them in the application. This includes handling filters and populating providers dynamically.
  - **Card Styles Update**: Enhanced the card component styles to support hover effects, including sliding up the description (`moreInfo`) and ensuring it spans the entire card. Fixed issues with overlapping content and improved responsiveness.
  - **Vendor Data Page Search**: Implemented search functionality in the vendor data page, allowing users to filter and retrieve relevant data products based on their criteria. This includes integrating backend APIs and handling search filters efficiently.

- [#4221](https://github.com/finos/legend-studio/pull/4221) [`41b6d52`](https://github.com/finos/legend-studio/commit/41b6d52833e7736b8db631c98437090d781093ff) ([@travisstebbins](https://github.com/travisstebbins)) - Enhance Lakehouse pending requests view

- [#4227](https://github.com/finos/legend-studio/pull/4227) [`677f9b2`](https://github.com/finos/legend-studio/commit/677f9b23b5334eb53278d5de92f4ed985eed503e) ([@travisstebbins](https://github.com/travisstebbins)) - Remove erroneous text in LakehouseEntitlements

## 0.0.49

## 0.0.48

### Patch Changes

- [#4211](https://github.com/finos/legend-studio/pull/4211) [`6137ae8`](https://github.com/finos/legend-studio/commit/6137ae89e51c4ff0b2aff6642c5836b1579843e4) ([@travisstebbins](https://github.com/travisstebbins)) - Update Lakehouse filters and save to local storage

## 0.0.47

### Patch Changes

- [#4207](https://github.com/finos/legend-studio/pull/4207) [`439db8b`](https://github.com/finos/legend-studio/commit/439db8bb99e63c6c83f8a2738c776cfb1255ad6e) ([@travisstebbins](https://github.com/travisstebbins)) - Use new Lakehouse contract creation endpoint

## 0.0.46

### Patch Changes

- [#4205](https://github.com/finos/legend-studio/pull/4205) [`ca74ba8`](https://github.com/finos/legend-studio/commit/ca74ba8c96a7cb4bf0b47cff520f68db09fd10ba) ([@travisstebbins](https://github.com/travisstebbins)) - Differentiate ingest environment classifications on Lakehouse home

- [#4203](https://github.com/finos/legend-studio/pull/4203) [`1b03b68`](https://github.com/finos/legend-studio/commit/1b03b682e9fdf0571ba8c4532ed1c6de8d8ceb63) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse allow entitled user to request entitlements for others

## 0.0.45

### Patch Changes

- [#4196](https://github.com/finos/legend-studio/pull/4196) [`0e087a1`](https://github.com/finos/legend-studio/commit/0e087a1becf4288581554e4ac919327a9fc73fa4) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse data product viewer

- [#4197](https://github.com/finos/legend-studio/pull/4197) [`79a8c34`](https://github.com/finos/legend-studio/commit/79a8c34a589db169a3759907500f036b559e87b4) ([@travisstebbins](https://github.com/travisstebbins)) - Rename Legend Lakehouse/Lakehouse Marketplace to Legend Marketplace

- [#4201](https://github.com/finos/legend-studio/pull/4201) [`2e0e9b1`](https://github.com/finos/legend-studio/commit/2e0e9b1e9cac94606437d7fcea29790cb87fbeec) ([@travisstebbins](https://github.com/travisstebbins)) - Add Lakehouse callback page

- [#4200](https://github.com/finos/legend-studio/pull/4200) [`a21ffc0`](https://github.com/finos/legend-studio/commit/a21ffc0dc65764a0673871f923413c3b7a17403b) ([@travisstebbins](https://github.com/travisstebbins)) - Add flag to disable Marketplace pages

- [#4199](https://github.com/finos/legend-studio/pull/4199) [`485cad3`](https://github.com/finos/legend-studio/commit/485cad3c674ce7ce625a10bc0617c87f82e34743) ([@travisstebbins](https://github.com/travisstebbins)) - Move All Contracts and Subscriptions pages to new Lakehouse admin page

- [#4191](https://github.com/finos/legend-studio/pull/4191) [`5ae1770`](https://github.com/finos/legend-studio/commit/5ae1770e74638484fc405915876587122c80d3b9) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse Entitlements page

## 0.0.44

## 0.0.43

### Patch Changes

- [#4172](https://github.com/finos/legend-studio/pull/4172) [`42c8423`](https://github.com/finos/legend-studio/commit/42c8423300e852b237f938c4ccf7227a82a38d15) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - add product tile/description to product viewer

## 0.0.42

### Patch Changes

- [#4163](https://github.com/finos/legend-studio/pull/4163) [`ba8bc32`](https://github.com/finos/legend-studio/commit/ba8bc32f12c58e41e94381362ef7da272ff37480) ([@travisstebbins](https://github.com/travisstebbins)) - Add lakehouse unknown type logo

## 0.0.41

### Patch Changes

- [#4158](https://github.com/finos/legend-studio/pull/4158) [`540acc7`](https://github.com/finos/legend-studio/commit/540acc7f3a672c06621637d434d595b3f82f152d) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with sandbox data products not showing title or description

## 0.0.40

### Patch Changes

- [#4152](https://github.com/finos/legend-studio/pull/4152) [`f52f1a5`](https://github.com/finos/legend-studio/commit/f52f1a5deaac02043d283f724be85debd88b55f4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with refreshing data contract

## 0.0.39

## 0.0.38

### Patch Changes

- [#4146](https://github.com/finos/legend-studio/pull/4146) [`2e317b1`](https://github.com/finos/legend-studio/commit/2e317b187ffa36f9b969a3e818ed8968913d3506) ([@travisstebbins](https://github.com/travisstebbins)) - Improve subscription snowflake account selector

## 0.0.37

### Patch Changes

- [#4136](https://github.com/finos/legend-studio/pull/4136) [`e38a75f`](https://github.com/finos/legend-studio/commit/e38a75f52318a1d20f36b95b2dc0e11dc435fedb) ([@travisstebbins](https://github.com/travisstebbins)) - Add temporary dummy data products to Lakehouse home

- [#4141](https://github.com/finos/legend-studio/pull/4141) [`9d38fe3`](https://github.com/finos/legend-studio/commit/9d38fe3706dd6c0df39115e44d79a4e57b57b4d9) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse contract viewer improvements

## 0.0.36

### Patch Changes

- [#4118](https://github.com/finos/legend-studio/pull/4118) [`eb16c88`](https://github.com/finos/legend-studio/commit/eb16c885808b782ffb397fc7c95a15e6cf1499b2) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse improve subscriptions flow

## 0.0.35

### Patch Changes

- [#4130](https://github.com/finos/legend-studio/pull/4130) [`71bcb9c`](https://github.com/finos/legend-studio/commit/71bcb9cafbcdfe8cc19c5647c66bce7369d393c0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse Home UI/UX Improvements + Sandbox DataProduct viewer

## 0.0.34

## 0.0.33

## 0.0.32

## 0.0.31

### Patch Changes

- [#4105](https://github.com/finos/legend-studio/pull/4105) [`c034855`](https://github.com/finos/legend-studio/commit/c03485552bf7fe0382f88bf99547e4421e075bf0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse entitlements improve approver flow

## 0.0.30

### Patch Changes

- [#4102](https://github.com/finos/legend-studio/pull/4102) [`2f5db54`](https://github.com/finos/legend-studio/commit/2f5db54c7cba38503f0f05d771bb4e1015b300b8) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse pending entitlements contract flow improvements (consumer perspective)

## 0.0.29

### Patch Changes

- [#4097](https://github.com/finos/legend-studio/pull/4097) [`3925904`](https://github.com/finos/legend-studio/commit/39259043f783c1992b95744c1c6e04d19a0521b0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse entitlements consumer improvements

## 0.0.28

### Patch Changes

- [#4086](https://github.com/finos/legend-studio/pull/4086) [`b4ea16d`](https://github.com/finos/legend-studio/commit/b4ea16d18f9e8b87e043a70b024794a2ff22e816) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse Home UI/UX

## 0.0.27

### Patch Changes

- [#4082](https://github.com/finos/legend-studio/pull/4082) [`43033ff`](https://github.com/finos/legend-studio/commit/43033ff2eb955fa5e24a8d5c37449172a25be486) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse unify styling and add "All Contracts" tab

## 0.0.26

### Patch Changes

- [#4077](https://github.com/finos/legend-studio/pull/4077) [`daa2cda`](https://github.com/finos/legend-studio/commit/daa2cda80ae8ac7a5c4bd8ba9b91b11da90dd2d5) ([@kelly-thai](https://github.com/kelly-thai)) - Add terminal vendors to home page, make Vendor Data radio buttons functional, add tooltip to Add-On vendors, fix header for Vendor Details page

## 0.0.25

### Patch Changes

- [#4074](https://github.com/finos/legend-studio/pull/4074) [`d07da97`](https://github.com/finos/legend-studio/commit/d07da9724640c4e202e2a5726380716364877eac) ([@travisstebbins](https://github.com/travisstebbins)) - Simplify Marketplace header component and fix Lakehouse header styling

## 0.0.24

### Patch Changes

- [#4037](https://github.com/finos/legend-studio/pull/4037) [`23134c0`](https://github.com/finos/legend-studio/commit/23134c0d5d741576fb0121284c2f784144da7060) ([@kelly-thai](https://github.com/kelly-thai)) - Added Vendor Details page for Open-Sourced Marketplace

- [#4068](https://github.com/finos/legend-studio/pull/4068) [`519701f`](https://github.com/finos/legend-studio/commit/519701f97e7eb1d241553f4de86a4884a68d30c8) ([@kelly-thai](https://github.com/kelly-thai)) - Added Subscriptions page for Open Sourced Marketplace

## 0.0.23

## 0.0.22

## 0.0.21

### Patch Changes

- [#4058](https://github.com/finos/legend-studio/pull/4058) [`d4f85fd`](https://github.com/finos/legend-studio/commit/d4f85fd4535822cb0cb54bcab4a63197bd7f92e1) ([@kelly-thai](https://github.com/kelly-thai)) - Updating build config to include legend-code-editor

- [#4053](https://github.com/finos/legend-studio/pull/4053) [`39b52e6`](https://github.com/finos/legend-studio/commit/39b52e6f8d596969f4617cd30a4117f646ad2f06) ([@travisstebbins](https://github.com/travisstebbins)) - Don't allow changing snowflake region when creating new lakehouse subscription

- [#4057](https://github.com/finos/legend-studio/pull/4057) [`ae6c4aa`](https://github.com/finos/legend-studio/commit/ae6c4aa11cd5308aa8bff2ea3442ba9ebf0e29be) ([@travisstebbins](https://github.com/travisstebbins)) - Refactor/unify marketplace components and styling

- [#4059](https://github.com/finos/legend-studio/pull/4059) [`0276307`](https://github.com/finos/legend-studio/commit/0276307cd5dadc81af9e6ab0710c1137ae885a5b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - - clean up on components/states in entitlements viewers

  - add open directory and application view to task and contract view
  - Improve tests for grid details
  - Use `getTasks` to show tasks even if task not pending review by current user
  - Use `getContractTasks` to show pending tasks for contracts

- [#4051](https://github.com/finos/legend-studio/pull/4051) [`22ec536`](https://github.com/finos/legend-studio/commit/22ec536547e0e7adf01738e70ca77f63fd0cb1ad) ([@kelly-thai](https://github.com/kelly-thai)) - Add notification styling for marketplace, fix button css for access points, and add more info dropdown with grammar

## 0.0.20

### Patch Changes

- [#4048](https://github.com/finos/legend-studio/pull/4048) [`3f6b197`](https://github.com/finos/legend-studio/commit/3f6b1972c86f5bfcacc8f682b6c8a11fd38db360) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Wire up create contract from data product

- [#4049](https://github.com/finos/legend-studio/pull/4049) [`5ba2db2`](https://github.com/finos/legend-studio/commit/5ba2db24c42a89427576b52621a72b6fbcc96299) ([@kelly-thai](https://github.com/kelly-thai)) - Updated contract and task page styling

- [#4046](https://github.com/finos/legend-studio/pull/4046) [`bf7a818`](https://github.com/finos/legend-studio/commit/bf7a81898ac25238441b5e414ce309df0278857d) ([@kelly-thai](https://github.com/kelly-thai)) - Added tabs to entitlement page, and fixed formatting of vendor card titles

- [#4050](https://github.com/finos/legend-studio/pull/4050) [`10b3b7f`](https://github.com/finos/legend-studio/commit/10b3b7f20370bdbf396a26186d8d02dd18bd19e5) ([@travisstebbins](https://github.com/travisstebbins)) - Add Lakehouse subscriptions page

## 0.0.19

### Patch Changes

- [#4038](https://github.com/finos/legend-studio/pull/4038) [`ee923c7`](https://github.com/finos/legend-studio/commit/ee923c7ae2eb62c4cdef2733fead5e8e825ebaa8) ([@kelly-thai](https://github.com/kelly-thai)) - Fixed styling for Lakehouse page, added search bar and filter checkboxes

- [#4041](https://github.com/finos/legend-studio/pull/4041) [`6f6dfe9`](https://github.com/finos/legend-studio/commit/6f6dfe9d1951c53909444a9f7337a058234ca808) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add entitlements page + taskId + contractId info page

## 0.0.18

### Patch Changes

- [#4029](https://github.com/finos/legend-studio/pull/4029) [`1be1d4d`](https://github.com/finos/legend-studio/commit/1be1d4db04caa8bc1ae6576c83c229e97b65ec35) ([@kelly-thai](https://github.com/kelly-thai)) - Open source Vendor Data page for Marketplace

## 0.0.17

### Patch Changes

- [#4032](https://github.com/finos/legend-studio/pull/4032) [`65734e9`](https://github.com/finos/legend-studio/commit/65734e9e8397a00f0ed50a86042d7c024fe36f61) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show data product page when clicked on (data access with access groups)

## 0.0.16

## 0.0.15

### Patch Changes

- [#4024](https://github.com/finos/legend-studio/pull/4024) [`4545656`](https://github.com/finos/legend-studio/commit/4545656bb3887ccd9a1a11250c6bcc514c169978) ([@travisstebbins](https://github.com/travisstebbins)) - Add OAuth support to Marketplace app

## 0.0.14

## 0.0.13

## 0.0.12

### Patch Changes

- [#4010](https://github.com/finos/legend-studio/pull/4010) [`f0111cf`](https://github.com/finos/legend-studio/commit/f0111cf28045129a7bc27e06d3c0b285b0d8ffb0) ([@travisstebbins](https://github.com/travisstebbins)) - Marketplace Search Results page

- [#4013](https://github.com/finos/legend-studio/pull/4013) [`b11c369`](https://github.com/finos/legend-studio/commit/b11c3698da37d0af502556365f13aec5c62d4729) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Basic view of all data products

- [#4006](https://github.com/finos/legend-studio/pull/4006) [`aa70eff`](https://github.com/finos/legend-studio/commit/aa70eff09347e043ca3af66767e4ad94d6f09a90) ([@travisstebbins](https://github.com/travisstebbins)) - Create Legend Marketplace home page

## 0.0.11

### Patch Changes

- [#3994](https://github.com/finos/legend-studio/pull/3994) [`036e2d4`](https://github.com/finos/legend-studio/commit/036e2d4c3022461d39167b88e0259303e4572a4c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - rename from catalog

## 0.0.10

### Patch Changes

- [#3993](https://github.com/finos/legend-studio/pull/3993) [`12bcb4f`](https://github.com/finos/legend-studio/commit/12bcb4f10ae014f327bb99aab5c6dbb7bcd67342) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Rename legend catalog to Legend Marketplace

## 0.0.9

## 0.0.8

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2

### Patch Changes

- [#3921](https://github.com/finos/legend-studio/pull/3921) [`e922e07`](https://github.com/finos/legend-studio/commit/e922e076cfd1e8e750ccd898f09360abf224cbfe) ([@travisstebbins](https://github.com/travisstebbins)) - Add initial code for Legend Catalog
