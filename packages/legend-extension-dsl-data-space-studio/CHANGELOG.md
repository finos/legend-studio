# @finos/legend-extension-dsl-data-space-studio

## 0.2.19

## 0.2.18

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 0.2.17

## 0.2.16

## 0.2.15

## 0.2.14

## 0.2.13

## 0.2.12

## 0.2.11

## 0.2.10

## 0.2.9

## 0.2.8

## 0.2.7

## 0.2.6

### Patch Changes

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

### Patch Changes

- [#5818](https://github.com/finos/legend-studio/pull/5818) [`9fc9a5b`](https://github.com/finos/legend-studio/commit/9fc9a5b926e7ed086a8660f7b95fdb3430d1e694) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix two bugs in the data space editor: the Mapping / Mapping Provider toggle now switches the execution context's source, asking before it removes the one already set; and a second click on a stale remove button no longer deletes the last element or executable in the list.

- [#5818](https://github.com/finos/legend-studio/pull/5818) [`9cc0733`](https://github.com/finos/legend-studio/commit/9cc073398e20d13e8acc61459ba86e46ed0e3532) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Data space editor: a header with the data space's title, path and status (verified, in development, external, deprecated), and execution context and executable counts in the sidebar. Home is in sections, with diagrams and elements as tables (elements show their type and an Included/Excluded switch) and support info as contacts and links, now including the support URL and a way to clear it. Execution contexts and executables use cards, the default context is a toggle, and executable tabs say whether each is a service, a function or a query. The Info tab shows statuses, the deprecation notice with a preview, and related data spaces. Studio exports `EditorForm` and `EditorFormSection`, whose sections take header actions.

## 0.2.1

### Patch Changes

- [#5787](https://github.com/finos/legend-studio/pull/5787) [`3307670`](https://github.com/finos/legend-studio/commit/33076708dc31c3a82db8f2c8ed0d0ad51916cd33) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fixed the "+" buttons that add an execution context or an executable in the data space editor rendering black, and nearly invisible, in the dark theme: they now use the same muted color as the tabs' close icons.

## 0.2.0

### Minor Changes

- [#5753](https://github.com/finos/legend-studio/pull/5753) [`4ff0a22`](https://github.com/finos/legend-studio/commit/4ff0a22bf8e4b0998c8faf4f196fcee3b4c5d3c4) ([@gs-gunjan](https://github.com/gs-gunjan)) - Data space Suggest with AI now fills the data space title and description along with the descriptions of its execution contexts, diagrams, and executables. Suggestions open in a review dialog that shows each current value next to the suggested one: pick, edit, or deselect them before applying, or regenerate every field.

### Patch Changes

- [#5757](https://github.com/finos/legend-studio/pull/5757) [`bfcea9e`](https://github.com/finos/legend-studio/commit/bfcea9e2161d8b61bf598c67e2f96587fae4e24d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace hardcoded dark palette colors with theme tokens so the light theme no longer shows dark blocks in the data space execution contexts and executables, the function editor result grid, the data product access point group tabs and test parameters, the AI suggestion dismiss buttons, and the data quality row limit and Suggest Validations button. The data space Mapping / Mapping Provider toggle's active tab is now legible in both themes.

## 0.1.364

## 0.1.363

## 0.1.362

## 0.1.361

## 0.1.360

### Patch Changes

- [#5651](https://github.com/finos/legend-studio/pull/5651) [`c3618c1`](https://github.com/finos/legend-studio/commit/c3618c1c0adb70d18d262d51b2a09e5dd887116b) ([@jackp5150](https://github.com/jackp5150)) - Added a relatedDataspaces section to DataSpaceEditor in Studio that allows users to select related dataspace via text input/dropdown.
  Added redirection to marketplace from Studio dataspace preview.
  Add info tab to DataSpaceViewer to change in-development/verified values in marketplace.

## 0.1.359

## 0.1.358

## 0.1.357

## 0.1.356

### Patch Changes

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

## 0.1.355

## 0.1.354

### Patch Changes

- [#5552](https://github.com/finos/legend-studio/pull/5552) [`2377869`](https://github.com/finos/legend-studio/commit/237786998868ba875603b418f4c73ed60869b059) ([@yash0024](https://github.com/yash0024)) - Improve the Studio DataSpace query-builder entry points for execution contexts that use a `mappingProvider` and/or have no `defaultRuntime`:

  - **Query action** (right-click "Query..." on a DataSpace): fall back to the first execution context when the data space has no `defaultExecutionContext`, surface missing-context cases as user notifications instead of throwing, and enable the runtime selector automatically when the resolved execution context has no `defaultRuntime`.
  - **Executable query action** Do not show the dataspace dropdown for executable query builder (as only the current dataspace's exec contexts matter)

## 0.1.353

### Patch Changes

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

## 0.1.352

### Patch Changes

- [#5532](https://github.com/finos/legend-studio/pull/5532) [`44f05e6`](https://github.com/finos/legend-studio/commit/44f05e62bcb456cd36efe4b7e7599444707155a4) ([@yash0024](https://github.com/yash0024)) - Support editing sample values for data space executables in form mode

## 0.1.351

## 0.1.350

## 0.1.349

### Patch Changes

- [#5494](https://github.com/finos/legend-studio/pull/5494) [`1fc7bd5`](https://github.com/finos/legend-studio/commit/1fc7bd5b7c3b598e6d6846debfd7a42bd8587a5c) ([@yash0024](https://github.com/yash0024)) - Rename user-facing "Data Product" strings to "Data Space" throughout the Studio Data Space editor so the label matches the concept and no longer collides with the Lakehouse Data Product concept:

  - Data Space element type badge in the Studio Explorer and the "New Element" wizard: `DATA_SPACE_ELEMENT_TYPE` changed from `'DATA PRODUCT'` to `'DATA SPACE'`.
  - Data Space editor: panel header title ("Data Space") and "Preview Data Space" toolbar button tooltip.
  - Data Space general editor tabs: Home tab title/description prompts ("Provide a title for this Data Space.", "Provide a description for this Data Space.", "Use AI to suggest a description for this data space"), Diagrams section prompt, Elements section prompt, and Support Info section prompt.
  - Data Space preview dialog: modal title ("Preview Data Space") and load-failure message.
  - "New Data Space" driver: title/description input placeholders in the create-element wizard.
  - Data Space query action and template query promotion review flow error/alert messages, commit message (`promote-as-template-query: promote query as a template query to data space`), review title, and success/failure alerts now consistently say "data space".
  - Data Space preview state error message.
  - Data Space Pure grammar code snippet: fixed the inserted snippet from `Data Product ${1:model::NewDataSpace}` to `DataSpace ${1:model::NewDataSpace}` so it matches the `DataSpace` parser keyword (`PURE_GRAMMAR_DATA_SPACE_ELEMENT_TYPE_LABEL`). The previous snippet would have produced invalid Pure grammar.

  Strings that genuinely refer to the Lakehouse `DataProduct` element used as a mapping provider inside a Data Space execution context (e.g. "See data product" navigation in `DataSpaceExecutionContextEditor`) are intentionally unchanged.

## 0.1.348

### Patch Changes

- [#5488](https://github.com/finos/legend-studio/pull/5488) [`ce3de99`](https://github.com/finos/legend-studio/commit/ce3de998701dedd96c82dcd8b852dd18829e9ea3) ([@yash0024](https://github.com/yash0024)) - Update the Studio data space editor preview validation to treat `defaultRuntime` on an execution context as optional, so previewing a data space whose execution context has no default runtime no longer disables the Preview button.

- [#5491](https://github.com/finos/legend-studio/pull/5491) [`a8c5a84`](https://github.com/finos/legend-studio/commit/a8c5a84db7cf61a1d584ddde55c19f8751911e29) ([@jackp5150](https://github.com/jackp5150)) - Add support for resolving execution context mappings from dataspace queries

## 0.1.347

## 0.1.346

## 0.1.345

## 0.1.344

## 0.1.343

## 0.1.342

### Patch Changes

- [#5448](https://github.com/finos/legend-studio/pull/5448) [`30f7578`](https://github.com/finos/legend-studio/commit/30f7578fe64ff09061ff9b0944409b8e5c8ca58a) ([@yash0024](https://github.com/yash0024)) - Restructure the Data Product form editor into a sidebar with Home/Execution Contexts/Executables tabs, add mapping provider support and inline (lambda-based) executables with a Query Builder action, and various validation/UI polish.

## 0.1.341

## 0.1.340

## 0.1.339

### Patch Changes

- [#5405](https://github.com/finos/legend-studio/pull/5405) [`9138494`](https://github.com/finos/legend-studio/commit/913849455b974be159206f8763c74414f0037c1e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Remove the "Convert to DataProduct" feature (button, merge/create modal, and associated flows) from the DataSpace editor.

## 0.1.338

### Patch Changes

- [#5386](https://github.com/finos/legend-studio/pull/5386) [`e6bea2c`](https://github.com/finos/legend-studio/commit/e6bea2cdf653ebbc0c316b712750f5ac96d0e3ef) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add "Suggest with AI" button to the DataSpace editor description field, mirroring the existing pattern in the service and data product editors:

## 0.1.337

## 0.1.336

## 0.1.335

## 0.1.334

## 0.1.333

## 0.1.332

## 0.1.331

## 0.1.330

## 0.1.329

## 0.1.328

## 0.1.327

## 0.1.326

## 0.1.325

## 0.1.324

## 0.1.323

## 0.1.322

## 0.1.321

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 0.1.320

## 0.1.319

## 0.1.318

## 0.1.317

## 0.1.316

## 0.1.315

## 0.1.314

## 0.1.313

### Patch Changes

- [#5159](https://github.com/finos/legend-studio/pull/5159) [`d86894d`](https://github.com/finos/legend-studio/commit/d86894dc3571c0fccc851e9b4336ab5022415471) ([@Rakan1837](https://github.com/Rakan1837)) - feat: add DataProduct test suite support with access point test seeding and EqualToRelation assertions; update `convertDataSpaceToDataProduct` and `observe_DataProduct` call sites in `DataSpaceToDataProductConverter` and `DataSpaceEditorState` to propagate the editor's shared MobX `ObserverContext` — required so that the new deeply-nested testable fields (test suites, access point tests, data resolvers) are recursively observed under the same context as the rest of the graph, ensuring MobX change detection works correctly for DataProducts converted from DataSpaces

## 0.1.312

## 0.1.311

## 0.1.310

## 0.1.309

## 0.1.308

## 0.1.307

## 0.1.306

### Patch Changes

- [#5110](https://github.com/finos/legend-studio/pull/5110) [`38923f9`](https://github.com/finos/legend-studio/commit/38923f9d89a4199c38fb0271fb403e9d33578743) ([@yash0024](https://github.com/yash0024)) - Allow merging DataSpaces to existing DataProducts without nativeModelAccess

## 0.1.305

## 0.1.304

### Patch Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

## 0.1.303

### Patch Changes

- [#5060](https://github.com/finos/legend-studio/pull/5060) [`3ee8dae`](https://github.com/finos/legend-studio/commit/3ee8dae347fdc52232680c314d3e5a7876808a7f) ([@jackp5150](https://github.com/jackp5150)) - Make service execution context window scrollable

## 0.1.302

## 0.1.301

## 0.1.300

## 0.1.299

## 0.1.298

## 0.1.297

## 0.1.296

## 0.1.295

## 0.1.294

## 0.1.293

## 0.1.292

## 0.1.291

## 0.1.290

## 0.1.289

## 0.1.288

## 0.1.287

## 0.1.286

## 0.1.285

## 0.1.284

## 0.1.283

## 0.1.282

### Patch Changes

- [#4859](https://github.com/finos/legend-studio/pull/4859) [`ba317df`](https://github.com/finos/legend-studio/commit/ba317dfe334ba1f5073e831fb1e4ea4e6ee0f03b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DataProductQueryBuilderState and support querying native access points within studio. Disable fetching data products for now in Legend Query.

## 0.1.281

## 0.1.280

## 0.1.279

## 0.1.278

## 0.1.277

## 0.1.276

## 0.1.275

## 0.1.274

### Patch Changes

- [#4770](https://github.com/finos/legend-studio/pull/4770) [`2f1e2f8`](https://github.com/finos/legend-studio/commit/2f1e2f8421bfcebb29293518e4781b78c2b2a6df) ([@yash0024](https://github.com/yash0024)) - Convert DataSpace to DataProduct nativeModelAccess

## 0.1.273

## 0.1.272

## 0.1.271

## 0.1.270

### Patch Changes

- [#4725](https://github.com/finos/legend-studio/pull/4725) [`c4ff034`](https://github.com/finos/legend-studio/commit/c4ff034e7e0e5ba7fac58403b8401d38a4fa22d5) ([@jackp5150](https://github.com/jackp5150)) - Removed runtime references from modelAPGs to reflect alloy-lakehouse model

## 0.1.269

## 0.1.268

## 0.1.267

## 0.1.266

## 0.1.265

## 0.1.264

## 0.1.263

## 0.1.262

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 0.1.261

## 0.1.260

## 0.1.259

## 0.1.258

## 0.1.257

## 0.1.256

## 0.1.255

## 0.1.254

## 0.1.253

## 0.1.252

## 0.1.251

## 0.1.250

## 0.1.249

## 0.1.248

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 0.1.247

## 0.1.246

## 0.1.245

## 0.1.244

## 0.1.243

## 0.1.242

### Patch Changes

- [#4557](https://github.com/finos/legend-studio/pull/4557) [`c9a4869`](https://github.com/finos/legend-studio/commit/c9a4869a463a710ca3b26a9a1c3cde9cdf90c408) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Converter for DataSpace to DataProduct Transformation

## 0.1.241

## 0.1.240

## 0.1.239

### Patch Changes

- [#4522](https://github.com/finos/legend-studio/pull/4522) [`86edd91`](https://github.com/finos/legend-studio/commit/86edd91723b2fa6fe8d1856b68facdb57a0f7830) ([@jackp5150](https://github.com/jackp5150)) - Converter for DataSpace to DataProduct Transformation

## 0.1.238

## 0.1.237

## 0.1.236

## 0.1.235

## 0.1.234

## 0.1.233

## 0.1.232

## 0.1.231

## 0.1.230

## 0.1.229

## 0.1.228

## 0.1.227

## 0.1.226

## 0.1.225

## 0.1.224

## 0.1.223

## 0.1.222

## 0.1.221

## 0.1.220

## 0.1.219

## 0.1.218

## 0.1.217

## 0.1.216

## 0.1.215

## 0.1.214

## 0.1.213

## 0.1.212

## 0.1.211

## 0.1.210

## 0.1.209

## 0.1.208

## 0.1.207

## 0.1.206

## 0.1.205

## 0.1.204

## 0.1.203

## 0.1.202

## 0.1.201

## 0.1.200

## 0.1.199

## 0.1.198

## 0.1.197

## 0.1.196

## 0.1.195

## 0.1.194

## 0.1.193

## 0.1.192

## 0.1.191

## 0.1.190

## 0.1.189

### Patch Changes

- [#4189](https://github.com/finos/legend-studio/pull/4189) [`2a084cb`](https://github.com/finos/legend-studio/commit/2a084cbe72c50a0fde3e7cae5e35fe2dd87419aa) ([@kelly-thai](https://github.com/kelly-thai)) - Update styling for Data Product create modal for consistency

## 0.1.188

## 0.1.187

## 0.1.186

## 0.1.185

## 0.1.184

## 0.1.183

## 0.1.182

## 0.1.181

## 0.1.180

## 0.1.179

## 0.1.178

## 0.1.177

## 0.1.176

## 0.1.175

## 0.1.174

## 0.1.173

## 0.1.172

## 0.1.171

## 0.1.170

## 0.1.169

## 0.1.168

## 0.1.167

## 0.1.166

## 0.1.165

## 0.1.164

## 0.1.163

## 0.1.162

## 0.1.161

## 0.1.160

## 0.1.159

## 0.1.158

## 0.1.157

## 0.1.156

## 0.1.155

## 0.1.154

### Patch Changes

- [#4002](https://github.com/finos/legend-studio/pull/4002) [`13b558a`](https://github.com/finos/legend-studio/commit/13b558a6cb0ed5ecf7cf4978a08ecf2e7ffacf43) ([@kelly-thai](https://github.com/kelly-thai)) - Update CSS for Data Product form editor

## 0.1.153

### Patch Changes

- [#3987](https://github.com/finos/legend-studio/pull/3987) [`2d5c727`](https://github.com/finos/legend-studio/commit/2d5c72769d5786a8c1cb8f54f233c266d8f066f2) ([@kelly-thai](https://github.com/kelly-thai)) - Add support for Data Products in form mode.

## 0.1.152

## 0.1.151

## 0.1.150

## 0.1.149

## 0.1.148

## 0.1.147

## 0.1.146

## 0.1.145

## 0.1.144

## 0.1.143

## 0.1.142

## 0.1.141

## 0.1.140

## 0.1.139

## 0.1.138

## 0.1.137

## 0.1.136

## 0.1.135

## 0.1.134

## 0.1.133

## 0.1.132

## 0.1.131

## 0.1.130

## 0.1.129

## 0.1.128

## 0.1.127

## 0.1.126

## 0.1.125

## 0.1.124

## 0.1.123

## 0.1.122

### Patch Changes

- [#3808](https://github.com/finos/legend-studio/pull/3808) [`eec360c`](https://github.com/finos/legend-studio/commit/eec360cd6b019d272945bfae9782ec613c17f72c) ([@kelly-thai](https://github.com/kelly-thai)) - Updating dataspaces to dataproducts where necessary

## 0.1.121

## 0.1.120

## 0.1.119

## 0.1.118

## 0.1.117

## 0.1.116

## 0.1.115

## 0.1.114

## 0.1.113

## 0.1.112

## 0.1.111

## 0.1.110

### Patch Changes

- [#3751](https://github.com/finos/legend-studio/pull/3751) [`0f72b6a`](https://github.com/finos/legend-studio/commit/0f72b6a1b0901d8c10df42f19e31a393d9c5be28) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - fix a regression where failing to query data product in Studio

## 0.1.109

## 0.1.108

## 0.1.107

## 0.1.106

## 0.1.105

## 0.1.104

## 0.1.103

## 0.1.102

## 0.1.101

## 0.1.100

## 0.1.99

## 0.1.98

## 0.1.97

### Patch Changes

- [#3683](https://github.com/finos/legend-studio/pull/3683) [`42b374c`](https://github.com/finos/legend-studio/commit/42b374c56646f89003d49201efcafb69f5555d1d) ([@kelly-thai](https://github.com/kelly-thai)) - Changing instances of Data Space to Data Product in UI

## 0.1.96

## 0.1.95

## 0.1.94

## 0.1.93

## 0.1.92

## 0.1.91

## 0.1.90

## 0.1.89

## 0.1.88

## 0.1.87

## 0.1.86

## 0.1.85

## 0.1.84

## 0.1.83

## 0.1.82

## 0.1.81

## 0.1.80

## 0.1.79

## 0.1.78

## 0.1.77

## 0.1.76

## 0.1.75

## 0.1.74

## 0.1.73

## 0.1.72

## 0.1.71

## 0.1.70

## 0.1.69

## 0.1.68

## 0.1.67

## 0.1.66

## 0.1.65

## 0.1.64

## 0.1.63

## 0.1.62

## 0.1.61

## 0.1.60

## 0.1.59

## 0.1.58

## 0.1.57

## 0.1.56

## 0.1.55

## 0.1.54

## 0.1.53

## 0.1.52

## 0.1.51

## 0.1.50

## 0.1.49

## 0.1.48

## 0.1.47

## 0.1.46

### Patch Changes

- [#3358](https://github.com/finos/legend-studio/pull/3358) [`6df105a`](https://github.com/finos/legend-studio/commit/6df105a5a1999e5a7f99c0e0366ddd9d7f4eb492) ([@Djakhangir](https://github.com/Djakhangir)) - Added form (FormTextEditor) and state management (FormEditorState) to DataSpace and plugin.

## 0.1.45

## 0.1.44

## 0.1.43

## 0.1.42

## 0.1.41

## 0.1.40

## 0.1.39

## 0.1.38

## 0.1.37

## 0.1.36

## 0.1.35

## 0.1.34

## 0.1.33

## 0.1.32

## 0.1.31

## 0.1.30

## 0.1.29

## 0.1.28

## 0.1.27

## 0.1.26

## 0.1.25

## 0.1.24

## 0.1.23

## 0.1.22

## 0.1.21

## 0.1.20

## 0.1.19

## 0.1.18

## 0.1.17

## 0.1.16

## 0.1.15

## 0.1.14

## 0.1.13

## 0.1.12

## 0.1.11

## 0.1.10

## 0.1.9

## 0.1.8

## 0.1.7

## 0.1.6

## 0.1.5

## 0.1.4

### Patch Changes

- [#3100](https://github.com/finos/legend-studio/pull/3100) [`acdd4034a`](https://github.com/finos/legend-studio/commit/acdd4034ac0d0fbf4a828ac2cbe819167396538e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - fetch entities from master branch when promoting template query

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#3078](https://github.com/finos/legend-studio/pull/3078) [`960d8c4c4`](https://github.com/finos/legend-studio/commit/960d8c4c498e4848148e1f4d4d3a8ffd85eb085b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Seperate dsl-dataspace-studio into own module.
