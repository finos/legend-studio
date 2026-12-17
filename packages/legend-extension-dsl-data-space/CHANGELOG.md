# @finos/legend-extension-dsl-data-space

## 10.4.287

## 10.4.286

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

- [#6027](https://github.com/finos/legend-studio/pull/6027) [`015ea81`](https://github.com/finos/legend-studio/commit/015ea81fbde8c37db9a119c4997106070a7311d8) ([@kelly-thai](https://github.com/kelly-thai)) - Fix data space execution context switch not changing the selected entity when the entity is only mapped in the new execution context, and fix the minimal graph build failing on data spaces with support info.

- [#6029](https://github.com/finos/legend-studio/pull/6029) [`272b43c`](https://github.com/finos/legend-studio/commit/272b43c1d32291c59805e12b47607c0be1506539) ([@deekshith98](https://github.com/deekshith98)) - Marketplace: add a Topics filter to the Data Spaces search results page. Topics are typed in and applied with Enter (comma-separated values accepted), shown as removable chips, and sent to search as a `topics` filter; results match any of the selected topics. Topics carry over when searching for something new, while the other filters still reset; "Clear all" removes them, and the taxonomy counts refresh when they change. The selected topics are kept in the page URL as a comma-separated `topics` param, so a filtered search can be linked to (see `generateLakehouseSearchResultsRoute`).

  DataSpace viewer: show a DataSpace's topics right under its status badges (Verified, In Development, External), above the description. On Marketplace each topic is a link that opens the Data Spaces search for it in a new tab; hosts without a search, such as Studio, show them as plain text.

## 10.4.285

## 10.4.284

## 10.4.283

## 10.4.282

## 10.4.281

## 10.4.280

## 10.4.279

## 10.4.278

## 10.4.277

### Patch Changes

- [#5950](https://github.com/finos/legend-studio/pull/5950) [`b5d5344`](https://github.com/finos/legend-studio/commit/b5d534484c176f39e211e2222fe0b9be4dcb7be3) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `react-router` and `react-router-dom` to `7.18.5`. `generatePath()` now percent-encodes interpolated params (e.g. `:` as `%3A`), so tests that assert on generated paths expect the encoded form.

## 10.4.276

## 10.4.275

## 10.4.274

### Patch Changes

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Share the AI-readiness badge, its tier roadmap and its styles between the data product and data space viewers, take the data product quality level and breakdown types from the quality response model, and count a data product whose columns can't be found as 0% documented, not 100%, so it isn't promoted to Diamond.

## 10.4.273

## 10.4.272

## 10.4.271

## 10.4.270

### Patch Changes

- [#5836](https://github.com/finos/legend-studio/pull/5836) [`14f268d`](https://github.com/finos/legend-studio/commit/14f268d18ddff682f3fde23562d6685806623854) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the data space viewer in Legend Query's data space search: diagrams show again (the Legend Query bootstrap imports the diagram extension's stylesheet again, which it lost in #3132), `Run Query` creates a query on the data space in the chosen execution context instead of doing nothing, and the diagram's description card keeps its text light on its dark overlay in light themes and no longer pads the description out of view.

- [#5839](https://github.com/finos/legend-studio/pull/5839) [`c7aa966`](https://github.com/finos/legend-studio/commit/c7aa9666da3b4661437897174b28bb231097cadf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix `Open in Query` on a service executable in Legend Query's data space search: it opens the service query under Legend Query's base URL (e.g. `/query/create-from-service/...`) instead of a blank page at `/create-from-service/...`.

## 10.4.269

### Patch Changes

- [#5772](https://github.com/finos/legend-studio/pull/5772) [`5da934a`](https://github.com/finos/legend-studio/commit/5da934aeac2fb5c528d7a4e3e43e1bbe0574cf8f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fixed the data space quick start query text forcing a dark code editor theme in the light theme, which turned every code editor in the application dark: it now follows the application theme.

## 10.4.268

### Patch Changes

- [#5760](https://github.com/finos/legend-studio/pull/5760) [`2140c02`](https://github.com/finos/legend-studio/commit/2140c027efc2b96fe7997851237cf44b142135fb) ([@bojja-gs](https://github.com/bojja-gs)) - Fix dataspace viewer header and Quick Start layout bugs:

  - The dataspace title no longer overflows into the AI readiness badge on long titles — the title now shrinks and truncates (with an ellipsis, full name still available via tooltip) instead of overlapping the badge, and a minimum gap between the title and the badge is now guaranteed.
  - Fixed the AI panel resize handle (drag and keyboard) tracking the wrong edge when the viewer is horizontally centered on wide screens, which caused the divider to drift away from the cursor while dragging.
  - Removed a fixed-width layout bug in the Quick Start tab bar that left a large dead gap between the content tabs (e.g. "Column Specifications", "Query") and the right-side action icons (e.g. "Data Access") when few tabs were present.

## 10.4.267

## 10.4.266

## 10.4.265

## 10.4.264

## 10.4.263

### Patch Changes

- [#5651](https://github.com/finos/legend-studio/pull/5651) [`c3618c1`](https://github.com/finos/legend-studio/commit/c3618c1c0adb70d18d262d51b2a09e5dd887116b) ([@jackp5150](https://github.com/jackp5150)) - Adds logic to redirect users in marketplace to the correct url for user-defined related dataspaces from a studio model.

## 10.4.262

## 10.4.261

## 10.4.260

### Patch Changes

- [#5588](https://github.com/finos/legend-studio/pull/5588) [`2f1ad2c`](https://github.com/finos/legend-studio/commit/2f1ad2c75f3bbe89c65cfcbdad380b1699946c12) ([@nikhitabokaria](https://github.com/nikhitabokaria)) - Add support for `LakehouseSingleStoreRuntime` and recognize it as a lakehouse runtime everywhere it matters:

  - Introduce `LakehouseSingleStoreRuntime` (SingleStore, `environment` only) alongside the existing `LakehouseRuntime` (Snowflake, `environment` + `warehouse`, or a `connection`), sharing a new `LakehouseBaseRuntime`/`V1_LakehouseBaseRuntime` base that carries only `environment` -- matching the backend engine's own `LakehouseBaseRuntime` class hierarchy. `warehouse` and `connectionPointer` remain exclusive to `LakehouseRuntime`.
  - Add V1 transformation, builder and serialization support for the new type in `legend-graph`, including a fix to `V1_serializeRuntime`/`V1_deserializeRuntime`'s dispatch order (Lakehouse subtypes must be checked before the generic `V1_EngineRuntime` check, since `V1_LakehouseRuntime` extends it and would otherwise be misclassified).
  - Broaden lakehouse-runtime recognition that's generic to _any_ Lakehouse runtime (mapping-compatibility exemption, change-detection/hashing, compatible-runtime filtering in `legend-query-builder`/`legend-extension-dsl-data-space`, info-modal guards) to `instanceof LakehouseBaseRuntime`, while keeping narrow `instanceof LakehouseRuntime` checks only where behavior genuinely differs (the warehouse field, the connection picker, the type-selector UI, and runtime labels).
  - Split the Studio runtime editor (state + component) into a shared `LakehouseBaseRuntimeEditorState`/`LakehouseBaseRuntimeEditor` plus `LakehouseSingleStoreRuntimeEditorState`/`LakehouseSingleStoreRuntimeEditor` (environment field only) and `LakehouseRuntimeEditorState`/`LakehouseRuntimeEditor` (adds the type toggle, warehouse field and connection picker), and extend new-element creation, `FunctionTestableState` and change-detection to recognize the new type.
  - Extend `LakehouseRuntimeConfigModal` to support editing a `LakehouseSingleStoreRuntime` (environment only, no warehouse field), while preserving the user's previously-persisted Snowflake warehouse preference when applying an env-only change on a single-store runtime, since the persisted user-data blob is fully overwritten rather than merged.
  - Guard against `useAuth()` returning `undefined` (e.g. when rendered outside an `AuthProvider`) before accessing `auth.user?.access_token` in the lakehouse runtime editor, to avoid a runtime crash.
  - Add import-resolution roundtrip tests for `LakehouseRuntime` and `LakehouseSingleStoreRuntime`, and fix the `createModelSchema` field order for both (`environment`/`warehouse` were declared after `mappings`), which violated the ASCII-alphabetical field-ordering convention expected for backend Jackson/GSON compatibility.

## 10.4.259

### Patch Changes

- [#5569](https://github.com/finos/legend-studio/pull/5569) [`404099a`](https://github.com/finos/legend-studio/commit/404099a07781a0a1ba106b5146c8fff79e005b73) ([@jackp5150](https://github.com/jackp5150)) - Added badges and related dataspaces to wiki

- [#5579](https://github.com/finos/legend-studio/pull/5579) [`a28d0df`](https://github.com/finos/legend-studio/commit/a28d0df28d532d6fe22ebc17613824a85930e015) ([@yash0024](https://github.com/yash0024)) - Add a new "Data Product Access" section to the DataSpace viewer that lists every referenced Data Product and lets users request access to all of its Access Point Groups in a single click.

## 10.4.258

### Patch Changes

- [#5553](https://github.com/finos/legend-studio/pull/5553) [`4139dc2`](https://github.com/finos/legend-studio/commit/4139dc24f2c2d539240791cc5a8a3cc4999307ee) ([@yash0024](https://github.com/yash0024)) - Add support for the new `dataSpaceReferencesMetadataInfo` and `executableAccessorInfo` fields returned by the Data Space analytics endpoint. The viewer now uses them to show per-executable "Request Access" controls for the Lakehouse Data Products an executable reaches, and hides the Data Access section entirely for Data Spaces with no execution contexts.

- [#5557](https://github.com/finos/legend-studio/pull/5557) [`fc499ee`](https://github.com/finos/legend-studio/commit/fc499ee0a055455285585e23363d8d667f52653b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Fix data space quality badge tooltip copy: capitalize the first letter of the "missing requirements" sentence, and use `:` instead of `—` as the separator between a tier label and its remaining requirements.

- [#5552](https://github.com/finos/legend-studio/pull/5552) [`2377869`](https://github.com/finos/legend-studio/commit/237786998868ba875603b418f4c73ed60869b059) ([@yash0024](https://github.com/yash0024)) - DataSpace query-builder support for execution contexts backed by a `mappingProvider` and/or with no `defaultRuntime`:

  - Show runtime selector for exec contexts that don't have a defaultRuntime, do not show for one with defaultRuntime (doesn't impact query -- Runtime selector depends on 'Show Runtime Selector' button)

## 10.4.257

### Patch Changes

- [#5541](https://github.com/finos/legend-studio/pull/5541) [`c1442dc`](https://github.com/finos/legend-studio/commit/c1442dcacbc3f15c2aeac1563097a929fd810aa3) ([@jackp5150](https://github.com/jackp5150)) - When there is one execution context, the dropdown text defaults to Run Query. When there are multiple, the dropdown is still present.
  The play button now keys to launch Legend Query under the chosen execution context.
  The View Project dropdown directs to the SDLC Legend Studio project.

- [#5542](https://github.com/finos/legend-studio/pull/5542) [`8d8cf1e`](https://github.com/finos/legend-studio/commit/8d8cf1edc623669a797b6d11fab5bb84e3cd2b74) ([@jackp5150](https://github.com/jackp5150)) - Adds a new single collapse class 'CollapseState' to provide apis to wiki sections to toggle collapsing. Added a component to bundle all collapsing functionality into the chevron icon.

  Deduplicate dataspace functions by having DataSpaceViewerState extend BaseViewerState.

## 10.4.256

### Patch Changes

- [#5531](https://github.com/finos/legend-studio/pull/5531) [`36ce0a5`](https://github.com/finos/legend-studio/commit/36ce0a505791b5a244d17dafa53dadd034d12114) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add an "AI Readiness Badge" documentation-quality indicator (Bronze/Silver/Gold/Platinum/Diamond) to the legacy dataspace viewer header, with Platinum/Diamond tiers also showing an AI-Ready stamp. Quality is scored server-side via the vendor-data-marketplace `doc-quality/dataspace` endpoint.

- [#5532](https://github.com/finos/legend-studio/pull/5532) [`44f05e6`](https://github.com/finos/legend-studio/commit/44f05e62bcb456cd36efe4b7e7599444707155a4) ([@yash0024](https://github.com/yash0024)) - Add sampleValues to data space executables

## 10.4.255

## 10.4.254

### Patch Changes

- [#5513](https://github.com/finos/legend-studio/pull/5513) [`e2d0ffd`](https://github.com/finos/legend-studio/commit/e2d0ffde973b783edad99847ccbcc5b43cac910e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for the `DataSpaceSupportFullInfo` support info type (`_type: 'full'`) on data spaces, including its `DataSpaceLink`, `DataSpaceEmail`, and `DataSpaceExpertise` sub-models.

## 10.4.253

### Patch Changes

- [#5499](https://github.com/finos/legend-studio/pull/5499) [`b97a7c0`](https://github.com/finos/legend-studio/commit/b97a7c0d55a5811408b7d51711d621a3316bc16f) ([@jackp5150](https://github.com/jackp5150)) - Add render and functionality support for embedded ExecutionContextState and swapping between embedded and external states

- [#5498](https://github.com/finos/legend-studio/pull/5498) [`e2d365c`](https://github.com/finos/legend-studio/commit/e2d365c4ca7b84a08fb5691e4a84caacede28d23) ([@yash0024](https://github.com/yash0024)) - Show column documentation for Dataspace Relation executables

- [#5494](https://github.com/finos/legend-studio/pull/5494) [`1fc7bd5`](https://github.com/finos/legend-studio/commit/1fc7bd5b7c3b598e6d6846debfd7a42bd8587a5c) ([@yash0024](https://github.com/yash0024)) - Rename user-facing "Data Product" strings to "Data Space" throughout the Data Space UI so the label matches the concept and no longer collides with the Lakehouse Data Product concept:

  - Data Space viewer header ("Verified Data Space" badge, "Query Data Space" action) and info panel labels/tooltips ("Data Space", "Click to View Data Space", "Edit Data Space", "View Data Space").
  - Data Space query builder setup panel: header label, `title`/`placeholder` on the selector and copy-link button, and the "Open advanced search for data space..." tooltip.
  - Data Space advanced search modal: title, search placeholder, snapshot-toggle tooltip, and load-failure message.
  - "Current Data Space" filter option contributed by the plugin to the query loader / template-query filters.
  - Command palette entries for the Data Space diagram viewer (recenter, zoom/view/pan tools, next/previous diagram, toggle description) and the models documentation search.
  - Data Space analysis status messages and validation errors surfaced from the graph manager and protocol processor plugin (e.g. `Analyzing data space...`, `Fetching data space analysis result from cache...`, `Fetching data space artifacts from cache...`, `Can't fetch data space analysis result cache: ...`, `Can't find data space element ...`, `Can't build data space executable`, `Can't transform data space support info`, `Can't include data space '<path>' in a mapping: ...`, `Data space support email 'address' field is missing or empty`, etc.).

  Strings that genuinely refer to the Lakehouse `DataProduct` element (e.g. the "mapping provider" backing a Data Space execution context in `DataSpaceExecutionContextViewer`) are intentionally unchanged, as are endpoint URLs and telemetry trace names.

- [#5505](https://github.com/finos/legend-studio/pull/5505) [`ab67d1b`](https://github.com/finos/legend-studio/commit/ab67d1b4ff5e197c6928c37b53fc6d599317fde3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataSpace operational metadata end-to-end support and align DataProduct/DataSpace operational metadata models around shared `OperationalMetadata` types across metamodel and V1 protocol transformations.

- [#5504](https://github.com/finos/legend-studio/pull/5504) [`18e2d85`](https://github.com/finos/legend-studio/commit/18e2d8516c5c5739250599495cc1ccb22c1aa240) ([@jackp5150](https://github.com/jackp5150)) - Adds a CollapseState to DataSpaceLayoutState which is accessible by each wiki section through the DataSpaceViewerState. This class manages the collapse state for each wiki section of the DataSpaceViewer.

## 10.4.252

### Patch Changes

- [#5491](https://github.com/finos/legend-studio/pull/5491) [`a8c5a84`](https://github.com/finos/legend-studio/commit/a8c5a84db7cf61a1d584ddde55c19f8751911e29) ([@jackp5150](https://github.com/jackp5150)) - Adjust UI to reflect accessing mappings through a Data Product instead of a concrete mapping. Add fallbacks to protect against NPEs.

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Make the data space viewer resilient to partial analytics results returned by the engine:

  - `defaultExecutionContext`, `defaultRuntime`, `compatibleRuntimes`, and executable `result` are now optional on both the analytics metamodel and V1 protocol. `executableReturnType` is preserved end-to-end.
  - The runtime dropdown is hidden when the selected execution context has no `defaultRuntime`, and the data-access panel/Legend AI integration handle a missing execution context and runtime.
  - Added `DataSpaceMappingProviderAccessState` and cache mapping-provider access states in `DataSpaceViewerState` keyed by data product path, with a Refresh button next to the execution context selector to re-run the access lookup on demand.

- [#5482](https://github.com/finos/legend-studio/pull/5482) [`85bbec3`](https://github.com/finos/legend-studio/commit/85bbec3dbd544282958959b6920bb48ed86ed8e5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add info to dataSpace Analytics

## 10.4.251

## 10.4.250

## 10.4.249

### Patch Changes

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Resolve data space context for the Intelligence & Agents tab from the data space analysis instead of opening a product viewer, so a failed load no longer raises a data product notification at an Agents tab user.

  The model context a data space builds now also lists its own callable functions, capped at twenty, which reaches the data space page as well.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Legend Marketplace **Intelligence & Agents** tab: route data product and data space questions through the shared Legend AI pipeline for query generation, execution and analysis, auto-routing to the Legend AI Orchestrator when a SQL attempt dead-ends, and protect the `/agents` route so its OIDC token stays refreshed.

  Adds question-driven value grounding, a join overlap probe, a deterministic access point catalog, Python and Open-in-DataCube actions, and telemetry. The probe runs wherever the shared pipeline runs, so the data product and data space pages pay it too.

- [#5465](https://github.com/finos/legend-studio/pull/5465) [`7f5bef3`](https://github.com/finos/legend-studio/commit/7f5bef3c861490e0ba8426dc95f37c1e60b8b815) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Updated the data product analytics builder to reflect the newly updated protocol shape

## 10.4.248

### Patch Changes

- [#5453](https://github.com/finos/legend-studio/pull/5453) [`6eb07be`](https://github.com/finos/legend-studio/commit/6eb07bee43dd02a56c617c2d6d58a18a1577b47b) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Introduce the Legend AI agent chat panel to the Legend Query : the bundled Legend Query application picks up the `legendAI.agentURL` configuration, the query editor header exposes a Legend AI agent chat toggle gated by that configuration, and the query builder replaces the previous Legend AI query chat with the new agent chat panel, Agent chat telemetry is moved into a dedicated `LegendQueryAgentChatTelemetryHelper`, and a plugin extension is added so extra metadata (e.g. agent chat trace id) can be attached to query run launch/success/failure/cancel telemetry.

## 10.4.247

## 10.4.246

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Make execution contexts, their default mapping/runtime, and `executionContextKey` optional on Data Products, and add a `mappingProvider` alternative to `mapping` on execution contexts (resolved via a referenced Data Product's model access point group). Harden query-builder/graph-manager helpers accordingly.

## 10.4.245

## 10.4.244

## 10.4.243

### Patch Changes

- [#5417](https://github.com/finos/legend-studio/pull/5417) [`b7312d7`](https://github.com/finos/legend-studio/commit/b7312d781d6080a7903dca1cd6c006d9385039f5) ([@bojja-gs](https://github.com/bojja-gs)) - Make the Legend AI chat launcher a floating, draggable button so it can be moved clear of transient notifications in the bottom-right corner. The launcher docks to the nearest viewport corner when dropped, re-clamps itself on window resize, distinguishes a drag from a click, and opens the chat on a plain click. Long data product names are now truncated with an ellipsis in the chat header (so the minimize/close actions stay visible) and in the launcher's hover label.

## 10.4.242

## 10.4.241

### Patch Changes

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

## 10.4.240

## 10.4.239

## 10.4.238

## 10.4.237

## 10.4.236

## 10.4.235

## 10.4.234

### Patch Changes

- [#5318](https://github.com/finos/legend-studio/pull/5318) [`9973d05`](https://github.com/finos/legend-studio/commit/9973d05d7ac130d9323b61fa7701cd77003bc74e) ([@bojja-gs](https://github.com/bojja-gs)) - Add optional `onLogTelemetryEvent` hook on `LegendAIChat` and emit `legend-ai.*` events (assistant opened, question asked, response received, feedback submitted) from the data product and data space viewers. Only non-sensitive metadata is logged — never the raw question text or queried values.

## 10.4.233

## 10.4.232

### Patch Changes

- [#5297](https://github.com/finos/legend-studio/pull/5297) [`f07d638`](https://github.com/finos/legend-studio/commit/f07d638e0ecd5db3847bebd597cf37cfaee4af23) ([@TharunRajeev](https://github.com/TharunRajeev)) - Improve Legend Marketplace AI and Legend AI orchestrator with access point querying, better model context enrichment, and deterministic entity resolution.
  Improve AP queries with advanced analytics embedded on results and ML implementations to pick better AP.

## 10.4.231

## 10.4.230

## 10.4.229

## 10.4.228

### Patch Changes

- [#5262](https://github.com/finos/legend-studio/pull/5262) [`57b77a4`](https://github.com/finos/legend-studio/commit/57b77a4515a9f512643c950fe7c020e7a75cdcfb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Chrome tab OOM crash when opening a multi execution context DataSpace in Legend Query.

  The depot `GET /generations/{groupId}/{artifactId}/{versionId}/types/dataSpace-analytics` endpoint returns artifacts for **every** DataSpace in the project, which for large multi-execution-context projects can exceed 700 MB and OOM the browser tab. The endpoint also supports an `elementPath` query parameter that scopes the response to a single DataSpace; we now pass it through so only the requested DataSpace's artifacts are fetched.

  Changes:

  - `DepotServerClient.getGenerationFilesByType` now accepts an optional `elementPath` argument that is forwarded as an `elementPath` query parameter to narrow the response server-side.
  - `retrieveDataspaceArtifactsCache` now requires a `dataSpacePath` argument and forwards it to the depot endpoint.
  - `V1_DSL_DataSpace_PureGraphManagerExtension.analyzeDataSpaceCoverage` — the unneeded client-side `artifact.path === dataSpacePath` filter is removed; the depot response is already element-scoped.

## 10.4.227

### Patch Changes

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Data space viewer: add Legend AI integration panel with resize handle, keyboard accessibility, service relationship inference, and column enrichment from model docs.

## 10.4.226

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 10.4.225

## 10.4.224

## 10.4.223

## 10.4.222

## 10.4.221

## 10.4.220

## 10.4.219

## 10.4.218

## 10.4.217

## 10.4.216

### Patch Changes

- [#5149](https://github.com/finos/legend-studio/pull/5149) [`1c1342e`](https://github.com/finos/legend-studio/commit/1c1342eb1e13f8d6758e04adfa62b56a6900bf6f) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented Legend Marketplace AI in Data Space and Data Product viewer with Legend AI LLM integration.

## 10.4.215

## 10.4.214

## 10.4.213

## 10.4.212

### Patch Changes

- [#5102](https://github.com/finos/legend-studio/pull/5102) [`846a004`](https://github.com/finos/legend-studio/commit/846a00491bb6632159c483cc148f87ceb8cff229) ([@Rakan1837](https://github.com/Rakan1837)) - Optimize graph builder performance by batching element processing. Instead of scheduling a separate `setTimeout` macrotask per element (which incurs ~4ms minimum delay each), elements are now processed synchronously in batches of 100 with a single event-loop yield between batches. This applies to both entity deserialization (`V1_entitiesToPureModelContextData`) and all graph builder passes (`initializeAndIndexElements`, `buildTypes`, `buildStores`, `buildMappings`, etc.). For large projects this reduces graph build time significantly while still keeping the UI responsive.

  Fix cross-dependency resolution in `initializeAndIndexElements`: split the element indexing into two phases — first index all native elements (mappings, stores, runtimes, etc.) across all inputs, then index all plugin-contributed elements. This ensures plugin elements that resolve references to native elements from other dependencies during their first pass can find them reliably, regardless of input ordering.

  Add regression coverage for cross-dependency resolution where a plugin element depends on native elements from another dependency input, and remove test import-hierarchy suppressions in deserialization batching coverage.

## 10.4.211

## 10.4.210

### Patch Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

## 10.4.209

## 10.4.208

## 10.4.207

## 10.4.206

## 10.4.205

## 10.4.204

## 10.4.203

## 10.4.202

### Patch Changes

- [#4982](https://github.com/finos/legend-studio/pull/4982) [`1d9bed7`](https://github.com/finos/legend-studio/commit/1d9bed7005b3828ce641ef9b7f9f29640b94eaca) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add optional `onQuickStartTabChange` callback to `DataSpaceViewerState` to support telemetry tracking when extension tabs are clicked in the QuickStart section

## 10.4.201

## 10.4.200

### Patch Changes

- [#4961](https://github.com/finos/legend-studio/pull/4961) [`d2e9610`](https://github.com/finos/legend-studio/commit/d2e9610e4f17d6a12273e235446d03506857c757) ([@jackp5150](https://github.com/jackp5150)) - Fixed dataspace execution context dropdown option overlapping

## 10.4.199

## 10.4.198

## 10.4.197

## 10.4.196

## 10.4.195

## 10.4.194

## 10.4.193

## 10.4.192

## 10.4.191

### Patch Changes

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataProductQueryBuilderState and support querying native access points within studio. Disable fetching data products for now in Legend Query.

## 10.4.190

## 10.4.189

## 10.4.188

## 10.4.187

## 10.4.186

## 10.4.185

## 10.4.184

## 10.4.183

## 10.4.182

## 10.4.181

## 10.4.180

## 10.4.179

### Patch Changes

- [#4730](https://github.com/finos/legend-studio/pull/4730) [`517a732`](https://github.com/finos/legend-studio/commit/517a732a5babd906f178c5ba18bda4129a2d4eae) ([@kelly-thai](https://github.com/kelly-thai)) - Add Operational Metadata to Data Product form on studio

## 10.4.178

## 10.4.177

### Patch Changes

- [#4712](https://github.com/finos/legend-studio/pull/4712) [`8d905ce`](https://github.com/finos/legend-studio/commit/8d905ce72a29c190cb495425957d7c4b40eaa067) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented dark theme and light theme with toggle throughout marketplace app

## 10.4.176

## 10.4.175

## 10.4.174

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 10.4.173

### Patch Changes

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Changed to use general diagram viewer and properties

## 10.4.172

## 10.4.171

### Patch Changes

- [#4646](https://github.com/finos/legend-studio/pull/4646) [`9f77df4`](https://github.com/finos/legend-studio/commit/9f77df4a7e1ddff7446197981dbe3248d3986b70) ([@jackp5150](https://github.com/jackp5150)) - Refactored existing model-documentation code into legend-lego

## 10.4.170

## 10.4.169

## 10.4.168

## 10.4.167

## 10.4.166

## 10.4.165

## 10.4.164

## 10.4.163

## 10.4.162

## 10.4.161

## 10.4.160

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 10.4.159

## 10.4.158

## 10.4.157

## 10.4.156

## 10.4.155

## 10.4.154

## 10.4.153

## 10.4.152

## 10.4.151

## 10.4.150

## 10.4.149

## 10.4.148

## 10.4.147

## 10.4.146

## 10.4.145

## 10.4.144

## 10.4.143

## 10.4.142

### Patch Changes

- [#4431](https://github.com/finos/legend-studio/pull/4431) [`ed362b6`](https://github.com/finos/legend-studio/commit/ed362b660bb2f2c2b0b2c9b506bb11de8569981e) ([@travisstebbins](https://github.com/travisstebbins)) - Export V1_deserializeDataSpace function

## 10.4.141

## 10.4.140

## 10.4.139

## 10.4.138

## 10.4.137

## 10.4.136

## 10.4.135

## 10.4.134

### Patch Changes

- [#4388](https://github.com/finos/legend-studio/pull/4388) [`b16899b`](https://github.com/finos/legend-studio/commit/b16899b1935b08bcbbc0f8dba5e110b7e7ebf51c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - default to new TDS for any dataspaces using new lakehouse runtime

## 10.4.133

## 10.4.132

## 10.4.131

### Patch Changes

- [#4375](https://github.com/finos/legend-studio/pull/4375) [`07f8059`](https://github.com/finos/legend-studio/commit/07f80595aeac2b7ba4d2fe61ab8ff97810710478) ([@travisstebbins](https://github.com/travisstebbins)) - Reorder icons and fix icon typo

## 10.4.130

## 10.4.129

## 10.4.128

## 10.4.127

## 10.4.126

## 10.4.125

## 10.4.124

## 10.4.123

## 10.4.122

## 10.4.121

## 10.4.120

## 10.4.119

## 10.4.118

## 10.4.117

## 10.4.116

## 10.4.115

## 10.4.114

## 10.4.113

## 10.4.112

## 10.4.111

## 10.4.110

## 10.4.109

## 10.4.108

## 10.4.107

## 10.4.106

### Patch Changes

- [#4216](https://github.com/finos/legend-studio/pull/4216) [`339ce91`](https://github.com/finos/legend-studio/commit/339ce917b08ec048f5855bcd6ab78cc944f832f1) ([@arpithpotti-gs](https://github.com/arpithpotti-gs)) - New dataspace profile for Power BI artifact generation.

## 10.4.105

## 10.4.104

## 10.4.103

## 10.4.102

## 10.4.101

## 10.4.100

## 10.4.99

## 10.4.98

## 10.4.97

## 10.4.96

## 10.4.95

## 10.4.94

## 10.4.93

## 10.4.92

## 10.4.91

## 10.4.90

## 10.4.89

## 10.4.88

## 10.4.87

## 10.4.86

## 10.4.85

## 10.4.84

## 10.4.83

## 10.4.82

## 10.4.81

## 10.4.80

## 10.4.79

## 10.4.78

## 10.4.77

## 10.4.76

## 10.4.75

## 10.4.74

## 10.4.73

## 10.4.72

## 10.4.71

## 10.4.70

## 10.4.69

## 10.4.68

## 10.4.67

## 10.4.66

## 10.4.65

### Patch Changes

- [#3987](https://github.com/finos/legend-studio/pull/3987) [`2d5c727`](https://github.com/finos/legend-studio/commit/2d5c72769d5786a8c1cb8f54f233c266d8f066f2) ([@kelly-thai](https://github.com/kelly-thai)) - Add support for Data Products in form mode.

## 10.4.64

## 10.4.63

## 10.4.62

## 10.4.61

## 10.4.60

## 10.4.59

## 10.4.58

## 10.4.57

## 10.4.56

## 10.4.55

## 10.4.54

## 10.4.53

## 10.4.52

## 10.4.51

## 10.4.50

## 10.4.49

## 10.4.48

## 10.4.47

## 10.4.46

## 10.4.45

## 10.4.44

## 10.4.43

## 10.4.42

## 10.4.41

## 10.4.40

## 10.4.39

## 10.4.38

## 10.4.37

## 10.4.36

## 10.4.35

## 10.4.34

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 10.4.33

## 10.4.32

## 10.4.31

## 10.4.30

## 10.4.29

## 10.4.28

## 10.4.27

## 10.4.26

## 10.4.25

## 10.4.24

## 10.4.23

## 10.4.22

## 10.4.21

## 10.4.20

## 10.4.19

## 10.4.18

### Patch Changes

- [#3729](https://github.com/finos/legend-studio/pull/3729) [`e282c5a`](https://github.com/finos/legend-studio/commit/e282c5a8bdb3697574aeb66266b42966c08b0cba) ([@kelly-thai](https://github.com/kelly-thai)) - Putting data product on one line

## 10.4.17

## 10.4.16

## 10.4.15

## 10.4.14

## 10.4.13

## 10.4.12

### Patch Changes

- [#3693](https://github.com/finos/legend-studio/pull/3693) [`85053ba`](https://github.com/finos/legend-studio/commit/85053ba06ef38f4017499b09e0b78fda1e12e6b8) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Add queryChatState in QueryBuilderState for aborting previous API requests

## 10.4.11

## 10.4.10

### Patch Changes

- [#3683](https://github.com/finos/legend-studio/pull/3683) [`42b374c`](https://github.com/finos/legend-studio/commit/42b374c56646f89003d49201efcafb69f5555d1d) ([@kelly-thai](https://github.com/kelly-thai)) - Changing instances of Data Space to Data Product in UI

## 10.4.9

## 10.4.8

### Patch Changes

- [#3677](https://github.com/finos/legend-studio/pull/3677) [`9f921df`](https://github.com/finos/legend-studio/commit/9f921df1ca814e464e09a7e76c37d65a7b850ce7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix rendering dependency funtions when loading using minimal graph

## 10.4.7

## 10.4.6

## 10.4.5

### Patch Changes

- [#3660](https://github.com/finos/legend-studio/pull/3660) [`9dd4bf6`](https://github.com/finos/legend-studio/commit/9dd4bf64fdbcfb16e010c9aa6bf89e79aa3c3109) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - leverage minimal graph to build query builder with datsapaces

## 10.4.4

## 10.4.3

## 10.4.2

## 10.4.1

## 10.4.0

### Minor Changes

- [#3488](https://github.com/finos/legend-studio/pull/3488) [`2fa496b`](https://github.com/finos/legend-studio/commit/2fa496bfce04a1bc42d75f2c31febc48a938bcbc) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Use PMCD returned by mapping analysis to build minimal graph for query

## 10.3.86

## 10.3.85

## 10.3.84

## 10.3.83

## 10.3.82

## 10.3.81

## 10.3.80

## 10.3.79

## 10.3.78

## 10.3.77

### Patch Changes

- [#3553](https://github.com/finos/legend-studio/pull/3553) [`ed4abf7`](https://github.com/finos/legend-studio/commit/ed4abf74e827d9fcefd4a835695c205aa7d96c7d) ([@travisstebbins](https://github.com/travisstebbins)) - Allow plugging in different engine implementations into into V1_PureGraphManager

## 10.3.76

## 10.3.75

## 10.3.74

## 10.3.73

### Patch Changes

- [#3542](https://github.com/finos/legend-studio/pull/3542) [`ea81381`](https://github.com/finos/legend-studio/commit/ea813817fc759353c6461621f65d690c0196b921) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - update DataSpaceAnalysisResult metamodel

## 10.3.72

## 10.3.71

## 10.3.70

### Patch Changes

- [#3508](https://github.com/finos/legend-studio/pull/3508) [`ec76548`](https://github.com/finos/legend-studio/commit/ec76548c9c0ee107972b076a95834bd3d4a86a36) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Use the DataSpace analytics result to bypass reading the connection when using PMCD to load the minimal graph

## 10.3.69

## 10.3.68

## 10.3.67

## 10.3.66

## 10.3.65

## 10.3.64

## 10.3.63

### Patch Changes

- [#3487](https://github.com/finos/legend-studio/pull/3487) [`ac83e22`](https://github.com/finos/legend-studio/commit/ac83e223b15de8aa285670bc69e4b200fd8499c8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix resolving elements in packages for fixing in dataspace elements render.

## 10.3.62

## 10.3.61

### Patch Changes

- [#3463](https://github.com/finos/legend-studio/pull/3463) [`2770a48`](https://github.com/finos/legend-studio/commit/2770a48ab539c9724ccb8909c99726510acb4986) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display all dataspace executables in Legend Query

## 10.3.60

## 10.3.59

## 10.3.58

## 10.3.57

## 10.3.56

### Patch Changes

- [#3447](https://github.com/finos/legend-studio/pull/3447) [`7495e91`](https://github.com/finos/legend-studio/commit/7495e916907c85c7c33dd6453bad9af14e2fff43) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Refactor data sapce executable to support use function pointer

## 10.3.55

## 10.3.54

## 10.3.53

## 10.3.52

## 10.3.51

## 10.3.50

## 10.3.49

## 10.3.48

## 10.3.47

### Patch Changes

- [#3394](https://github.com/finos/legend-studio/pull/3394) [`3e857e6`](https://github.com/finos/legend-studio/commit/3e857e6f483822bbf4047f25a4f7357b452fc1c6) ([@travisstebbins](https://github.com/travisstebbins)) - Add link button to share data space

- [#3391](https://github.com/finos/legend-studio/pull/3391) [`2a99947`](https://github.com/finos/legend-studio/commit/2a99947be1988d64099fd203ae6d23da4b01a6fe) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Make templates(0) disable and remove funnel icon

## 10.3.46

### Patch Changes

- [#3358](https://github.com/finos/legend-studio/pull/3358) [`6df105a`](https://github.com/finos/legend-studio/commit/6df105a5a1999e5a7f99c0e0366ddd9d7f4eb492) ([@Djakhangir](https://github.com/Djakhangir)) - Added form (FormTextEditor) and state management (FormEditorState) to DataSpace and plugin.

## 10.3.45

## 10.3.44

## 10.3.43

## 10.3.42

## 10.3.41

## 10.3.40

## 10.3.39

## 10.3.38

## 10.3.37

## 10.3.36

## 10.3.35

## 10.3.34

## 10.3.33

## 10.3.32

## 10.3.31

## 10.3.30

## 10.3.29

## 10.3.28

## 10.3.27

## 10.3.26

## 10.3.25

## 10.3.24

## 10.3.23

## 10.3.22

## 10.3.21

## 10.3.20

### Patch Changes

- [#3214](https://github.com/finos/legend-studio/pull/3214) [`06fa9fc`](https://github.com/finos/legend-studio/commit/06fa9fc9c51c2e1ae1e773178a40d6b0d620c073) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Only show element path when hovering over dataspace name

- [#3228](https://github.com/finos/legend-studio/pull/3228) [`02b9c59`](https://github.com/finos/legend-studio/commit/02b9c590c4b140ca5a297b94211921421770e8ba) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix explorer tree is not showing all properties while scrolling

## 10.3.19

## 10.3.18

## 10.3.17

## 10.3.16

### Patch Changes

- [#3208](https://github.com/finos/legend-studio/pull/3208) [`603ee53`](https://github.com/finos/legend-studio/commit/603ee53a5c0e28e30dbefc7863675b92183d8068) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add recently visited dataspaces. Redirect dataspace to most recent dataspace. Show recently visited datasapces on top of selector.

## 10.3.15

## 10.3.14

### Patch Changes

- [#3162](https://github.com/finos/legend-studio/pull/3162) [`ef8410a`](https://github.com/finos/legend-studio/commit/ef8410a625c3e1184ba6fa600f40490d1d2dfdf0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Hide execution context in Properties panel if only one defined.

## 10.3.13

## 10.3.12

### Patch Changes

- [#3155](https://github.com/finos/legend-studio/pull/3155) [`98dc893`](https://github.com/finos/legend-studio/commit/98dc893935497060ab6a5c26cd20f18c4dbc7d42) ([@travisstebbins](https://github.com/travisstebbins)) - Sort selectors for DataSpaceQueryBuilder component

- [#3146](https://github.com/finos/legend-studio/pull/3146) [`45fd4af`](https://github.com/finos/legend-studio/commit/45fd4afe2484a1ac8eecd9f06668fc7094137b52) ([@travisstebbins](https://github.com/travisstebbins)) - Update query builder setup to use text instead of icons

## 10.3.11

## 10.3.10

## 10.3.9

## 10.3.8

## 10.3.7

## 10.3.6

## 10.3.5

## 10.3.4

## 10.3.3

## 10.3.2

## 10.3.1

## 10.3.0

### Minor Changes

- [#3078](https://github.com/finos/legend-studio/pull/3078) [`960d8c4c4`](https://github.com/finos/legend-studio/commit/960d8c4c498e4848148e1f4d4d3a8ffd85eb085b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Seperate dsl-dataspace-studio into own module.

## 10.2.4

## 10.2.3

### Patch Changes

- [#3076](https://github.com/finos/legend-studio/pull/3076) [`6c3f18e4d`](https://github.com/finos/legend-studio/commit/6c3f18e4d3f784eb5c3108cab89d998bfa089e8f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Redirect root legend query app to dataSpace creator view.

- [#3073](https://github.com/finos/legend-studio/pull/3073) [`1ce2ea7a4`](https://github.com/finos/legend-studio/commit/1ce2ea7a442c887eceb4d3780e48ca5cd1e04eb0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add 'New Query` to existing query action.

## 10.2.2

### Patch Changes

- [#3070](https://github.com/finos/legend-studio/pull/3070) [`cbe27c3e5`](https://github.com/finos/legend-studio/commit/cbe27c3e54ef771717deb9caf2ce5e1d111f3613) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add doc link of template query in dataspace

## 10.2.1

### Patch Changes

- [#3053](https://github.com/finos/legend-studio/pull/3053) [`97427fae3`](https://github.com/finos/legend-studio/commit/97427fae331658cc9575e8465b831b63ad8569f3) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Display template query title and add a tag to mark template query

- [#3043](https://github.com/finos/legend-studio/pull/3043) [`4cc55d572`](https://github.com/finos/legend-studio/commit/4cc55d572a8db24d89be7f4183c461be1054bb7b) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support promoting existing query as template query in dataspace

- [#3048](https://github.com/finos/legend-studio/pull/3048) [`ac7448077`](https://github.com/finos/legend-studio/commit/ac7448077ce73f77d7effa759d9a851ef7d324ab) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support Id in template query

## 10.2.0

### Minor Changes

- [#3049](https://github.com/finos/legend-studio/pull/3049) [`627242e96`](https://github.com/finos/legend-studio/commit/627242e9600dbfe8d7b72a2c4d6e41b43ff7f03d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Change loadDataspace api to fetch all dataspaces and do search in memory.

## 10.1.96

## 10.1.95

### Patch Changes

- [#3008](https://github.com/finos/legend-studio/pull/3008) [`bb233a4b4`](https://github.com/finos/legend-studio/commit/bb233a4b43e3ff9bd90383ebd818c9852a71a4b8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support loading template query from Query Loader

## 10.1.94

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

- [#3006](https://github.com/finos/legend-studio/pull/3006) [`fb98bd37d`](https://github.com/finos/legend-studio/commit/fb98bd37dad819fc613b166aa0c29b94513da909) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support loading template query inside query builder

## 10.1.93

## 10.1.92

### Patch Changes

- [#3011](https://github.com/finos/legend-studio/pull/3011) [`2ffb0ad8f`](https://github.com/finos/legend-studio/commit/2ffb0ad8f702a1ac422157a9f096702bb700b8b9) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support share dataspace template query in Legend Query

## 10.1.91

## 10.1.90

### Patch Changes

- [#3004](https://github.com/finos/legend-studio/pull/3004) [`f72c89ce2`](https://github.com/finos/legend-studio/commit/f72c89ce264900e66b5b1ed5d7e6d523ab418446) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support template query in dataspace

## 10.1.89

## 10.1.88

## 10.1.87

## 10.1.86

## 10.1.85

## 10.1.84

## 10.1.83

## 10.1.82

## 10.1.81

## 10.1.80

## 10.1.79

## 10.1.78

## 10.1.77

## 10.1.76

## 10.1.75

## 10.1.74

### Patch Changes

- [#2917](https://github.com/finos/legend-studio/pull/2917) [`fc75e4921`](https://github.com/finos/legend-studio/commit/fc75e4921e28d39bb8ed355987973dfdce8f0150) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix loading correct dataspace exec context.

## 10.1.73

## 10.1.72

## 10.1.71

## 10.1.70

### Patch Changes

- [#2896](https://github.com/finos/legend-studio/pull/2896) [`a71ca3193`](https://github.com/finos/legend-studio/commit/a71ca319397f8871d909fae263477a8913e0a6a7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Default to latest when creating a query from dataspace

## 10.1.69

## 10.1.68

## 10.1.67

### Patch Changes

- [#2876](https://github.com/finos/legend-studio/pull/2876) [`9277ae422`](https://github.com/finos/legend-studio/commit/9277ae42270d7f2d99923c6321a5a6ca2a84da14) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Exporting DataSpaceQuerySetupState to be used in QueryChat

## 10.1.66

## 10.1.65

## 10.1.64

## 10.1.63

## 10.1.62

## 10.1.61

## 10.1.60

## 10.1.59

## 10.1.58

## 10.1.57

## 10.1.56

## 10.1.55

## 10.1.54

## 10.1.53

## 10.1.52

## 10.1.51

## 10.1.50

## 10.1.49

## 10.1.48

## 10.1.47

### Patch Changes

- [#2767](https://github.com/finos/legend-studio/pull/2767) [`9f4b85648`](https://github.com/finos/legend-studio/commit/9f4b856482d4be4c62d76debc848af713fc252fa) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable queryBuilderConfig in DataSpaceQueryBuilderState

- [#2760](https://github.com/finos/legend-studio/pull/2760) [`07664090d`](https://github.com/finos/legend-studio/commit/07664090d33239fbab4beb8f0a24d45c9e6d9d08) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix testable collector to predicate of packagable element and fix getting testables from dependencies.

## 10.1.46

## 10.1.45

## 10.1.44

## 10.1.43

## 10.1.42

### Patch Changes

- [#2704](https://github.com/finos/legend-studio/pull/2704) [`c3eba6cb9`](https://github.com/finos/legend-studio/commit/c3eba6cb93406a3a52897aa4db86520133fd7b5c) ([@gayathrir11](https://github.com/gayathrir11)) - Fix changing dataspace for an existing query saving it in inconsistent state

## 10.1.41

## 10.1.40

## 10.1.39

## 10.1.38

### Patch Changes

- [#2695](https://github.com/finos/legend-studio/pull/2695) [`e38dba9fb`](https://github.com/finos/legend-studio/commit/e38dba9fb6452882ab6fb1b76ce0010926508b87) ([@gayathrir11](https://github.com/gayathrir11)) - Fix filtering by current class in query loader.

## 10.1.37

## 10.1.36

## 10.1.35

## 10.1.34

## 10.1.33

## 10.1.32

## 10.1.31

## 10.1.30

## 10.1.29

## 10.1.28

## 10.1.27

## 10.1.26

## 10.1.25

## 10.1.24

## 10.1.23

## 10.1.22

## 10.1.21

## 10.1.20

## 10.1.19

## 10.1.18

### Patch Changes

- [#2556](https://github.com/finos/legend-studio/pull/2556) [`be4ed675b`](https://github.com/finos/legend-studio/commit/be4ed675b2e54b67e97b78d19098c79047bd9ac0) ([@gayathrir11](https://github.com/gayathrir11)) - Support querying `DataSpace` from studio

## 10.1.17

## 10.1.16

## 10.1.15

## 10.1.14

## 10.1.13

## 10.1.12

## 10.1.11

## 10.1.10

## 10.1.9

## 10.1.8

## 10.1.7

## 10.1.6

## 10.1.5

### Patch Changes

- [#2445](https://github.com/finos/legend-studio/pull/2445) [`1e84302f9`](https://github.com/finos/legend-studio/commit/1e84302f9cee4c1139ac9601b7977115eec27d6f) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support service with multi execution in Dataspace Quick Start

## 10.1.4

## 10.1.3

## 10.1.2

## 10.1.1

## 10.1.0

### Minor Changes

- [#2469](https://github.com/finos/legend-studio/pull/2469) [`2503ccb8e`](https://github.com/finos/legend-studio/commit/2503ccb8e55544d1940bb0cab5e52172be89ddd2) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use dataSpace `elements` to filter on explorer classes.

## 10.0.55

## 10.0.54

## 10.0.53

## 10.0.52

## 10.0.51

## 10.0.50

## 10.0.49

## 10.0.48

### Patch Changes

- [#2390](https://github.com/finos/legend-studio/pull/2390) [`9af0f1b3a`](https://github.com/finos/legend-studio/commit/9af0f1b3ae2a814d7250a72cb7c41c5c1cbb54b3) ([@gayathrir11](https://github.com/gayathrir11)) - Use dataspace analytics cache to get mapping model coverage analysis

## 10.0.47

## 10.0.46

## 10.0.45

## 10.0.44

## 10.0.43

## 10.0.42

## 10.0.41

## 10.0.40

## 10.0.39

## 10.0.38

## 10.0.37

## 10.0.36

## 10.0.35

## 10.0.34

## 10.0.33

## 10.0.32

## 10.0.31

## 10.0.30

## 10.0.29

## 10.0.28

## 10.0.27

## 10.0.26

## 10.0.25

## 10.0.24

## 10.0.23

### Patch Changes

- [#2242](https://github.com/finos/legend-studio/pull/2242) [`aaa8b3524`](https://github.com/finos/legend-studio/commit/aaa8b35245878684fc8cb0e04fdafc9afe31e21b) ([@horbe](https://github.com/horbe)) - Add support for `MappingIncludeDataSpace`

## 10.0.22

## 10.0.21

## 10.0.20

## 10.0.19

## 10.0.18

## 10.0.17

## 10.0.16

## 10.0.15

## 10.0.14

## 10.0.13

## 10.0.12

## 10.0.11

## 10.0.10

## 10.0.9

## 10.0.8

## 10.0.7

## 10.0.6

## 10.0.5

## 10.0.4

## 10.0.3

## 10.0.2

## 10.0.1

## 10.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Partition exports into separate paths, `/graph` for graph and graph manager extensions, `/application` for generic application extensions, `/application-studio` for `Legend Studio` specific application extensions, and `/application-query` for `Legend Query` specific application extensions.

### Patch Changes

- [#2123](https://github.com/finos/legend-studio/pull/2123) [`dbade2d38`](https://github.com/finos/legend-studio/commit/dbade2d3890e42e8a20c9f95a1bdb2032b9d4a38) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Utilize the latest engine store entitlement APIs

## 9.2.9

## 9.2.8

## 9.2.7

## 9.2.6

## 9.2.5

## 9.2.4

## 9.2.3

## 9.2.2

## 9.2.1

## 9.2.0

### Minor Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - Prefer `diagrams` over `featuredDiagrams` syntax, the latter (if present) will automatically be converted to the former. Support element includes/excludes.

## 9.1.7

## 9.1.6

## 9.1.5

## 9.1.4

## 9.1.3

## 9.1.2

### Patch Changes

- [#2033](https://github.com/finos/legend-studio/pull/2033) [`cb747750e`](https://github.com/finos/legend-studio/commit/cb747750edc0bb30a343adac9dd537c1af997d33) ([@xannem](https://github.com/xannem)) - Fix bug for creating new query from dataspace

## 9.1.1

## 9.1.0

### Minor Changes

- [#2004](https://github.com/finos/legend-studio/pull/2004) [`645c33111`](https://github.com/finos/legend-studio/commit/645c33111445aa914699e66a8a09d5a0499f1f9f) ([@akphi](https://github.com/akphi)) - Add model support for `elements`.

- [#2004](https://github.com/finos/legend-studio/pull/2004) [`645c33111`](https://github.com/finos/legend-studio/commit/645c33111445aa914699e66a8a09d5a0499f1f9f) ([@akphi](https://github.com/akphi)) - Add support for previewing data-space in `Legend Studio`.

### Patch Changes

- [#2018](https://github.com/finos/legend-studio/pull/2018) [`4f622a809`](https://github.com/finos/legend-studio/commit/4f622a809c4d7913394d673b914b3e747a83bc44) ([@gayathrir11](https://github.com/gayathrir11)) - Modify `Query` to have `classPath` as tagged value when we save it via dataspace workflow

## 9.0.48

## 9.0.47

## 9.0.46

### Patch Changes

- [#1971](https://github.com/finos/legend-studio/pull/1971) [`c5dadd9f0`](https://github.com/finos/legend-studio/commit/c5dadd9f0c1bb638f6a47d7d3f5dd418ea73118a) ([@xannem](https://github.com/xannem)) - Revert dataspace button

## 9.0.45

### Patch Changes

- [#1927](https://github.com/finos/legend-studio/pull/1927) [`e351947ff`](https://github.com/finos/legend-studio/commit/e351947fffc792113128678a83721b89f51b2361) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Create a generic application plugin of dataspace.

## 9.0.44

### Patch Changes

- [#1955](https://github.com/finos/legend-studio/pull/1955) [`e4e9f6450`](https://github.com/finos/legend-studio/commit/e4e9f64505822bbbc6d764242e333b5700d52ded) ([@xannem](https://github.com/xannem)) - Styling button fix.

## 9.0.43

### Patch Changes

- [#1939](https://github.com/finos/legend-studio/pull/1939) [`a6cb0d1c7`](https://github.com/finos/legend-studio/commit/a6cb0d1c7b35ac0b71fd29473d3e84d0bf2161e6) ([@xannem](https://github.com/xannem)) - Increase readability of query builder icon option buttons

## 9.0.42

## 9.0.41

## 9.0.40

## 9.0.39

## 9.0.38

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

### Patch Changes

- [#1597](https://github.com/finos/legend-studio/pull/1597) [`5b61c844`](https://github.com/finos/legend-studio/commit/5b61c844362b1ff60c4025ab9b93220e938399b0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Disable fetching project dependencies if dataspace cache analysis is found

## 9.0.2

## 9.0.1

## 9.0.0

### Major Changes

- [#1565](https://github.com/finos/legend-studio/pull/1565) [`ebe9acf9`](https://github.com/finos/legend-studio/commit/ebe9acf9bc01234849e64df792693e493c95cb8f) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Reworked routing for data space query builder: `/create-from-dataspace/...` is now `/dataspace/...`; also, the basic route `/dataspace/` now will show an empty query builder page

## 8.0.1

## 8.0.0

### Major Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `getDSLDataSpaceGraphManagerExtension()` to `DSL_DataSpace_getGraphManagerExtension()`

## 7.0.1

## 7.0.0

### Major Changes

- [#1519](https://github.com/finos/legend-studio/pull/1519) [`b2e14b15`](https://github.com/finos/legend-studio/commit/b2e14b15379eef36e39d906d315fd4fb96472cd6) ([@gayathrir11](https://github.com/gayathrir11)) - **BREAKING CHANGE:** Renamed plugins and presets to use the prefix `DSL_DataSpace` instead of `DSLDataSpace`

### Minor Changes

- [#1509](https://github.com/finos/legend-studio/pull/1509) [`8cbd17f0`](https://github.com/finos/legend-studio/commit/8cbd17f0d6b4854525adcdbb974d0c7a0fe4a564) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Use data space analytics result cached in `Depot` server whenever possible to speed up loading of data spaces

## 6.1.16

## 6.1.15

## 6.1.14

## 6.1.13

## 6.1.12

### Patch Changes

- [#1457](https://github.com/finos/legend-studio/pull/1457) [`ddc2a034`](https://github.com/finos/legend-studio/commit/ddc2a034d8fe25d1eaf52058353d644f29c3da23) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Update route patterns for query editor: `/query/dataspace/...` -> `/query/create-from-dataspace/...`

## 6.1.11

## 6.1.10

## 6.1.9

## 6.1.8

## 6.1.7

## 6.1.6

## 6.1.5

## 6.1.4

## 6.1.3

## 6.1.2

## 6.1.1

## 6.1.0

### Minor Changes

- [#1343](https://github.com/finos/legend-studio/pull/1343) [`c7d8f47e`](https://github.com/finos/legend-studio/commit/c7d8f47ed439ee782c32fd1a85f72ab9c08ab81d) ([@akphi](https://github.com/akphi)) - Support `title` field in data space. Show title when possible in data space viewer.

### Patch Changes

- [#1327](https://github.com/finos/legend-studio/pull/1327) [`f278124`](https://github.com/finos/legend-studio/commit/f278124133d77345ba06a1d67a664b957a475d6b) ([@gayathrir11](https://github.com/gayathrir11)) - Fix creating new milestoned query from dataspace ([#1315](https://github.com/finos/legend-studio/pull/1325)).

## 6.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `*_GraphPreset` to `*_GraphManagerPreset`

## 5.0.0

### Major Changes

- [#1295](https://github.com/finos/legend-studio/pull/1295) [`8b17cfa3`](https://github.com/finos/legend-studio/commit/8b17cfa3902686d539b819532c75666f80419648) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Change `DataSpaceViewer` to read from data space `analysis result` instead of a data space `metamodel`. Reading from the analysis result is an optimization we do to not have to build the full graph to view the data space ([#936](https://github.com/finos/legend-studio/issues/936)).

### Minor Changes

- [#1295](https://github.com/finos/legend-studio/pull/1295) [`8b17cfa3`](https://github.com/finos/legend-studio/commit/8b17cfa3902686d539b819532c75666f80419648) ([@akphi](https://github.com/akphi)) - Added a new query creation mode from data space, this will mode can be accessed from `Legend Query` using the `url pattern`

  ```
  /query/extensions/{groupId}:{artifactId}:{versionId}/{dataSpacePath}/{executionContext}/{runtimePath}?
  e.g. /query/extensions/org.finos.legend:test-project:1.0.0/model::MyDataSpace/context1
  ```

  Data space viewer and query setup will also point at this new URL when users try to create a query from there.

## 4.0.5

## 4.0.4

## 4.0.3

## 4.0.2

## 4.0.1

## 4.0.0

### Major Changes

- [#1248](https://github.com/finos/legend-studio/pull/1248) [`fa4734e0`](https://github.com/finos/legend-studio/commit/fa4734e07b1b25d102b8012e776bba2661ba55c7) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Previously, `data space` allows specifying a `Maven coordinates` (GAV - groupId, artifactId, version) to point at a project to get the models from. This may have given users a great deal of flexibility, but it sacrifices compilability of dataspaces, also, in soem case, it ends up confusing users even more. As such, we have decided to [remove these coordinates altogether](https://github.com/finos/legend-engine/pull/742). As a result, we will start building data space when building the graph.

## 3.0.4

## 3.0.3

## 3.0.2

## 3.0.1

## 3.0.0

### Major Changes

- [#1190](https://github.com/finos/legend-studio/pull/1190) [`4c076c98`](https://github.com/finos/legend-studio/commit/4c076c985b5efd0da3ec2f141ddc9cd53f0ba8f6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `NodeNext` (`ESM` module resolution strategy for `Typescript`). Read more about this [here](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#esm-nodejs). This transition would be relatively smooth, except that we must use `ESM`-styled import (with extensions) for relative path. For example:

  ```ts
  // before
  import { someFunction } from './Utils';
  // after
  import { someFunction } from './Utils.js';
  ```

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#1113](https://github.com/finos/legend-studio/pull/1113) [`e35042ba`](https://github.com/finos/legend-studio/commit/e35042bacf7999e8a5d9836fa6b31cf89cc66237) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Adopt `ESM` styled exports: i.e. we now make use of `exports` field (and removed `main` field) in `package.json`.

## 1.1.16

## 1.1.15

## 1.1.14

## 1.1.13

## 1.1.12

## 1.1.11

## 1.1.10

## 1.1.9

## 1.1.8

## 1.1.7

## 1.1.6

## 1.1.5

## 1.1.4

## 1.1.3

## 1.1.2

## 1.1.1

## 1.1.0

### Minor Changes

- [#977](https://github.com/finos/legend-studio/pull/977) [`37490b13`](https://github.com/finos/legend-studio/commit/37490b13d6156ad610bba2799e5621632885163d) ([@akphi](https://github.com/akphi)) - Show progress message and report metrics for graph builder process.

## 1.0.20

## 1.0.19

## 1.0.18

## 1.0.17

## 1.0.16

## 1.0.15

## 1.0.14

## 1.0.13

## 1.0.12

## 1.0.11

## 1.0.10

## 1.0.9

## 1.0.8

## 1.0.7

## 1.0.6

## 1.0.5

## 1.0.4

## 1.0.3

### Patch Changes

- [#707](https://github.com/finos/legend-studio/pull/707) [`5d9912d9`](https://github.com/finos/legend-studio/commit/5d9912d9a2c883e23d8852325a25fe59ae7597b1) ([@akphi](https://github.com/akphi)) - Add information about the dataspace where a query is created from using query tagged value.

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#692](https://github.com/finos/legend-studio/pull/692) [`caab0e67`](https://github.com/finos/legend-studio/commit/caab0e6772181e514b246fe6030a02e7169952cc) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move enterprise model explorer out to `@finos/legend-application-taxonomy` and create a new application `Legend Taxonomy`.

* [#692](https://github.com/finos/legend-studio/pull/692) [`caab0e67`](https://github.com/finos/legend-studio/commit/caab0e6772181e514b246fe6030a02e7169952cc) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Remove `LegendStudioPreset` and `LegendQueryPreset` and expose `LegendStudioPlugin` and `LegendQueryPlugin` respectively as we now prefer the usage of `@finos/legend-graph-extension-collection` to better manage graph presets.

## 0.2.0

### Minor Changes

- [#653](https://github.com/finos/legend-studio/pull/653) [`397aab2c`](https://github.com/finos/legend-studio/commit/397aab2c4f99e4c92ee60cdd84efa76d3d8126ce) ([@akphi](https://github.com/akphi)) - Create `Enterprise` model explorer view with taxonomy tree to organize data spaces using `meta::pure::profiles::enterprise` tag (see [#617](https://github.com/finos/legend-studio/issues/617)] for more details).

* [#659](https://github.com/finos/legend-studio/pull/659) [`caf3d4aa`](https://github.com/finos/legend-studio/commit/caf3d4aa3a98ca109cabb525eeb7d8615def7343) ([@akphi](https://github.com/akphi)) - Add new panels to data space viewer: a placeholder for test coverage (`WIP`) and a panel to view tagged values and stereotypes.

### Patch Changes

- [#639](https://github.com/finos/legend-studio/pull/639) [`62985e59`](https://github.com/finos/legend-studio/commit/62985e59627b5be2cb75e15f30c13d029014c030) ([@akphi](https://github.com/akphi)) - Allow viewing more informations about a data space when creating a new query in `Legend Query`, such as entitlement, project links (the project that the data space resides as well as the project that the data space refers to), test data, etc.

* [#659](https://github.com/finos/legend-studio/pull/659) [`caf3d4aa`](https://github.com/finos/legend-studio/commit/caf3d4aa3a98ca109cabb525eeb7d8615def7343) ([@akphi](https://github.com/akphi)) - Allow setting query using dataspaces coming from latest `snapshot` releases.

## 0.1.1

## 0.1.0

### Minor Changes

- [#584](https://github.com/finos/legend-studio/pull/584) [`b32e834b`](https://github.com/finos/legend-studio/commit/b32e834ba037658de53632403c79aa0f0f651971) ([@akphi](https://github.com/akphi)) - Add extension for `Legend Query` which allows creating query from data space.

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2

## 0.0.1

### Patch Changes

- [#506](https://github.com/finos/legend-studio/pull/506) [`4fd0d256`](https://github.com/finos/legend-studio/commit/4fd0d2560ef245d97f1d86a4a6ed227a9c3d2cbe) ([@akphi](https://github.com/akphi)) - Add support for `tagged values` and `stereotypes` in `DataSpace`.

- [#495](https://github.com/finos/legend-studio/pull/495) [`4a38807e`](https://github.com/finos/legend-studio/commit/4a38807e8afc286e0234521ab0e3053e4010e24a) ([@akphi](https://github.com/akphi)) - Add support for `DSL Data Space`, a way to add `Query` configuration preset and some metadata around the project.
