# @finos/legend-application-data-cube

## 0.7.133

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 0.7.132

## 0.7.131

## 0.7.130

## 0.7.129

## 0.7.128

## 0.7.127

## 0.7.126

### Patch Changes

- [#5937](https://github.com/finos/legend-studio/pull/5937) [`842b4c6`](https://github.com/finos/legend-studio/commit/842b4c6496313c520dad97dced62bebd539b5522) ([@Divisha-Singh](https://github.com/Divisha-Singh)) - Search Lakehouse data products with the marketplace's search in the Lakehouse consumer source builder. With `marketplace.serverUrl` configured, the Data Product picker searches the marketplace as one types (debounced, the first 100 matches of the chosen environment, a hint when there are more) instead of loading and filtering the whole list in the browser. The chosen data product stays in the field as text to edit, and emptying the field drops the choice. Without the setting, the list is loaded and filtered as before.

## 0.7.125

### Patch Changes

- [#5931](https://github.com/finos/legend-studio/pull/5931) [`40f3cd0`](https://github.com/finos/legend-studio/commit/40f3cd0916ebec36c034c37a480af9330668ced6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Search Lakehouse data products with the marketplace's search in the Lakehouse consumer source builder. With `marketplace.serverUrl` configured, the Data Product picker searches the marketplace as one types (debounced, the first 100 matches of the chosen environment, a hint when there are more) instead of loading and filtering the whole list in the browser. The chosen data product stays in the field as text to edit, and emptying the field drops the choice. Without the setting, the list is loaded and filtered as before.

## 0.7.124

## 0.7.123

### Patch Changes

- [#5898](https://github.com/finos/legend-studio/pull/5898) [`caa7ca0`](https://github.com/finos/legend-studio/commit/caa7ca0fe8d65650c49c64ad57d4b2ae502cb9d0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The Definition tab of an ingest definition opens on an Overview, with an Overview | Pure switch. On top, the definition's own section: its name, its doc and the settings every data set follows unless it sets its own (owner, read mode, write mode, data set group, compute), the rest one click away. Below, its materialized views and data sets: a list down the left, each view with its number of steps and each data set with its number of columns, and the picked one on the right. A view shows the classification of its data, its own Edit in Cube and Lineage, then its Flow, drawn read-only by Legend Cube's definition flow, which loads the first time it shows (a view Cube can't draw says why and shows its own Pure), or its Metadata: its key, the data sets it reads, how it is written and stored. A data set shows its Schema, its columns read-only in View SQL's table with their descriptions, then, muted, those its write mode adds, or its Metadata: its key and governance, the views that read it, how it is written, stored and read, a setting it takes from the definition saying so. The names a view reads and the views that read a data set link to each other. While the Overview shows, the header keeps View SQL and Create MatView; Pure is the whole definition's Pure, under the header as it was. A definition without views opens on the Overview too, without loading Cube. Everything the tab shows is read from the definition's specification (`IngestDefinitionEditorState.specification`), rebuilt when its content changes; a definition whose content can't be read shows only its Pure, and says so. Once the documentation registry has entries for them, a help icon beside Overview | Pure opens the Legend Studio guide's page on ingest definitions (`dsl-ingest.concept.element.ingest-definition`), and one in Legend Cube's header, while it builds or edits a materialized view, its section on building a view (`dsl-ingest.concept.element.materialized-view`). The lineage dialog names the view whose lineage it shows. `describeDefinitionFlowRefusal` is exported, for hosts of the flow to say why Cube can't draw a definition.

  legend-graph: `getIngestWriteModeColumns` gives the columns a write mode of an ingest definition's specification adds, in the order the engine returns them (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, then `LAKE_FROM`, `LAKE_THRU`), and `V1_getMilestoningColumnsForWriteMode` gives them in that order too, so an ingest data set's relation type, e.g. in the query builder and Data Cube, lists them in it; `getIngestDatasetWriteMode` gives a data set's write mode, its own else its definition's. `graphManager.getIngestDatasetsReadByRawLambda` gives the ingest data sets a lambda reads, `#I{definition.dataSet}#`, with no engine call. `getRelationColumnTypeLabel` gives a relation column's type with its parameters, e.g. `Varchar(32)`, which the query builder's relation explorer and View SQL's schema now use.

## 0.7.122

## 0.7.121

## 0.7.120

### Patch Changes

- [#5820](https://github.com/finos/legend-studio/pull/5820) [`25aa294`](https://github.com/finos/legend-studio/commit/25aa294b32c04b829093e6faf3d3c9aa9f0db0c6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Eliminated a duplicate `processSource` call when opening a new DataCube or editing a source query: the resolved source is now passed through as `DataCubeOptions.initialSource` so the view reuses it instead of re-resolving it from scratch, cutting out a full repeat of the source-resolution network calls.

- [#5833](https://github.com/finos/legend-studio/pull/5833) [`d9b5740`](https://github.com/finos/legend-studio/commit/d9b5740fa842cded40b8a162ed8e0c315fd6eedf) ([@gs-gunjan](https://github.com/gs-gunjan)) - Keep the engine's precise primitive column types (e.g. `Int`, `Varchar(200)`, `Numeric(18,4)`) instead of collapsing them into core primitives: columns now record their type variable values, numeric precise columns default to measures (with the scale of `Numeric` as default decimals), relation casts declare `Numeric`/`Varchar` with their actual type variable values, configurations saved with collapsed types are upgraded on load (DataCubes saved by older versions get their full column types, including type variable values, from the engine when loaded, and keep them once saved again), the column properties panel shows the precise type, and the filter editor warns about values outside the constraints of the column type. In Legend DataCube, the DuckDB cache now creates columns matching their precise type (e.g. `BIGINT` for `BigInt`, `DECIMAL(38,s)` for `Numeric(p,s)` so values wider than the declared precision still fit, `TIMESTAMP` for `Timestamp`), reads back decimal values with their scale (without failing on values beyond the safe integer range), and maps local file `BOOLEAN`/`DECIMAL(p,s)`/`UBIGINT` columns correctly.

  Behavior changes and compatibility notes:

  - `Numeric` columns now default to measures aggregated with `sum` (they used to default to dimensions); `BigInt`/`UBigInt` columns already did.
  - DuckDB-backed sources (Lakehouse, Iceberg, local file, cache) now report grid result columns with their precise types: `Date` as `StrictDate`, `Timestamp` as `Timestamp` (was `DateTime`), integers and floats as their precise types, and `Decimal` as `Numeric` (was `Decimal`), so the casts written into pivot queries change accordingly.
  - Removed the `Decimal` to `Float` workaround from pivot query generation, as the engine now handles `Decimal`.
  - Removed the internal `DataCubeColumnConfiguration._convertPreciseToPrimitiveType()`, which nothing else referenced.
  - DataCubes saved by this version persist precise column types, so older deployments cannot load them (they fail with a column type mismatch); DataCubes saved by older versions are upgraded on load.
  - DataCubes saved by older versions need an extra engine call on each load until they are saved again.
  - The DuckDB cache now follows the column types the engine reports: `Date` is cached as `TIMESTAMP` (it used to be `DATE`, which dropped the time of day), `Decimal` and `Numeric` of unknown size as `DECIMAL(38,18)` (they used to be `DOUBLE`), `StrictTime` as `TIME` and `Byte` as `BLOB`. Binary results from DuckDB are reported as `Byte` (hex strings) and `TIME` results as `StrictTime`.
  - `StrictTime` and `Byte` columns are now recognized as their own kind of column: they can be displayed and grouped by but not filtered (previously they were treated as text, so adding a filter on a `StrictTime` column failed). Local file ingest now accepts DuckDB `TIME` (typed as a string) and `BLOB` (typed as `Byte`) columns.

## 0.7.119

### Patch Changes

- [#5801](https://github.com/finos/legend-studio/pull/5801) [`ec4901a`](https://github.com/finos/legend-studio/commit/ec4901a81f50ce39aa7a1e915c26c255ce295284) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fixed a dark DataCube embedded in another application (e.g. the query builder) re-theming the application's own popovers and page background. The dark theme rules which style elements outside of DataCube (i.e. popups portaled to the page body, the page background) are now only used when the page is marked as owned by DataCube via the new `useDataCubeOwnsPage()` hook, which Legend DataCube uses.

- [#5773](https://github.com/finos/legend-studio/pull/5773) [`25b0c9f`](https://github.com/finos/legend-studio/commit/25b0c9f75962cba4379ab34fd7556f3b28df158d) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add a dark color theme to DataCube, toggled via the new `Dark Mode: Enabled` setting (Settings › Appearance), which uses the same palette as the default dark theme of the other Legend applications. Default grid colors (foreground, grid lines, highlighted rows, etc.) follow the theme while customized colors are kept as-is. To support this, Tailwind color utilities now read their values from the `--tw-color-*` CSS variables (the default palette is unchanged), so a subtree can be re-themed by redefining these variables.

- [#5792](https://github.com/finos/legend-studio/pull/5792) [`2e871c6`](https://github.com/finos/legend-studio/commit/2e871c6008e3a6544288759f63e63932a7fdca9a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Persist the resolved column name/type list (`relationType`) on a saved DataCube's specification, and reuse it when reopening an unmodified DataCube to skip the `lambdaRelationType` engine round trip.

## 0.7.118

### Patch Changes

- [#5765](https://github.com/finos/legend-studio/pull/5765) [`465fa28`](https://github.com/finos/legend-studio/commit/465fa28f615ffc72d01fec0d681eb420b9ff7241) ([@jackp5150](https://github.com/jackp5150)) - Added variants to data-cube UI allowing them to be displayed and interacted with.

## 0.7.117

### Patch Changes

- [#5746](https://github.com/finos/legend-studio/pull/5746) [`f7fd4f8`](https://github.com/finos/legend-studio/commit/f7fd4f8b70fb14e39d6ee2838399aa055c73add6) ([@TharunRajeev](https://github.com/TharunRajeev)) - Reduce Lakehouse DataCube load time by avoiding redundant or repeated engine compile calls:

  - **Lakehouse Producer:** reuse the already-deployed ingest definition's column schema instead of calling the engine's `lambdaRelationType` to re-derive it.
  - **Lakehouse Consumer:** reuse the data product's deployed generation artifact for plain access-point queries instead of calling `lambdaRelationType`, falling back to the engine for custom queries or when no artifact is found.
  - **Lakehouse Consumer:** run the independent entitlement-environment and data-product lookups concurrently instead of sequentially.

## 0.7.116

## 0.7.115

### Patch Changes

- [#5691](https://github.com/finos/legend-studio/pull/5691) [`a8532a2`](https://github.com/finos/legend-studio/commit/a8532a256966c6a0420e7d3f206c6ce04be86c1d) ([@jackp5150](https://github.com/jackp5150)) - Updated telemetry logging in datacube for different entry points, consumer types.
  Added additional metadata to existing logs for data products.

- [#5699](https://github.com/finos/legend-studio/pull/5699) [`bfdcc73`](https://github.com/finos/legend-studio/commit/bfdcc7303668920929d6884a45f8cb97a2c55a19) ([@bojja-gs](https://github.com/bojja-gs)) - Added mobx observables for catalogUrl and user properties.

## 0.7.114

## 0.7.113

## 0.7.112

## 0.7.111

### Patch Changes

- [#5594](https://github.com/finos/legend-studio/pull/5594) [`e953063`](https://github.com/finos/legend-studio/commit/e9530637f73ade30f7658b172aeedb482256ddc0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix loading local files and Iceberg tables with `TINYINT` columns in Data Cube: the DuckDB type was matched as `TININT`, so such tables failed with "failed to find matching relational data type".

## 0.7.110

## 0.7.109

### Patch Changes

- [#5549](https://github.com/finos/legend-studio/pull/5549) [`d8c44ce`](https://github.com/finos/legend-studio/commit/d8c44cea8c3089330cc58db7a42730add381740d) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add `queryClientName` to `ServerClientConfig`/`V1_EngineServerClient`: when set, it's attached as a `client_name` query parameter on requests made against `queryBaseUrl` (not `baseUrl`), letting a deployment select a specific pac4j client on the query-server (e.g. `onegsauthaws`) without affecting main engine calls. Wired through each app's config (`engine.queryClientName`, resolved to `engineQueryClientName`) and every call site that builds `clientConfig` for `graphManager.initialize()`/`V1_RemoteEngine` across Query, DataCube, and Studio (including its `legend-extension-dsl-data-space-studio` and `legend-extension-dsl-service` call sites). Not added to Marketplace — it never calls a query-server endpoint today, so `queryBaseUrl` there is already unused.

## 0.7.108

### Patch Changes

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Show a dedicated access view when a query against a data product fails with an entitlement error, naming the data product and access point group and linking out to Marketplace to request access, instead of the generic "Check Entitlements" flow which cannot report on data product entitlements. Warehouse errors are classified separately: for data products they show the warehouse the query ran against and link to the `snowflake.active-warehouse-issue.faq` documentation entry when one is registered, otherwise the default error view is used.

- [#5534](https://github.com/finos/legend-studio/pull/5534) [`b027ff7`](https://github.com/finos/legend-studio/commit/b027ff701a8dbc8a4b897c55ca86e88c394759a1) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add an optional `useCookieAuthOnly` flag to `V1_EngineServerClientConfig` (exposed via each application's `engine.useCookieAuthOnly` config field). Some Engine deployments authenticate via a session cookie and their filter chain does not support the CORS preflight triggered by an `Authorization: Bearer` header. When set to `true`, the Engine client omits the Authorization header entirely and relies solely on the session cookie. Defaults to `false`, which preserves the existing Bearer-header behavior for all deployments that don't set this flag.

- [#5530](https://github.com/finos/legend-studio/pull/5530) [`d4f147b`](https://github.com/finos/legend-studio/commit/d4f147b75d854215a8d220d086004321c66ad385) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Share the detection of entitlement/authorization execution errors between Legend Query and Legend DataCube via `isExecutionPermissionDeniedError`, fix the check that prevented capitalized error patterns from ever matching, and recognize more Snowflake privilege and warehouse access errors.

- [#5525](https://github.com/finos/legend-studio/pull/5525) [`bd8848b`](https://github.com/finos/legend-studio/commit/bd8848b11cbafc853f068f5ca8509ec4660a6c21) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix Lakehouse DataCube consumer data product loading so switching from Production to Production (parallel) immediately refetches the data product list.

## 0.7.107

## 0.7.106

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Each app's base store no longer needs to register `AbstractServerClient.setDefaultAuthenticationTokenProvider()` itself — `ApplicationStore` now does it once in its own constructor (see the `@finos/legend-application` changeset), so when `enableTokenClient` is on, every server client any app builds authenticates via OAuth Bearer token with no per-app or per-client wiring.

  DataCube also folds its separate `AuthStore` token cache into `ApplicationStore.getAccessToken()`.

## 0.7.105

## 0.7.104

## 0.7.103

## 0.7.102

## 0.7.101

### Patch Changes

- [#5467](https://github.com/finos/legend-studio/pull/5467) [`71d24e0`](https://github.com/finos/legend-studio/commit/71d24e09e4ac610a00a03f453d342e212f6762bd) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add loading indicators across the DataCube builder flows so long-running actions no longer look frozen: the creation/load/save dialogs now show progress and register a task, and the DataCube initialization placeholder is no longer blank. Freeze the New DataCube form while creation is in flight, and hold on to the source builder it started with, so switching the source type mid-flight can no longer be silently discarded or applied to the wrong source. Fix the Lakehouse consumer and producer source builders resetting an already filled out form on OAuth token refresh, stop a failure to resolve the Iceberg catalog from aborting the rest of the producer setup, and report failures from initialization instead of leaving them as unhandled promise rejections.

## 0.7.100

## 0.7.99

## 0.7.98

## 0.7.97

## 0.7.96

## 0.7.95

## 0.7.94

## 0.7.93

## 0.7.92

## 0.7.91

## 0.7.90

## 0.7.89

## 0.7.88

## 0.7.87

## 0.7.86

## 0.7.85

## 0.7.84

## 0.7.83

### Patch Changes

- [#5285](https://github.com/finos/legend-studio/pull/5285) [`bc85fb6`](https://github.com/finos/legend-studio/commit/bc85fb6d9f623d004c8f2fa4f56a7dd0a21f6b0d) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fix iceberg toggle state and add documentation for access on lakehouse producers

## 0.7.82

## 0.7.81

## 0.7.80

## 0.7.79

## 0.7.78

## 0.7.77

## 0.7.76

## 0.7.75

## 0.7.74

## 0.7.73

## 0.7.72

## 0.7.71

## 0.7.70

## 0.7.69

## 0.7.68

## 0.7.67

## 0.7.66

## 0.7.65

## 0.7.64

## 0.7.63

## 0.7.62

## 0.7.61

### Patch Changes

- [#5027](https://github.com/finos/legend-studio/pull/5027) [`ce3c032`](https://github.com/finos/legend-studio/commit/ce3c0323e8456345bf58fe8e4609d8275823ce38) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: changing lakehouse producer flow

## 0.7.60

### Patch Changes

- [#5028](https://github.com/finos/legend-studio/pull/5028) [`722c878`](https://github.com/finos/legend-studio/commit/722c878af088fee55048a1f391e26f2181defc43) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add paginated data product fetching via `getDataProductsLitePaginated` and `getAllLiteDataProducts` to `LakehouseContractServerClient`, replacing the removed `getDataProductsLite` endpoint. Update marketplace and data-cube consumers to use the new paginated API.

## 0.7.59

### Patch Changes

- [#5021](https://github.com/finos/legend-studio/pull/5021) [`38f1b71`](https://github.com/finos/legend-studio/commit/38f1b71a59d520ce6e64a9684e1b938f769f3e3d) ([@gs-saurabh](https://github.com/gs-saurabh)) - Add `client_name` parameter to authorize callback URL and create legend-access-token cookie via `LegendTokenSync`

## 0.7.58

## 0.7.57

### Patch Changes

- [#5010](https://github.com/finos/legend-studio/pull/5010) [`64e4c05`](https://github.com/finos/legend-studio/commit/64e4c0543d99599e2eac4c84d52d9a22a4602f40) ([@travisstebbins](https://github.com/travisstebbins)) - Use explicit dependency versions for oidc libraries

## 0.7.56

## 0.7.55

## 0.7.54

## 0.7.53

## 0.7.52

## 0.7.51

### Patch Changes

- [#4910](https://github.com/finos/legend-studio/pull/4910) [`2a27cbe`](https://github.com/finos/legend-studio/commit/2a27cbe801af221caeabde1cce83992035b0b845) ([@travisstebbins](https://github.com/travisstebbins)) - Fix test util imports

## 0.7.50

## 0.7.49

## 0.7.48

## 0.7.47

## 0.7.46

## 0.7.45

## 0.7.44

## 0.7.43

## 0.7.42

## 0.7.41

## 0.7.40

## 0.7.39

### Patch Changes

- [#4809](https://github.com/finos/legend-studio/pull/4809) [`ed70850`](https://github.com/finos/legend-studio/commit/ed70850343c7b77fbead93fbda5f39ad133a5ee9) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: guarantee refresh when the user token is expired and stored in session

## 0.7.38

## 0.7.37

## 0.7.36

### Patch Changes

- [#4789](https://github.com/finos/legend-studio/pull/4789) [`69dcd5f`](https://github.com/finos/legend-studio/commit/69dcd5f8275feeae57ff81b2313f8dea0a542115) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding title labels for accesspoints

## 0.7.35

### Patch Changes

- [#4750](https://github.com/finos/legend-studio/pull/4750) [`d4177ed`](https://github.com/finos/legend-studio/commit/d4177ede7df4b062cc5ddcc6a1ef60db2bd24b23) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: improving lakehouse consumer flow

## 0.7.34

## 0.7.33

## 0.7.32

### Patch Changes

- [#4735](https://github.com/finos/legend-studio/pull/4735) [`6816fe8`](https://github.com/finos/legend-studio/commit/6816fe8fe516159773a3adaba8d91851f35df9c7) ([@kelly-thai](https://github.com/kelly-thai)) - Add documentation links to Data Cube

## 0.7.31

### Patch Changes

- [#4726](https://github.com/finos/legend-studio/pull/4726) [`8752798`](https://github.com/finos/legend-studio/commit/87527983968e150ca79bb2e9c975d7f362916d51) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: improvements for lakehouse consumer flow

## 0.7.30

## 0.7.29

## 0.7.28

### Patch Changes

- [#4707](https://github.com/finos/legend-studio/pull/4707) [`84e50cb`](https://github.com/finos/legend-studio/commit/84e50cb42fcd513f915ea774de317c1a26e2c362) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Provide default level for `findProducerServer`.

## 0.7.27

### Patch Changes

- [#4691](https://github.com/finos/legend-studio/pull/4691) [`590c24d`](https://github.com/finos/legend-studio/commit/590c24d92886138a1a90b144b51d6f09f729e8e1) ([@gs-gunjan](https://github.com/gs-gunjan)) - introduce pure model context combination

## 0.7.26

## 0.7.25

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 0.7.24

## 0.7.23

### Patch Changes

- [#4660](https://github.com/finos/legend-studio/pull/4660) [`9f7369c`](https://github.com/finos/legend-studio/commit/9f7369cf779f752322dc84f7f89a2486cf7ea9bd) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: filtering based on user entitlements

## 0.7.22

### Patch Changes

- [#4649](https://github.com/finos/legend-studio/pull/4649) [`bc522d3`](https://github.com/finos/legend-studio/commit/bc522d303197e1e07cc08ac617c3f082c9fd07f5) ([@kelly-thai](https://github.com/kelly-thai)) - Fix Release Notes Modal to persist after redirect call

## 0.7.21

## 0.7.20

## 0.7.19

### Patch Changes

- [#4628](https://github.com/finos/legend-studio/pull/4628) [`1f81433`](https://github.com/finos/legend-studio/commit/1f8143341e4924702e67b05a356b43be3a211db7) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added edit query overlay to modify data source query.

## 0.7.18

### Patch Changes

- [#4622](https://github.com/finos/legend-studio/pull/4622) [`fecbcd0`](https://github.com/finos/legend-studio/commit/fecbcd03141d40451e982591913eb1c688074480) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: cleanup + fixing iceberg flow

## 0.7.17

### Patch Changes

- [#4598](https://github.com/finos/legend-studio/pull/4598) [`a4080ff`](https://github.com/finos/legend-studio/commit/a4080ffd3fd7d1488c910efa0084477cb80502c4) ([@travisstebbins](https://github.com/travisstebbins)) - Remove unused test variable

## 0.7.16

## 0.7.15

## 0.7.14

### Patch Changes

- [#4606](https://github.com/finos/legend-studio/pull/4606) [`474c6df`](https://github.com/finos/legend-studio/commit/474c6df2a7cdbce1ad5917c177693039f741ed85) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: improve error message for lakehouse data cube sources

## 0.7.13

## 0.7.12

## 0.7.11

## 0.7.10

### Patch Changes

- [#4575](https://github.com/finos/legend-studio/pull/4575) [`da25d80`](https://github.com/finos/legend-studio/commit/da25d80461051c55b9c150e5e52beae00ad12c1c) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support user queries on lakehouse consumer source

## 0.7.9

### Patch Changes

- [#4576](https://github.com/finos/legend-studio/pull/4576) [`ddb3c1e`](https://github.com/finos/legend-studio/commit/ddb3c1e4412f39ec508a6d74e28de287f8e896fb) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: remove lakehouse producer source loader

## 0.7.8

### Patch Changes

- [#4570](https://github.com/finos/legend-studio/pull/4570) [`759a014`](https://github.com/finos/legend-studio/commit/759a0146b79132d39c3400b2bd062e1dade54122) ([@TharunRajeev](https://github.com/TharunRajeev)) - Removed Datacube loader screen for lakehouse consumer data products.

## 0.7.7

### Patch Changes

- [#4543](https://github.com/finos/legend-studio/pull/4543) [`a39959c`](https://github.com/finos/legend-studio/commit/a39959cbfd982761ef23a664940b518feb83b15d) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support collection of lakehouse consumer and producer sources via telemetry
  datacube: update lakehouse consumer source viewer

## 0.7.6

### Patch Changes

- [#4517](https://github.com/finos/legend-studio/pull/4517) [`7a2908f`](https://github.com/finos/legend-studio/commit/7a2908f758dd7464cf732943ed7150673aa9741c) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support querying adhoc data product deployments

## 0.7.5

## 0.7.4

### Patch Changes

- [#4515](https://github.com/finos/legend-studio/pull/4515) [`26d6a5d`](https://github.com/finos/legend-studio/commit/26d6a5d44d3d61efca85d107c34f6c2bdb97e6f1) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: retreive data products from lakehouse

## 0.7.3

## 0.7.2

### Patch Changes

- [#4504](https://github.com/finos/legend-studio/pull/4504) [`78867d0`](https://github.com/finos/legend-studio/commit/78867d05385048696fdc3411fa0dcf25aa2021fd) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: update duckdb version

## 0.7.1

## 0.7.0

### Minor Changes

- [#4424](https://github.com/finos/legend-studio/pull/4424) [`6bd1936`](https://github.com/finos/legend-studio/commit/6bd1936f17d07ff0c09e3e54f350713256b2ce71) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support iceberg querying flow for lakehouse producers
  Description:
  If a lakehouse ingested tabled is iceberg enabled, we allow querying the table via duckdb using iceberg extension
  Initially we fetch all the data for a particular dataset from a catalog and cache the data. Subsequent operations happen on top of the stored cache.

### Patch Changes

- [#4484](https://github.com/finos/legend-studio/pull/4484) [`7d1ca7d`](https://github.com/finos/legend-studio/commit/7d1ca7d2f20e5ca3266e3b31999f05c7dd8fdfa0) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: optimize and cleanup lakehouse consumer flow
  Use only production type dataproducts

## 0.6.15

### Patch Changes

- [#4471](https://github.com/finos/legend-studio/pull/4471) [`acc1d25`](https://github.com/finos/legend-studio/commit/acc1d25daa0b3e76ca9ca09e46332faeaa863c43) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fixing incompatible protocol for ingest from datacube

## 0.6.14

### Patch Changes

- [#4460](https://github.com/finos/legend-studio/pull/4460) [`2450039`](https://github.com/finos/legend-studio/commit/2450039957b09da7b2f253a6950ae4c944a84712) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Added navigation to Marketplace from DataCube

## 0.6.13

## 0.6.12

## 0.6.11

## 0.6.10

## 0.6.9

### Patch Changes

- [#4423](https://github.com/finos/legend-studio/pull/4423) [`115719d`](https://github.com/finos/legend-studio/commit/115719dcd64d1caaa8b81b880873a20511071ea5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - handle precise primitives on conversion to duckdb

## 0.6.8

### Patch Changes

- [#4417](https://github.com/finos/legend-studio/pull/4417) [`9b5e036`](https://github.com/finos/legend-studio/commit/9b5e03668221677359603cd373ad6d3137b22319) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding a selection for environments for data products

## 0.6.7

### Patch Changes

- [#4415](https://github.com/finos/legend-studio/pull/4415) [`11fc2ce`](https://github.com/finos/legend-studio/commit/11fc2ceb85cab2276bc241b130466efd9012400c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `dataProductAccessor`

## 0.6.6

### Patch Changes

- [#4412](https://github.com/finos/legend-studio/pull/4412) [`0647e9d`](https://github.com/finos/legend-studio/commit/0647e9d2f9f028f2474efcd75829cd94773e56a1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - change lakehouse consumer query to query directly against access point accessor

## 0.6.5

## 0.6.4

## 0.6.3

## 0.6.2

### Patch Changes

- [#4389](https://github.com/finos/legend-studio/pull/4389) [`cc714e8`](https://github.com/finos/legend-studio/commit/cc714e8964ac6e9a25ae9b487264ceab7e2b25c4) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: improve feedback for loading data products

## 0.6.1

### Patch Changes

- [#4383](https://github.com/finos/legend-studio/pull/4383) [`ab10be0`](https://github.com/finos/legend-studio/commit/ab10be03050d05efc4c34458c0cd605a3c875fa6) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fixing building source query for dataproduct functions

## 0.6.0

### Minor Changes

- [#4378](https://github.com/finos/legend-studio/pull/4378) [`e730da2`](https://github.com/finos/legend-studio/commit/e730da2909e9bdc9129322f16515ec4413d0fa1a) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: initial support for lakehouse consumer

## 0.5.6

## 0.5.5

## 0.5.4

## 0.5.3

### Patch Changes

- [#4346](https://github.com/finos/legend-studio/pull/4346) [`65fb1fc`](https://github.com/finos/legend-studio/commit/65fb1fc8e47de44ea0f11e10a9a9f7d169bba4cd) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: rename source

## 0.5.2

### Patch Changes

- [#4333](https://github.com/finos/legend-studio/pull/4333) [`a2115ad`](https://github.com/finos/legend-studio/commit/a2115ad19308b7ecbf541a615d2c569bc8f88a2e) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: smoothen transitions

## 0.5.1

### Patch Changes

- [#4330](https://github.com/finos/legend-studio/pull/4330) [`fc4e7b0`](https://github.com/finos/legend-studio/commit/fc4e7b0a2a844a6518490e867e0e53c449827425) ([@travisstebbins](https://github.com/travisstebbins)) - Add sanitizeParametersInsteadOfUrl parameter to getQueryParameterValue function

- [#4331](https://github.com/finos/legend-studio/pull/4331) [`4d3ad0c`](https://github.com/finos/legend-studio/commit/4d3ad0c2f87df4a9320813790870d0a812256c22) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: saving ingest definition datacube source grid

## 0.5.0

### Minor Changes

- [#4318](https://github.com/finos/legend-studio/pull/4318) [`7fb8eaf`](https://github.com/finos/legend-studio/commit/7fb8eafffc244226762c5e63ed0f4791712a565b) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support ingest definition data cube source

## 0.4.8

## 0.4.7

## 0.4.6

## 0.4.5

## 0.4.4

### Patch Changes

- [#4280](https://github.com/finos/legend-studio/pull/4280) [`057295d`](https://github.com/finos/legend-studio/commit/057295d4b812c7c8a450e37c5d1c04c7d9010b23) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fix processing lambda relation types for query with params

- [#4285](https://github.com/finos/legend-studio/pull/4285) [`da85ede`](https://github.com/finos/legend-studio/commit/da85ede3afb3e8bdc4b2c3f79c1a89353cea3ec6) ([@travisstebbins](https://github.com/travisstebbins)) - added tests for freeformtdsexpression DataCubeSrc

## 0.4.3

## 0.4.2

### Patch Changes

- [#4281](https://github.com/finos/legend-studio/pull/4281) [`d6b6200`](https://github.com/finos/legend-studio/commit/d6b6200603201cf635f5b5d5afb9254e2e52f3e5) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: smoothen editing flow of query

## 0.4.1

## 0.4.0

### Minor Changes

- [#4271](https://github.com/finos/legend-studio/pull/4271) [`cd36958`](https://github.com/finos/legend-studio/commit/cd369589501f247f48e7dc59689da4ef184cc0fe) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support editor for fixing initial lambda

### Patch Changes

- [#4266](https://github.com/finos/legend-studio/pull/4266) [`40a9c9b`](https://github.com/finos/legend-studio/commit/40a9c9b034d7f45eac38ee36192adc745aa61675) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: exporting full data csv

- [#4261](https://github.com/finos/legend-studio/pull/4261) [`c2d9c89`](https://github.com/finos/legend-studio/commit/c2d9c89b7dcb7833875b822fddb2ad1852be4b4a) ([@kelly-thai](https://github.com/kelly-thai)) - Added a boolean variable that will create a different case for sourcedata extraction and replacement of encoded characters.
  Updated the changeset again

## 0.3.60

## 0.3.59

## 0.3.58

## 0.3.57

## 0.3.56

## 0.3.55

## 0.3.54

## 0.3.53

## 0.3.52

## 0.3.51

## 0.3.50

## 0.3.49

### Patch Changes

- [#4196](https://github.com/finos/legend-studio/pull/4196) [`0e087a1`](https://github.com/finos/legend-studio/commit/0e087a1becf4288581554e4ac919327a9fc73fa4) ([@travisstebbins](https://github.com/travisstebbins)) - Rename getV1_ValueSpecificationStringValue to V1_stringifyValueSpecification

## 0.3.48

## 0.3.47

## 0.3.46

## 0.3.45

## 0.3.44

## 0.3.43

## 0.3.42

## 0.3.41

## 0.3.40

## 0.3.39

## 0.3.38

## 0.3.37

## 0.3.36

## 0.3.35

## 0.3.34

## 0.3.33

## 0.3.32

## 0.3.31

## 0.3.30

## 0.3.29

### Patch Changes

- [#4073](https://github.com/finos/legend-studio/pull/4073) [`36b847e`](https://github.com/finos/legend-studio/commit/36b847e74ec81a3d8d923127d893f183446fcb4e) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: saving dimensional grid and providing zoom out functionality

## 0.3.28

### Patch Changes

- [#3988](https://github.com/finos/legend-studio/pull/3988) [`3b854bc`](https://github.com/finos/legend-studio/commit/3b854bc217f53b8f3c300e499e1bb058f144ed74) ([@gs-gunjan](https://github.com/gs-gunjan)) - Implementing multi-dimensional grid mode (essbase view) in DataCube

## 0.3.27

## 0.3.26

## 0.3.25

## 0.3.24

## 0.3.23

## 0.3.22

## 0.3.21

### Patch Changes

- [#4024](https://github.com/finos/legend-studio/pull/4024) [`4545656`](https://github.com/finos/legend-studio/commit/4545656bb3887ccd9a1a11250c6bcc514c169978) ([@travisstebbins](https://github.com/travisstebbins)) - Increase timeout on test assertion

## 0.3.20

## 0.3.19

## 0.3.18

## 0.3.17

## 0.3.16

### Patch Changes

- [#3989](https://github.com/finos/legend-studio/pull/3989) [`5d1d97e`](https://github.com/finos/legend-studio/commit/5d1d97e845c51e559708677563bdad4024952ffc) ([@travisstebbins](https://github.com/travisstebbins)) - Fix bug with fetching enum values from project dependency

## 0.3.15

### Patch Changes

- [#3982](https://github.com/finos/legend-studio/pull/3982) [`dfdb723`](https://github.com/finos/legend-studio/commit/dfdb723e3f4f574ba12abfdeccd39871cb3ca584) ([@kelly-thai](https://github.com/kelly-thai)) - Rename Adhoc Queries to Freeform TDS Expression

- [#3980](https://github.com/finos/legend-studio/pull/3980) [`e482faa`](https://github.com/finos/legend-studio/commit/e482faabb5494cb7e024e24e6a60aae2f3cc3d30) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for editing parameters with LegendQueryDataCubeSource queries

## 0.3.14

## 0.3.13

## 0.3.12

### Patch Changes

- [#3972](https://github.com/finos/legend-studio/pull/3972) [`419298f`](https://github.com/finos/legend-studio/commit/419298f76a6921b5a8a178b5f3bd68febef36c30) ([@yash0024](https://github.com/yash0024)) - Add more Analytics for DataCube

## 0.3.11

## 0.3.10

### Patch Changes

- [#3962](https://github.com/finos/legend-studio/pull/3962) [`79dd0aa`](https://github.com/finos/legend-studio/commit/79dd0aa10b4a84820759347f6e51def58aa57ffb) ([@yash0024](https://github.com/yash0024)) - Add Analytics for DataCube

## 0.3.9

### Patch Changes

- [#3906](https://github.com/finos/legend-studio/pull/3906) [`507fdaa`](https://github.com/finos/legend-studio/commit/507fdaa70eaa32e8eea04aa87403fabab6f58a5e) ([@travisstebbins](https://github.com/travisstebbins)) - Automatically convert TDS to relation protocol in hosted datacube

## 0.3.8

## 0.3.7

## 0.3.6

### Patch Changes

- [#3947](https://github.com/finos/legend-studio/pull/3947) [`8c96f99`](https://github.com/finos/legend-studio/commit/8c96f9985b3c89c17c64343cfb6d938417650b8d) ([@kelly-thai](https://github.com/kelly-thai)) - Adding support for Ad Hoc queryes as a DataCubeSource type

- [#3945](https://github.com/finos/legend-studio/pull/3945) [`00eaeaa`](https://github.com/finos/legend-studio/commit/00eaeaa875f1b0e431c75ace6d582284a0ff04c6) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for query lambdas with multiple expressions in Datacube

## 0.3.5

## 0.3.4

### Patch Changes

- [#3927](https://github.com/finos/legend-studio/pull/3927) [`cc87652`](https://github.com/finos/legend-studio/commit/cc8765297e638e710024c05be4cc9b7d436705dc) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fixing date handling for result data from Duckdb

## 0.3.3

### Patch Changes

- [#3916](https://github.com/finos/legend-studio/pull/3916) [`f7432e6`](https://github.com/finos/legend-studio/commit/f7432e620874b1253eef783f9ce8c1c6bbcf83cd) ([@travisstebbins](https://github.com/travisstebbins)) - Add basic DataCube UI integration tests

- [#3903](https://github.com/finos/legend-studio/pull/3903) [`dc54b97`](https://github.com/finos/legend-studio/commit/dc54b97ed08bbb289f5645343ff1f1c4dfece209) ([@gs-gunjan](https://github.com/gs-gunjan)) - Enabled saving and loading local file source.

- [#3919](https://github.com/finos/legend-studio/pull/3919) [`4559d62`](https://github.com/finos/legend-studio/commit/4559d62a8eec7900490ad03df1fe5e399101c7ff) ([@gs-gunjan](https://github.com/gs-gunjan)) - Build cache tables schema using tds information

- [#3915](https://github.com/finos/legend-studio/pull/3915) [`99e8b9b`](https://github.com/finos/legend-studio/commit/99e8b9b9f181bc16a21fee19c593660ed0fb7f14) ([@travisstebbins](https://github.com/travisstebbins)) - Support parameters that use functions in hosted DataCube

- [#3918](https://github.com/finos/legend-studio/pull/3918) [`2cf0c63`](https://github.com/finos/legend-studio/commit/2cf0c63bd735eb720197b6c54dc2898237b98a26) ([@travisstebbins](https://github.com/travisstebbins)) - Add release notes for DataCube

## 0.3.2

### Patch Changes

- [#3907](https://github.com/finos/legend-studio/pull/3907) [`59983e2`](https://github.com/finos/legend-studio/commit/59983e2f8065207e82d7329a2879b8c4d5773ffd) ([@kelly-thai](https://github.com/kelly-thai)) - Add User Defined Functions as a supported DataCube Source

## 0.3.1

## 0.3.0

## 0.2.8

### Patch Changes

- [#3891](https://github.com/finos/legend-studio/pull/3891) [`8a89338`](https://github.com/finos/legend-studio/commit/8a89338a6ec252882891247b0d23dc842a1fd01b) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fixing Caching for CSV

## 0.2.7

### Patch Changes

- [#3885](https://github.com/finos/legend-studio/pull/3885) [`dd00138`](https://github.com/finos/legend-studio/commit/dd00138cddfeaa034e2528b23a067326cd233b69) ([@gs-gunjan](https://github.com/gs-gunjan)) - Improve performance for caching data

## 0.2.6

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

### Patch Changes

- [#3869](https://github.com/finos/legend-studio/pull/3869) [`ce88ccd`](https://github.com/finos/legend-studio/commit/ce88ccd5d3ed0840427ad2b31afb18604354e554) ([@gs-gunjan](https://github.com/gs-gunjan)) - generating plan with always vX_X_X version

## 0.2.1

## 0.2.0

### Patch Changes

- [#3861](https://github.com/finos/legend-studio/pull/3861) [`25bf6db`](https://github.com/finos/legend-studio/commit/25bf6db44fa42254b78136695c6c6246b8c77c23) ([@kelly-thai](https://github.com/kelly-thai)) - Update default report title to query name

## 0.1.21

### Patch Changes

- [#3856](https://github.com/finos/legend-studio/pull/3856) [`80971ca`](https://github.com/finos/legend-studio/commit/80971cabf2b52b695e5e46b538692883f46d8b6e) ([@kelly-thai](https://github.com/kelly-thai)) - Update error message if Legend DataCube URL could not be generated

## 0.1.20

### Patch Changes

- [#3849](https://github.com/finos/legend-studio/pull/3849) [`3fc168e`](https://github.com/finos/legend-studio/commit/3fc168ebe789d83dc3b7d9fee0c0b618092745dd) ([@kelly-thai](https://github.com/kelly-thai)) - Add integration between Query and DataCube, allow users to now open their saved query results in DataCube via a link provided by Query.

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

## 0.1.3

### Patch Changes

- [#3753](https://github.com/finos/legend-studio/pull/3753) [`72f70b6`](https://github.com/finos/legend-studio/commit/72f70b62a6e15d96e6f1116ee84ed34eaba82022) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Edit existing data cube query

## 0.1.2

## 0.1.1

## 0.1.0
