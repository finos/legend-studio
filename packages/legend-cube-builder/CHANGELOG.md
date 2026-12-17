# @finos/legend-cube-builder

## 0.0.27

### Patch Changes

- [#6035](https://github.com/finos/legend-studio/pull/6035) [`3042464`](https://github.com/finos/legend-studio/commit/30424641ff20d46292d6d9945a7e111f9a500f32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow names the steps of the platform's `asOf()`, `asReproducible()`, `forWatermarkId()` and `forVectorJSON()`, and checks the steps after them.

## 0.0.26

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 0.0.25

## 0.0.24

## 0.0.23

### Patch Changes

- [#5985](https://github.com/finos/legend-studio/pull/5985) [`11ce034`](https://github.com/finos/legend-studio/commit/11ce034fff5e52e7bd84947c516fb5587ab77f6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow draws a call of a function that takes relations and returns one, which Cube has no step of its own for, as one step instead of refusing the definition: named and typed by Cube's list of relation functions, or named by the call, its columns not known.

## 0.0.22

## 0.0.21

### Patch Changes

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow draws the engine's SQL island, `#SQL{…}#`, as one step holding its SQL where it refused the whole definition: `sqlIslands` on the reading, `onShowSql` on `CubeDefinitionFlow`, and `describeCubeDefinitionUncheckedSql` for the host's note. A function whose SQL reads one of its values by name stays one box. Import Pure refuses SQL with its own message. Fix: with a host's functions loaded, the ingest definition of a data set read inside a `let` was not found, so its columns were not known.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow draws the engine's SQL island, `#SQL{…}#`, as a container of the steps its SQL says, its sources then its clauses in the order they run, when the host gives the engine's tree of the SQL (`getSqlTree`, for the SQL `findCubeDefinitionSql` lists). Cube checks none of the clauses. Without a tree, or with SQL Cube has no steps for, the island stays one box. The note for the steps after SQL no longer says SQL is one step.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow no longer says a materialized view's columns couldn't be loaded. `readCubeDefinition` lists the views a definition reads apart (`materializedViews`), as Cube doesn't type a view yet, and `describeCubeDefinitionMaterializedViews` gives the note for them; a view's tooltip says so too. An access point's Definition panel (Marketplace, and Studio's data product preview) and the ingest definition Overview show that note, and keep "Couldn't load the columns" for a data set whose ingest definition the host doesn't have. The access point flow's telemetry lists the views (`materializedViews`).

## 0.0.20

## 0.0.19

## 0.0.18

### Patch Changes

- [#5947](https://github.com/finos/legend-studio/pull/5947) [`469a1db`](https://github.com/finos/legend-studio/commit/469a1db7453ed23b3e9b19a5cdba7a23f675a538) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads every qualifier of an ingest data set, not only `|metadata`: `#I{…|incoming}#`, `#I{…|milestoned}#` and `#I{…|incomingMilestoned}#` too, as an incremental materialized view's function reads them, so Edit MatView, Import Pure and a definition's flow open it, and Save MatView keeps the qualifier (`IngestDatasetQualifier`). A qualifier it doesn't know is still refused. `milestoned` and `incomingMilestoned` are typed as the data set's rows are, as the engine types them; `incoming` by its append log (`CubeIngestDataSet.incomingSchema`): the digest when the write mode keeps one, `LAKE_BATCH_ID` and `LAKE_APPEND_TIME`, and `LAKE_IN_Z` and `LAKE_OUT_Z` when the data set keeps them. A host's `CubeIngestCatalog.resolveSchemas` reads each source's `qualifier` (`CubeIngestDataSetLocation`), by `getCubeIngestSourceSchema`. The Ingest tab still offers rows and batch metadata only.

## 0.0.17

## 0.0.16

### Patch Changes

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow draws each opened call of a user-defined function as a container of its body's steps, the call with its values on top; calls in a function's body as containers inside it; a call holding more than 5 steps folded at first, and any call folded or opened from its head; a call Cube can't open as one dashed step saying why; and a small ƒ on a step whose expression calls a user-defined function. `onShowFunction` tells the host which function's Pure to show.

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A definition's flow (`@finos/legend-cube-builder/definition-flow`) opens the calls of user-defined functions: `loadCubeDefinitionFunctions` loads the functions a definition calls through the host's loader, and `readCubeDefinition` with `functions` puts each call Cube can open in its body's place, reporting it as a container (`functionCalls`), and each it can't as one step typed by the columns the function declares. `findCubeDefinitionIngestDefinitions` sees through the bodies.

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cube's Function source picker calls a project function by its whole name: one taking two or more values with an underscore in its name, e.g. `orders_above(min, region)`, was called by the part before its first underscore (`orders`), a function that doesn't exist.

## 0.0.15

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`d61ffa4`](https://github.com/finos/legend-studio/commit/d61ffa49c3e6ab2ae9605eab2ae0efd486cb70d7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads queries of an ingest data set's batch metadata, `#I{ingest.dataSet|metadata}#`. It draws them read-only, in the data product viewer and in Studio's ingest definition Overview, and opens them in its editor, Edit in Cube included. Their columns are the batch metadata's, as legend-graph types them, and Cube writes the accessor back with its qualifier. Its Ingest tab can add a data set's batch metadata as a source too: **Read: Batch metadata**. Cube refuses a qualifier it can't type yet, e.g. `incoming`, naming it, where it used to read the data set's rows instead. legend-graph exports the batch metadata's relation type as protocol, `V1_getIngestMetadataRelationType`, for a reader with no graph.

## 0.0.14

### Patch Changes

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`60a8953`](https://github.com/finos/legend-studio/commit/60a89538bf9552a8aee76f7169bd03d304586be5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The definition flow draws an access point definition that takes parameters. A filter on a parameter reads as a filter by expression, and a new column's expression may read one too. The flow shows each parameter as a dashed box above the steps, with its type, wired into the steps that read it. A parameter anywhere else, such as a limit's size or a join's condition, is still refused as `parameters`, now naming the function. `splitCubeLambda` reads parameters only when asked (`readsParameters`), so the editor still refuses a lambda that takes them. A drawn filter by expression now shows its condition, as Cube prints it, where it used to show "Not set", and counts as checked, so the steps after it are checked too. The data product viewer's line for a `parameters` refusal now says where the parameter is, e.g. "it uses a parameter in its limit()".

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`6e7333f`](https://github.com/finos/legend-studio/commit/6e7333f9f6dadafc60669d3b64fc2c5af591bbef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A read-only definition flow for hosts: `@finos/legend-cube-builder/definition-flow` reads a data product's access point definition (its lambda's protocol JSON) into Cube's steps with no engine, the ingest data sets typed from their definitions' JSON, and draws them on an embedded canvas with no step editor, menu, palette or minimap; a click on a step tells the host. Each refusal of a lambda now has a kind a host can count (`CubeLambdaReadErrorKind`: parameters, shape, value, source, no step, not yet, form, same-name sum), with the function it names. Read to be drawn, a group may name a sum like the column it adds up, as Pure allows; the editor still refuses it, and now says why. A data set whose columns aren't known shows its name. Each step keeps the relation it was read from.

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`10ebf9a`](https://github.com/finos/legend-studio/commit/10ebf9a0fe2daad9a9fb0da1519132fde53e8256) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The floating node editor's text now takes the theme's color. The editor opens outside the cube, so it used to take the page's black text, which was unreadable on the dark theme's panel.

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`0603105`](https://github.com/finos/legend-studio/commit/06031056f9fbe1fb0378e337647a857c81d9cc32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - An access point's definition opens as Legend Cube's flow, read-only, with a Flow | Pure switch; Copy still copies the Pure. Cube's code loads the first time a definition opens (`import()` in a chunk named `cube-flow`), and reading the definition calls no engine. When Cube can't draw a definition, the panel shows its Pure and says why in one line, with Cube's own words under Details. Every failure stays inside the panel, with the Pure one click away: Cube's code not loading, the canvas failing while drawing, the Pure or the function missing. A host gives the ingest definitions that type the data sets' columns through the viewer state's `loadIngestDefinition` action (`createDepotIngestDefinitionLoader` reads them from Depot, at the data product's version); without them, the data sets show by name, with a line saying their columns couldn't be loaded. Telemetry counts the flows shown, the definitions Cube refuses, by reason, and the flows that fail, by kind. A definition flow's canvas takes React Flow's colours from Cube's theme tokens, as its steps do, so it follows the theme class around it whatever `colorMode` says.

## 0.0.13

## 0.0.12

### Patch Changes

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`51e0e7f`](https://github.com/finos/legend-studio/commit/51e0e7f210568c09b7b7ad9744fb3620357faa7b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Containers on Legend Cube's canvas, as Alteryx's Tool Container: a block of linked steps framed together under a title, which can be folded to one box in their place. A step's menu puts it in a container, alone or with the steps before it, or in a container beside it, and takes a step at a container's edge out of it. Steps added, pasted or moved between two steps of a container join it. Containers are saved in the spec's `meta.containers`, and only change how the canvas shows the cube, never what it runs.

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`f81415c`](https://github.com/finos/legend-studio/commit/f81415cfd77318abdf8aebfe1b424b83a218c041) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Select steps with the mouse on Legend Cube's canvas and put them in a container, as in Alteryx: Shift and a drag draws a box that adds the steps inside it, Shift and a click selects a step or deselects it, and Escape or a click on the canvas clears the selection. A selected step's menu has Put Selection in a Container, as Ctrl/Cmd+G does: the container takes the steps selected and each step between them, so it stays one block of linked steps. The selection is the page's, never saved in the cube.

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`c41170f`](https://github.com/finos/legend-studio/commit/c41170f9a752c953772ec447dcc7b9ca1caa98b7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: one cube can read data products and ingest data sets together when they come from the same project, in one Mode.

  - In Studio's Create/Edit MatView, the Ingest tab adds a project's data sets to a data product cube, with Mode and warehouse locked to the cube's. The Data Product tab turns an ingest cube into a data product cube of the same Mode and warehouse, in one undo step.
  - Edit MatView reopens a view that reads both.
  - Hosts whose ingest catalog can't list a data product's project's definitions keep the two apart, with the same message as before.
  - Studio's tabs start on the Mode of the ingest definition Cube was opened from.
  - Edit MatView refuses an access point that reads the view being edited.
  - A disabled source's tooltip names the cube's kind of source.
  - New in `@finos/legend-cube`: `lakehouseSourcesAreApart` and `getSourceKindName`.
  - New in `@finos/legend-cube-builder`: `CubeIngestCatalog.listProjectDefinitions` and `CubeHost.queryRules`.

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`9f2ef2f`](https://github.com/finos/legend-studio/commit/9f2ef2fbcc6920589035821549f98707dcc258d3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Legend Analytics: a data product cube can read its project's ingest data sets, and an ingest cube its project's data products.

  - The Ingest tab on a data product cube lists the definitions its data products' deployment deployed from their project, in the viewer's own environment of the cube's Mode, with no environment or producer to pick. A definition or data set the data product's version lacks is greyed out, saying so; columns are those of that version.
  - The Data Product tab on an ingest cube lists only its data sets' project's products of its producer deployment. Adding one reads the data sets again at the product's version, in the same undo step.
  - `CubeIngestCatalog.listProjectDefinitions` takes the deployment of the cube's data products, `describe` and `resolveSchemas` take the cube's `project`, and `CubeIngestDefinitionCandidate` has a `disabledReason`.

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`957fcfc`](https://github.com/finos/legend-studio/commit/957fcfcdc82d6424a806b5a27171e86a16c33181) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Notes beside the steps on Legend Cube's canvas: one plain-text note per step, written in the Note field of its editor or from its menu (Add Note…), and shown as a muted line under it, with the whole note on hover. Notes are saved in the spec's `meta.notes`. They follow their step when it is copied, pasted, duplicated or removed, and only change how the canvas shows the cube, never what it runs.

## 0.0.11

### Patch Changes

- [#5783](https://github.com/finos/legend-studio/pull/5783) [`5e0b281`](https://github.com/finos/legend-studio/commit/5e0b2815c5a1ad7449b492812c0783275f6ef870) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Filter by Expression and Extend Columns show an expression's outline: how Pure reads the code, part by part, each part with its role and the kind of value it gives. A warning appears where Pure's precedence reads the code other than it was likely meant (`$x.A + 1 == 3`, `$x.A > 0 && $x.A < 30`, `!$x.A > 3`), with a one-click fix that puts in the parentheses. A value that can be empty where one is needed is flagged, with `->toOne()` and `->coalesce(…)` fixes.

- [#5849](https://github.com/finos/legend-studio/pull/5849) [`fe59254`](https://github.com/finos/legend-studio/commit/fe59254a9d4002d29aa92c1d2fb0fa9a1297b808) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Filter by Expression and Extend Columns get a functions panel: the engine's functions of values and Cube's own, by category, found by name, each with its signatures, documentation and how the engine's tests of it went on the cube's database. Insert writes a call of it at the cursor, as `->name(…)` after a value. The completions, hover and signature help say how those tests went on the cube's database too, as information: a failing test doesn't hide a function. Cube's own `substring` and `indexOf` are documented, with how their results differ by database.

## 0.0.10

### Patch Changes

- [#5789](https://github.com/finos/legend-studio/pull/5789) [`5e159f1`](https://github.com/finos/legend-studio/commit/5e159f1f8dfef8f42f145bf13622f5b1ad70c5ec) ([@gs-gunjan](https://github.com/gs-gunjan)) - Follow the engine's BigQuery dialect (legend-engine#5108) in the dialect roundtrip tests: BigQuery now plans a static PIVOT (still refused by Cube until it is run against BigQuery), and writes no `NULLS FIRST`/`NULLS LAST` in a window's sort, leaving BigQuery's own order, empty values low.

- [#5806](https://github.com/finos/legend-studio/pull/5806) [`d7149bb`](https://github.com/finos/legend-studio/commit/d7149bb564e50fb8d22891d4f6d17c526c133fbd) ([@gs-gunjan](https://github.com/gs-gunjan)) - Follow the engine's typing of BINARY and VARBINARY columns as `Byte` (legend-engine#5449) in the Northwind fixture's engine tests: its binary table now types, and the parity file records its columns rather than an error. The source picker still flags such tables unavailable.

- [#5811](https://github.com/finos/legend-studio/pull/5811) [`d4b9ceb`](https://github.com/finos/legend-studio/commit/d4b9ceb6e2c2caccdaa7334b20d4e69ca350f2f1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Put every source of a cube in the first column of the canvas, however short its branch, and draw an edge that skips columns straight across them, in a lane the layout keeps clear of nodes.

- [#5813](https://github.com/finos/legend-studio/pull/5813) [`3277576`](https://github.com/finos/legend-studio/commit/3277576f8728dc2dc28fdaa743f7f31790e4b9d9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's step editors show a column's type as its family's icon, without the words (`Whole number, optional`) beside every column. Pickers list column names only, with the picked column's icon beside the picker, so names are no longer cut off; checklists and Restrict's list show each column's icon and name, and a column that can't be picked still says why. The icon's tooltip gives the words and the exact type, and screen readers read the words after the column's name. A source's column table, Concatenate's exact types and Extend's result type keep their words. Time columns get a clock icon in place of the question mark.

- [#5759](https://github.com/finos/legend-studio/pull/5759) [`a7038ec`](https://github.com/finos/legend-studio/commit/a7038ec339defaa0ed248a3f1696f0ed07820c92) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A data space as a Legend Cube source (PLAN §11.25). The core's `dataSpace` node runs the relation the host's query builder wrote for it, and a cube's optional mapping makes a run end in `from(mapping, runtime)`. The builder adds the source dialog's Data Space tab and the source's node editor, both through a new host seam (`CubeHost.dataSpaceEditor`), so it keeps no dependency on the query builder. Legend Analytics provides the editor when its deployment has a depot: the depot's released data spaces, and the query builder on a data space's light graph, which it builds only from the analytics a release of the project generates, as Legend Query builds its minimal graph; a data space without them is refused, and no DSL extension's graph plugins are needed.

- [#5810](https://github.com/finos/legend-studio/pull/5810) [`14e756f`](https://github.com/finos/legend-studio/commit/14e756ff78e40e3d1e9559df4c2277f0703e49f7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - More functions in Legend Cube's Group by Column (PLAN §11.28): Median, Percentile, Std Dev and Variance on numbers, and Join Text on texts. Percentile takes a percent from 0 to 100, 90 by default, saved and written as the engine's fraction (`percentile(0.9)`), and its auto-name carries it (`FREIGHT P90`); Std Dev and Variance are the sample ones (`stdDevSample`, `varianceSample`); Join Text joins a group's texts with a separator, `, ` by default, which can't hold a backslash. Apply Window Functions offers Std Dev and Variance too: Snowflake refuses a sorted window of Median, Percentile and Join Text. A Pivot takes none of them, as Snowflake's pivot takes only Count, Sum, Average, Min and Max, and the grid's group rows don't offer them yet. Import Pure reads them back.

- [#5814](https://github.com/finos/legend-studio/pull/5814) [`bc2daa4`](https://github.com/finos/legend-studio/commit/bc2daa45222097e7269c80864d69c32ca4c777b3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name Cube's run controls with one word, Run. Run Query, in Legend Query's green at the right end of the results bar beside the row limit, runs the query up to the output step, which a plain Output label marks; Set as output picks that step, and Run history lists the latest runs. Studio's MatView button names the output step too.

## 0.0.9

### Patch Changes

- [#5745](https://github.com/finos/legend-studio/pull/5745) [`393ac49`](https://github.com/finos/legend-studio/commit/393ac491269fb95c1e94b2f0f05940cc1f82d32e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The expression editors of Filter by Expression, Extend Columns and Import Pure read the engine's function catalogue (`/api/pct/pct-docs.json`). Their completions now offer every function a column's type is passed to, each with its signature and documentation. A hover over a function's name shows its documentation, and its signatures show while a call's arguments are written. The column chips write at the cursor. Without the catalogue, the editors work as before.

- [#5761](https://github.com/finos/legend-studio/pull/5761) [`e5de75f`](https://github.com/finos/legend-studio/commit/e5de75f359347b5875da4b3d9ffaea5bb7713c06) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Expect Explore JSON's "total of" an array to be 0, not empty, for a row whose array is empty or missing, as the engine now sums no elements to 0 on DuckDB.

## 0.0.8

### Patch Changes

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Take Legend Cube out of Legend Query: Legend Analytics runs it as an application of its own, and Legend Studio opens it from an ingest definition's editor. Query drops the `/query/cube` route (shown only with `NonProductionFeatureFlag`), its Cube host and page, Cube's shortcuts and stylesheet, the `@finos/legend-cube-builder` dependency, and the config only Cube read: `marketplace.serverUrl`, `lakehouse.platformUrl` and `extensions.core.dataProductConfig`, with its exported classes `LegendQueryDataProductConfig` and `LegendQueryDataProductProducerConfig`, which configured the experimental Cube page alone. A deployment's config may keep those keys: Query ignores them.

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Check Legend Cube's Pure code as it is typed, in place of a Validate button: Filter by Expression's condition, Extend's expressions and Import Pure's text are checked once typing pauses (F10 at once), their border green when ready, red with a problem. Complete the code as it is typed: the columns an expression can read after `$x.`, with their types, the functions of a column's type after `->`, then the engine's completions where it has its code completion service. The code editor takes a completion source, offered while it has the focus, and can show its floating widgets in the page's body, above a transformed container such as a popper.

## 0.0.7

### Patch Changes

- [#5719](https://github.com/finos/legend-studio/pull/5719) [`7002c11`](https://github.com/finos/legend-studio/commit/7002c11228f2b75ef88edbae013e9af7882d4cc4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Update dependencies to address security advisories (`swiper`, `fast-xml-parser`, `axios`, `lodash`, `lodash-es`, `dompurify`, `postcss`, `fastify`) and refresh transitive dependencies in the lockfile.

- [#5722](https://github.com/finos/legend-studio/pull/5722) [`3055561`](https://github.com/finos/legend-studio/commit/3055561593cda8033d1d0aba093fb08f50001a2d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fit Legend Cube's graph to the left of the canvas, as the internal application lays its graphs out, in place of centring it; the fit view button does the same.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Let the Ingest tab of Legend Cube read any ingest environment, production or production parallel, from one dropdown that starts on the viewer's own production environment; a cube on another environment saves its name, while one left on the viewer's own saves none, so each viewer reads theirs.

- [#5720](https://github.com/finos/legend-studio/pull/5720) [`9707461`](https://github.com/finos/legend-studio/commit/970746124254c44bdef1cbbf38cacb7f5edc689d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Pick a Join's other input from the canvas's menu (Join Another Input ▸) or its editor, and suggest its join columns: the database's joins between the inputs' tables, primary keys, `<table>_ID` names and same-named columns, a clear one filled in. The model outline now reads a Database's joins and its tables' primary keys.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Name the producer deployments in Legend Cube's Ingest tab with the Legend user service Marketplace's producer info reads (`dataProductConfig.producer.deploymentLegendServiceUrl`), falling back to their ids.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Order the sources as Relational Database Table, Data Product, Ingest, Function and Service, and the source dialog's tabs as Sample Data, Data Product, Ingest, Project Database, Direct Connection, Project Function and Service.

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Let Legend Cube in Studio run ingest data sets and data products in production or production parallel, picked in each tab (Mode), starting on production parallel unless the ingest definition Cube was opened from names only a production DID. With the lakehouse contract server configured, runs use the viewer's lakehouse environment from their entitlements, `-pp` added in production parallel, and need no lakehouse runtime in the project; without it, they use the project runtime's environment as before.

## 0.0.6

### Patch Changes

- [#5692](https://github.com/finos/legend-studio/pull/5692) [`33bdd8a`](https://github.com/finos/legend-studio/commit/33bdd8ac4730db40232014921e4e7b13bb8b994f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `LegendCubeHost`, the host a Legend deployment gives the Legend Cube page, built from a plain config of its servers (the engine, and optionally the depot, the lakehouse, its platform and the marketplace). Legend Query's Cube host is now built on it, so Legend Query and Legend Analytics offer the same sources by the same rules.

- [#5704](https://github.com/finos/legend-studio/pull/5704) [`8349007`](https://github.com/finos/legend-studio/commit/83490075351faff47a27b64f57a87055bac5d6c0) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add a guided tour of the Legend Cube editor, started from the page menu or the empty canvas.

- [#5697](https://github.com/finos/legend-studio/pull/5697) [`bcbea2a`](https://github.com/finos/legend-studio/commit/bcbea2a1d38f50f0503d98673a3e5e838f44e77f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: the Ingest tab opens several ingest definitions at once, each ticked beside the one picked, and lists each one's data sets under its name, so one Add adds data sets of several definitions; a plain click still opens one alone.

- [#5697](https://github.com/finos/legend-studio/pull/5697) [`bcbea2a`](https://github.com/finos/legend-studio/commit/bcbea2a1d38f50f0503d98673a3e5e838f44e77f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: a materialized view's primary key leaves out the milestoning columns a write mode adds (`LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID`, `LAKE_FROM`, `LAKE_THRU`), in Add MatView and when Save MatView asks again, and Save MatView asks again for a key that has one.

- [#5697](https://github.com/finos/legend-studio/pull/5697) [`bcbea2a`](https://github.com/finos/legend-studio/commit/bcbea2a1d38f50f0503d98673a3e5e838f44e77f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube labels a column that can be empty as optional, e.g. `Text, optional` in place of `Text, can be empty`, and so do the `->toOne()` hints.

- [#5698](https://github.com/finos/legend-studio/pull/5698) [`1003eb7`](https://github.com/finos/legend-studio/commit/1003eb7fb137e6aba11b49bac26616135a03d910) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube shows a Variant (JSON) cell on one line, `{name: ann, tags: [a, b]}`, numbers as written, and its menu's Open JSON shows the document as a tree, with Copy JSON (PLAN §11.20). Explore JSON… on a Variant column (its cells' and its header's menu) reads its first 1,000 values, or every row, through Runs, shows its fields with their kinds and shares, and adds the columns ticked from each field's offers (the value typed, as JSON, keys, counts, lists, contains, the first element's fields, totals) as one Extend. The core gains `getVariantDatabaseProblem`: JSON is read on Snowflake, Databricks, Postgres and DuckDB. A text cell holding a JSON object or array offers Parse as JSON (`fromJson()`), and the DuckDB Sales sample gains a table of orders as JSON documents, with the example Orders from JSON; an example now runs once its Extend is typed. The new node Explode Array gives one row per element of an array in a Variant column, the element as a new column, keeping a row whose array is empty once; its editor finds the arrays in a sample of the column, and Explore JSON's one row per element adds it. It runs on Snowflake, Databricks, Postgres and DuckDB, is saved in the spec, and Import Pure reads it back. A second DuckDB example, Order lines from JSON, explodes the orders' lines. In the Extend and Filter by Expression editors, a Variant input column's chip opens its fields in place, read from its first values just before the step, so no run is needed: a field clicked is written into the expression, and + column adds it as a new Extend column.

- [#5702](https://github.com/finos/legend-studio/pull/5702) [`3079fd4`](https://github.com/finos/legend-studio/commit/3079fd48e907d33b0ff7c503d8fa24e03a1d775a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The ingest definition editor's Create MatView button, which opens Legend Cube, is now shown in production: it no longer depends on `NonProductionFeatureFlag` (the builder's hosting guide says so).

## 0.0.5

### Patch Changes

- [#5689](https://github.com/finos/legend-studio/pull/5689) [`1cc6925`](https://github.com/finos/legend-studio/commit/1cc69259abbb451b983ac5749df6c3df708943c9) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: each run in the Runs panel keeps the lambda it sent, with its Pure and JSON, failed runs are recorded too, and Dev Settings, from a menu at the top left, change the engine URL and request compression of Cube's engine clients.

- [#5685](https://github.com/finos/legend-studio/pull/5685) [`3a26c9d`](https://github.com/finos/legend-studio/commit/3a26c9d7b8d72820cb347e25db59ffb42e3fbf2e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Move Legend Cube's demo walkthrough, fast notes and specs into the builder's docs (`docs/demo`), out of the repo's
  docs.

- [#5685](https://github.com/finos/legend-studio/pull/5685) [`3a26c9d`](https://github.com/finos/legend-studio/commit/3a26c9d7b8d72820cb347e25db59ffb42e3fbf2e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube, from demo feedback: the source dialog opened from Examples links back to them with "← Back to Examples" under its title, in place of a footer button.

- [#5681](https://github.com/finos/legend-studio/pull/5681) [`56717ae`](https://github.com/finos/legend-studio/commit/56717aeec71833675140d822879829625a102f1e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube, from demo feedback:

  - **Pick several sources at once.** The tables of Sample Data, Project Database and Direct Connection, and the access points of a data product, each have a checkbox (or Cmd/Ctrl-click a row). Add says how many it adds and adds them all in one undo step, the first one picked running; a table the engine can't type stays picked with its error while the others are added. A plain click still picks one row, a double-click adds it alone, and the access point preview shows the one picked last.
  - **Show SQL opens a dialog** with the run's SQL formatted, as Legend Query shows its executed SQL, with Copy SQL. The Runs panel formats its SQL too.
  - **The exported spec shows in a JSON code editor**, so each object and list folds.
  - **New** in the header replaces the cube with a new, empty one (one undo step), e.g. to leave an example.
  - **Back to the examples:** the source dialog opened from a dataset in Examples has a ← Examples button.

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`4a0bfe3`](https://github.com/finos/legend-studio/commit/4a0bfe3e00cc835b1723834c106668a0d02baf81) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can filter rows by a Pure condition (Filter by Expression), checked by the engine, which now checks Extend's columns and filter conditions through one path. On DuckDB, both filters refuse `%` and `_` in a starts-with, ends-with or contains pattern, which the engine's SQL would match as wildcards.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`ef8cdef`](https://github.com/finos/legend-studio/commit/ef8cdef1d4712f0808da6e100e6faa59483795d3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can read a function of a model or a released project that returns a relation, with a value for each of its parameters, on its own runtime when its body names one, and joined with the model's tables.

- [#5694](https://github.com/finos/legend-studio/pull/5694) [`dd0b62a`](https://github.com/finos/legend-studio/commit/dd0b62af9bf179f2c20e55462ed0c3c4e6e0e8a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads a lambda back into steps (Import Pure): the engine's or Cube's JSON of a lambda to Cube's IR, a run's own parts taken off, lambdas compared as the same Pure, and the relation read into steps, each checked by writing it again. `CubeEditor` opens on a host's lambda (`initialLambda`); Studio's Create MatView with Cube button is now Create MatView, and it lists the definition's materialized views to edit: Cube opens on the view, read back, and Save MatView replaces it in place, first asking again for its data's classification when it has none and for its primary key when a key column is gone. The Cube menu's Import Pure reads a pasted Pure query, or its JSON, into steps in place of the cube.

- [#5695](https://github.com/finos/legend-studio/pull/5695) [`3e5ec86`](https://github.com/finos/legend-studio/commit/3e5ec8622b5af70381a906ede4684c1906ddce22) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: a batch-milestoned ingest data set lists the columns its write mode adds in the order the engine returns them, `LAKE_DIGEST`, `LAKE_IN_ID`, `LAKE_OUT_ID` (then `LAKE_FROM`, `LAKE_THRU` for a business-temporal one), so its runs no longer fail with "The engine returned the column "LAKE_DIGEST" at position …, but the query has "LAKE_IN_ID" there". A saved cube's data sets take the new order when it is opened or refreshed, with a warning that their columns were reordered.

- [#5695](https://github.com/finos/legend-studio/pull/5695) [`3e5ec86`](https://github.com/finos/legend-studio/commit/3e5ec8622b5af70381a906ede4684c1906ddce22) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: the Ingest tab picks several data sets of a definition at once, with their checkboxes or a Cmd or Ctrl click, as the other tabs pick tables and access points, and adds them all in one step; the data set picked last is previewed. This includes the screen a host reading one project's ingest definitions shows, as Studio's Create MatView with Cube.

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`1018fe9`](https://github.com/finos/legend-studio/commit/1018fe93c7d475b344643ab07b5b84ac3f262f8c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's results grid works server-side by default, with drill-down levels, CSV and Excel export, a curated menu, run stats and column formats; decimal literals are sent as text, so they keep every digit.

- [#5685](https://github.com/finos/legend-studio/pull/5685) [`3a26c9d`](https://github.com/finos/legend-studio/commit/3a26c9d7b8d72820cb347e25db59ffb42e3fbf2e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube cleans up its operations: Min and Max on strings and Booleans, Distinct Count and Distinct Value on enumerations, a Join's shared columns compared in any case, no backtick in the names it gives columns, a `startsWith`, `endsWith` or `contains` given a pattern that isn't a literal refused unless the cube runs on Snowflake, the grid's Filter by on a 32-bit float finding its rows, and the row limit read as a whole number.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`aca74f3`](https://github.com/finos/legend-studio/commit/aca74f399951a1afc66ec6eeebc586f96c483863) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can pivot a column's values into columns through the engine's `pivot()`, refused, and greyed in the palette, on the databases that can't run it; data product and ingest cubes now know they run on Snowflake.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`54ba40f`](https://github.com/finos/legend-studio/commit/54ba40fc93e31fc3ef4621f22478aa565fd31e73) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: pick a deployed service as a source, from the engine's service registry (in progress: Cube can't read services yet).

- [#5690](https://github.com/finos/legend-studio/pull/5690) [`b33fba5`](https://github.com/finos/legend-studio/commit/b33fba599d8bb530d1587ff7c564e3f8dfa81afe) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: an ingest definition's editor offers Create MatView with Cube (behind `NonProductionFeatureFlag`). Cube opens full screen over Studio and reads only the project's own ingest definitions and data products, as the workspace holds them: the source dialog lists them by name, each path muted beside it, with no class, deployment or search to pick, and runs use the workspace and the project's lakehouse runtime, as Studio's own queries do. Add as MatView adds the step that runs to the definition as a materialized view (a `FunctionSource` data set). Cube's host can now name the one project its sources come from (`CubeHost.project`), turn off its sample data and examples, give the engine its own ingest definitions and data product model, and add buttons to the header; the floating step editor stays above a dialog that hosts the page; the Ingest tab picks the only producer deployment and starts on the environment's warehouse; a dialog's primary button is an accent button in every theme; and the canvas keeps its controls' colours where React Flow 11's stylesheet is loaded too.

- [#5685](https://github.com/finos/legend-studio/pull/5685) [`3a26c9d`](https://github.com/finos/legend-studio/commit/3a26c9d7b8d72820cb347e25db59ffb42e3fbf2e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube, a UX pass from the demo review:

  - **Plain row-step names:** "Drop first rows", "Take first rows" and "Take a range of rows", in place of the `<x>` placeholders.
  - **Steps not set yet** show their type's name with a muted "Not set" ("Join Another Input", not "Join additional input"; not "Apply 0 Window Functions"), and their tooltip shows only what is missing. The core's nodes say whether they are set (`isUnset`).
  - **Group rows' numbers** read as quantities: their thousands grouped, an integer's too, and a fraction rounded to the column's scale, or 2 places, so an Average doesn't show every digit. A group's key is never touched, and hover and copy keep the exact value.
  - **Types by the kind of value:** the editors' column lists say "Text", "Whole number", "Date"… and "can be empty", in place of `Varchar(20)?`; the exact type is on hover, and messages that compare types (Join, Concat, a table that changed) keep it.
  - **Run this step:** a step's menu and its editor say "Run this step" in place of "Select", and the step that runs carries a "▶ Runs" badge on the canvas and in its editor.
  - **Redo** (Ctrl/Cmd+Shift+Z, or Ctrl+Y) brings back what Undo took, until a new change; a source re-checked meanwhile stays checked. **New, Import and Export** are under one "Cube ▾" menu, so the header keeps the actions used while building.
  - **A DuckDB sample, Sales**, in Examples, with two Pivot examples: the H2 samples can't run the engine's `pivot()`, so Pivot now works on a sample out of the box.
  - **A column preview for tables** in Sample Data, Project Database and Direct Connection: the table picked last shows its columns under the list once the clicks pause, as an access point does; Add takes the columns read, asking the engine only for the others.
  - **Steps by keyboard and menu:** Delete or Backspace removes the focused step; Ctrl/Cmd+C copies it and Ctrl/Cmd+V pastes the copy after the focused step; Ctrl/Cmd+D duplicates it; the node menu has Copy, Paste and Duplicate. Each is one undo step, and the keys act only on a step, never while typing. A copied source pastes only into a cube of its model, or an empty one, which takes it. The core gains `copyQueryNode`.

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`b464900`](https://github.com/finos/legend-studio/commit/b464900a2bd9e800b116aa80ab169e90c90575a4) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube UX polish, from an audit of the demo:

  - **Picking a source in the source dialog.** The picked row shows an accent bar, a check and a stronger background, which hovering no longer hides. Lists sit on the input background, so hovering a row shows. Add looks disabled until something is picked, and says why. Double-clicking a table, data set or access point adds it, as does Enter on a picked one.
  - **The Join describes itself:** `Left Outer join on "DESK_ID" = "ID"` once it has key pairs, in place of "Join additional input".
  - **Node tooltips** no longer end with the node's internal id.
  - **Apply closes the node editor**, as the other ways out but Cancel do.
  - **Shorter node labels:** a source shows its name, with its schema, data product or ingest definition below; the full description stays in the tooltip. Steps sit closer together, so a long flow keeps its text larger.
  - **An added transform opens its editor**, unless it has nothing to set (Distinct).

## 0.0.4

### Patch Changes

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`1f0ad99`](https://github.com/finos/legend-studio/commit/1f0ad99fa4b8729efd9ada084d70942a42a1cf44) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's node editor floats below its node in place of the side panel. Closing it any way but Cancel applies its edits, and so does Execute, Undo, a node drag, a connection or a context-menu action. Steps from the palette, the context menu and the new Add Items menu go after the selected node. The empty canvas opens the source dialog with no tab chosen. A node's messages show in a tooltip. A link to `/query/cube?sourceType=dataProductAccessPoint&sourceId=…` opens a new cube on that access point (M3b).

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4860e48`](https://github.com/finos/legend-studio/commit/4860e48e17654fad0ce4a421dec4fef05d099c58) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's Concat editor says when ticking Convert types would let it rename or drop columns to make the inputs
  match.

- [#5656](https://github.com/finos/legend-studio/pull/5656) [`5e42427`](https://github.com/finos/legend-studio/commit/5e424277b3b950ea418cf1ee496f5e50d77b9f72) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Load a CSV, pasted or from a file, into a Legend Cube DuckDB connection as a table: the database connection tab writes it into the setup SQL, guessing each column's type.

- [#5652](https://github.com/finos/legend-studio/pull/5652) [`4f5aab1`](https://github.com/finos/legend-studio/commit/4f5aab13d3d5745ed056c332c609dfdae7216e92) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's data product tab pages the lakehouse's list of data products itself, stopping on a page that isn't one, a missing, unreadable or repeated cursor, or past a page cap, drops a listed product it can't read rather than failing the whole list, and stops a listing once the dialog closes or the mode changes. A failed listing shows in the tab with its own Retry. When Legend Query's config names a marketplace server (`marketplace.serverUrl`, unset by default), the tab instead searches the marketplace as the viewer types, keeping only the latest search's answer and the product picked, says when a search's matches may be cut short, and reopens a data product cube on its own product without searching. A data product cube's Source panel shows its deployment class and edits its warehouse, as one undo step that is remembered for the viewer's next cubes; a warehouse change clears the run's error and marks its rows stale, a read-only cube allows no change, and a SNAPSHOT project is labelled as one that may change. An import and Refresh re-check a data product cube's access points against the deployed artifact, as tables are re-checked, Refresh reading it again, with warnings that name the access point. A run on a data product cube refused for its warehouse says so in the run's error and beside the warehouse, and one refused for access to the data links to each access point group's page in the marketplace, which Legend Query builds from its marketplace URLs by the deployment's class. The data product tab previews a picked access point from its deployed artifact, with its description, typed columns and up to five sample rows, and both the tab and the Source panel open the product's page in the marketplace. Each access point group shows the viewer's access, from their contracts, with a link to request it in the marketplace; Legend Query marks the groups open to everyone from `options.dataProductConfig.publicStereotype`, as Studio and Marketplace do. On a cube whose data products come from one project, Search all shows the class's other products too, greyed, saying which project or version they belong to.

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add the access points of deployed data products as a source, in beta (production and production-parallel deployments).

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4747154`](https://github.com/finos/legend-studio/commit/474715476c1c6d3aeb626cdb50aa7675c7c8991d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's cleanups for a demo:

  - **Numbers.** The results grid shows Decimal and Number values with their thousands grouped, every digit kept, and Float values rounded to 2 places and grouped. Integer values stay plain, so ids and years get no commas. Copying a cell copies its exact value, which also shows on hover.
  - **Export and Import** lose their "(dev)" label.
  - **A desk league table example** over the Trades sample: trades joined to their desks, each desk's dollar notional added up, then ranked within its region with a window function.
  - **Show Pure** leaves out the row limit Execute adds to see if there are more rows, as Legend Query's own Show Pure does; a Take or Drop the user added still shows. `QueryEmitter.emitExecutionLambda`'s `rowLimit` is now optional.
  - **Behind the non-production flag.** Legend Query mounts the Cube page at `/query/cube` only when `extensions.core.NonProductionFeatureFlag` is set, since Cube is still a proof of concept. To see it locally, add the flag to the deployment's `dev/config.json`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`13747cf`](https://github.com/finos/legend-studio/commit/13747cf069ac8fe2b5063993dedfdcd3fbe70034) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads tables of the Databases in published Depot projects: a Project tab in the source dialog lists the depot's projects, their released versions (newest first) and a version's own Databases with their runtimes; the cube saves the engine's pointer to the project at that version, and the Source panel shows the project and version. Legend Query builds the project catalog from its `depot.url`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`dd159b9`](https://github.com/finos/legend-studio/commit/dd159b93d7d6fb336991f0835dfab5deade50635) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Compare Column Values (Difference) and Extend Columns to Legend Cube. Difference joins two inputs on key columns, keeping every row of both, and for each numeric difference column `x` gives `x_1`, `x_2` and `x_valueDifference`, an empty value counting as 0. Extend adds columns computed by Pure expressions, written inline, which the engine checks, types against the cube's model and plans for its database; a column can use the ones before it, and the builder types an Extend again in the background when its input changes.

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add tables from a direct database connection (H2 and DuckDB) through a tabbed "Add a source" dialog.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`d68ccb8`](https://github.com/finos/legend-studio/commit/d68ccb80f24b93dec798c13d82c1f5d381a15296) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's examples move from a tab of the source dialog to their own dialog, opened by an Examples button beside Add table: a grid with a card per sample dataset (which starts a new cube on it) and its example cubes (which open in place of the cube and run), with icons. Legend Art adds `TrophyIcon`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`09fdab7`](https://github.com/finos/legend-studio/commit/09fdab7a257784406af7650c5f95bba8ca98dbe1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube ships sample data and example cubes: Sports and Trades sample models beside Northwind in the Model tab (made-up, seeded rows in an in-memory H2 database), and an Examples tab in the source dialog that opens one of six example cubes over them in place of the cube, as one undo step, and runs it. The empty canvas offers "open an example".

- [#5649](https://github.com/finos/legend-studio/pull/5649) [`d847e67`](https://github.com/finos/legend-studio/commit/d847e6721c83fe0d82b437e12a7c87e257ef83ee) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube gains Group ("Group by Column") and Concat ("Concatenate Another Input").

  Group gives one row per value of its group columns, or one row for all the rows with none, each with its
  aggregations: Count, Distinct Count, Distinct Value, Sum, Average, Min, Max and Count Rows, which counts every row.
  Each is offered on the column types the spec lists, typed and made nullable as the engine types it, and named after
  its column until renamed. The grid's quick actions gain `Group by "X"`.

  Concat gives the rows of its two inputs, which must have the same columns, matched by position. Its editor shows both
  inputs' columns side by side, marking each difference, and offers a Rename or a Restrict before an input when one
  makes them match. Its Convert types setting converts types that differ within numbers, strings or dates to the type
  they share; the Join and Filter editors warn that a date converted with timestamps matches them only at midnight.

  Engine tests hold the schema Cube infers to the engine's for every node type.

- [#5654](https://github.com/finos/legend-studio/pull/5654) [`59bbf5d`](https://github.com/finos/legend-studio/commit/59bbf5d54238b5049d7cb7a298aa0f0d04f9cf94) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads the data sets of deployed ingest definitions (beta), as Data Cube's producer source picks them: an Ingest tab and an "Ingest Dataset" palette item (Mode, the viewer's environment, a producer deployment, one of its definitions, a data set), typed from what the definition declares, and run through the `#I` accessor on a lakehouse runtime with the cube's warehouse, which the data set's panel edits. A cube reads one kind of source: tables, data products or ingest data sets. Legend Query offers it when its optional `lakehouse.platformUrl` is set.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4860e48`](https://github.com/finos/legend-studio/commit/4860e48e17654fad0ce4a421dec4fef05d099c58) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's adding-an-operation guides, testing notes and READMEs cover Group and Concat: two-input nodes with their
  own port labels, settings that change a node's types, autofixes offered only when they make a node valid, warnings
  shown in an editor, and the conformance and database tests a new node type needs.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`dd159b9`](https://github.com/finos/legend-studio/commit/dd159b93d7d6fb336991f0835dfab5deade50635) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Lag, Lead, NTile, Percent Rank, Cumulative Distribution, First and Last to Legend Cube's Apply Window Functions. Lag and Lead read a column from the row so many rows before or after, by the window's sort; First and Last read the partition's first and last rows; NTile splits each partition into buckets; Percent Rank and Cumulative Distribution place each row in its partition. Each needs a sort column.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`99a95ab`](https://github.com/finos/legend-studio/commit/99a95abc7be7eada933788fe67bf440a4da6f195) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's source dialog tabs are renamed Sample Data, Project Database, Direct Connection, Data Product and Ingest. Sample Data lists the three bundled datasets (Northwind, Sports, Trades) and no longer offers pasting a Pure model; its Northwind leaves out Cube's test tables, and a cube saved with the earlier Northwind still shows as Northwind.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4860e48`](https://github.com/finos/legend-studio/commit/4860e48e17654fad0ce4a421dec4fef05d099c58) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add window functions to Legend Cube: Apply Window Functions (Partition), with partition columns, sort columns, and Count, Distinct Count, Distinct Value, Sum, Average, Min, Max, Count Rows, Rank, Dense Rank and Row Number. Every window that isn't the node being run is bound with a `let`, so a later filter can't run before it.

## 0.0.3

### Patch Changes

- [#5634](https://github.com/finos/legend-studio/pull/5634) [`3260216`](https://github.com/finos/legend-studio/commit/3260216a6c3468ff506065b929b7c5093ea81e69) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: the canvas fits the query again when only its height changes, e.g. when the splitter above the results grid moves. Both packages document how to host the page, how to test it, and how to add an operation.

- [#5644](https://github.com/finos/legend-studio/pull/5644) [`0335b3f`](https://github.com/finos/legend-studio/commit/0335b3f5fa7604f3c58a22485effb7a6b395860d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube gains its simple operations:

  - Sort ("Sort by Column") orders rows by one or more columns, each ascending or descending. The order is written where
    it is used: before a Limit, Drop or Slice, and before the rows shown. A Sort whose order a later node loses, such as
    a Join, shows a warning.
  - Restrict ("Restrict Columns") keeps some columns of its input, in the input's order.
  - Rename ("Rename Columns") gives columns new names, refusing a name another column keeps. A Join whose inputs share
    columns it isn't joined on offers to rename them before each input.
  - Limit ("Take first <x> rows") keeps the first rows of its input, Drop ("Drop first <x> rows") removes them, and Slice
    ("Take rows <x> to <y>") keeps the rows from a start up to, but not including, a stop, counting from 0. Their sizes
    and bounds are whole-number fields that report a cleared or invalid value instead of falling back to the default.
  - Distinct ("Distinct Values") keeps one row of each set of identical rows.
  - Read from the runtime's connections, the databases whose engine SQL is rejected or takes the wrong rows get another
    form: Drop and Slice go through row numbers on SQL Server, Sybase and Sybase IQ, and Drop also on DB2, MemSQL and
    ClickHouse; on Sybase IQ, so does every Limit; and a Distinct is padded on SQL Server and Sybase IQ.
  - A right-click on a cell of the results offers Sort by and Filter by its column, which add a Sort, or a Filter on the
    cell's value, after the node that ran.

## 0.0.2

### Patch Changes

- [#5591](https://github.com/finos/legend-studio/pull/5591) [`fbde437`](https://github.com/finos/legend-studio/commit/fbde4379fcaa2693f4661c0974ded1379a841ed1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add the packages of Legend Cube, a visual query builder: `@finos/legend-cube` (the host-free domain model) and `@finos/legend-cube-builder` (the UI and the Legend engine adapter). Legend Query hosts the Legend Cube page at `/query/cube`, loaded on first visit. The page draws the query as a canvas: tables come from a bundled or pasted Pure model, Join and Filter steps are added from a palette, by drag and drop or from a context menu, and edited in a side panel. It runs the query on the engine and shows its rows, with undo, keyboard shortcuts (F9, Ctrl/Cmd+Z), Show Pure, and export and import of the cube's spec.
