# @finos/legend-art

## 7.1.180

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 7.1.179

## 7.1.178

### Patch Changes

- [#5956](https://github.com/finos/legend-studio/pull/5956) [`2db7d6d`](https://github.com/finos/legend-studio/commit/2db7d6d037db2907d2c41e1b86aa3115c84c2e7e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Show the approved users of an access point group to everyone viewing the data product, include its approved system accounts in the list, and tell them apart from human users with a robot avatar and a System tag.

## 7.1.177

### Patch Changes

- [#5937](https://github.com/finos/legend-studio/pull/5937) [`842b4c6`](https://github.com/finos/legend-studio/commit/842b4c6496313c520dad97dced62bebd539b5522) ([@Divisha-Singh](https://github.com/Divisha-Singh)) - Bump versions so these packages are published (and their npm trusted publisher configurations validated); point `@finos/legend-extension-application-studio-depot-dashboard`'s `repository.url` at the GitHub repository.

## 7.1.176

### Patch Changes

- [#5933](https://github.com/finos/legend-studio/pull/5933) [`4087303`](https://github.com/finos/legend-studio/commit/40873036ccddf2fba74ce7c22a1e38137abda820) ([@yash0024](https://github.com/yash0024)) - Bump versions so these packages are published (and their npm trusted publisher configurations validated); point `@finos/legend-extension-application-studio-depot-dashboard`'s `repository.url` at the GitHub repository.

## 7.1.175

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

## 7.1.174

### Patch Changes

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`e2fbe7a`](https://github.com/finos/legend-studio/commit/e2fbe7a4f80f1d32ed8b98bbb66bed92c3c0a9f8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube now follows Legend Marketplace's two themes, High-Contrast Light and High-Contrast Dark, instead of falling back to the dark defaults. legend-art maps its semantic color tokens for `theme__hc-light` and `theme__hc-dark`, scoped to Cube (`.legend-cube`, and the node editor and tour layers it opens outside it), so the rest of Marketplace keeps its colors.

## 7.1.173

### Patch Changes

- [#5834](https://github.com/finos/legend-studio/pull/5834) [`3900632`](https://github.com/finos/legend-studio/commit/39006327756c8d7e90774a6fcaa5435cbe5390c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `CopyableId`: an ID shown in monospace that copies itself to the clipboard when clicked, or when Enter or Space is pressed on it. The tooltip says "Copy {label}" with the full value, then "Copied" (or "Copy failed"); long values end in an ellipsis. The click, the key press and the mousedown stop at the button, so it can sit inside a clickable card, list row or accordion header without opening it. Optional callbacks, e.g. for telemetry: `onCopy` runs once the value is on the clipboard, and `onCopyError` when it couldn't be copied (with the browser's error). `iconVisibility` (`CopyableIdIconVisibility`) shows the copy icon on hover (default), always or never.

- [#5848](https://github.com/finos/legend-studio/pull/5848) [`acacb2c`](https://github.com/finos/legend-studio/commit/acacb2c8a2cb09f83249e1f43dc32e16efa0520b) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `ArrowRightCircleOutlineIcon` and `RocketTakeoffOutlineIcon`.

## 7.1.172

### Patch Changes

- [#5773](https://github.com/finos/legend-studio/pull/5773) [`25b0c9f`](https://github.com/finos/legend-studio/commit/25b0c9f75962cba4379ab34fd7556f3b28df158d) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add a dark color theme to DataCube, toggled via the new `Dark Mode: Enabled` setting (Settings › Appearance), which uses the same palette as the default dark theme of the other Legend applications. Default grid colors (foreground, grid lines, highlighted rows, etc.) follow the theme while customized colors are kept as-is. To support this, Tailwind color utilities now read their values from the `--tw-color-*` CSS variables (the default palette is unchanged), so a subtree can be re-themed by redefining these variables.

## 7.1.171

### Patch Changes

- [#5763](https://github.com/finos/legend-studio/pull/5763) [`3645313`](https://github.com/finos/legend-studio/commit/36453132ea191fe1294fd773140cdf191ebf426c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add two palette colors for text that keeps its hue across themes: `--color-yellow-700` (dark amber, readable on white) and `--color-purple-25` (lavender, readable on dark grey).

- [#5755](https://github.com/finos/legend-studio/pull/5755) [`8de8fca`](https://github.com/finos/legend-studio/commit/8de8fca003c398a24b0d553940a0c2d01f9c22bf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Pair text and background color tokens correctly in the light and dark themes: a default `btn__dropdown-combo` (on `--color-bg-tag`) now uses `--color-text-primary` and only the `--primary` variant uses `--color-text-on-accent`, including its dropdown caret; and the `panel__header__title__label--light` modifier no longer hardcodes grey text on a light background, so panel header chips follow the theme even when an editor restyles their background.

## 7.1.170

## 7.1.169

### Patch Changes

- [#5688](https://github.com/finos/legend-studio/pull/5688) [`6dd956d`](https://github.com/finos/legend-studio/commit/6dd956d8ef2057855c82a0172c5cc020155cae88) ([@OmGupta-GS2038](https://github.com/OmGupta-GS2038)) - Add an opt-in `rehypePlugins` prop to `MarkdownTextViewer` (`legend-art`); default behavior is unchanged when it is omitted.
  Add `HtmlBlockRenderer` to `legend-lego` (exported from `@finos/legend-lego/html-renderer`), which renders raw HTML payloads in a sandboxed iframe with auto-sizing height.

## 7.1.168

### Patch Changes

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`d68ccb8`](https://github.com/finos/legend-studio/commit/d68ccb80f24b93dec798c13d82c1f5d381a15296) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's examples move from a tab of the source dialog to their own dialog, opened by an Examples button beside Add table: a grid with a card per sample dataset (which starts a new cube on it) and its example cubes (which open in place of the cube and run), with icons. Legend Art adds `TrophyIcon`.

## 7.1.167

## 7.1.166

### Patch Changes

- [#5615](https://github.com/finos/legend-studio/pull/5615) [`84a74cd`](https://github.com/finos/legend-studio/commit/84a74cdf8b91c989c626262787152c0e037fe490) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add unit tests for depot version aliases, serialization models, the dependency graph report builder, entity helpers, and the depot server client URL contract; add unit tests for legend-art panel display state, collapsible panel props, class name merging, selector option helpers, stepper labels, icon deserialization, image compression, tree view, panel form fields, list editor, and user display. Also fix legend-art's Jest project config, which loaded the DOM polyfills into a Node test environment.

## 7.1.165

### Patch Changes

- [#5548](https://github.com/finos/legend-studio/pull/5548) [`059df5f`](https://github.com/finos/legend-studio/commit/059df5f3ef46a2290c3ab58c5bc2a58af1ed145b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a "Was this helpful?" thumbs-up / thumbs-down feedback widget to the Legend Studio showcase viewer.

  The widget renders in two places: the deep-link viewer's status bar (`/showcase/:path`) and the assistant panel's in-panel showcase viewer. Each vote emits a `showcase.viewer.feedback.submit` telemetry event carrying `showcasePath`, `title?`, `vote` (`up` / `down`), and the `surface` the vote came from (`deep-link-viewer` or `assistant-panel`). After voting, the widget briefly shows a "Thanks for the feedback!" acknowledgement and then unmounts. The user's vote is cached in `UserDataService` (localStorage, capped at 200 entries) so the widget is suppressed on subsequent visits to the same showcase — telemetry remains the source of truth for aggregate analysis and there is no backend write today.

  Also exposes `ThumbsUpIcon` / `ThumbsDownIcon` from `@finos/legend-art`.

## 7.1.164

## 7.1.163

### Patch Changes

- [#5521](https://github.com/finos/legend-studio/pull/5521) [`1038e65`](https://github.com/finos/legend-studio/commit/1038e65772fa54bb68878a95cdc853e683d2cdf2) ([@ad-gs](https://github.com/ad-gs)) - Add a form-mode editor for the `Compute` packageable element (Snowflake specifications), along with the create-new-element flow and the Compute element icon. The form offers only the properties the selected warehouse type permits; non-Snowflake specifications fall back to text mode.

## 7.1.162

## 7.1.161

## 7.1.160

### Patch Changes

- [#5437](https://github.com/finos/legend-studio/pull/5437) [`85f0562`](https://github.com/finos/legend-studio/commit/85f05624141d5b115d78a1eea54763002ea62f2e) ([@eradityash](https://github.com/eradityash)) - Order Profile Add-to-Cart Fixes, Model-Aware Cart Logic & Add Service for Owned Terminals

  - Implement Order Profile Add-to-Cart Payload Fixes
  - Implement Model-Aware Cart Logic
  - Implement Order Profile Detail Modal Fixes
  - Implement "Add Service" for Owned Terminals functionality
  - Cart Drawer UI Overhaul & Refactors

## 7.1.159

### Patch Changes

- [#5412](https://github.com/finos/legend-studio/pull/5412) [`21903b4`](https://github.com/finos/legend-studio/commit/21903b4ded183a57a02f620b2d8296d2641fec70) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Databricks and snowflake logo, color.

## 7.1.158

## 7.1.157

### Patch Changes

- [#5332](https://github.com/finos/legend-studio/pull/5332) [`fc6fc3c`](https://github.com/finos/legend-studio/commit/fc6fc3c19bf42c069a89d5d919f2a24bd64ca417) ([@jackp5150](https://github.com/jackp5150)) - Added prop to allow for input styling for CustomSelectorInput

## 7.1.156

### Patch Changes

- [#5323](https://github.com/finos/legend-studio/pull/5323) [`f0202dd`](https://github.com/finos/legend-studio/commit/f0202dd2c83e6b4caf609fe50ee47d948f7d6ba5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a semantic-token mapping for the Legacy Light theme (`.theme__legacy-light`)
  so tokenized components without a per-selector override in Legend Query's
  `light-mode.scss` resolve to the legacy light shade instead of falling through
  to the dark `:root` defaults ("dark islands"). Surfaces already repainted by
  `light-mode.scss` are unchanged — those per-selector rules still take
  precedence. Also fix three references to undefined `--color-legacylight-*`
  variables in `light-mode.scss`.

## 7.1.155

### Patch Changes

- [#5319](https://github.com/finos/legend-studio/pull/5319) [`3940acf`](https://github.com/finos/legend-studio/commit/3940acf9ae66585751c958fd28f5e34b23c41b6a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Light-theme visual fixes for Query Builder (hosted in Studio):

  - `legend-art`: form input / textarea and the `input--dark` compat alias now use `--color-border-default` for their border instead of `--color-bg-input` (which is white in light theme and made fields invisible on modal / elevated surfaces).
  - `legend-art`: light-theme `--color-text-disabled` remapped from `light-grey-400` to `dark-grey-500` so disabled controls stay perceptibly "off" while remaining legible on `bg-panel` and `bg-elevated`.
  - `legend-query-builder`: header `Advanced` / `Help...` pills, the selected Fetch-Structure mode pill, and `QueryBuilderPanelIssueCountBadge` now use `--color-text-on-accent` for text sitting on saturated fills (was `--color-text-secondary` / `--color-text-primary`, unreadable in light theme).
  - `legend-application-studio`: promoted the moon/sun `ColorThemeToggle` to production. Removed the now-unused `STUDIO_NON_PRODUCTION_COLOR_THEMES` gating and the `NonProductionFeatureFlag` check in the toggle — light theme is enabled for all users.

## 7.1.154

## 7.1.153

### Patch Changes

- [#5243](https://github.com/finos/legend-studio/pull/5243) [`53360a4`](https://github.com/finos/legend-studio/commit/53360a4b20113fcd3be425e646e1f66dd8b338c3) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding ai integrations on studio and query

- [#5237](https://github.com/finos/legend-studio/pull/5237) [`b7e3fe9`](https://github.com/finos/legend-studio/commit/b7e3fe97b3e4c1e895302c794145aa1905241206) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix light-theme theming regressions for splitter and lambda-editor surfaces.

  - restore missing vertical `react-reflex` splitter sizing/hit-area styles in `legend-art`
  - make shared lambda-editor styles theme-aware so Function Editor lambda input follows the active theme

## 7.1.152

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 7.1.151

### Patch Changes

- [#5220](https://github.com/finos/legend-studio/pull/5220) [`414b610`](https://github.com/finos/legend-studio/commit/414b610f882ecd231e7085f5e61ab539cfdb9590) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 7.1.150

## 7.1.149

### Patch Changes

- [#5204](https://github.com/finos/legend-studio/pull/5204) [`431d6fd`](https://github.com/finos/legend-studio/commit/431d6fdb79b4a759bab3786be4901054fa1a6e5d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 7.1.148

## 7.1.147

### Patch Changes

- [#5077](https://github.com/finos/legend-studio/pull/5077) [`140cd1a`](https://github.com/finos/legend-studio/commit/140cd1afb040df2411ee391f36b02e305498a2c1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Star, Empty Star Icon.

## 7.1.146

### Patch Changes

- [#4986](https://github.com/finos/legend-studio/pull/4986) [`97a90f6`](https://github.com/finos/legend-studio/commit/97a90f6dd6651f43b10d0025b068b78e11d3185a) ([@thebenmerlin](https://github.com/thebenmerlin)) - Change drag-and-drop components cursor from move to grab/grabbing to improve usability.

## 7.1.145

### Patch Changes

- [#4943](https://github.com/finos/legend-studio/pull/4943) [`44cb49d`](https://github.com/finos/legend-studio/commit/44cb49df9d5eed8242a53d9e10bc2336523a665b) ([@bojja-gs](https://github.com/bojja-gs)) - New terminals and addons fixes and recommended modal implementations and prod release

## 7.1.144

## 7.1.143

### Patch Changes

- [#4889](https://github.com/finos/legend-studio/pull/4889) [`2b95518`](https://github.com/finos/legend-studio/commit/2b95518660e13a5b6e5f3a092355e1972e0d9091) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented autosuggestion feature for marketplace

## 7.1.142

## 7.1.141

### Patch Changes

- [#4824](https://github.com/finos/legend-studio/pull/4824) [`a2a2053`](https://github.com/finos/legend-studio/commit/a2a2053b8d8a3830edcf8fc497886309d181a0a8) ([@bojja-gs](https://github.com/bojja-gs)) - Added 2 tags in data product cards (license and data product source)

## 7.1.140

### Patch Changes

- [#4806](https://github.com/finos/legend-studio/pull/4806) [`ec974c1`](https://github.com/finos/legend-studio/commit/ec974c1898649727f1ccffab1c97e620b0036f7c) ([@travisstebbins](https://github.com/travisstebbins)) - Export MUI DateTimePicker

## 7.1.139

### Patch Changes

- [#4781](https://github.com/finos/legend-studio/pull/4781) [`60406ba`](https://github.com/finos/legend-studio/commit/60406ba88e4328422c0d28e7ec15b67ef0158630) ([@travisstebbins](https://github.com/travisstebbins)) - Fix onClick type in UserDisplay

## 7.1.138

### Patch Changes

- [#4757](https://github.com/finos/legend-studio/pull/4757) [`7975093`](https://github.com/finos/legend-studio/commit/797509329ac35612ab2ecb12375595ed0af3f1cf) ([@bojja-gs](https://github.com/bojja-gs)) - Fixed header positioning and merge dark mode styling improvements

## 7.1.137

### Patch Changes

- [#4730](https://github.com/finos/legend-studio/pull/4730) [`517a732`](https://github.com/finos/legend-studio/commit/517a732a5babd906f178c5ba18bda4129a2d4eae) ([@kelly-thai](https://github.com/kelly-thai)) - Add Icon for Operational Metadata

## 7.1.136

### Patch Changes

- [#4706](https://github.com/finos/legend-studio/pull/4706) [`fc24976`](https://github.com/finos/legend-studio/commit/fc24976c3d93cd8bc95febe5ebb1ab6219d6181c) ([@bojja-gs](https://github.com/bojja-gs)) - added style variables for terminals and addons

## 7.1.135

### Patch Changes

- [#4712](https://github.com/finos/legend-studio/pull/4712) [`8d905ce`](https://github.com/finos/legend-studio/commit/8d905ce72a29c190cb495425957d7c4b40eaa067) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented dark theme and light theme with toggle throughout marketplace app

- [#4713](https://github.com/finos/legend-studio/pull/4713) [`20c88d0`](https://github.com/finos/legend-studio/commit/20c88d010d4192af3ce9234b7b10e496490555d7) ([@kelly-thai](https://github.com/kelly-thai)) - Add new Copy icon

## 7.1.134

### Patch Changes

- [#4696](https://github.com/finos/legend-studio/pull/4696) [`a066d37`](https://github.com/finos/legend-studio/commit/a066d37b8264613f7c399ec11a2832ee3e8d9e41) ([@TharunRajeev](https://github.com/TharunRajeev)) - Disbabled props added to PanelDropZone.

## 7.1.133

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 7.1.132

### Patch Changes

- [#4641](https://github.com/finos/legend-studio/pull/4641) [`f28c30e`](https://github.com/finos/legend-studio/commit/f28c30e988912cfe5502b55535698b11b6ba9b23) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add DevIcon

## 7.1.131

## 7.1.130

### Patch Changes

- [#4602](https://github.com/finos/legend-studio/pull/4602) [`8c9e370`](https://github.com/finos/legend-studio/commit/8c9e3702d76fe82a0089b00a81ecac5a78c62c94) ([@travisstebbins](https://github.com/travisstebbins)) - Export ArrowUpFromBracketIcon

## 7.1.129

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 7.1.128

## 7.1.127

### Patch Changes

- [#4572](https://github.com/finos/legend-studio/pull/4572) [`05b5718`](https://github.com/finos/legend-studio/commit/05b5718588247878906f1f6d0824676737ac11b9) ([@kelly-thai](https://github.com/kelly-thai)) - Add Data product Type, Access Point title, Access Point Group title to Data Product editor in form mode

## 7.1.126

## 7.1.125

### Patch Changes

- [#4525](https://github.com/finos/legend-studio/pull/4525) [`2c5d267`](https://github.com/finos/legend-studio/commit/2c5d267f7bd9ca9d21278c6f51872900f7301f6e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Bar chart logo for Power BI

## 7.1.124

### Patch Changes

- [#4483](https://github.com/finos/legend-studio/pull/4483) [`7200acf`](https://github.com/finos/legend-studio/commit/7200acf72171e053ff3b6438b4b8ed95756ad465) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added Python Icon

## 7.1.123

## 7.1.122

### Patch Changes

- [#4444](https://github.com/finos/legend-studio/pull/4444) [`341e668`](https://github.com/finos/legend-studio/commit/341e668da9116ca700838d94f0382a53d32e5cb3) ([@AFine-gs](https://github.com/AFine-gs)) - update lineage viewer

- [#4456](https://github.com/finos/legend-studio/pull/4456) [`727b7c7`](https://github.com/finos/legend-studio/commit/727b7c70799da887084bf7f79a674e1cf1d38654) ([@kelly-thai](https://github.com/kelly-thai)) - Add Coming Soon pages to Marketplace

## 7.1.121

### Patch Changes

- [#4448](https://github.com/finos/legend-studio/pull/4448) [`984a4df`](https://github.com/finos/legend-studio/commit/984a4df3ff0c368ec476f5b8d1a116423db22dd7) ([@kelly-thai](https://github.com/kelly-thai)) - Add 'Schedule a Demo' and 'Subscribe to our Newsletter' buttons to Marketplace home page

- [#4449](https://github.com/finos/legend-studio/pull/4449) [`d3ad298`](https://github.com/finos/legend-studio/commit/d3ad29850ea0a786a5ce489159f2618f38b62bdb) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Calendar and Send Icon

## 7.1.120

## 7.1.119

### Patch Changes

- [#4410](https://github.com/finos/legend-studio/pull/4410) [`d47b91d`](https://github.com/finos/legend-studio/commit/d47b91de64f7fd4705135141c6b6f331c423d962) ([@kelly-thai](https://github.com/kelly-thai)) - Support Model Access Point Groups in form mode

## 7.1.118

### Patch Changes

- [#4375](https://github.com/finos/legend-studio/pull/4375) [`07f8059`](https://github.com/finos/legend-studio/commit/07f80595aeac2b7ba4d2fe61ab8ff97810710478) ([@travisstebbins](https://github.com/travisstebbins)) - Reorder icons and fix icon typo

- [#4350](https://github.com/finos/legend-studio/pull/4350) [`74ae874`](https://github.com/finos/legend-studio/commit/74ae874018cb9a82e18b14cc8bb6ed17faa1ad16) ([@travisstebbins](https://github.com/travisstebbins)) - Add IconSelector/IconSelectorGrid components and compressImage util function

## 7.1.117

### Patch Changes

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Update Mermaid mock to return object

## 7.1.116

## 7.1.115

## 7.1.114

### Patch Changes

- [#4311](https://github.com/finos/legend-studio/pull/4311) [`c4dd622`](https://github.com/finos/legend-studio/commit/c4dd6222765b66ba76d554c32d2e6d2d8f2186cd) ([@travisstebbins](https://github.com/travisstebbins)) - Export InfoCircleOutlineIcon

## 7.1.113

### Patch Changes

- [#4296](https://github.com/finos/legend-studio/pull/4296) [`95a871e`](https://github.com/finos/legend-studio/commit/95a871e45a7f66cc384e5caddf70040cd6787156) ([@travisstebbins](https://github.com/travisstebbins)) - Add hoverableLightTooltipIcon mixin

- [#4307](https://github.com/finos/legend-studio/pull/4307) [`4fd1c9b`](https://github.com/finos/legend-studio/commit/4fd1c9b7fa7a9c683edb87ebf7d3c0534467ce94) ([@travisstebbins](https://github.com/travisstebbins)) - Allow passing custom fonts to ThemeProvider

## 7.1.112

### Patch Changes

- [#4273](https://github.com/finos/legend-studio/pull/4273) [`045674f`](https://github.com/finos/legend-studio/commit/045674f0944cd7f0acd1d30348b06bfd150e5d9d) ([@kelly-thai](https://github.com/kelly-thai)) - Revamping Data Product Form based on wireframe

## 7.1.111

## 7.1.110

## 7.1.109

## 7.1.108

## 7.1.107

## 7.1.106

### Patch Changes

- [#4217](https://github.com/finos/legend-studio/pull/4217) [`506cf8f`](https://github.com/finos/legend-studio/commit/506cf8f7a9945e6069e67ec206a8404f3379d3f5) ([@vijaylather](https://github.com/vijaylather)) - Modelling changes for SnowflakeM2MUdf Function Activator

## 7.1.105

## 7.1.104

### Patch Changes

- [#4175](https://github.com/finos/legend-studio/pull/4175) [`707dc46`](https://github.com/finos/legend-studio/commit/707dc465a9ac8442fa1ef670dc5e899dbcc6060e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Add Single Store Icon for new Function Activator

## 7.1.103

### Patch Changes

- [#4158](https://github.com/finos/legend-studio/pull/4158) [`540acc7`](https://github.com/finos/legend-studio/commit/540acc7f3a672c06621637d434d595b3f82f152d) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with sandbox data products not showing title or description

## 7.1.102

### Patch Changes

- [#4130](https://github.com/finos/legend-studio/pull/4130) [`71bcb9c`](https://github.com/finos/legend-studio/commit/71bcb9cafbcdfe8cc19c5647c66bce7369d393c0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse Home UI/UX Improvements + Sandbox DataProduct viewer

## 7.1.101

### Patch Changes

- [#4105](https://github.com/finos/legend-studio/pull/4105) [`c034855`](https://github.com/finos/legend-studio/commit/c03485552bf7fe0382f88bf99547e4421e075bf0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse entitlements improve approver flow

## 7.1.100

### Patch Changes

- [#4102](https://github.com/finos/legend-studio/pull/4102) [`2f5db54`](https://github.com/finos/legend-studio/commit/2f5db54c7cba38503f0f05d771bb4e1015b300b8) ([@travisstebbins](https://github.com/travisstebbins)) - Add UserDisplay component

## 7.1.99

### Patch Changes

- [#4097](https://github.com/finos/legend-studio/pull/4097) [`3925904`](https://github.com/finos/legend-studio/commit/39259043f783c1992b95744c1c6e04d19a0521b0) ([@travisstebbins](https://github.com/travisstebbins)) - Add UserSearchInput component

## 7.1.98

### Patch Changes

- [#4089](https://github.com/finos/legend-studio/pull/4089) [`bd3f5e3`](https://github.com/finos/legend-studio/commit/bd3f5e38a14bf428e69cc7fe479ba8178774c6e8) ([@travisstebbins](https://github.com/travisstebbins)) - Extract mui style overrides into their own file

## 7.1.97

### Patch Changes

- [#4084](https://github.com/finos/legend-studio/pull/4084) [`34835a0`](https://github.com/finos/legend-studio/commit/34835a0b8ea4996554755b385fd3b2efcb957274) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `PURE_IngestIcon` for ingestion element.

## 7.1.96

### Patch Changes

- [#4068](https://github.com/finos/legend-studio/pull/4068) [`519701f`](https://github.com/finos/legend-studio/commit/519701f97e7eb1d241553f4de86a4884a68d30c8) ([@kelly-thai](https://github.com/kelly-thai)) - Added icons for Marketplace header toolbar

## 7.1.95

### Patch Changes

- [#4029](https://github.com/finos/legend-studio/pull/4029) [`1be1d4d`](https://github.com/finos/legend-studio/commit/1be1d4db04caa8bc1ae6576c83c229e97b65ec35) ([@kelly-thai](https://github.com/kelly-thai)) - Added shopping cart icon for Marketplace

## 7.1.94

### Patch Changes

- [#4025](https://github.com/finos/legend-studio/pull/4025) [`6f389ae`](https://github.com/finos/legend-studio/commit/6f389ae9e10d5a5773ed0ccb8d645cbf3d1a6ae6) ([@janeenyamak1](https://github.com/janeenyamak1)) - Support for tabular functions and Add PiFunctionBoldIcon and TableFunction Type Icon

## 7.1.93

### Patch Changes

- [#4010](https://github.com/finos/legend-studio/pull/4010) [`f0111cf`](https://github.com/finos/legend-studio/commit/f0111cf28045129a7bc27e06d3c0b285b0d8ffb0) ([@travisstebbins](https://github.com/travisstebbins)) - Add enableTransitions property to ApplicationComponentFrameworkProvider/LegendStyleProvider

- [#4013](https://github.com/finos/legend-studio/pull/4013) [`b11c369`](https://github.com/finos/legend-studio/commit/b11c3698da37d0af502556365f13aec5c62d4729) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add AccessPointIcon, DataProductIcon and export Box.

## 7.1.92

### Patch Changes

- [#3994](https://github.com/finos/legend-studio/pull/3994) [`036e2d4`](https://github.com/finos/legend-studio/commit/036e2d4c3022461d39167b88e0259303e4572a4c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - rename Code_TerminalIcon

- [#4002](https://github.com/finos/legend-studio/pull/4002) [`13b558a`](https://github.com/finos/legend-studio/commit/13b558a6cb0ed5ecf7cf4978a08ecf2e7ffacf43) ([@kelly-thai](https://github.com/kelly-thai)) - Update CSS for Data Product form editor

## 7.1.91

### Patch Changes

- [#3987](https://github.com/finos/legend-studio/pull/3987) [`2d5c727`](https://github.com/finos/legend-studio/commit/2d5c72769d5786a8c1cb8f54f233c266d8f066f2) ([@kelly-thai](https://github.com/kelly-thai)) - Add List Editor component

## 7.1.90

## 7.1.89

## 7.1.88

## 7.1.87

## 7.1.86

## 7.1.85

## 7.1.84

## 7.1.83

## 7.1.82

## 7.1.81

## 7.1.80

## 7.1.79

## 7.1.78

## 7.1.77

## 7.1.76

## 7.1.75

### Patch Changes

- [#3797](https://github.com/finos/legend-studio/pull/3797) [`35d973a`](https://github.com/finos/legend-studio/commit/35d973a46645959bcdd3cdef975b60075c77b0d0) ([@travisstebbins](https://github.com/travisstebbins)) - Export new BoxArrowUpRightIcon

## 7.1.74

## 7.1.73

## 7.1.72

## 7.1.71

## 7.1.70

## 7.1.69

## 7.1.68

## 7.1.67

## 7.1.66

### Patch Changes

- [#3649](https://github.com/finos/legend-studio/pull/3649) [`eb47276`](https://github.com/finos/legend-studio/commit/eb47276e446c5291fe94a5fff8f0e7cdfbf0533a) ([@travisstebbins](https://github.com/travisstebbins)) - Fix project setup view button

## 7.1.65

## 7.1.64

## 7.1.63

### Patch Changes

- [#3614](https://github.com/finos/legend-studio/pull/3614) [`b475c57`](https://github.com/finos/legend-studio/commit/b475c57fc4737d127d43d73aa93163da0b1fdc8e) ([@kelly-thai](https://github.com/kelly-thai)) - Added a new tab for Lambdas in function editor that displays all the lambdas for that function as well as navigation to those lambdas.

## 7.1.62

## 7.1.61

## 7.1.60

## 7.1.59

## 7.1.58

### Patch Changes

- [#3536](https://github.com/finos/legend-studio/pull/3536) [`1d2f4a9`](https://github.com/finos/legend-studio/commit/1d2f4a96018d9432307ad123c450f23044a005ba) ([@pragyasri-gs](https://github.com/pragyasri-gs)) - Add LikeIcon and DislikeIcon.

## 7.1.57

## 7.1.56

## 7.1.55

### Patch Changes

- [#3498](https://github.com/finos/legend-studio/pull/3498) [`a28e377`](https://github.com/finos/legend-studio/commit/a28e377905c62014ee8101949e5d464f4ba3b57d) ([@kelly-thai](https://github.com/kelly-thai)) - Adding a sidebar on the right hand side of studio to display showcases, with resizable and button functionality as well as saving the state of it in local storage so that users can refresh the page and it will remain opened/closed.

## 7.1.54

## 7.1.53

## 7.1.52

## 7.1.51

## 7.1.50

### Patch Changes

- [#3404](https://github.com/finos/legend-studio/pull/3404) [`9a191d7`](https://github.com/finos/legend-studio/commit/9a191d7c2b6cfac9820792650aef6ad36c7c2459) ([@travisstebbins](https://github.com/travisstebbins)) - Allow setting custom placeholder container class name in PanelDnDEntry

- [#3389](https://github.com/finos/legend-studio/pull/3389) [`496be89`](https://github.com/finos/legend-studio/commit/496be891d1716f3e016c09012e07fa116fd9e0ae) ([@travisstebbins](https://github.com/travisstebbins)) - Add checked class to BaseRadioGroup

## 7.1.49

## 7.1.48

## 7.1.47

## 7.1.46

## 7.1.45

## 7.1.44

## 7.1.43

## 7.1.42

## 7.1.41

## 7.1.40

## 7.1.39

### Patch Changes

- [#3285](https://github.com/finos/legend-studio/pull/3285) [`2dd80ef`](https://github.com/finos/legend-studio/commit/2dd80efd96c6cdaf8e3923c1d7587f1cabfbffaf) ([@travisstebbins](https://github.com/travisstebbins)) - Allow passing custom name to CustomSelectorInput input component

## 7.1.38

## 7.1.37

### Patch Changes

- [#3264](https://github.com/finos/legend-studio/pull/3264) [`c6cb21e`](https://github.com/finos/legend-studio/commit/c6cb21ef2f04250dcafb915ca521ea46923f35f8) ([@travisstebbins](https://github.com/travisstebbins)) - Allow PanelEntryDropZonePlaceholder to show children instead of label when dragged/dropped over

## 7.1.36

## 7.1.35

## 7.1.34

### Patch Changes

- [#3198](https://github.com/finos/legend-studio/pull/3198) [`b60c5cf`](https://github.com/finos/legend-studio/commit/b60c5cf844d34d26e9d5f5421020907afaf061bc) ([@travisstebbins](https://github.com/travisstebbins)) - Pass additional props to CustomInput component

## 7.1.33

## 7.1.32

### Patch Changes

- [#3191](https://github.com/finos/legend-studio/pull/3191) [`1a59aa9`](https://github.com/finos/legend-studio/commit/1a59aa9ce3654fce91aa97fc2ca8f26d6ca32985) ([@travisstebbins](https://github.com/travisstebbins)) - Add --color-dnd\_\_overlay-light scss variable

## 7.1.31

### Patch Changes

- [#3173](https://github.com/finos/legend-studio/pull/3173) [`052f22e`](https://github.com/finos/legend-studio/commit/052f22e4c6b91a1f57ea48cad4b5a15111a3f453) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add CubesLoadingIndicator and CubesLoadingIndicatorIcon components.

## 7.1.30

## 7.1.29

### Patch Changes

- [#3094](https://github.com/finos/legend-studio/pull/3094) [`1289579`](https://github.com/finos/legend-studio/commit/12895798774e0123463a96d94799bc676020ec1f) ([@travisstebbins](https://github.com/travisstebbins)) - Update color of selector input with error

## 7.1.28

## 7.1.27

### Patch Changes

- [#3085](https://github.com/finos/legend-studio/pull/3085) [`c9a32ba36`](https://github.com/finos/legend-studio/commit/c9a32ba366d5c84d63ee2612222effd0005064fd) ([@travisstebbins](https://github.com/travisstebbins)) - Add onBlur prop to PanelFormValidatedTextField

## 7.1.26

### Patch Changes

- [#3041](https://github.com/finos/legend-studio/pull/3041) [`c8c79fdb4`](https://github.com/finos/legend-studio/commit/c8c79fdb4c20208c910d025454aa3c529d060d59) ([@travisstebbins](https://github.com/travisstebbins)) - Allow generateSimpleDIVComponent return component to take data-testid prop

## 7.1.25

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 7.1.24

## 7.1.23

## 7.1.22

### Patch Changes

- [#2986](https://github.com/finos/legend-studio/pull/2986) [`fb5c22df0`](https://github.com/finos/legend-studio/commit/fb5c22df043ca7a7bf000893a01fb84351c67135) ([@travisstebbins](https://github.com/travisstebbins)) - Add secondary property to ModalFooterButton

## 7.1.21

## 7.1.20

### Patch Changes

- [#2969](https://github.com/finos/legend-studio/pull/2969) [`e7b7de17f`](https://github.com/finos/legend-studio/commit/e7b7de17fb3d2639f948e96c93d06d7aa131ded9) ([@travisstebbins](https://github.com/travisstebbins)) - Clean up fetch structure panel

## 7.1.19

## 7.1.18

## 7.1.17

### Patch Changes

- [#2910](https://github.com/finos/legend-studio/pull/2910) [`8fff150fe`](https://github.com/finos/legend-studio/commit/8fff150fe24c98bf94afb383ae8c81bd1d26fc17) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Reduce the bundle size of react-icons by importing icons from react-icons/../index.js

## 7.1.16

### Patch Changes

- [#2905](https://github.com/finos/legend-studio/pull/2905) [`2b4482334`](https://github.com/finos/legend-studio/commit/2b44823344d0a6a7e06240eee60641f208bcdd5e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Switch to use `@react-icons/all-files` from `react-icons` for most of icons to reduce bundle size

## 7.1.15

## 7.1.14

## 7.1.13

## 7.1.12

## 7.1.11

## 7.1.10

## 7.1.9

## 7.1.8

## 7.1.7

## 7.1.6

## 7.1.5

## 7.1.4

## 7.1.3

## 7.1.2

## 7.1.1

## 7.1.0

### Minor Changes

- [#2679](https://github.com/finos/legend-studio/pull/2679) [`f63ddd7f0`](https://github.com/finos/legend-studio/commit/f63ddd7f07dcda6166d96eea811f5faa33872830) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Introduce Muistepper component

## 7.0.45

## 7.0.44

## 7.0.43

## 7.0.42

## 7.0.41

## 7.0.40

## 7.0.39

## 7.0.38

## 7.0.37

## 7.0.36

## 7.0.35

## 7.0.34

## 7.0.33

## 7.0.32

## 7.0.31

## 7.0.30

## 7.0.29

## 7.0.28

## 7.0.27

## 7.0.26

## 7.0.25

## 7.0.24

## 7.0.23

## 7.0.22

## 7.0.21

## 7.0.20

## 7.0.19

## 7.0.18

## 7.0.17

## 7.0.16

## 7.0.15

## 7.0.14

## 7.0.13

## 7.0.12

## 7.0.11

## 7.0.10

## 7.0.9

## 7.0.8

## 7.0.7

## 7.0.6

## 7.0.5

## 7.0.4

## 7.0.3

## 7.0.2

## 7.0.1

## 7.0.0

## 6.0.0

### Major Changes

- [#2094](https://github.com/finos/legend-studio/pull/2094) [`7d8035415`](https://github.com/finos/legend-studio/commit/7d803541596f7dab018fae833eba01fdc7bbfcdb) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Changed how we expose test mocks in exports: `@finos/legend-art/lib/markdown/test/MockedReactMarkdown.js` -> `@finos/legend-art/markdown/test/MockedReactMarkdown.js` and `@finos/legend-art/lib/markdown/test/MockedRemarkGFM.js` -> `@finos/legend-art/markdown/test/MockedRemarkGFM.js`.

  Moved all text editor logics to `@finos/legend-lego/code-editor` and renamed them to `CodeEditor` instead of `TextEditor`, e.g. `disposeEditor()` -> `disposeCodeEditor()`, `getBaseTextEditorOptions()` -> `getBaseCodeEditorOptions()`. In terms of testing, `monaco-editor` mock utils are now exposed under `@finos/legend-lego/code-editor/test` and the test mock has been exported via `@finos/legend-lego/code-editor/test/MockedMonacoEditor.js`.

## 5.0.42

## 5.0.41

## 5.0.40

## 5.0.39

## 5.0.38

## 5.0.37

## 5.0.36

## 5.0.35

## 5.0.34

## 5.0.33

## 5.0.32

## 5.0.31

## 5.0.30

## 5.0.29

## 5.0.28

## 5.0.27

## 5.0.26

### Patch Changes

- [#1909](https://github.com/finos/legend-studio/pull/1909) [`130d068d0`](https://github.com/finos/legend-studio/commit/130d068d0932dde5786ecf8de6dacf2bffcc6143) ([@xannem](https://github.com/xannem)) - Replace brush icon with trash icon

## 5.0.25

## 5.0.24

### Patch Changes

- [#1882](https://github.com/finos/legend-studio/pull/1882) [`87c71c559`](https://github.com/finos/legend-studio/commit/87c71c5592e4d1cbcc04ef9d915d7ac2f072ad1f) ([@xannem](https://github.com/xannem)) - Minor modal and panel styling edits.

## 5.0.23

## 5.0.22

## 5.0.21

### Patch Changes

- [#1859](https://github.com/finos/legend-studio/pull/1859) [`d8b85ff06`](https://github.com/finos/legend-studio/commit/d8b85ff066d8743d96c9f9edbf2875a062847e00) ([@xannem](https://github.com/xannem)) - Add loading icon.

## 5.0.20

## 5.0.19

### Patch Changes

- [#1669](https://github.com/finos/legend-studio/pull/1669) [`04bec8146`](https://github.com/finos/legend-studio/commit/04bec8146730311355d9debe77f28db79d4b800c) ([@xannem](https://github.com/xannem)) - Light mode styling fixes in query builder and allow new line delimiter for query filter value spec.

## 5.0.18

## 5.0.17

## 5.0.16

## 5.0.15

## 5.0.14

## 5.0.13

## 5.0.12

## 5.0.11

## 5.0.10

## 5.0.9

## 5.0.8

### Patch Changes

- [#1714](https://github.com/finos/legend-studio/pull/1714) [`59fc8c4aa`](https://github.com/finos/legend-studio/commit/59fc8c4aae608dcc7b64be59762ab248dd4666c8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fixed a regression introduced in #1705 by enabling edit of the selected tag.

## 5.0.7

## 5.0.6

### Patch Changes

- [#1678](https://github.com/finos/legend-studio/pull/1678) [`a146b94f3`](https://github.com/finos/legend-studio/commit/a146b94f31d990c4f7b4dcfc4367c71c1f46b7cc) ([@xannem](https://github.com/xannem)) - fix: create workspace group toggle

## 5.0.5

### Patch Changes

- [#1667](https://github.com/finos/legend-studio/pull/1667) [`0fb1e7c6`](https://github.com/finos/legend-studio/commit/0fb1e7c6f3edb35ddb4783bd21159f581c367976) ([@xannem](https://github.com/xannem)) - make scrollbar color lighter in dark mode selector

## 5.0.4

## 5.0.3

## 5.0.2

## 5.0.1

## 5.0.0

### Major Changes

- [#1540](https://github.com/finos/legend-studio/pull/1540) [`d41811eb`](https://github.com/finos/legend-studio/commit/d41811ebff8177905ad37de45945bb12d8a8926d) ([@xannem](https://github.com/xannem)) - **BREAKING CHANGE:** Renamed `PanelSection` to `PanelFormSection`, `PanelFormTextEditor` and `PanelFormBooleanEditor` are not renamed to `PanelFormTextField` and `PanelFormBooleanField` respectively and are now wrapped with a `PanelFormSection`.

## 4.1.0

### Minor Changes

- [#1565](https://github.com/finos/legend-studio/pull/1565) [`ebe9acf9`](https://github.com/finos/legend-studio/commit/ebe9acf9bc01234849e64df792693e493c95cb8f) ([@akphi](https://github.com/akphi)) - Change the wrapping component for `DropdownMenu` from `<div>` to `<button>`

## 4.0.1

### Patch Changes

- [#1514](https://github.com/finos/legend-studio/pull/1514) [`34c29c4e`](https://github.com/finos/legend-studio/commit/34c29c4e6d0f04d3f57c42528a8cb16d05261434) ([@xannem](https://github.com/xannem)) - Support displaying (validation) error message with `PanelFormTextEditor`

## 4.0.0

### Major Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Removed `ReactMarkdownMocker.jsx` setup script, instead, add mocks `MockedReactMarkdown.js` and `MockedRemarkGFM.js` which can be use in `Jest` config `moduleNameMapper`.

## 3.3.0

### Minor Changes

- [#1502](https://github.com/finos/legend-studio/pull/1502) [`81757c5c`](https://github.com/finos/legend-studio/commit/81757c5c3ff514adcc532d118ec58e830938109b) ([@xannem](https://github.com/xannem)) - Add `PanelSection` and `PanelFormBooleanEditor` components

## 3.2.2

### Patch Changes

- [#1500](https://github.com/finos/legend-studio/pull/1500) [`bed2c111`](https://github.com/finos/legend-studio/commit/bed2c11115bdeafe1a769363922bce13428d9433) ([@xannem](https://github.com/xannem)) - Add badge component and panel list selector item label component

## 3.2.1

## 3.2.0

### Minor Changes

- [#1481](https://github.com/finos/legend-studio/pull/1481) [`4fd88c58`](https://github.com/finos/legend-studio/commit/4fd88c58b66dd3033db1f2f45e4cbedd0420b57e) ([@xannem](https://github.com/xannem)) - Add PanelList and PanelListItem components

## 3.1.0

### Minor Changes

- [#1434](https://github.com/finos/legend-studio/pull/1434) [`138d9989`](https://github.com/finos/legend-studio/commit/138d9989b59ae3e816e19a149f842f24754ec9d9) ([@xannem](https://github.com/xannem)) - Add basic `Panel` component.

## 3.0.4

## 3.0.3

## 3.0.2

## 3.0.1

## 3.0.0

### Major Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Cleanup and simplify `BlankPanelPlaceholder` props: (1) `placeholderText` is now renamed to `text`, (2) replaced `dndProps` by `isDropZoneActive` which when defined as a boolean will indicate if the drop zone should be animated when dropable item is dragged over, and (3) removed `readonlyProps` and added `disabled` props and `previewText` which will be shown when `disabled=true`.

### Minor Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - Added component `PanelDropZone` which will show the drag-and-drop overlay when dropable item is dragged over the panel.

## 2.1.0

### Minor Changes

- [#1370](https://github.com/finos/legend-studio/pull/1370) [`a5a547d9`](https://github.com/finos/legend-studio/commit/a5a547d9b19376a62bbdefd0e3cf658a0fe7cac0) ([@xannem](https://github.com/xannem)) - Add indicator for `PackageableElementOption` to show the graph the elements belong to (i.e. `system`, `dependencies`, etc.) ([#457](https://github.com/finos/legend-studio/issues/457)).

## 2.0.12

## 2.0.11

## 2.0.10

## 2.0.9

## 2.0.8

### Patch Changes

- [#1317](https://github.com/finos/legend-studio/pull/1317) [`0cb01807`](https://github.com/finos/legend-studio/commit/0cb0180776bf772001357674d5845b10edbf6b13) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix a bug where the class property editor panel is hidden when switching between class editors ([#1316](https://github.com/finos/legend-studio/issues/1316)).

## 2.0.7

## 2.0.6

## 2.0.5

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#1190](https://github.com/finos/legend-studio/pull/1190) [`4c076c98`](https://github.com/finos/legend-studio/commit/4c076c985b5efd0da3ec2f141ddc9cd53f0ba8f6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `NodeNext` (`ESM` module resolution strategy for `Typescript`). Read more about this [here](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#esm-nodejs). This transition would be relatively smooth, except that we must use `ESM`-styled import (with extensions) for relative path. For example:

  ```ts
  // before
  import { someFunction } from './Utils';
  // after
  import { someFunction } from './Utils.js';
  ```

### Minor Changes

- [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - Add `BasePopper` component, `popper` is similar to `popover`, except that it does not come with a `backdrop`.

## 1.0.1

## 1.0.0

### Major Changes

- [#1113](https://github.com/finos/legend-studio/pull/1113) [`e35042ba`](https://github.com/finos/legend-studio/commit/e35042bacf7999e8a5d9836fa6b31cf89cc66237) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Adopt `ESM` styled exports: i.e. we now make use of `exports` field (and removed `main` field) in `package.json`.

### Minor Changes

- [#1131](https://github.com/finos/legend-studio/pull/1131) [`d194cce7`](https://github.com/finos/legend-studio/commit/d194cce765ebc68d5494a9a645431a37bb88725e) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Introduced `radio group` component.

## 0.3.18

## 0.3.17

## 0.3.16

## 0.3.15

## 0.3.14

## 0.3.13

## 0.3.12

## 0.3.11

## 0.3.10

## 0.3.9

## 0.3.8

## 0.3.7

## 0.3.6

## 0.3.5

## 0.3.4

## 0.3.3

## 0.3.2

## 0.3.1

## 0.3.0

### Minor Changes

- [#788](https://github.com/finos/legend-studio/pull/788) [`ca293f83`](https://github.com/finos/legend-studio/commit/ca293f83e554f488f58ee77249838b6b87a3e3da) ([@akphi](https://github.com/akphi)) - Consolidate all `react-icons` icons used in other packages. Rename all `Pure`-related icons to include prefix `PURE_`.

* [#788](https://github.com/finos/legend-studio/pull/788) [`ca293f83`](https://github.com/finos/legend-studio/commit/ca293f83e554f488f58ee77249838b6b87a3e3da) ([@akphi](https://github.com/akphi)) - Consolidate all `@mui/material` components used in other packages.

- [#777](https://github.com/finos/legend-studio/pull/777) [`d54fe6f5`](https://github.com/finos/legend-studio/commit/d54fe6f51d826bec7902971841244d89ac035723) ([@akphi](https://github.com/akphi)) - Upgrade to `Material UI (mui)` to version 5 following their [migration guide](https://mui.com/guides/migration-v4/#menu).

### Patch Changes

- [#769](https://github.com/finos/legend-studio/pull/769) [`57b9d9c9`](https://github.com/finos/legend-studio/commit/57b9d9c9915b7d7707c7f15568ee3620a1e309d7) ([@akphi](https://github.com/akphi)) - Fix `ApplicationError` to have message default to `non-empty` (i.e. `(no error message)`).

## 0.2.3

## 0.2.2

## 0.2.1

## 0.2.0

## 0.1.2

### Patch Changes

- [#692](https://github.com/finos/legend-studio/pull/692) [`caab0e67`](https://github.com/finos/legend-studio/commit/caab0e6772181e514b246fe6030a02e7169952cc) ([@akphi](https://github.com/akphi)) - Add `HotkeyConfiguration` utilities and builders to setup `react-hotkeys` in Legend applications.

## 0.1.1

## 0.1.0

### Minor Changes

- [#620](https://github.com/finos/legend-studio/pull/620) [`efe01d92`](https://github.com/finos/legend-studio/commit/efe01d9218034dc358420b65f20da9715eb55589) ([@akphi](https://github.com/akphi)) - Make the text value we get from all `monaco-editor` instances more consistent by exposing the method `getCodeEditorValue()` that returns the text value with line-ending option `LF` and `normalizeLineEnding()` to remove `CR` characters `\r` in the input value, see example usage of `CodeEditor.tsx` for example ([#608](https://github.com/finos/legend-studio/issues/608)).

### Patch Changes

- [#620](https://github.com/finos/legend-studio/pull/620) [`efe01d92`](https://github.com/finos/legend-studio/commit/efe01d9218034dc358420b65f20da9715eb55589) ([@akphi](https://github.com/akphi)) - Make the default for `material-ui` `<Dialog>` component to [ignore `maxWidth`](https://mui.com/api/dialog/#props) so that our dialogs with fixed width that exceeds the default max-width value are centered properly.

## 0.0.9

## 0.0.8

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2

## 0.0.1

### Patch Changes

- [#422](https://github.com/finos/legend-studio/pull/422) [`985eef5d`](https://github.com/finos/legend-studio/commit/985eef5def2e4c115ba2ac25dbb851e084758ddc) ([@akphi](https://github.com/akphi)) - Rename package from `@finos/legend-studio-components` to `@finos/legend-art`.
