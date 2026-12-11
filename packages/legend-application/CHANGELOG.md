# @finos/legend-application

## 16.1.10

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 16.1.9

### Patch Changes

- [#6016](https://github.com/finos/legend-studio/pull/6016) [`9e07738`](https://github.com/finos/legend-studio/commit/9e07738976f22ca7b4bab0afa41ba5be9e62529b) ([@gs-gunjan](https://github.com/gs-gunjan)) - Expire the `legend-access-token` cookie instead of writing an access token that has already expired. Before, such a token was written without `max-age`, so it stayed in the browser as a session cookie and every request carrying it was rejected with a 401 until the cookie was cleared.

## 16.1.8

## 16.1.7

## 16.1.6

### Patch Changes

- [#5950](https://github.com/finos/legend-studio/pull/5950) [`b5d5344`](https://github.com/finos/legend-studio/commit/b5d534484c176f39e211e2222fe0b9be4dcb7be3) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `react-router` and `react-router-dom` to `7.18.5`. `generatePath()` now percent-encodes interpolated params (e.g. `:` as `%3A`), so tests that assert on generated paths expect the encoded form.

- [#5937](https://github.com/finos/legend-studio/pull/5937) [`842b4c6`](https://github.com/finos/legend-studio/commit/842b4c6496313c520dad97dced62bebd539b5522) ([@Divisha-Singh](https://github.com/Divisha-Singh)) - Bump versions so these packages are published (and their npm trusted publisher configurations validated); point `@finos/legend-extension-application-studio-depot-dashboard`'s `repository.url` at the GitHub repository.

## 16.1.5

### Patch Changes

- [#5933](https://github.com/finos/legend-studio/pull/5933) [`4087303`](https://github.com/finos/legend-studio/commit/40873036ccddf2fba74ce7c22a1e38137abda820) ([@yash0024](https://github.com/yash0024)) - Bump versions so these packages are published (and their npm trusted publisher configurations validated); point `@finos/legend-extension-application-studio-depot-dashboard`'s `repository.url` at the GitHub repository.

## 16.1.4

## 16.1.3

## 16.1.2

## 16.1.1

## 16.1.0

### Minor Changes

- [#5710](https://github.com/finos/legend-studio/pull/5710) [`022f425`](https://github.com/finos/legend-studio/commit/022f425d36688d95a6eaf3e71ed9cf8399e72f25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Backend overrides: when `application.backendOverrides.enabled` is set in `config.json`, users can override the URLs of the backend servers an application declares (`LegendApplicationConfig.getBackendEntries()`) from a backend servers dialog. Overrides are saved in the browser per application and environment and applied to `config.json` when the application starts, so every server client built from the config uses them; a banner shows while any override is in use, and `?resetBackendOverrides` clears them.

## 16.0.130

## 16.0.129

## 16.0.128

## 16.0.127

## 16.0.126

## 16.0.125

### Patch Changes

- [#5536](https://github.com/finos/legend-studio/pull/5536) [`c85dbf4`](https://github.com/finos/legend-studio/commit/c85dbf4e7a78ceb5f56055d26d3bf15c4580e5ef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Emit `application.extension-page.access` telemetry when a route contributed by an application plugin (via `getExtraApplicationPageEntries`) is mounted, and `application.route.not-found` when the fallback 404 page is shown in Legend Studio. Extension pages are wrapped in a shared `ExtensionPageBoundary` from `@finos/legend-application` so every host app gets consistent visibility into which plugin-registered pages are visited (by `key` and `pattern`) without each extension having to opt in to telemetry itself.

## 16.0.124

## 16.0.123

### Patch Changes

- [#5521](https://github.com/finos/legend-studio/pull/5521) [`1038e65`](https://github.com/finos/legend-studio/commit/1038e65772fa54bb68878a95cdc853e683d2cdf2) ([@ad-gs](https://github.com/ad-gs)) - Add a form-mode editor for the `Compute` packageable element (Snowflake specifications), along with the create-new-element flow and the Compute element icon. The form offers only the properties the selected warehouse type permits; non-Snowflake specifications fall back to text mode.

## 16.0.122

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `enableTokenClient` to the shared `LegendApplicationConfig`/`ApplicationStore`, plus `resolveRequestToken()` which returns the OAuth access token only when the flag is on. `ApplicationStore`'s constructor also registers `resolveRequestToken` as the process-wide `AbstractServerClient.setDefaultAuthenticationTokenProvider()` itself, so every app gets both the flag and the wiring without its own copy of either.

## 16.0.121

## 16.0.120

## 16.0.119

## 16.0.118

### Patch Changes

- [#5388](https://github.com/finos/legend-studio/pull/5388) [`a7f9492`](https://github.com/finos/legend-studio/commit/a7f9492d1a42d08938c00576e90a956638772cc9) ([@TharunRajeev](https://github.com/TharunRajeev)) - Fixed marketplace users getting unauthorized errors after their ~5 minute OIDC access token expired. Removed a duplicate silent token renewal in `LegendTokenSync` that raced with the OIDC library's own automatic renewal and could wipe out a valid token, and switched approve/deny, refresh, and request-access action handlers to read the latest token via a ref instead of one captured at render time.

## 16.0.117

## 16.0.116

## 16.0.115

## 16.0.114

## 16.0.113

## 16.0.112

## 16.0.111

### Patch Changes

- [#5226](https://github.com/finos/legend-studio/pull/5226) [`476f055`](https://github.com/finos/legend-studio/commit/476f055ffe77e6eeb6e350546e060ba98aa48877) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Introduce a scalable, theme-aware styling foundation for Legend Studio. Component styles now consume a two-tier CSS variable system (palette tokens → role-based semantic tokens such as `--color-bg-panel`, `--color-text-primary`, `--color-border-default`) that is remapped per theme via a body class (`theme__default-dark` / `theme__default-light`), rather than hardcoding palette colors directly. This makes the dark theme the stable default while enabling a light theme and additional themes in the future. No public API changes — existing dark-theme appearance is preserved.

## 16.0.110

## 16.0.109

## 16.0.108

## 16.0.107

### Patch Changes

- [#5177](https://github.com/finos/legend-studio/pull/5177) [`0e1c71c`](https://github.com/finos/legend-studio/commit/0e1c71cf3d3bea4bb43e71b8b64250d1a3c7ef2b) ([@bojja-gs](https://github.com/bojja-gs)) - add OIDC token renewal to prevent session expiry errors in using legend AI LLM service and orchestartor

## 16.0.106

## 16.0.105

### Patch Changes

- [#5094](https://github.com/finos/legend-studio/pull/5094) [`48a9736`](https://github.com/finos/legend-studio/commit/48a973610b0bc0f2e11fe93f2ce587a0b7042a77) ([@gs-gunjan](https://github.com/gs-gunjan)) - adding helper function to adding base64 safe characters

## 16.0.104

### Patch Changes

- [#5072](https://github.com/finos/legend-studio/pull/5072) [`ace04e8`](https://github.com/finos/legend-studio/commit/ace04e8004eb61e91b52bdc2d69cc7ae82ce455f) ([@jackp5150](https://github.com/jackp5150)) - Added telemetry logging for studio assistant to track usage across tabs and searches. Added callbacks that other usages of assistant can provide to include logging for their assistant.

## 16.0.103

### Patch Changes

- [#5004](https://github.com/finos/legend-studio/pull/5004) [`784a284`](https://github.com/finos/legend-studio/commit/784a28460fc29b213105c849693c4d5d1674aa73) ([@travisstebbins](https://github.com/travisstebbins)) - Handle new workflow-based data access requests

## 16.0.102

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

## 16.0.101

### Patch Changes

- [#4977](https://github.com/finos/legend-studio/pull/4977) [`435dfee`](https://github.com/finos/legend-studio/commit/435dfee0498dcda28821fe3d62fdb658a97dcf76) ([@kelly-thai](https://github.com/kelly-thai)) - Add external navigation to access point registration page

## 16.0.100

### Patch Changes

- [#4942](https://github.com/finos/legend-studio/pull/4942) [`7f73388`](https://github.com/finos/legend-studio/commit/7f73388cc483f41bda5ba336d88d3df57ba837a3) ([@gs-saurabh](https://github.com/gs-saurabh)) - fix: cookie domain issue

## 16.0.99

### Patch Changes

- [#4927](https://github.com/finos/legend-studio/pull/4927) [`eb8e8c4`](https://github.com/finos/legend-studio/commit/eb8e8c4e408ef627e2ed6bb75443837b54dd88eb) ([@gs-saurabh](https://github.com/gs-saurabh)) - Add OAuth access-token cookie support

## 16.0.98

## 16.0.97

### Patch Changes

- [#4879](https://github.com/finos/legend-studio/pull/4879) [`4e25d13`](https://github.com/finos/legend-studio/commit/4e25d13badd23c8b460ad03bb8f59a9aabadc42f) ([@kelly-thai](https://github.com/kelly-thai)) - Log theme mode on successful application load

## 16.0.96

## 16.0.95

## 16.0.94

## 16.0.93

### Patch Changes

- [#4838](https://github.com/finos/legend-studio/pull/4838) [`47284b1`](https://github.com/finos/legend-studio/commit/47284b16e8b2af8f7c9ad9545c7c33081467a9e3) ([@travisstebbins](https://github.com/travisstebbins)) - Fix useSyncStateAndSearchParam to handle concurrent URL param updates

- [#4844](https://github.com/finos/legend-studio/pull/4844) [`f2dddfe`](https://github.com/finos/legend-studio/commit/f2dddfeaab5552378900a5231726fa84e5cb9fd7) ([@kelly-thai](https://github.com/kelly-thai)) - Update external navigation lineage URL

## 16.0.92

## 16.0.91

### Patch Changes

- [#4818](https://github.com/finos/legend-studio/pull/4818) [`d8706e0`](https://github.com/finos/legend-studio/commit/d8706e0c3cbf9c4e95da2b0c22a3c4482c184405) ([@kelly-thai](https://github.com/kelly-thai)) - Add external navigation to Registry Lineage

- [#4812](https://github.com/finos/legend-studio/pull/4812) [`1019890`](https://github.com/finos/legend-studio/commit/1019890288948fddd2bc3ba7cf8cb9aab7364e80) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug in useSyncStateAndSearchParam

## 16.0.90

## 16.0.89

## 16.0.88

### Patch Changes

- [#4741](https://github.com/finos/legend-studio/pull/4741) [`caf4bc6`](https://github.com/finos/legend-studio/commit/caf4bc65a86f9b98cfdadd6973a83124375e0753) ([@travisstebbins](https://github.com/travisstebbins)) - Allow disabling virtual assistant in ApplicationFrameworkProvider

## 16.0.87

## 16.0.86

## 16.0.85

### Patch Changes

- [#4712](https://github.com/finos/legend-studio/pull/4712) [`8d905ce`](https://github.com/finos/legend-studio/commit/8d905ce72a29c190cb495425957d7c4b40eaa067) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented dark theme and light theme with toggle throughout marketplace app

## 16.0.84

## 16.0.83

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 16.0.82

## 16.0.81

### Patch Changes

- [#4624](https://github.com/finos/legend-studio/pull/4624) [`8926940`](https://github.com/finos/legend-studio/commit/8926940ce7f86ec907147c57db54315aef4bb738) ([@kelly-thai](https://github.com/kelly-thai)) - Add TaggedValueConfig

## 16.0.80

### Patch Changes

- [#4598](https://github.com/finos/legend-studio/pull/4598) [`a4080ff`](https://github.com/finos/legend-studio/commit/a4080ffd3fd7d1488c910efa0084477cb80502c4) ([@travisstebbins](https://github.com/travisstebbins)) - Add useSyncStateAndSearchParam util hook

## 16.0.79

## 16.0.78

### Patch Changes

- [#4560](https://github.com/finos/legend-studio/pull/4560) [`97e6711`](https://github.com/finos/legend-studio/commit/97e67115b3a7d99b6590bed0ca39a2451e32bab0) ([@travisstebbins](https://github.com/travisstebbins)) - Update Material UI dependencies to latest versions (@mui/material 7.3.4, @mui/system 7.3.3, @mui/lab 7.0.1-beta.18, @mui/x-date-pickers 8.14.1) and complete migration from deprecated TransitionProps/PaperProps to the new slotProps API across all Material UI Dialog, Modal, Popover, and Tooltip components. Also resolve MUI v8 date picker compatibility issues.

  Reduce Jest worker count from 100% to 2 in test:ci script to address CI memory exhaustion caused by MUI v7's increased memory footprint (documented in mui/material-ui#46908 and #45804, showing 2-5x memory increase during builds/tests).

## 16.0.77

## 16.0.76

## 16.0.75

## 16.0.74

### Patch Changes

- [#4520](https://github.com/finos/legend-studio/pull/4520) [`23ffa90`](https://github.com/finos/legend-studio/commit/23ffa90163194793f5c8e8ce422ac4b07fde7951) ([@TharunRajeev](https://github.com/TharunRajeev)) - Open Data Product Access Point in Data Cube

## 16.0.73

### Patch Changes

- [#4516](https://github.com/finos/legend-studio/pull/4516) [`0e55924`](https://github.com/finos/legend-studio/commit/0e55924e39e2586b7e0952d341b137c932ab0dda) ([@kelly-thai](https://github.com/kelly-thai)) - Update title of release notes manager modal

## 16.0.72

### Patch Changes

- [#4488](https://github.com/finos/legend-studio/pull/4488) [`bc14406`](https://github.com/finos/legend-studio/commit/bc144069d63896b9ca6a5fabecaad31df8545e3c) ([@travisstebbins](https://github.com/travisstebbins)) - Move DataProductConfig out of @finos/legend-application

## 16.0.71

## 16.0.70

### Patch Changes

- [#4457](https://github.com/finos/legend-studio/pull/4457) [`4a26d6b`](https://github.com/finos/legend-studio/commit/4a26d6b85a00880801c5bcb089eee632bd8e2aae) ([@travisstebbins](https://github.com/travisstebbins)) - Move DataProductConfig to LegendApplicationConfig

## 16.0.69

## 16.0.68

## 16.0.67

## 16.0.66

## 16.0.65

## 16.0.64

## 16.0.63

## 16.0.62

### Patch Changes

- [#4330](https://github.com/finos/legend-studio/pull/4330) [`fc4e7b0`](https://github.com/finos/legend-studio/commit/fc4e7b0a2a844a6518490e867e0e53c449827425) ([@travisstebbins](https://github.com/travisstebbins)) - Add sanitizeParametersInsteadOfUrl parameter to getQueryParameterValue function

## 16.0.61

## 16.0.60

### Patch Changes

- [#4311](https://github.com/finos/legend-studio/pull/4311) [`c4dd622`](https://github.com/finos/legend-studio/commit/c4dd6222765b66ba76d554c32d2e6d2d8f2186cd) ([@travisstebbins](https://github.com/travisstebbins)) - Move StereotypeConfig to legend-application

## 16.0.59

### Patch Changes

- [#4307](https://github.com/finos/legend-studio/pull/4307) [`4fd1c9b`](https://github.com/finos/legend-studio/commit/4fd1c9b7fa7a9c683edb87ebf7d3c0534467ce94) ([@travisstebbins](https://github.com/travisstebbins)) - Allow passing custom fonts to ThemeProvider

## 16.0.58

## 16.0.57

### Patch Changes

- [#4261](https://github.com/finos/legend-studio/pull/4261) [`c2d9c89`](https://github.com/finos/legend-studio/commit/c2d9c89b7dcb7833875b822fddb2ad1852be4b4a) ([@kelly-thai](https://github.com/kelly-thai)) - Added a boolean variable that will create a different case for sourcedata extraction and replacement of encoded characters.
  Updated the changeset again

## 16.0.56

## 16.0.55

### Patch Changes

- [#4238](https://github.com/finos/legend-studio/pull/4238) [`8144ada`](https://github.com/finos/legend-studio/commit/8144ada4de73c76fb6c99fdd82e16384b8e563bc) ([@travisstebbins](https://github.com/travisstebbins)) - Allow passing custom baseUrl to TEST\_\_BrowserEnvironmentProvider

## 16.0.54

### Patch Changes

- [#4235](https://github.com/finos/legend-studio/pull/4235) [`2e95657`](https://github.com/finos/legend-studio/commit/2e956570d49b8d577ebc77e4fba9dc08543bdbb3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add detail to Notification and copy icon.

## 16.0.53

## 16.0.52

## 16.0.51

## 16.0.50

### Patch Changes

- [#4175](https://github.com/finos/legend-studio/pull/4175) [`707dc46`](https://github.com/finos/legend-studio/commit/707dc465a9ac8442fa1ef670dc5e899dbcc6060e) ([@janeenyamak1](https://github.com/janeenyamak1)) - Adding scss for mem sql function

## 16.0.49

## 16.0.48

## 16.0.47

### Patch Changes

- [#4105](https://github.com/finos/legend-studio/pull/4105) [`c034855`](https://github.com/finos/legend-studio/commit/c03485552bf7fe0382f88bf99547e4421e075bf0) ([@travisstebbins](https://github.com/travisstebbins)) - Export useSearchParams function from react-router

## 16.0.46

## 16.0.45

## 16.0.44

### Patch Changes

- [#4086](https://github.com/finos/legend-studio/pull/4086) [`b4ea16d`](https://github.com/finos/legend-studio/commit/b4ea16d18f9e8b87e043a70b024794a2ff22e816) ([@travisstebbins](https://github.com/travisstebbins)) - Move EXTERNAL_APPLICATION_NAVIGATION\_\_generateStudioProjectViewUrl function to @finos/legend-application

## 16.0.43

## 16.0.42

## 16.0.41

### Patch Changes

- [#4057](https://github.com/finos/legend-studio/pull/4057) [`ae6c4aa`](https://github.com/finos/legend-studio/commit/ae6c4aa11cd5308aa8bff2ea3442ba9ebf0e29be) ([@travisstebbins](https://github.com/travisstebbins)) - Export Outlet component

## 16.0.40

### Patch Changes

- [#4050](https://github.com/finos/legend-studio/pull/4050) [`10b3b7f`](https://github.com/finos/legend-studio/commit/10b3b7f20370bdbf396a26186d8d02dd18bd19e5) ([@travisstebbins](https://github.com/travisstebbins)) - Export NotificationManager

## 16.0.39

## 16.0.38

### Patch Changes

- [#4032](https://github.com/finos/legend-studio/pull/4032) [`65734e9`](https://github.com/finos/legend-studio/commit/65734e9e8397a00f0ed50a86042d7c024fe36f61) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - export BlockingAction

## 16.0.37

## 16.0.36

### Patch Changes

- [#4010](https://github.com/finos/legend-studio/pull/4010) [`f0111cf`](https://github.com/finos/legend-studio/commit/f0111cf28045129a7bc27e06d3c0b285b0d8ffb0) ([@travisstebbins](https://github.com/travisstebbins)) - Add enableTransitions property to ApplicationComponentFrameworkProvider/LegendStyleProvider

## 16.0.35

## 16.0.34

## 16.0.33

## 16.0.32

## 16.0.31

## 16.0.30

## 16.0.29

## 16.0.28

## 16.0.27

## 16.0.26

## 16.0.25

## 16.0.24

## 16.0.23

## 16.0.22

## 16.0.21

## 16.0.20

## 16.0.19

## 16.0.18

## 16.0.17

## 16.0.16

## 16.0.15

## 16.0.14

## 16.0.13

## 16.0.12

## 16.0.11

## 16.0.10

## 16.0.9

## 16.0.8

## 16.0.7

## 16.0.6

### Patch Changes

- [#3620](https://github.com/finos/legend-studio/pull/3620) [`fc4ea53`](https://github.com/finos/legend-studio/commit/fc4ea536c3c94892108ea5d51f903c902feeb339) ([@travisstebbins](https://github.com/travisstebbins)) - Add flags to disable QueryBuilder buttons not needed in Legend VS Code extension

## 16.0.5

## 16.0.4

## 16.0.3

## 16.0.2

### Patch Changes

- [#3570](https://github.com/finos/legend-studio/pull/3570) [`9ef2efc`](https://github.com/finos/legend-studio/commit/9ef2efca9dbaf38c015510cce66284ee8b27aed8) ([@travisstebbins](https://github.com/travisstebbins)) - Allow injecting application configuration.

## 16.0.1

## 16.0.0

### Major Changes

- [#3556](https://github.com/finos/legend-studio/pull/3556) [`12ea153`](https://github.com/finos/legend-studio/commit/12ea15327d8ad4386983c2a6b6ec839aacb0c1e4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `DocumentationEntry` to `@finos/legend-shared`.

## 15.1.31

## 15.1.30

### Patch Changes

- [#3527](https://github.com/finos/legend-studio/pull/3527) [`2d61b1d`](https://github.com/finos/legend-studio/commit/2d61b1d5394ad73f43722f80dcdea1d39a732019) ([@travisstebbins](https://github.com/travisstebbins)) - Make LegendApplicationConfigurationInput baseAddress and versionData props optional

- [#3499](https://github.com/finos/legend-studio/pull/3499) [`2f4227b`](https://github.com/finos/legend-studio/commit/2f4227ba995fc8245c1c3eeb62ad71cd39821732) ([@travisstebbins](https://github.com/travisstebbins)) - Add QueryBuilder to VS Code extension

## 15.1.29

## 15.1.28

## 15.1.27

## 15.1.26

## 15.1.25

## 15.1.24

## 15.1.23

## 15.1.22

## 15.1.21

## 15.1.20

## 15.1.19

## 15.1.18

## 15.1.17

## 15.1.16

## 15.1.15

## 15.1.14

## 15.1.13

## 15.1.12

## 15.1.11

## 15.1.10

## 15.1.9

## 15.1.8

## 15.1.7

## 15.1.6

## 15.1.5

## 15.1.4

### Patch Changes

- [#3200](https://github.com/finos/legend-studio/pull/3200) [`5459b23`](https://github.com/finos/legend-studio/commit/5459b2327a87b098812daae8e7fa094bd73fde5e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show release notes up until the last opened version

## 15.1.3

## 15.1.2

## 15.1.1

## 15.1.0

### Minor Changes

- [#3153](https://github.com/finos/legend-studio/pull/3153) [`3027689`](https://github.com/finos/legend-studio/commit/3027689f37a9ba9afd694072a2559bbbb4d9a15e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add release notes and log viewer for LegendApplication.

## 15.0.76

## 15.0.75

## 15.0.74

## 15.0.73

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 15.0.72

## 15.0.71

## 15.0.70

## 15.0.69

## 15.0.68

## 15.0.67

## 15.0.66

## 15.0.65

## 15.0.64

## 15.0.63

## 15.0.62

## 15.0.61

## 15.0.60

## 15.0.59

## 15.0.58

## 15.0.57

## 15.0.56

## 15.0.55

## 15.0.54

## 15.0.53

## 15.0.52

## 15.0.51

## 15.0.50

## 15.0.49

## 15.0.48

## 15.0.47

## 15.0.46

## 15.0.45

## 15.0.44

## 15.0.43

## 15.0.42

## 15.0.41

## 15.0.40

## 15.0.39

## 15.0.38

## 15.0.37

## 15.0.36

## 15.0.35

## 15.0.34

## 15.0.33

## 15.0.32

## 15.0.31

## 15.0.30

## 15.0.29

## 15.0.28

## 15.0.27

## 15.0.26

## 15.0.25

## 15.0.24

## 15.0.23

## 15.0.22

## 15.0.21

## 15.0.20

## 15.0.19

### Patch Changes

- [#2289](https://github.com/finos/legend-studio/pull/2289) [`f8e54ebdb`](https://github.com/finos/legend-studio/commit/f8e54ebdb206b743fd576dea5267ce24a340e0cd) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `showcaseUrl` to documentation config.

- [#2293](https://github.com/finos/legend-studio/pull/2293) [`96220509d`](https://github.com/finos/legend-studio/commit/96220509d1c90a99ac6d4919ab547d5e2c377693) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add documentation link entries to support linking to application info links.

## 15.0.18

## 15.0.17

## 15.0.16

## 15.0.15

## 15.0.14

## 15.0.13

## 15.0.12

## 15.0.11

## 15.0.10

## 15.0.9

## 15.0.8

## 15.0.7

### Patch Changes

- [#2058](https://github.com/finos/legend-studio/pull/2058) [`b407f6d66`](https://github.com/finos/legend-studio/commit/b407f6d66aff1a38f3f31df122101ad9d753b3cf) ([@gayathrir11](https://github.com/gayathrir11)) - Introduce `UserDataService` to store user data in `LocalStorage`

## 15.0.6

## 15.0.5

## 15.0.4

## 15.0.3

## 15.0.2

## 15.0.1

## 15.0.0

### Major Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `Pure` language utilities to `@finos/legend-lego/code-editor`, move `PackageableElementOption` logic to `@finos/legend-lego/graph-editor`, move `DocumnetationLink`, `TabManager`, etc. to `@finos/legend-lego/application`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `LegendApplication.loadApplication()` now takes a required parameter of type `ApplicationStore`. The base `ApplicationStore` itself has been re-written to have platform injected to it rather than having it dependent on the platform to initialize; as before, the current supported platform is `BrowserPlatform` which include `BrowserNavigator` which has been removed from `WebNavigator` -- the testing tooling has been updated accordingly. Also, we have slimmed down our testing tools further by removing redundant application test utilities such as `TEST__getApplicationStore()` and `TEST__provideMockedApplicationStore()`.

  Renamed `LegendApplicationComponentFrameworkProvider` to `ApplicationComponentFrameworkProvider`

  The idiomatic usage to render an application component now is as follows (using `LegendStudio` as an example):

  ```ts
  // LegendStudio.ts
  export class LegendStudio extends LegendApplication {
    // ...
    async loadApplication(
      applicationStore: LegendStudioApplicationStore,
    ): Promise<void> {
      createRoot(getApplicationRootElement()).render(
        <ApplicationStoreProvider store={applicationStore}>
          <LegendStudioWebApplication baseUrl={this.baseUrl} />
        </ApplicationStoreProvider>,
      );
    }
  }

  // LegendStudioWebApplication.tsx
  export const LegendStudioWebApplication = observer(
    (props: { baseUrl: string }) => {
      const { baseUrl } = props;

      return (
        // injects the browser platform to the application store
        <BrowserEnvironmentProvider baseUrl={baseUrl}>
          // provide application component framework
          <LegendStudioFrameworkProvider>
            // the web application router
            <LegendStudioWebApplicationRouter />
          </LegendStudioFrameworkProvider>
        </BrowserEnvironmentProvider>
      );
    },
  );
  ```

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved all test utils to a separate export path `@finos/legend-application/test`;

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Simplify `getPackageableElementOptionFormatter()` to no longer need the graph to determine element origin

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE**: Renamed `ApplicationConfig.baseUrl` to `ApplicationConfig.baseAddress`, `LegendApplication.setup()`'s input `baseUrl` has also been renamed to `baseAddress`.

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Index local storage by application: top level application storage with index key default to the application name, e.g. `legend-studio`, `legend-query`, etc. This key is configurable via the config option `application.storageKey`. This change helps different legend applications being deployed on the same host have their settings separated.

### Minor Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - Support transient query parameters in `BrowserNavigator`, these query parameter can be internalized (consumed and stored as state) by the application navigator and then removed from the URL without reloading the page.

### Patch Changes

- [#2113](https://github.com/finos/legend-studio/pull/2113) [`4e7b750ee`](https://github.com/finos/legend-studio/commit/4e7b750ee649033b66c87b84b4ff242ad3829580) ([@akphi](https://github.com/akphi)) - Hide virtual assistant by default.

## 14.0.4

## 14.0.3

## 14.0.2

## 14.0.1

## 14.0.0

### Major Changes

- [#2094](https://github.com/finos/legend-studio/pull/2094) [`7d8035415`](https://github.com/finos/legend-studio/commit/7d803541596f7dab018fae833eba01fdc7bbfcdb) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved execution plan viewer logic to `@finos/legend-query-builder`

- [#2094](https://github.com/finos/legend-studio/pull/2094) [`7d8035415`](https://github.com/finos/legend-studio/commit/7d803541596f7dab018fae833eba01fdc7bbfcdb) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `TextInputEditor` to `CodeEditor` and move it to `@finos/legend-lego/code-editor`. Moved unrelated documentation keys out of `LEGEND_APPLICATION_DOCUMENTATION_KEY`. Renamed `TextSearchAdvancedConfigMenu` and `TextSearchAdvancedConfigState` to `FuzzySearchAdvancedConfigMenu` and `FuzzySearchAdvancedConfigState` respectively.

## 13.0.11

## 13.0.10

## 13.0.9

## 13.0.8

## 13.0.7

### Patch Changes

- [#2063](https://github.com/finos/legend-studio/pull/2063) [`7bd0dc79d`](https://github.com/finos/legend-studio/commit/7bd0dc79d5e803c0eb677b884f2f1ac48fb32b77) ([@akphi](https://github.com/akphi)) - Support relative URLs in application configuration.

## 13.0.6

## 13.0.5

## 13.0.4

## 13.0.3

## 13.0.2

## 13.0.1

## 13.0.0

### Major Changes

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `DocumentationConfigEntry` to `DocumentationEntryData`

- [#2019](https://github.com/finos/legend-studio/pull/2019) [`e31cc1bcb`](https://github.com/finos/legend-studio/commit/e31cc1bcbb61306b4b127788854775a8325bfa57) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Added partial support for configurable color themes: although, we lack proper support for light color themes in many other places across the apps, this mechanism sets the foundation for the themeing strategy we want to converge to. Legacy flag `LayoutService.TEMPORARY__isLightThemeEnabled` is kept for convenience, but underlying, the binary/boolean theme setting `TEMPORARY__application.layout.enableLightTheme` has been removed in favor of `application.layout.colorTheme` which now takes the color theme key, e.g. `legacy-light` (Legacy Light), `hc-light` (High-Contract Light), etc.

## 12.0.1

## 12.0.0

### Major Changes

- [#1987](https://github.com/finos/legend-studio/pull/1987) [`28ca8adae`](https://github.com/finos/legend-studio/commit/28ca8adaec6eb5e2cd850d247685489b21a5bfbb) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed services in `ApplicationStore`: `log -> logService`, `commandCenter -> commandService`, `navigator -> navigationService`. Moved `notification` logic inside of `NotificationService`, moved `alert` logic inside of `AlertService`.

### Minor Changes

- [#1874](https://github.com/finos/legend-studio/pull/1874) [`04a31ba2f`](https://github.com/finos/legend-studio/commit/04a31ba2f2790937cc2289b29fc89f4e59e351d2) ([@gayathrir11](https://github.com/gayathrir11)) - Add support for client-side storage to persist user settings

## 11.0.3

## 11.0.2

## 11.0.1

## 11.0.0

### Major Changes

- [#1937](https://github.com/finos/legend-studio/pull/1937) [`176371264`](https://github.com/finos/legend-studio/commit/176371264c6b3af8a14cbe4ce6d2d75a50691173) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed event `application.context.accessed -> application.context.access`, `application.virtual-assistant.documentation-entry.accessed -> application.virtual-assistant.documentation-entry.access`.

## 10.2.18

### Patch Changes

- [#1936](https://github.com/finos/legend-studio/pull/1936) [`4ba7b5afb`](https://github.com/finos/legend-studio/commit/4ba7b5afb4e22741115fee9e74cfbe5a5a440a58) ([@akphi](https://github.com/akphi)) - Fix a problem where abort command (`Control+KeyC`) clash with copy command in `Windows`.

## 10.2.17

## 10.2.16

## 10.2.15

## 10.2.14

## 10.2.13

## 10.2.12

## 10.2.11

## 10.2.10

## 10.2.9

## 10.2.8

## 10.2.7

## 10.2.6

## 10.2.5

## 10.2.4

## 10.2.3

## 10.2.2

## 10.2.1

## 10.2.0

### Minor Changes

- [#1747](https://github.com/finos/legend-studio/pull/1747) [`65cae8687`](https://github.com/finos/legend-studio/commit/65cae8687c5a35371438d372f18a41f4c7df549f) ([@akphi](https://github.com/akphi)) - Improve `Pure` grammar syntax highlighting.

## 10.1.1

## 10.1.0

### Minor Changes

- [#1727](https://github.com/finos/legend-studio/pull/1727) [`cde6df0f8`](https://github.com/finos/legend-studio/commit/cde6df0f84856e685ea9dc792a3915a0c925466d) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Enable virtual assistant for all applications ([#1712](https://github.com/finos/legend-studio/issues/1712)).

## 10.0.15

## 10.0.14

## 10.0.13

## 10.0.12

## 10.0.11

### Patch Changes

- [#1679](https://github.com/finos/legend-studio/pull/1679) [`478092e7c`](https://github.com/finos/legend-studio/commit/478092e7c55da1a96380d2c7815958d5310898e8) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support contextual documentation for service test and data element editor, and add a doc icon for connection test data.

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

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Reworked `ApplicationNavigator` completely: it nolonger genericize on the type of location, rather, location now has a fixed shape (which for simplification purpose. is `string` for now); the methods are now reorganized to be more self-explanatory; support for navigation blocking is also added, with the pair of method `blockNavigation()/unblockNavigation()`, the former of which receives a list of checkers for when to enable blocking as well as an event handler when blocking occurs.

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** In `ApplicationNavigator`, changed `reloadToLocation` to `goToLocation`, the old `goToLocation` will now be called `updateCurrentLocation` and subjected to navigation blocking, this method will technically only update the location of the application (i.e. for `WebApplicationNavigator`, the URL) without reloading the app, or going to another section of the app; hence this method should only be used in very particular cases: majority of the time, `goToLocation` should be used.

### Minor Changes

- [#1552](https://github.com/finos/legend-studio/pull/1552) [`683800ab`](https://github.com/finos/legend-studio/commit/683800ab3ca1752c4382f22bcf8dede42518449d) ([@akphi](https://github.com/akphi)) - Rework keyboard support for application, now we don't need to consume `react-hotkeys` directly, but we can more systematically set keyboard shortcuts using `KeyboardShortcutsService`.

## 9.0.1

## 9.0.0

### Major Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Move `value specification` logic like `LambdaEditor`, `BasicValueSpecificationEditor` from `@finos/legend-application` to `@finos/legend-query-builder`

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Rework `ApplicationNavigator` and renamed its methods; also added support for blocking platform navigation (e.g. web-browser's back/forward buttons).

### Minor Changes

- [#1520](https://github.com/finos/legend-studio/pull/1520) [`240875e8`](https://github.com/finos/legend-studio/commit/240875e869c95d7d228756a66eec1e82a45b8884) ([@akphi](https://github.com/akphi)) - Add `Backdrop` to `LegendApplicationComponentFrameworkProvider` and allow controling this backdrop from `ApplicationStore`

## 8.0.2

## 8.0.1

## 8.0.0

### Major Changes

- [#1488](https://github.com/finos/legend-studio/pull/1488) [`a90b4698`](https://github.com/finos/legend-studio/commit/a90b469846363058ac7efffcbfb8cf0070582609) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** `ApplicationStore` typings has been updated to genericize on the type of the plugin manager instead of the plugin, i.e. class

  ```ts
  class ApplicationStore<
    T extends LegendApplicationConfig,
    V extends LegendApplicationPluginManager<LegendApplicationPlugin>,
  >
  ```

### Patch Changes

- [#1486](https://github.com/finos/legend-studio/pull/1486) [`4eb73868`](https://github.com/finos/legend-studio/commit/4eb73868a6f6041967252ec27b65ec15cdcc7edf) ([@xannem](https://github.com/xannem)) - Improve search algorithm for virtual assistant to enhance user experience [#1294](https://github.com/finos/legend-studio/issues/1294)

## 7.2.1

## 7.2.0

### Minor Changes

- [#1476](https://github.com/finos/legend-studio/pull/1476) [`293f2345`](https://github.com/finos/legend-studio/commit/293f2345cd7dcc7e97fc4b6b21c7d274a1407176) ([@akphi](https://github.com/akphi)) - Add `<DndProvider backend={html5Backend}>` to `<LegendApplicationComponentFrameworkProvider>`.

## 7.1.7

## 7.1.6

## 7.1.5

## 7.1.4

## 7.1.3

## 7.1.2

## 7.1.1

## 7.1.0

### Minor Changes

- [#1388](https://github.com/finos/legend-studio/pull/1388) [`f30a591e`](https://github.com/finos/legend-studio/commit/f30a591e75687a52e93faa577731c2f7f372f8bf) ([@akphi](https://github.com/akphi)) - Add support for `focus` event handler for `LambdaEditor` via the new prop `onEditorFocusEventHandler`.

## 7.0.4

### Patch Changes

- [#1381](https://github.com/finos/legend-studio/pull/1381) [`7a892e6b`](https://github.com/finos/legend-studio/commit/7a892e6b3906b7429ee89ee0fe573e4215553fbf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add support for selection of value specification values through options.

## 7.0.3

### Patch Changes

- [#1378](https://github.com/finos/legend-studio/pull/1378) [`e6812be0`](https://github.com/finos/legend-studio/commit/e6812be09157cbceb52744c55533d5fc094cb119) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix generating expected results for multi execution ([#1352](https://github.com/finos/legend-studio/issues/1352)).

## 7.0.2

## 7.0.1

## 7.0.0

### Major Changes

- [#1323](https://github.com/finos/legend-studio/pull/1323) [`dbbbd63b`](https://github.com/finos/legend-studio/commit/dbbbd63b3dda4229e7bf36fb59a0c7b3d525d775) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Make `LegendApplicationPluginManager` generic to the application plugin, e.g. `LegendApplicationPluginManager<LegendStudioApplicationPlugin>`, due to this, `ApplicationStore` is now also generic to the application plugin. We also removed `LegendApplication` prefix from certain classes and types to cleanup the codebase and make the code less clunky. In particular, the major renamed items are: `LegendApplicationAssistantService` -> `AssistantService`, `LegendApplicationDocumentationService` -> `DocumentationService`, `LegendApplicationNavigationContextService` -> `ApplicationNavigationContextService`, `LegendApplicationEventService` -> `EventService`, etc.

* [#1295](https://github.com/finos/legend-studio/pull/1295) [`8b17cfa3`](https://github.com/finos/legend-studio/commit/8b17cfa3902686d539b819532c75666f80419648) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** We did some refactoring around `contextual documentation` config and types: renamed `LegendApplicationContextualDocumentationMapConfig` to `LegendApplicationContextualDocumentationConfig`, `collectContextualDocumentationEntry()` -> `collectContextualDocumentationEntries()` and `documentation.contextualDocMap` field in config to `documentation.contextualEntries`.

## 6.0.2

## 6.0.1

## 6.0.0

### Major Changes

- [#1266](https://github.com/finos/legend-studio/pull/1266) [`7a967b82`](https://github.com/finos/legend-studio/commit/7a967b827c0e201df068c12ccbd0f3e4413bd8e6) ([@akphi](https://github.com/akphi)) - Moved `getExtraApplicationSetups()` from `LegendStudioPlugin` to `LegendApplicationPlugin`, also renamed type `ApplicationSetup` to `LegendApplicationSetup`.

## 5.1.0

### Minor Changes

- [#1264](https://github.com/finos/legend-studio/pull/1264) [`e674c59c`](https://github.com/finos/legend-studio/commit/e674c59cc173856392a9abaf7c61475be55b6cd8) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `setValueSpecification` to `BasicValueSpecificationEditor` for handling any post actions for changes in ValueSpecification.

### Patch Changes

- [#1257](https://github.com/finos/legend-studio/pull/1257) [`d8f3991b`](https://github.com/finos/legend-studio/commit/d8f3991b1130355b31f016d2a2f8059c436046c9) ([@akphi](https://github.com/akphi)) - Fix a problem with virtual assistant does not receive proper focus when other modal dialogs are open ([#1255](https://github.com/finos/legend-studio/issues/1255)).

## 5.0.1

## 5.0.0

### Major Changes

- [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Restructured documentation registry, each documentation entry now can also relate to other documentation (referring to others by their keys). Contextual documentation registry is now simplified to become a map between `context` and `documentation key`. As a result, in `LegendApplicationConfigurationData.documentation`, `contextualDocEntries` now becomes `contextualDocMap`, also, in `LegendApplicationPlugin`, `getExtraKeyedContextualDocumentationEntries()` now becomes `getExtraContextualDocumentationEntries()`. Renamed `LegendApplicationDocumentationEntryConfig` to `LegendApplicationDocumentationConfigEntry`.

* [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Change `LegendApplication` contructor to take a `LegendApplicationConfigurationInput<T extends LegendApplicationConfigurationData>` to make it more scalable.

### Minor Changes

- [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - Expose `execution plan viewer` component.

* [#1239](https://github.com/finos/legend-studio/pull/1239) [`4dacea12`](https://github.com/finos/legend-studio/commit/4dacea12f53e93eab6e53f29febe94c7693109e2) ([@akphi](https://github.com/akphi)) - Support loading documentation regitry entries from an external source, e.g. `documentation.registry: [{ url: 'https://legend.finos.org/resource/studio/documentation' }]`; this config takes an additional flag `simple` when the endpoint is only just a `JSON` file and the server has a fairly relaxed `CORS` policy (Access-Control-Allow-Origin", "\*"), e.g. `documentation.registry: [{ url: 'https://legend.finos.org/resource/studio/documentation.json', simple: true }]`.

  Also, we have finalized the order of overriding for documentation entries. The later will override the former in order:

  - Natively specified: specified in the codebase (no overriding allowed within this group of documentation entries): _since we have extension mechanism, the order of plugins matter, we do not allow overriding, i.e. so the first specification for a documentation key wins_
  - Fetched from documentation registries (no overriding allowed within this group of documentation entries): _since we have extension mechanism and allow specifying multiple registry URLS, we do not allow overriding, i.e. so the first specification for a documentation key wins_
  - Configured in application config (overiding allowed within this group)

  We also provided an extension mechanism to specify required documentation entries. When we build the documentation registry, we will check these keys and any documentation keys configured in the contextual documentation map to ensure the application documentation show up properly for crucial use cases. Missing entries will trigger warnings.

### Patch Changes

- [#1240](https://github.com/finos/legend-studio/pull/1240) [`7b5dfbee`](https://github.com/finos/legend-studio/commit/7b5dfbee145143cd8f08ce70d849691609310a50) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Add element path to element dropdown.

## 4.0.3

## 4.0.2

## 4.0.1

## 4.0.0

### Major Changes

- [#1190](https://github.com/finos/legend-studio/pull/1190) [`4c076c98`](https://github.com/finos/legend-studio/commit/4c076c985b5efd0da3ec2f141ddc9cd53f0ba8f6) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Use `NodeNext` (`ESM` module resolution strategy for `Typescript`). Read more about this [here](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#esm-nodejs). This transition would be relatively smooth, except that we must use `ESM`-styled import (with extensions) for relative path. For example:

  ```ts
  // before
  import { someFunction } from './Utils';
  // after
  import { someFunction } from './Utils.js';
  ```

* [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `LegendApplicationDocumentationRegistry` to `LegendApplicationDocumentationService`; the corresponding exposed attribute from `ApplicationStore` is renamed from `docRegistry` to `docService`.

### Minor Changes

- [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - Add `LegendApplicationAssistantService` and `VirtualAssistant` which makes use of `LegendApplicationDocumentationService` to provide documentation library and contextual documentation for `Legend` applications.

* [#1191](https://github.com/finos/legend-studio/pull/1191) [`353b505b`](https://github.com/finos/legend-studio/commit/353b505b12fe6f5ba05e504a4deeaa1e76d58713) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `BasicValueSpecificationEditor` to allow editing/updating basic value specifications like primitive values, time values (such as `now()`, `today()`), etc.

- [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - Introduce `LegendApplicationNavigationContextService`, which is used to track user's navigation in the app using contexts (or area/layer of the app). This is crucial to support contextual documentation help provided by `virtual assistant`.

* [#1166](https://github.com/finos/legend-studio/pull/1166) [`41805dba`](https://github.com/finos/legend-studio/commit/41805dbaf92d7dfca14f954d1bc00ff5f5acaa5a) ([@akphi](https://github.com/akphi)) - Introduce `LegendApplicationEventService` which is used to manage application events, as of now, we only use it to notify events, i.e. as a direct replacement of `EventNotifierService`.

- [#1194](https://github.com/finos/legend-studio/pull/1194) [`82fdd174`](https://github.com/finos/legend-studio/commit/82fdd17496364f9780d1a558f47e610c8630d1e0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `LambdaParameterValuesEditor` to edit parameter values for a lambda.

## 3.0.3

## 3.0.2

### Patch Changes

- [#1145](https://github.com/finos/legend-studio/pull/1145) [`b5c835f7`](https://github.com/finos/legend-studio/commit/b5c835f7d4fa4b7b0aa98b5f3cb7f12cd110dfcb) ([@akphi](https://github.com/akphi)) - Fix a regression introduced in `5.0.0` where the link to the documentation page does not work.

## 3.0.1

## 3.0.0

### Major Changes

- [#962](https://github.com/finos/legend-studio/pull/962) [`9ba53bc7`](https://github.com/finos/legend-studio/commit/9ba53bc7f2fead23efb1fe061dff94d4f4c73beb) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Moved definition of Pure grammar tokens to `@finos/legend-graph`.

* [#1113](https://github.com/finos/legend-studio/pull/1113) [`e35042ba`](https://github.com/finos/legend-studio/commit/e35042bacf7999e8a5d9836fa6b31cf89cc66237) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Adopt `ESM` styled exports: i.e. we now make use of `exports` field (and removed `main` field) in `package.json`.

### Minor Changes

- [#962](https://github.com/finos/legend-studio/pull/962) [`9ba53bc7`](https://github.com/finos/legend-studio/commit/9ba53bc7f2fead23efb1fe061dff94d4f4c73beb) ([@akphi](https://github.com/akphi)) - Create `LegendApplicationPlugin` and make other application plugins extend this abstract plugin. Also modify the mechanism to load documentation config so that doc entries from the config will override entries defined natively in the applications.

## 2.0.14

## 2.0.13

## 2.0.12

### Patch Changes

- [#1064](https://github.com/finos/legend-studio/pull/1064) [`3db857d1`](https://github.com/finos/legend-studio/commit/3db857d15a4953d2753aa76abe0f8f2dc4ee8688) ([@gayathrir11](https://github.com/gayathrir11)) - Fix a regression where applications are not showing notification by bringing back `<NotificationManager />` to `<LegendApplicationComponentFrameworkProvider/>`.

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

- [#981](https://github.com/finos/legend-studio/pull/981) [`e3efb96f`](https://github.com/finos/legend-studio/commit/e3efb96feb2bcd5e0b9578bafd90a586ad65ed7e) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed `APPLICATION_LOG_EVENT` to `APPLICATION_EVENT` which is meant to be used for more than just logging.

## 1.2.2

## 1.2.1

## 1.2.0

### Minor Changes

- [#899](https://github.com/finos/legend-studio/pull/899) [`d4f0aec5`](https://github.com/finos/legend-studio/commit/d4f0aec5d536b3ad167ac702cc5c2070c265ed51) ([@akphi](https://github.com/akphi)) - Create `LegendApplicationDocumentationRegistry` with shape `documentation: { url: string, entries: Record<string, string>}` to store links/references for documentation.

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

- [#788](https://github.com/finos/legend-studio/pull/788) [`ca293f83`](https://github.com/finos/legend-studio/commit/ca293f83e554f488f58ee77249838b6b87a3e3da) ([@akphi](https://github.com/akphi)) - Rename `notification snackbar` to `notification manager`. Bundle `notification manager`, `blocking alert`, and `action alert` as well as `LegendStyleProvider` into `LegendApplicationComponentFrameworkProvider`.

### Patch Changes

- [#768](https://github.com/finos/legend-studio/pull/768) [`f2927570`](https://github.com/finos/legend-studio/commit/f2927570b2afdc2954912bdbb20058606d2cf8bc) ([@gayathrir11](https://github.com/gayathrir11)) - Handle empty error messages from Engine.

## 1.0.3

## 1.0.2

## 1.0.1

## 1.0.0

### Major Changes

- [#707](https://github.com/finos/legend-studio/pull/707) [`5d9912d9`](https://github.com/finos/legend-studio/commit/5d9912d9a2c883e23d8852325a25fe59ae7597b1) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Loggers are now considered as plugins, as such, we nolonger expose `.withLoggers()` when booting the application.

* [#707](https://github.com/finos/legend-studio/pull/707) [`5d9912d9`](https://github.com/finos/legend-studio/commit/5d9912d9a2c883e23d8852325a25fe59ae7597b1) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Create a new abstract class `LegendApplicationPluginManager` that contains plugins that is relevant at application level, such as `telemetry`, `tracer`, `logger`, etc. Now all specific Legend applications plugin manager must extend this class, e.g. `LegendStudioPluginManager extends LegendApplicationPluginManager`.

## 0.2.2

## 0.2.1

## 0.2.0

### Minor Changes

- [#692](https://github.com/finos/legend-studio/pull/692) [`caab0e67`](https://github.com/finos/legend-studio/commit/caab0e6772181e514b246fe6030a02e7169952cc) ([@akphi](https://github.com/akphi)) - Add `AppHeader` component.

## 0.1.2

## 0.1.1

### Patch Changes

- [#618](https://github.com/finos/legend-studio/pull/618) [`dcf06d09`](https://github.com/finos/legend-studio/commit/dcf06d09bc82d84e05a3d1e6af0d7f445c3d0b39) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Avoid auto-hiding error notification.
  Fix the width of expanded notification window.

## 0.1.0

### Minor Changes

- [#587](https://github.com/finos/legend-studio/pull/587) [`a6a0329`](https://github.com/finos/legend-studio/commit/a6a03290a2c78071bb53549b88f5fa075321afdb) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Improves the display of notifications with a long message by allowing users to copy message content and toggle to `expand` to see the full message.

### Patch Changes

- [#584](https://github.com/finos/legend-studio/pull/584) [`b32e834b`](https://github.com/finos/legend-studio/commit/b32e834ba037658de53632403c79aa0f0f651971) ([@akphi](https://github.com/akphi)) - `notifyError()` now will only take `Error | string`. This will help Typescript catches cases where we pass non-error objects to the notification dispatcher.

## 0.0.13

## 0.0.12

## 0.0.11

## 0.0.10

## 0.0.9

## 0.0.8

### Patch Changes

- [#506](https://github.com/finos/legend-studio/pull/506) [`4fd0d256`](https://github.com/finos/legend-studio/commit/4fd0d2560ef245d97f1d86a4a6ed227a9c3d2cbe) ([@akphi](https://github.com/akphi)) - Add popup mode for `LambdaEditor` to allow more spaces for users to work with big lambdas. Also, document `LambdaEditor` props and add 2 new flags to disable `expansion` mode and `popup` mode.

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2

## 0.0.1
