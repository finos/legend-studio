# @finos/legend-lego

## 2.1.9

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 2.1.8

## 2.1.7

## 2.1.6

## 2.1.5

## 2.1.4

## 2.1.3

## 2.1.2

## 2.1.1

## 2.1.0

### Minor Changes

- [#5903](https://github.com/finos/legend-studio/pull/5903) [`734c2ed`](https://github.com/finos/legend-studio/commit/734c2ed012852ff9023b7fdad66a1cfd6f9d4efe) ([@nguyenqchi](https://github.com/nguyenqchi)) - Legend AI agent chats, built on shared code:

  - `@finos/legend-lego/legend-ai`: chat modes (a plugin implementing `getExtraLegendAIChatModeConfigs()` gets a switch in the chat header and renders the chat body for the data product the chat was opened from); the chat's building blocks as exported components (`LegendAIThinkingSteps`, `LegendAIElapsedTime`, the message views, `LegendAIConversation`, `LegendAIChatComposer`, `LegendAIAttachButton`, `LegendAIProcessPanel`, `LegendAIActionCard` and friends), which `LegendAIChat` now renders with; `LegendAIConversationState`; and an A2A `message/stream` client (`A2AMessageStreamClient`; its stream parsing stays internal). The user message's view is `LegendAIUserMessageView`, the class of the same name unchanged; tables take the chat's theme colours from where they are shown, and follow a theme switch. The data space and data product viewers pass their plugins' modes.
  - `@finos/legend-art`: `MARKDOWN_DEFAULT_COMPONENTS`, what `MarkdownTextViewer` renders with unless given its own `components` (which replace them): a caller adding one keeps mermaid diagrams by spreading it in.
  - `@finos/legend-shared`: `downloadBlob`, which `downloadFileUsingDataURI` now uses; the object URL is released after the download.
  - `@finos/legend-server-sdlc`: review-workflow helpers on `SDLCServerClientHelper`: `isAuthorized`, `getSignInUrl`, `assertCanCreateReview`, `findWorkspace`, `getOrCreateGroupWorkspace`, `commitEntityChanges` (`WorkspaceOutdatedError` on conflict), `findOpenReview`, `findOrCreateReview` and `pushToReview`, which works the changes out from the entities of the revision it then pins the commit to, and keeps a workspace it created once the commit is made.
  - `@finos/legend-server-depot`: `buildProjectDependencyCoordinates`, `collectIndexedDependencyEntities`, `analyzeDependencyConflicts`, `resolveSDLCProjectId` and `getWorkspaceIdFromSnapshotVersion`, so apps other than Studio build a dependency graph the way Studio does; Studio's `EditorGraphState` uses them.
  - `@finos/legend-extension-dsl-data-space`: `previewDataSpace`, the DataSpace viewer over a model's built graph, which Studio's editor preview (`@finos/legend-extension-dsl-data-space-studio`) now uses; `previewDataSpaceFromEntities`, which builds the graph from entities first, to preview a DataSpace that exists only as entities; and `findDataSpaceEntity`, which takes the DataSpace asked for or the only one, never another in its place.
  - `@finos/legend-application-marketplace`: `getStudioInstanceUrl` on its config, and exported links to a Studio workspace and review.

## 2.0.238

### Patch Changes

- [#5893](https://github.com/finos/legend-studio/pull/5893) [`5024886`](https://github.com/finos/legend-studio/commit/50248863819d2168a438e77a826f3b0935a3cf3c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The data product viewer's Pure code boxes (the Pure Query tab's accessor and example, and the access point's definition) are now as tall as their code once long lines wrap, so a wrapped line no longer hides the last line in a narrow panel; the definition still scrolls past 20 lines. `CodeEditor` takes an `onContentHeightChange` callback for that: the height of the editor's content, once laid out and whenever it changes.

## 2.0.237

## 2.0.236

### Patch Changes

- [#5849](https://github.com/finos/legend-studio/pull/5849) [`fe59254`](https://github.com/finos/legend-studio/commit/fe59254a9d4002d29aa92c1d2fb0fa9a1297b808) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - `CodeEditor`'s text inserter takes options: the text as a snippet whose placeholders are filled in turn, written verbatim, or opening the signature help. Its text can also be made from the character before the cursor.

- [#5783](https://github.com/finos/legend-studio/pull/5783) [`5e0b281`](https://github.com/finos/legend-studio/commit/5e0b2815c5a1ad7449b492812c0783275f6ef870) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - `CodeEditor` takes a `textEditorRef`, set to a function that writes edits into its text as one step Undo takes back, and a `highlightedRange` to highlight a range of its text.

## 2.0.235

## 2.0.234

### Patch Changes

- [#5745](https://github.com/finos/legend-studio/pull/5745) [`393ac49`](https://github.com/finos/legend-studio/commit/393ac491269fb95c1e94b2f0f05940cc1f82d32e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - `CodeEditor` takes a completion's Markdown `documentation`, and can open the signature help once a completion is written. It also takes a `hover` source, a `signatureHelp` source, and a `textInserterRef` that writes text at its cursor. Hover and signature help answer for the editor's own text only.

- [#5756](https://github.com/finos/legend-studio/pull/5756) [`bd6317c`](https://github.com/finos/legend-studio/commit/bd6317ceaff851051a1ae19b0fcb0ab5493de8db) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix code editors turning dark in the light theme after the SQL Playground opens: the playground now follows the application theme, and every code editor uses the same light theme, since a Monaco theme applies to every editor on the page.

## 2.0.233

### Patch Changes

- [#5741](https://github.com/finos/legend-studio/pull/5741) [`83f740d`](https://github.com/finos/legend-studio/commit/83f740d47522b7c01b2c309a7ba497741c99cc04) ([@bojja-gs](https://github.com/bojja-gs)) - Stop the Legend AI chat launcher from covering error notifications. The launcher now sits on the floating-action-button layer, below notifications, dialogs and drawers, and while a notification is visible it lifts above it so both stay readable and clickable.

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Check Legend Cube's Pure code as it is typed, in place of a Validate button: Filter by Expression's condition, Extend's expressions and Import Pure's text are checked once typing pauses (F10 at once), their border green when ready, red with a problem. Complete the code as it is typed: the columns an expression can read after `$x.`, with their types, the functions of a column's type after `->`, then the engine's completions where it has its code completion service. The code editor takes a completion source, offered while it has the focus, and can show its floating widgets in the page's body, above a transformed container such as a popper.

- [#5738](https://github.com/finos/legend-studio/pull/5738) [`da098b9`](https://github.com/finos/legend-studio/commit/da098b94aa6bdc5508e77e530394fa1ca706cb59) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `isFunction` to `@finos/legend-shared`, next to `isString` and the other type guards, and use it instead of `typeof … === 'function'` where a value may be a function.

## 2.0.232

## 2.0.231

### Patch Changes

- [#5688](https://github.com/finos/legend-studio/pull/5688) [`6dd956d`](https://github.com/finos/legend-studio/commit/6dd956d8ef2057855c82a0172c5cc020155cae88) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Add an opt-in `rehypePlugins` prop to `MarkdownTextViewer` (`legend-art`); default behavior is unchanged when it is omitted.
  Add `HtmlBlockRenderer` to `legend-lego` (exported from `@finos/legend-lego/html-renderer`), which renders raw HTML payloads in a sandboxed iframe with auto-sizing height.

## 2.0.230

## 2.0.229

### Patch Changes

- [#5620](https://github.com/finos/legend-studio/pull/5620) [`1983edd`](https://github.com/finos/legend-studio/commit/1983edd0739f4cafd40adf51716c83a7c8db7ee9) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Add `readSSEStream` to `@finos/legend-shared`: a protocol-agnostic helper that turns a `fetch` response body into a sequence of Server-Sent Event `data:` payloads (blank-line event framing, CRLF normalization, partial-tail carry-over, `[DONE]`/keep-alive skipping), leaving payload parsing entirely to the caller.

  Add `@finos/legend-lego/sse-chat`: `ThinkingStepsPanel`, a presentation-only, pre-classified progress stepper (with `SSEThinkingStep`/`SSEThinkingStepStatus` types) for any chat surface whose backend streams structured progress events over SSE.

## 2.0.228

## 2.0.227

## 2.0.226

## 2.0.225

### Patch Changes

- [#5542](https://github.com/finos/legend-studio/pull/5542) [`8d8cf1e`](https://github.com/finos/legend-studio/commit/8d8cf1edc623669a797b6d11fab5bb84e3cd2b74) ([@jackp5150](https://github.com/jackp5150)) - Adds a new single collapse class 'CollapseState' to provide apis to wiki sections to toggle collapsing. Added a component to bundle all collapsing functionality into the chevron icon.

  Deduplicate dataspace functions by having DataSpaceViewerState extend BaseViewerState.

## 2.0.224

## 2.0.223

## 2.0.222

## 2.0.221

### Patch Changes

- [#5504](https://github.com/finos/legend-studio/pull/5504) [`18e2d85`](https://github.com/finos/legend-studio/commit/18e2d8516c5c5739250599495cc1ccb22c1aa240) ([@jackp5150](https://github.com/jackp5150)) - Adds a CollapseState to DataSpaceLayoutState which is accessible by each wiki section through the DataSpaceViewerState. This class manages the collapse state for each wiki section of the DataSpaceViewer.

## 2.0.220

## 2.0.219

## 2.0.218

### Patch Changes

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Keep the Legend AI metadata prompt bounded on data products with hundreds of access points, where it previously assembled a prompt the LLM gateway rejected.

  Access point and service relationships are paired through an inverted column index that skips near-universal columns, metadata questions carry only the access points ranked most relevant, and conversation history is capped so prompt size no longer grows with the conversation.

- [#5461](https://github.com/finos/legend-studio/pull/5461) [`55d60bb`](https://github.com/finos/legend-studio/commit/55d60bbb97d05975d2fb304e42a3f3681c9bd706) ([@bojja-gs](https://github.com/bojja-gs)) - Legend Marketplace **Intelligence & Agents** tab: route data product and data space questions through the shared Legend AI pipeline for query generation, execution and analysis, auto-routing to the Legend AI Orchestrator when a SQL attempt dead-ends, and protect the `/agents` route so its OIDC token stays refreshed.

  Adds question-driven value grounding, a join overlap probe, a deterministic access point catalog, Python and Open-in-DataCube actions, and telemetry. The probe runs wherever the shared pipeline runs, so the data product and data space pages pay it too.

## 2.0.217

## 2.0.216

## 2.0.215

### Patch Changes

- [#5440](https://github.com/finos/legend-studio/pull/5440) [`6c85092`](https://github.com/finos/legend-studio/commit/6c850924de24587e14e4686905216708f17c0c58) ([@Rakan1837](https://github.com/Rakan1837)) - `CodeEditor` now accepts an optional `rightActions?: ReactNode` prop that is rendered in the editor header alongside the built-in word-wrap toggle. This lets callers add editor-scoped actions (e.g. an "add entry" button for a JSON editor) on the same row as the word-wrap control without having to redraw the editor header.

## 2.0.214

### Patch Changes

- [#5417](https://github.com/finos/legend-studio/pull/5417) [`b7312d7`](https://github.com/finos/legend-studio/commit/b7312d781d6080a7903dca1cd6c006d9385039f5) ([@bojja-gs](https://github.com/bojja-gs)) - Make the Legend AI chat launcher a floating, draggable button so it can be moved clear of transient notifications in the bottom-right corner. The launcher docks to the nearest viewport corner when dropped, re-clamps itself on window resize, distinguishes a drag from a click, and opens the chat on a plain click. Long data product names are now truncated with an ellipsis in the chat header (so the minimize/close actions stay visible) and in the launcher's hover label.

## 2.0.213

## 2.0.212

### Patch Changes

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

## 2.0.211

## 2.0.210

## 2.0.209

## 2.0.208

## 2.0.207

## 2.0.206

## 2.0.205

### Patch Changes

- [#5318](https://github.com/finos/legend-studio/pull/5318) [`9973d05`](https://github.com/finos/legend-studio/commit/9973d05d7ac130d9323b61fa7701cd77003bc74e) ([@bojja-gs](https://github.com/bojja-gs)) - Add optional `onLogTelemetryEvent` hook on `LegendAIChat` and emit `legend-ai.*` events (assistant opened, question asked, response received, feedback submitted) from the data product and data space viewers. Only non-sensitive metadata is logged — never the raw question text or queried values.

## 2.0.204

## 2.0.203

### Patch Changes

- [#5297](https://github.com/finos/legend-studio/pull/5297) [`f07d638`](https://github.com/finos/legend-studio/commit/f07d638e0ecd5db3847bebd597cf37cfaee4af23) ([@TharunRajeev](https://github.com/TharunRajeev)) - Improve Legend Marketplace AI and Legend AI orchestrator with access point querying, better model context enrichment, and deterministic entity resolution.
  Improve AP queries with advanced analytics embedded on results and ML implementations to pick better AP.

## 2.0.202

## 2.0.201

## 2.0.200

## 2.0.199

## 2.0.198

### Patch Changes

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Legend AI chat: extract processors into dedicated module, add scope selector and chat input components, improve intent classification, add analysis utils, and expand test coverage.

## 2.0.197

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 2.0.196

### Patch Changes

- [#5220](https://github.com/finos/legend-studio/pull/5220) [`414b610`](https://github.com/finos/legend-studio/commit/414b610f882ecd231e7085f5e61ab539cfdb9590) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 2.0.195

## 2.0.194

### Patch Changes

- [#5204](https://github.com/finos/legend-studio/pull/5204) [`431d6fd`](https://github.com/finos/legend-studio/commit/431d6fdb79b4a759bab3786be4901054fa1a6e5d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 2.0.193

## 2.0.192

## 2.0.191

## 2.0.190

## 2.0.189

### Patch Changes

- [#5149](https://github.com/finos/legend-studio/pull/5149) [`1c1342e`](https://github.com/finos/legend-studio/commit/1c1342eb1e13f8d6758e04adfa62b56a6900bf6f) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented Legend Marketplace AI in Data Space and Data Product viewer with Legend AI LLM integration.

## 2.0.188

## 2.0.187

## 2.0.186

## 2.0.185

## 2.0.184

## 2.0.183

## 2.0.182

### Patch Changes

- [#5059](https://github.com/finos/legend-studio/pull/5059) [`6a949b4`](https://github.com/finos/legend-studio/commit/6a949b45ae38e68027f004d138e14ec7a86eeb85) ([@aormerod-gs](https://github.com/aormerod-gs)) - Add TDS cell selection stats bar to the query builder results grid. When two or
  more cells are selected in the results grid, a stats bar is shown below the
  grid displaying count, unique count, empty count, and type-specific statistics
  (min, max, sum, avg for numeric; min/max dates for date columns; min/max length
  for string columns) along with an inline distribution histogram.

## 2.0.181

### Patch Changes

- [#5042](https://github.com/finos/legend-studio/pull/5042) [`8b08bc0`](https://github.com/finos/legend-studio/commit/8b08bc0394f3d2ae34d01d482de3c20e8a97b8c8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for precise primitive types in filter and post-filter operators. Precise types like VARCHAR, INT, BIGINT, DOUBLE, TIMESTAMP are now mapped to their standard primitive equivalents so operators correctly handle type compatibility checks.

## 2.0.180

## 2.0.179

## 2.0.178

## 2.0.177

### Patch Changes

- [#4976](https://github.com/finos/legend-studio/pull/4976) [`00062e2`](https://github.com/finos/legend-studio/commit/00062e2f060d73412435bf6c4a9291b910bb536b) ([@travisstebbins](https://github.com/travisstebbins)) - Add additional ag-grid exports

## 2.0.176

## 2.0.175

## 2.0.174

## 2.0.173

## 2.0.172

## 2.0.171

## 2.0.170

## 2.0.169

## 2.0.168

## 2.0.167

## 2.0.166

## 2.0.165

## 2.0.164

## 2.0.163

### Patch Changes

- [#4810](https://github.com/finos/legend-studio/pull/4810) [`3483b8a`](https://github.com/finos/legend-studio/commit/3483b8af08786fa1712b90affa0e65e17b77b814) ([@TharunRajeev](https://github.com/TharunRajeev)) - Updated ag-grid version to 35.0.0

## 2.0.162

## 2.0.161

### Patch Changes

- [#4794](https://github.com/finos/legend-studio/pull/4794) [`f7aa5cb`](https://github.com/finos/legend-studio/commit/f7aa5cb737e275b48aeccc408e31c54512ba8663) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added string as acceptable parameter type to support custom language on monaco editor.

## 2.0.160

## 2.0.159

## 2.0.158

### Patch Changes

- [#4755](https://github.com/finos/legend-studio/pull/4755) [`8336e04`](https://github.com/finos/legend-studio/commit/8336e0483fc0fb8e67e34aae06757f7b3840c31c) ([@yash0024](https://github.com/yash0024)) - Add optional title to ModelDocumentationViewer

- [#4762](https://github.com/finos/legend-studio/pull/4762) [`3e260c2`](https://github.com/finos/legend-studio/commit/3e260c224fd5ef024c01161d7ecd1de6e254345d) ([@jackp5150](https://github.com/jackp5150)) - DataGrid - allows users to make their own onGridReady callback

## 2.0.157

## 2.0.156

## 2.0.155

## 2.0.154

## 2.0.153

## 2.0.152

### Patch Changes

- [#4696](https://github.com/finos/legend-studio/pull/4696) [`a066d37`](https://github.com/finos/legend-studio/commit/a066d37b8264613f7c399ec11a2832ee3e8d9e41) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added query sql playground in marketplace query tab.

## 2.0.151

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 2.0.150

## 2.0.149

### Patch Changes

- [#4646](https://github.com/finos/legend-studio/pull/4646) [`9f77df4`](https://github.com/finos/legend-studio/commit/9f77df4a7e1ddff7446197981dbe3248d3986b70) ([@jackp5150](https://github.com/jackp5150)) - Added shared model-documentation viewer and state for Data products and data spaces.

## 2.0.148

## 2.0.147

## 2.0.146

## 2.0.145

## 2.0.144

## 2.0.143

## 2.0.142

## 2.0.141

## 2.0.140

## 2.0.139

## 2.0.138

## 2.0.137

## 2.0.136

## 2.0.135

## 2.0.134

## 2.0.133

## 2.0.132

## 2.0.131

## 2.0.130

## 2.0.129

## 2.0.128

## 2.0.127

## 2.0.126

## 2.0.125

## 2.0.124

## 2.0.123

## 2.0.122

## 2.0.121

## 2.0.120

## 2.0.119

## 2.0.118

## 2.0.117

## 2.0.116

## 2.0.115

### Patch Changes

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Disable error logging in DataGrid for non-prod node envs

## 2.0.114

## 2.0.113

## 2.0.112

## 2.0.111

## 2.0.110

## 2.0.109

## 2.0.108

## 2.0.107

## 2.0.106

## 2.0.105

## 2.0.104

## 2.0.103

## 2.0.102

## 2.0.101

## 2.0.100

## 2.0.99

## 2.0.98

## 2.0.97

## 2.0.96

## 2.0.95

## 2.0.94

## 2.0.93

## 2.0.92

## 2.0.91

### Patch Changes

- [#4191](https://github.com/finos/legend-studio/pull/4191) [`5ae1770`](https://github.com/finos/legend-studio/commit/5ae1770e74638484fc405915876587122c80d3b9) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse Entitlements page

## 2.0.90

## 2.0.89

## 2.0.88

## 2.0.87

## 2.0.86

## 2.0.85

## 2.0.84

## 2.0.83

## 2.0.82

## 2.0.81

## 2.0.80

## 2.0.79

### Patch Changes

- [#4105](https://github.com/finos/legend-studio/pull/4105) [`c034855`](https://github.com/finos/legend-studio/commit/c03485552bf7fe0382f88bf99547e4421e075bf0) ([@travisstebbins](https://github.com/travisstebbins)) - Export additional ag-grid classes

## 2.0.78

## 2.0.77

## 2.0.76

## 2.0.75

## 2.0.74

## 2.0.73

## 2.0.72

## 2.0.71

## 2.0.70

## 2.0.69

## 2.0.68

## 2.0.67

## 2.0.66

## 2.0.65

## 2.0.64

## 2.0.63

## 2.0.62

## 2.0.61

## 2.0.60

## 2.0.59

## 2.0.58

## 2.0.57

## 2.0.56

## 2.0.55

## 2.0.54

## 2.0.53

### Patch Changes

- [#3916](https://github.com/finos/legend-studio/pull/3916) [`f7432e6`](https://github.com/finos/legend-studio/commit/f7432e620874b1253eef783f9ce8c1c6bbcf83cd) ([@travisstebbins](https://github.com/travisstebbins)) - Add remeasureFonts mock to MockedMonacoEditorAPI

## 2.0.52

## 2.0.51

## 2.0.50

## 2.0.49

## 2.0.48

## 2.0.47

## 2.0.46

## 2.0.45

## 2.0.44

## 2.0.43

## 2.0.42

## 2.0.41

## 2.0.40

## 2.0.39

## 2.0.38

## 2.0.37

## 2.0.36

## 2.0.35

## 2.0.34

## 2.0.33

## 2.0.32

## 2.0.31

## 2.0.30

## 2.0.29

## 2.0.28

## 2.0.27

## 2.0.26

## 2.0.25

## 2.0.24

## 2.0.23

## 2.0.22

## 2.0.21

## 2.0.20

## 2.0.19

## 2.0.18

## 2.0.17

## 2.0.16

## 2.0.15

## 2.0.14

## 2.0.13

## 2.0.12

## 2.0.11

## 2.0.10

## 2.0.9

## 2.0.8

## 2.0.7

## 2.0.6

## 2.0.5

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#3559](https://github.com/finos/legend-studio/pull/3559) [`463bbeb`](https://github.com/finos/legend-studio/commit/463bbebbf35f0b5af2ec852d1b661f252441d571) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Bump version to fix regressed versioning issue.

## 1.0.0

### Major Changes

- [#3556](https://github.com/finos/legend-studio/pull/3556) [`12ea153`](https://github.com/finos/legend-studio/commit/12ea15327d8ad4386983c2a6b6ec839aacb0c1e4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Split core code editor utilities (theming, Pure language support, etc.) which are not dependent on `@finos/legend-application` to `@finos/legend-code-editor`.

## 1.2.72

## 1.2.71

## 1.2.70

## 1.2.69

## 1.2.68

## 1.2.67

## 1.2.66

## 1.2.65

## 1.2.64

## 1.2.63

## 1.2.62

## 1.2.61

## 1.2.60

## 1.2.59

## 1.2.58

## 1.2.57

## 1.2.56

## 1.2.55

## 1.2.54

## 1.2.53

## 1.2.52

## 1.2.51

## 1.2.50

## 1.2.49

## 1.2.48

## 1.2.47

## 1.2.46

## 1.2.45

## 1.2.44

## 1.2.43

## 1.2.42

## 1.2.41

## 1.2.40

## 1.2.39

## 1.2.38

## 1.2.37

## 1.2.36

## 1.2.35

## 1.2.34

## 1.2.33

## 1.2.32

## 1.2.31

## 1.2.30

## 1.2.29

## 1.2.28

## 1.2.27

## 1.2.26

## 1.2.25

## 1.2.24

## 1.2.23

## 1.2.22

## 1.2.21

## 1.2.20

## 1.2.19

## 1.2.18

## 1.2.17

## 1.2.16

## 1.2.15

## 1.2.14

## 1.2.13

## 1.2.12

## 1.2.11

## 1.2.10

## 1.2.9

## 1.2.8

## 1.2.7

## 1.2.6

## 1.2.5

## 1.2.4

## 1.2.3

## 1.2.2

## 1.2.1

## 1.2.0

### Minor Changes

- [#2923](https://github.com/finos/legend-studio/pull/2923) [`f557af7b1`](https://github.com/finos/legend-studio/commit/f557af7b1ce0bfe879703c0ada0bd038bbec86c5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add ability to register [Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) in `LegendApplication` and configure it during start up of application.

## 1.1.70

## 1.1.69

## 1.1.68

## 1.1.67

## 1.1.66

## 1.1.65

## 1.1.64

## 1.1.63

## 1.1.62

## 1.1.61

## 1.1.60

## 1.1.59

## 1.1.58

## 1.1.57

## 1.1.56

## 1.1.55

## 1.1.54

## 1.1.53

## 1.1.52

## 1.1.51

## 1.1.50

## 1.1.49

## 1.1.48

## 1.1.47

### Patch Changes

- [#2743](https://github.com/finos/legend-studio/pull/2743) [`ad8dc0f9d`](https://github.com/finos/legend-studio/commit/ad8dc0f9d7f025002862ad84629de9f6339165e7) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - upgrade datagrid to cooperate with enterprise version

## 1.1.46

## 1.1.45

## 1.1.44

## 1.1.43

## 1.1.42

### Patch Changes

- [#2691](https://github.com/finos/legend-studio/pull/2691) [`67766982e`](https://github.com/finos/legend-studio/commit/67766982e7062d9f2e9e53ec78d96218c96aa5c8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable showing error markers in CodeEditor

## 1.1.41

## 1.1.40

## 1.1.39

## 1.1.38

## 1.1.37

## 1.1.36

## 1.1.35

## 1.1.34

## 1.1.33

## 1.1.32

## 1.1.31

## 1.1.30

## 1.1.29

## 1.1.28

## 1.1.27

## 1.1.26

## 1.1.25

## 1.1.24

## 1.1.23

## 1.1.22

## 1.1.21

## 1.1.20

## 1.1.19

## 1.1.18

## 1.1.17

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

- [#2329](https://github.com/finos/legend-studio/pull/2329) [`131a8f06d`](https://github.com/finos/legend-studio/commit/131a8f06d7c1f3a5519f7d98bce46cd241970278) ([@xannem](https://github.com/xannem)) - Add wordwrap option for text in `CodeEditor`

## 1.0.21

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

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#2165](https://github.com/finos/legend-studio/pull/2165) [`d932f709e`](https://github.com/finos/legend-studio/commit/d932f709e88eef5f7b2423273908718171894a4a) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Change code-editor theme `LEGEND` to `DEFAULT_DARK` and themes prefix `TEMPORARY__` to `BUILT_IN__`, also allow customizing code editor with more dark themes.

- [#2165](https://github.com/finos/legend-studio/pull/2165) [`d932f709e`](https://github.com/finos/legend-studio/commit/d932f709e88eef5f7b2423273908718171894a4a) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Updated props for `CodeEditor` component: Changed `showMiniMap` to `hideMinimap`; added `lightTheme` option which can temporarily be specified to customize the theme used in light mode; also defaulted to show padding around code editor and added option `hidePadding` to disable this behavior.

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

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0
