# @finos/legend-cube

## 0.0.16

### Patch Changes

- [#6035](https://github.com/finos/legend-studio/pull/6035) [`3042464`](https://github.com/finos/legend-studio/commit/30424641ff20d46292d6d9945a7e111f9a500f32) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add the platform's `asOf()` and `asReproducible()`, which a data product's access points call, and `forWatermarkId()` and `forVectorJSON()`, which queries call, to Cube's list of relation functions: each keeps its input's columns and types.

## 0.0.15

### Patch Changes

- [#5985](https://github.com/finos/legend-studio/pull/5985) [`11ce034`](https://github.com/finos/legend-studio/commit/11ce034fff5e52e7bd84947c516fb5587ab77f6f) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add the relation function step, `RelationFunction`, and Cube's list of relation functions, `CUBE_RELATION_FUNCTIONS`, with the engine's `union`, `unionAll`, `intersect`, `intersectAll`, `except`, `exceptAll`, `asOfJoin` and `project`, and a data product's `latest()`, which keeps its input's columns: a call of a listed function is no longer taken for a source.

## 0.0.14

### Patch Changes

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The lambda reader reads the engine's SQL island, `#SQL{…}#`, as a source (`sqlAccessor` in the IR, its SQL kept as written): the lets its SQL reads by name, `var('name')`, are its step's inputs, read before it, and the lambda's parameters it reads are noted. A host's `CubeSourceStep.create` is given how many inputs the step takes, and may return any step.

- [#5977](https://github.com/finos/legend-studio/pull/5977) [`00df3c4`](https://github.com/finos/legend-studio/commit/00df3c43a353d5970d56014302817ce3ddfabd4b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The lambda reader lets a host read a source as steps of its own: `bindSource` may answer with a relation (`CubeSourceRelation`), read in the source's place, e.g. the clauses of an SQL island whose SQL the host has parsed. `isCubeRowsLet` says whether a let binds rows.

## 0.0.13

### Patch Changes

- [#5947](https://github.com/finos/legend-studio/pull/5947) [`469a1db`](https://github.com/finos/legend-studio/commit/469a1db7453ed23b3e9b19a5cdba7a23f675a538) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads every qualifier of an ingest data set, not only `|metadata`: `#I{…|incoming}#`, `#I{…|milestoned}#` and `#I{…|incomingMilestoned}#` too, as an incremental materialized view's function reads them, so Edit MatView, Import Pure and a definition's flow open it, and Save MatView keeps the qualifier (`IngestDatasetQualifier`). A qualifier it doesn't know is still refused. `milestoned` and `incomingMilestoned` are typed as the data set's rows are, as the engine types them; `incoming` by its append log (`CubeIngestDataSet.incomingSchema`): the digest when the write mode keeps one, `LAKE_BATCH_ID` and `LAKE_APPEND_TIME`, and `LAKE_IN_Z` and `LAKE_OUT_Z` when the data set keeps them. A host's `CubeIngestCatalog.resolveSchemas` reads each source's `qualifier` (`CubeIngestDataSetLocation`), by `getCubeIngestSourceSchema`. The Ingest tab still offers rows and batch metadata only.

## 0.0.12

### Patch Changes

- [#5926](https://github.com/finos/legend-studio/pull/5926) [`0ce7a95`](https://github.com/finos/legend-studio/commit/0ce7a9568c5596c8d20554ab721670ca621fb911) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A host can read a call as one step whose inputs are its relations (`bindCall` on `readCubeQuery`), e.g. a user-defined function a definition's flow can't open; and a definition's flow can draw containers inside containers (`StepContainer.parentId`). The reader's free-variable walker (`findCubeFreeVariables`) and relation-input table (`getCubeRelationInputCount`) are exported, for a host that opens calls itself.

## 0.0.11

### Patch Changes

- [#5914](https://github.com/finos/legend-studio/pull/5914) [`d61ffa4`](https://github.com/finos/legend-studio/commit/d61ffa49c3e6ab2ae9605eab2ae0efd486cb70d7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads queries of an ingest data set's batch metadata, `#I{ingest.dataSet|metadata}#`. It draws them read-only, in the data product viewer and in Studio's ingest definition Overview, and opens them in its editor, Edit in Cube included. Their columns are the batch metadata's, as legend-graph types them, and Cube writes the accessor back with its qualifier. Its Ingest tab can add a data set's batch metadata as a source too: **Read: Batch metadata**. Cube refuses a qualifier it can't type yet, e.g. `incoming`, naming it, where it used to read the data set's rows instead. legend-graph exports the batch metadata's relation type as protocol, `V1_getIngestMetadataRelationType`, for a reader with no graph.

## 0.0.10

### Patch Changes

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`60a8953`](https://github.com/finos/legend-studio/commit/60a89538bf9552a8aee76f7169bd03d304586be5) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - The definition flow draws an access point definition that takes parameters. A filter on a parameter reads as a filter by expression, and a new column's expression may read one too. The flow shows each parameter as a dashed box above the steps, with its type, wired into the steps that read it. A parameter anywhere else, such as a limit's size or a join's condition, is still refused as `parameters`, now naming the function. `splitCubeLambda` reads parameters only when asked (`readsParameters`), so the editor still refuses a lambda that takes them. A drawn filter by expression now shows its condition, as Cube prints it, where it used to show "Not set", and counts as checked, so the steps after it are checked too. The data product viewer's line for a `parameters` refusal now says where the parameter is, e.g. "it uses a parameter in its limit()".

- [#5867](https://github.com/finos/legend-studio/pull/5867) [`6e7333f`](https://github.com/finos/legend-studio/commit/6e7333f9f6dadafc60669d3b64fc2c5af591bbef) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A read-only definition flow for hosts: `@finos/legend-cube-builder/definition-flow` reads a data product's access point definition (its lambda's protocol JSON) into Cube's steps with no engine, the ingest data sets typed from their definitions' JSON, and draws them on an embedded canvas with no step editor, menu, palette or minimap; a click on a step tells the host. Each refusal of a lambda now has a kind a host can count (`CubeLambdaReadErrorKind`: parameters, shape, value, source, no step, not yet, form, same-name sum), with the function it names. Read to be drawn, a group may name a sum like the column it adds up, as Pure allows; the editor still refuses it, and now says why. A data set whose columns aren't known shows its name. Each step keeps the relation it was read from.

## 0.0.9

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

- [#5861](https://github.com/finos/legend-studio/pull/5861) [`957fcfc`](https://github.com/finos/legend-studio/commit/957fcfcdc82d6424a806b5a27171e86a16c33181) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Notes beside the steps on Legend Cube's canvas: one plain-text note per step, written in the Note field of its editor or from its menu (Add Note…), and shown as a muted line under it, with the whole note on hover. Notes are saved in the spec's `meta.notes`. They follow their step when it is copied, pasted, duplicated or removed, and only change how the canvas shows the cube, never what it runs.

## 0.0.8

### Patch Changes

- [#5789](https://github.com/finos/legend-studio/pull/5789) [`5e159f1`](https://github.com/finos/legend-studio/commit/5e159f1f8dfef8f42f145bf13622f5b1ad70c5ec) ([@gs-gunjan](https://github.com/gs-gunjan)) - Follow the engine's BigQuery dialect (legend-engine#5108) in the dialect roundtrip tests: BigQuery now plans a static PIVOT (still refused by Cube until it is run against BigQuery), and writes no `NULLS FIRST`/`NULLS LAST` in a window's sort, leaving BigQuery's own order, empty values low.

- [#5759](https://github.com/finos/legend-studio/pull/5759) [`a7038ec`](https://github.com/finos/legend-studio/commit/a7038ec339defaa0ed248a3f1696f0ed07820c92) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - A data space as a Legend Cube source (PLAN §11.25). The core's `dataSpace` node runs the relation the host's query builder wrote for it, and a cube's optional mapping makes a run end in `from(mapping, runtime)`. The builder adds the source dialog's Data Space tab and the source's node editor, both through a new host seam (`CubeHost.dataSpaceEditor`), so it keeps no dependency on the query builder. Legend Analytics provides the editor when its deployment has a depot: the depot's released data spaces, and the query builder on a data space's light graph, which it builds only from the analytics a release of the project generates, as Legend Query builds its minimal graph; a data space without them is refused, and no DSL extension's graph plugins are needed.

- [#5810](https://github.com/finos/legend-studio/pull/5810) [`14e756f`](https://github.com/finos/legend-studio/commit/14e756ff78e40e3d1e9559df4c2277f0703e49f7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - More functions in Legend Cube's Group by Column (PLAN §11.28): Median, Percentile, Std Dev and Variance on numbers, and Join Text on texts. Percentile takes a percent from 0 to 100, 90 by default, saved and written as the engine's fraction (`percentile(0.9)`), and its auto-name carries it (`FREIGHT P90`); Std Dev and Variance are the sample ones (`stdDevSample`, `varianceSample`); Join Text joins a group's texts with a separator, `, ` by default, which can't hold a backslash. Apply Window Functions offers Std Dev and Variance too: Snowflake refuses a sorted window of Median, Percentile and Join Text. A Pivot takes none of them, as Snowflake's pivot takes only Count, Sum, Average, Min and Max, and the grid's group rows don't offer them yet. Import Pure reads them back.

## 0.0.7

### Patch Changes

- [#5718](https://github.com/finos/legend-studio/pull/5718) [`ef67499`](https://github.com/finos/legend-studio/commit/ef67499133dd38e8354b625e27b1ccf910a347c6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Order the sources as Relational Database Table, Data Product, Ingest, Function and Service, and the source dialog's tabs as Sample Data, Data Product, Ingest, Project Database, Direct Connection, Project Function and Service.

## 0.0.6

### Patch Changes

- [#5698](https://github.com/finos/legend-studio/pull/5698) [`1003eb7`](https://github.com/finos/legend-studio/commit/1003eb7fb137e6aba11b49bac26616135a03d910) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube shows a Variant (JSON) cell on one line, `{name: ann, tags: [a, b]}`, numbers as written, and its menu's Open JSON shows the document as a tree, with Copy JSON (PLAN §11.20). Explore JSON… on a Variant column (its cells' and its header's menu) reads its first 1,000 values, or every row, through Runs, shows its fields with their kinds and shares, and adds the columns ticked from each field's offers (the value typed, as JSON, keys, counts, lists, contains, the first element's fields, totals) as one Extend. The core gains `getVariantDatabaseProblem`: JSON is read on Snowflake, Databricks, Postgres and DuckDB. A text cell holding a JSON object or array offers Parse as JSON (`fromJson()`), and the DuckDB Sales sample gains a table of orders as JSON documents, with the example Orders from JSON; an example now runs once its Extend is typed. The new node Explode Array gives one row per element of an array in a Variant column, the element as a new column, keeping a row whose array is empty once; its editor finds the arrays in a sample of the column, and Explore JSON's one row per element adds it. It runs on Snowflake, Databricks, Postgres and DuckDB, is saved in the spec, and Import Pure reads it back. A second DuckDB example, Order lines from JSON, explodes the orders' lines. In the Extend and Filter by Expression editors, a Variant input column's chip opens its fields in place, read from its first values just before the step, so no run is needed: a field clicked is written into the expression, and + column adds it as a new Extend column.

## 0.0.5

### Patch Changes

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`4a0bfe3`](https://github.com/finos/legend-studio/commit/4a0bfe3e00cc835b1723834c106668a0d02baf81) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can filter rows by a Pure condition (Filter by Expression), checked by the engine, which now checks Extend's columns and filter conditions through one path. On DuckDB, both filters refuse `%` and `_` in a starts-with, ends-with or contains pattern, which the engine's SQL would match as wildcards.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`ef8cdef`](https://github.com/finos/legend-studio/commit/ef8cdef1d4712f0808da6e100e6faa59483795d3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can read a function of a model or a released project that returns a relation, with a value for each of its parameters, on its own runtime when its body names one, and joined with the model's tables.

- [#5694](https://github.com/finos/legend-studio/pull/5694) [`dd0b62a`](https://github.com/finos/legend-studio/commit/dd0b62af9bf179f2c20e55462ed0c3c4e6e0e8a3) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads a lambda back into steps (Import Pure): the engine's or Cube's JSON of a lambda to Cube's IR, a run's own parts taken off, lambdas compared as the same Pure, and the relation read into steps, each checked by writing it again. `CubeEditor` opens on a host's lambda (`initialLambda`); Studio's Create MatView with Cube button is now Create MatView, and it lists the definition's materialized views to edit: Cube opens on the view, read back, and Save MatView replaces it in place, first asking again for its data's classification when it has none and for its primary key when a key column is gone. The Cube menu's Import Pure reads a pasted Pure query, or its JSON, into steps in place of the cube.

- [#5669](https://github.com/finos/legend-studio/pull/5669) [`1018fe9`](https://github.com/finos/legend-studio/commit/1018fe93c7d475b344643ab07b5b84ac3f262f8c) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's results grid works server-side by default, with drill-down levels, CSV and Excel export, a curated menu, run stats and column formats; decimal literals are sent as text, so they keep every digit.

- [#5685](https://github.com/finos/legend-studio/pull/5685) [`3a26c9d`](https://github.com/finos/legend-studio/commit/3a26c9d7b8d72820cb347e25db59ffb42e3fbf2e) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube cleans up its operations: Min and Max on strings and Booleans, Distinct Count and Distinct Value on enumerations, a Join's shared columns compared in any case, no backtick in the names it gives columns, a `startsWith`, `endsWith` or `contains` given a pattern that isn't a literal refused unless the cube runs on Snowflake, the grid's Filter by on a 32-bit float finding its rows, and the row limit read as a whole number.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`aca74f3`](https://github.com/finos/legend-studio/commit/aca74f399951a1afc66ec6eeebc586f96c483863) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube can pivot a column's values into columns through the engine's `pivot()`, refused, and greyed in the palette, on the databases that can't run it; data product and ingest cubes now know they run on Snowflake.

- [#5678](https://github.com/finos/legend-studio/pull/5678) [`54ba40f`](https://github.com/finos/legend-studio/commit/54ba40fc93e31fc3ef4621f22478aa565fd31e73) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: pick a deployed service as a source, from the engine's service registry (in progress: Cube can't read services yet).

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

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add the access points of deployed data products as a source, in beta (production and production-parallel deployments).

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`4747154`](https://github.com/finos/legend-studio/commit/474715476c1c6d3aeb626cdb50aa7675c7c8991d) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube's cleanups for a demo:

  - **Numbers.** The results grid shows Decimal and Number values with their thousands grouped, every digit kept, and Float values rounded to 2 places and grouped. Integer values stay plain, so ids and years get no commas. Copying a cell copies its exact value, which also shows on hover.
  - **Export and Import** lose their "(dev)" label.
  - **A desk league table example** over the Trades sample: trades joined to their desks, each desk's dollar notional added up, then ranked within its region with a window function.
  - **Show Pure** leaves out the row limit Execute adds to see if there are more rows, as Legend Query's own Show Pure does; a Take or Drop the user added still shows. `QueryEmitter.emitExecutionLambda`'s `rowLimit` is now optional.
  - **Behind the non-production flag.** Legend Query mounts the Cube page at `/query/cube` only when `extensions.core.NonProductionFeatureFlag` is set, since Cube is still a proof of concept. To see it locally, add the flag to the deployment's `dev/config.json`.

- [#5659](https://github.com/finos/legend-studio/pull/5659) [`dd159b9`](https://github.com/finos/legend-studio/commit/dd159b93d7d6fb336991f0835dfab5deade50635) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Compare Column Values (Difference) and Extend Columns to Legend Cube. Difference joins two inputs on key columns, keeping every row of both, and for each numeric difference column `x` gives `x_1`, `x_2` and `x_valueDifference`, an empty value counting as 0. Extend adds columns computed by Pure expressions, written inline, which the engine checks, types against the cube's model and plans for its database; a column can use the ones before it, and the builder types an Extend again in the background when its input changes.

- [#5641](https://github.com/finos/legend-studio/pull/5641) [`e015523`](https://github.com/finos/legend-studio/commit/e01552380b877e9de4251a7a46ebfefde718aaf1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube: add tables from a direct database connection (H2 and DuckDB) through a tabbed "Add a source" dialog.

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
