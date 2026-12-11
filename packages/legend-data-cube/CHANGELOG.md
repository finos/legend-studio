# @finos/legend-data-cube

## 0.3.146

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 0.3.145

## 0.3.144

## 0.3.143

## 0.3.142

## 0.3.141

## 0.3.140

## 0.3.139

## 0.3.138

## 0.3.137

## 0.3.136

### Patch Changes

- [#5891](https://github.com/finos/legend-studio/pull/5891) [`13f7906`](https://github.com/finos/legend-studio/commit/13f79062568d47e499403b798e0b8b59318a6982) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add aggregations supported by the Relation API in `groupBy()` and `pivot()`: `median`, `mode` (integer and float columns), `percentile`, weighted average (`wavg`), correlation (`corr`), covariance (`covarPopulation`, `covarSample`), value at maximum / minimum (`maxBy`, `minBy`, found by a numeric column) and `all` / `any` for boolean columns. Two-column aggregations pair up the values of the aggregated column with those of another column using `rowMapper()`; when a horizontal pivot is applied, the other column is resolved to its pivot result column. The column properties panel now lets users edit aggregation parameters (e.g. the percentile, the join strings separator, the other column of a two-column aggregation) and only offers two-column aggregations when another compatible column is selected.

- [#5891](https://github.com/finos/legend-studio/pull/5891) [`13f7906`](https://github.com/finos/legend-studio/commit/13f79062568d47e499403b798e0b8b59318a6982) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fix `Cannot convert "__MISSING" to a number` error when using both vertical and horizontal pivots, where a group has no data for some of the pivot values.

## 0.3.135

## 0.3.134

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

## 0.3.133

### Patch Changes

- [#5801](https://github.com/finos/legend-studio/pull/5801) [`ec4901a`](https://github.com/finos/legend-studio/commit/ec4901a81f50ce39aa7a1e915c26c255ce295284) ([@gs-gunjan](https://github.com/gs-gunjan)) - Fixed a dark DataCube embedded in another application (e.g. the query builder) re-theming the application's own popovers and page background. The dark theme rules which style elements outside of DataCube (i.e. popups portaled to the page body, the page background) are now only used when the page is marked as owned by DataCube via the new `useDataCubeOwnsPage()` hook, which Legend DataCube uses.

- [#5773](https://github.com/finos/legend-studio/pull/5773) [`25b0c9f`](https://github.com/finos/legend-studio/commit/25b0c9f75962cba4379ab34fd7556f3b28df158d) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add a dark color theme to DataCube, toggled via the new `Dark Mode: Enabled` setting (Settings › Appearance), which uses the same palette as the default dark theme of the other Legend applications. Default grid colors (foreground, grid lines, highlighted rows, etc.) follow the theme while customized colors are kept as-is. To support this, Tailwind color utilities now read their values from the `--tw-color-*` CSS variables (the default palette is unchanged), so a subtree can be re-themed by redefining these variables.

- [#5790](https://github.com/finos/legend-studio/pull/5790) [`18a8f8f`](https://github.com/finos/legend-studio/commit/18a8f8fcf7bb16016de3e8642950826d518625f6) ([@gs-gunjan](https://github.com/gs-gunjan)) - Expanding a row group in a vertically pivoted grid no longer reloads the whole grid: only that group's rows are fetched.

- [#5792](https://github.com/finos/legend-studio/pull/5792) [`2e871c6`](https://github.com/finos/legend-studio/commit/2e871c6008e3a6544288759f63e63932a7fdca9a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Persist the resolved column name/type list (`relationType`) on a saved DataCube's specification, and reuse it when reopening an unmodified DataCube to skip the `lambdaRelationType` engine round trip.

## 0.3.132

### Patch Changes

- [#5765](https://github.com/finos/legend-studio/pull/5765) [`465fa28`](https://github.com/finos/legend-studio/commit/465fa28f615ffc72d01fec0d681eb420b9ff7241) ([@jackp5150](https://github.com/jackp5150)) - Added variants to data-cube UI allowing them to be displayed and interacted with.

## 0.3.131

## 0.3.130

## 0.3.129

### Patch Changes

- [#5691](https://github.com/finos/legend-studio/pull/5691) [`a8532a2`](https://github.com/finos/legend-studio/commit/a8532a256966c6a0420e7d3f206c6ce04be86c1d) ([@jackp5150](https://github.com/jackp5150)) - Updated telemetry logging in datacube for different entry points, consumer types.
  Added additional metadata to existing logs for data products.

## 0.3.128

## 0.3.127

## 0.3.126

## 0.3.125

## 0.3.124

## 0.3.123

## 0.3.122

## 0.3.121

## 0.3.120

## 0.3.119

### Patch Changes

- [#5442](https://github.com/finos/legend-studio/pull/5442) [`b60ed9f`](https://github.com/finos/legend-studio/commit/b60ed9f394c4daba89e45358d1f709e7b715108f) ([@gs-gunjan](https://github.com/gs-gunjan)) - Specify a date filter value in DataCube the way Legend Query does. A condition on a column which carries a date now picks how its value is specified: an absolute date, an absolute date and time, `today()` or `now()` - the last 2 being resolved when the query runs, and round-tripping through the snapshot.

  An absolute value which carries a time of day is specified down to the second, through the same `datetime-local` control the query builder uses, rather than being truncated to a date.

  This also fixes filtering on a column typed with a timestamp, which threw `Can't build primitive value instance for unsupported type` when the query was built.

## 0.3.118

## 0.3.117

### Patch Changes

- [#5476](https://github.com/finos/legend-studio/pull/5476) [`c6a6d0f`](https://github.com/finos/legend-studio/commit/c6a6d0ff27d49bdd511de64ea1c25246af4ca315) ([@TharunRajeev](https://github.com/TharunRajeev)) - Make the grid's "Copy" menu functional: "Plain Text" copies the current cell selection, "Selected Rows as Plain Text" and "Selected Column as Plain Text" expand the selection to the full row(s)/column(s) it touches before copying. These options are disabled when there is no cell selection, and "Selected Rows as Plain Text" is also disabled when the menu is opened from the column header. Clicking a column header now selects the entire column.

## 0.3.116

## 0.3.115

### Patch Changes

- [#5467](https://github.com/finos/legend-studio/pull/5467) [`71d24e0`](https://github.com/finos/legend-studio/commit/71d24e09e4ac610a00a03f453d342e212f6762bd) ([@gs-gunjan](https://github.com/gs-gunjan)) - Add loading indicators across the DataCube builder flows so long-running actions no longer look frozen: the creation/load/save dialogs now show progress and register a task, and the DataCube initialization placeholder is no longer blank. Freeze the New DataCube form while creation is in flight, and hold on to the source builder it started with, so switching the source type mid-flight can no longer be silently discarded or applied to the wrong source. Fix the Lakehouse consumer and producer source builders resetting an already filled out form on OAuth token refresh, stop a failure to resolve the Iceberg catalog from aborting the rest of the producer setup, and report failures from initialization instead of leaving them as unhandled promise rejections.

## 0.3.114

## 0.3.113

## 0.3.112

## 0.3.111

## 0.3.110

## 0.3.109

## 0.3.108

## 0.3.107

## 0.3.106

## 0.3.105

## 0.3.104

## 0.3.103

## 0.3.102

## 0.3.101

## 0.3.100

## 0.3.99

## 0.3.98

## 0.3.97

## 0.3.96

## 0.3.95

## 0.3.94

## 0.3.93

## 0.3.92

## 0.3.91

## 0.3.90

## 0.3.89

## 0.3.88

## 0.3.87

## 0.3.86

## 0.3.85

## 0.3.84

## 0.3.83

## 0.3.82

## 0.3.81

### Patch Changes

- [#5071](https://github.com/finos/legend-studio/pull/5071) [`5c7bbb0`](https://github.com/finos/legend-studio/commit/5c7bbb05743a6e9e6ddfb529a5a02ea9df2f7e0f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add accessor-backed query builder support across graph, query builder, and consuming applications/extensions, including relation column projection handling and the supporting protocol serialization updates. This also updates source-element usage from class-only assumptions and includes related fixes for relation/value-spec handling.

## 0.3.80

## 0.3.79

## 0.3.78

## 0.3.77

## 0.3.76

## 0.3.75

## 0.3.74

## 0.3.73

## 0.3.72

### Patch Changes

- [#4921](https://github.com/finos/legend-studio/pull/4921) [`b443263`](https://github.com/finos/legend-studio/commit/b4432635a256d41828f68708ee800c8c7dc4322d) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: handling pivot columns with extra quotes

## 0.3.71

## 0.3.70

## 0.3.69

## 0.3.68

## 0.3.67

## 0.3.66

## 0.3.65

## 0.3.64

## 0.3.63

### Patch Changes

- [#4819](https://github.com/finos/legend-studio/pull/4819) [`a06ea54`](https://github.com/finos/legend-studio/commit/a06ea541ae348a818785354e85133035cb888034) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: strategic fix for type variables values for precise primitives

## 0.3.62

## 0.3.61

### Patch Changes

- [#4810](https://github.com/finos/legend-studio/pull/4810) [`3483b8a`](https://github.com/finos/legend-studio/commit/3483b8af08786fa1712b90affa0e65e17b77b814) ([@TharunRajeev](https://github.com/TharunRajeev)) - Updated ag-grid version to 35.0.0

## 0.3.60

## 0.3.59

## 0.3.58

## 0.3.57

## 0.3.56

### Patch Changes

- [#4742](https://github.com/finos/legend-studio/pull/4742) [`dc912de`](https://github.com/finos/legend-studio/commit/dc912de0d800c19544a0707c00202775cee3974c) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: add in filter operation to the list

## 0.3.55

## 0.3.54

### Patch Changes

- [#4704](https://github.com/finos/legend-studio/pull/4704) [`d8f01f3`](https://github.com/finos/legend-studio/commit/d8f01f3fef9bdc862c80e99a78d35522c03e3c65) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding support for filters on boolean column

## 0.3.53

## 0.3.52

## 0.3.51

## 0.3.50

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 0.3.49

## 0.3.48

## 0.3.47

## 0.3.46

### Patch Changes

- [#4628](https://github.com/finos/legend-studio/pull/4628) [`1f81433`](https://github.com/finos/legend-studio/commit/1f8143341e4924702e67b05a356b43be3a211db7) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added edit query overlay to modify data source query.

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

## 0.3.28

### Patch Changes

- [#4471](https://github.com/finos/legend-studio/pull/4471) [`acc1d25`](https://github.com/finos/legend-studio/commit/acc1d25daa0b3e76ca9ca09e46332faeaa863c43) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fixing incompatible protocol for ingest from datacube

## 0.3.27

## 0.3.26

## 0.3.25

## 0.3.24

## 0.3.23

## 0.3.22

## 0.3.21

## 0.3.20

## 0.3.19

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

### Patch Changes

- [#4291](https://github.com/finos/legend-studio/pull/4291) [`f729c0e`](https://github.com/finos/legend-studio/commit/f729c0ef7a9c89e1cdb7a9e856e53ad4e6a781cd) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: attestation warning for export

## 0.3.4

## 0.3.3

## 0.3.2

### Patch Changes

- [#4281](https://github.com/finos/legend-studio/pull/4281) [`d6b6200`](https://github.com/finos/legend-studio/commit/d6b6200603201cf635f5b5d5afb9254e2e52f3e5) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: smoothen editing flow of query

## 0.3.1

### Patch Changes

- [#4276](https://github.com/finos/legend-studio/pull/4276) [`449ae81`](https://github.com/finos/legend-studio/commit/449ae8120e618bc69e02c29f5cc7af980a63f4e3) ([@travisstebbins](https://github.com/travisstebbins)) - Fix typo in package.json dependency version

## 0.3.0

### Minor Changes

- [#4271](https://github.com/finos/legend-studio/pull/4271) [`cd36958`](https://github.com/finos/legend-studio/commit/cd369589501f247f48e7dc59689da4ef184cc0fe) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support editor for fixing initial lambda

### Patch Changes

- [#4266](https://github.com/finos/legend-studio/pull/4266) [`40a9c9b`](https://github.com/finos/legend-studio/commit/40a9c9b034d7f45eac38ee36192adc745aa61675) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: exporting full data csv

## 0.2.30

## 0.2.29

## 0.2.28

## 0.2.27

## 0.2.26

## 0.2.25

## 0.2.24

## 0.2.23

## 0.2.22

## 0.2.21

## 0.2.20

## 0.2.19

## 0.2.18

### Patch Changes

- [#4174](https://github.com/finos/legend-studio/pull/4174) [`2ef8944`](https://github.com/finos/legend-studio/commit/2ef894442e5845ba39213ff39023cc95b12bcc56) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding test coverage for dimensional functions

## 0.2.17

### Patch Changes

- [#4176](https://github.com/finos/legend-studio/pull/4176) [`f7402ae`](https://github.com/finos/legend-studio/commit/f7402ae0e4a56b2213f4ce09b2effe3fe471622e) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fix intial code for extended columns editor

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

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

## 0.2.1

### Patch Changes

- [#4073](https://github.com/finos/legend-studio/pull/4073) [`36b847e`](https://github.com/finos/legend-studio/commit/36b847e74ec81a3d8d923127d893f183446fcb4e) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: saving dimensional grid and providing zoom out functionality

## 0.2.0

### Minor Changes

- [#3988](https://github.com/finos/legend-studio/pull/3988) [`3b854bc`](https://github.com/finos/legend-studio/commit/3b854bc217f53b8f3c300e499e1bb058f144ed74) ([@gs-gunjan](https://github.com/gs-gunjan)) - Implementing multi-dimensional grid mode (essbase view) in DataCube

## 0.1.32

### Patch Changes

- [#4056](https://github.com/finos/legend-studio/pull/4056) [`b325f0d`](https://github.com/finos/legend-studio/commit/b325f0d11ce0dc857d81acf96c8e1a366a2ef209) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: use source to get relation return type for extended columns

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

### Patch Changes

- [#3982](https://github.com/finos/legend-studio/pull/3982) [`dfdb723`](https://github.com/finos/legend-studio/commit/dfdb723e3f4f574ba12abfdeccd39871cb3ca584) ([@kelly-thai](https://github.com/kelly-thai)) - Rename Adhoc Queries to Freeform TDS Expression

- [#3980](https://github.com/finos/legend-studio/pull/3980) [`e482faa`](https://github.com/finos/legend-studio/commit/e482faabb5494cb7e024e24e6a60aae2f3cc3d30) ([@travisstebbins](https://github.com/travisstebbins)) - Add support for editing parameters with LegendQueryDataCubeSource queries

## 0.1.20

### Patch Changes

- [#3971](https://github.com/finos/legend-studio/pull/3971) [`58b9658`](https://github.com/finos/legend-studio/commit/58b96584c24fc37c6714ad0932af4e9e4b40d6f1) ([@travisstebbins](https://github.com/travisstebbins)) - Update and export additional functions for V1_BasicValueSpecificationEditor component

## 0.1.19

## 0.1.18

### Patch Changes

- [#3972](https://github.com/finos/legend-studio/pull/3972) [`419298f`](https://github.com/finos/legend-studio/commit/419298f76a6921b5a8a178b5f3bd68febef36c30) ([@yash0024](https://github.com/yash0024)) - Add more Analytics for DataCube

## 0.1.17

### Patch Changes

- [#3961](https://github.com/finos/legend-studio/pull/3961) [`4b07f11`](https://github.com/finos/legend-studio/commit/4b07f11792261875d42f7a53bbb7cce6b97fa2fa) ([@gs-gunjan](https://github.com/gs-gunjan)) - Implementing data cube column configuration for precise types

## 0.1.16

### Patch Changes

- [#3962](https://github.com/finos/legend-studio/pull/3962) [`79dd0aa`](https://github.com/finos/legend-studio/commit/79dd0aa10b4a84820759347f6e51def58aa57ffb) ([@yash0024](https://github.com/yash0024)) - Add Analytics for DataCube

## 0.1.15

## 0.1.14

## 0.1.13

### Patch Changes

- [#3947](https://github.com/finos/legend-studio/pull/3947) [`8c96f99`](https://github.com/finos/legend-studio/commit/8c96f9985b3c89c17c64343cfb6d938417650b8d) ([@kelly-thai](https://github.com/kelly-thai)) - Adding support for Ad Hoc queryes as a DataCubeSource type

## 0.1.12

## 0.1.11

## 0.1.10

### Patch Changes

- [#3916](https://github.com/finos/legend-studio/pull/3916) [`f7432e6`](https://github.com/finos/legend-studio/commit/f7432e620874b1253eef783f9ce8c1c6bbcf83cd) ([@travisstebbins](https://github.com/travisstebbins)) - Add basic DataCube UI integration tests

## 0.1.9

### Patch Changes

- [#3907](https://github.com/finos/legend-studio/pull/3907) [`59983e2`](https://github.com/finos/legend-studio/commit/59983e2f8065207e82d7329a2879b8c4d5773ffd) ([@kelly-thai](https://github.com/kelly-thai)) - Add User Defined Functions as a supported DataCube Source

## 0.1.8

## 0.1.7

## 0.1.6

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Patch Changes

- [#3861](https://github.com/finos/legend-studio/pull/3861) [`25bf6db`](https://github.com/finos/legend-studio/commit/25bf6db44fa42254b78136695c6c6246b8c77c23) ([@kelly-thai](https://github.com/kelly-thai)) - Update default report title to query name

## 0.0.48

## 0.0.47

## 0.0.46

## 0.0.45

## 0.0.44

## 0.0.43

## 0.0.42

### Patch Changes

- [#3800](https://github.com/finos/legend-studio/pull/3800) [`2d15978`](https://github.com/finos/legend-studio/commit/2d15978b620e15e8b2f835c68f405a6f443ee300) ([@gs-gunjan](https://github.com/gs-gunjan)) - snapshot building for extend and pivot operation
  Cleanup for filter operation

## 0.0.41

## 0.0.40

## 0.0.39

## 0.0.38

## 0.0.37

## 0.0.36

## 0.0.35

### Patch Changes

- [#3742](https://github.com/finos/legend-studio/pull/3742) [`cdd7e5d`](https://github.com/finos/legend-studio/commit/cdd7e5d701989f68f1dcc83b807a391123abaac8) ([@travisstebbins](https://github.com/travisstebbins)) - Export dependencies to support Data Cube in VS Code purebook renderer

## 0.0.34

## 0.0.33

## 0.0.32

## 0.0.31

## 0.0.30

## 0.0.29

## 0.0.28

## 0.0.27

## 0.0.26

## 0.0.25

## 0.0.24

## 0.0.23

## 0.0.22

## 0.0.21

## 0.0.20

## 0.0.19

## 0.0.18

## 0.0.17

## 0.0.16

## 0.0.15

## 0.0.14

## 0.0.13

## 0.0.12

## 0.0.11

## 0.0.10

## 0.0.9

## 0.0.8

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

## 0.0.2
