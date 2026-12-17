# @finos/legend-application-query-bootstrap

## 13.296.0

## 13.295.0

### Patch Changes

- [#6021](https://github.com/finos/legend-studio/pull/6021) [`8ddf95b`](https://github.com/finos/legend-studio/commit/8ddf95bbd30a02af55d80bb61e26733239d68935) ([@kelly-thai](https://github.com/kelly-thai)) - Bump `dompurify` to 3.5.0, `node-forge` to 1.4.1, `react` and `react-dom` to 19.0.9, `cross-spawn` to 6.0.7 / 7.1.0, and `tar` to 7.5.23 to fix security vulnerabilities.

## 13.294.0

## 13.293.0

## 13.292.0

## 13.291.0

## 13.290.0

## 13.289.0

## 13.288.0

## 13.287.0

## 13.286.0

## 13.285.0

## 13.284.0

## 13.283.0

## 13.282.0

## 13.281.0

## 13.280.0

## 13.279.0

## 13.278.0

## 13.277.0

## 13.276.0

### Patch Changes

- [#5836](https://github.com/finos/legend-studio/pull/5836) [`14f268d`](https://github.com/finos/legend-studio/commit/14f268d18ddff682f3fde23562d6685806623854) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix the data space viewer in Legend Query's data space search: diagrams show again (the Legend Query bootstrap imports the diagram extension's stylesheet again, which it lost in #3132), `Run Query` creates a query on the data space in the chosen execution context instead of doing nothing, and the diagram's description card keeps its text light on its dark overlay in light themes and no longer pads the description out of view.

## 13.275.0

## 13.274.0

## 13.273.0

### Patch Changes

- [#5736](https://github.com/finos/legend-studio/pull/5736) [`34a0d27`](https://github.com/finos/legend-studio/commit/34a0d2781314b4311e1254e9ffcddd42fe9f87c7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Take Legend Cube out of Legend Query: Legend Analytics runs it as an application of its own, and Legend Studio opens it from an ingest definition's editor. Query drops the `/query/cube` route (shown only with `NonProductionFeatureFlag`), its Cube host and page, Cube's shortcuts and stylesheet, the `@finos/legend-cube-builder` dependency, and the config only Cube read: `marketplace.serverUrl`, `lakehouse.platformUrl` and `extensions.core.dataProductConfig`, with its exported classes `LegendQueryDataProductConfig` and `LegendQueryDataProductProducerConfig`, which configured the experimental Cube page alone. A deployment's config may keep those keys: Query ignores them.

## 13.272.0

## 13.271.0

## 13.270.0

## 13.269.0

### Patch Changes

- [#5654](https://github.com/finos/legend-studio/pull/5654) [`59bbf5d`](https://github.com/finos/legend-studio/commit/59bbf5d54238b5049d7cb7a298aa0f0d04f9cf94) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube reads the data sets of deployed ingest definitions (beta), as Data Cube's producer source picks them: an Ingest tab and an "Ingest Dataset" palette item (Mode, the viewer's environment, a producer deployment, one of its definitions, a data set), typed from what the definition declares, and run through the `#I` accessor on a lakehouse runtime with the cube's warehouse, which the data set's panel edits. A cube reads one kind of source: tables, data products or ingest data sets. Legend Query offers it when its optional `lakehouse.platformUrl` is set.

## 13.268.0

## 13.267.0

### Patch Changes

- [#5591](https://github.com/finos/legend-studio/pull/5591) [`fbde437`](https://github.com/finos/legend-studio/commit/fbde4379fcaa2693f4661c0974ded1379a841ed1) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add the packages of Legend Cube, a visual query builder: `@finos/legend-cube` (the host-free domain model) and `@finos/legend-cube-builder` (the UI and the Legend engine adapter). Legend Query hosts the Legend Cube page at `/query/cube`, loaded on first visit. The page draws the query as a canvas: tables come from a bundled or pasted Pure model, Join and Filter steps are added from a palette, by drag and drop or from a context menu, and edited in a side panel. It runs the query on the engine and shows its rows, with undo, keyboard shortcuts (F9, Ctrl/Cmd+Z), Show Pure, and export and import of the cube's spec.

## 13.266.0

## 13.265.0

## 13.264.0

## 13.263.0

## 13.262.0

## 13.261.0

## 13.260.0

## 13.259.0

## 13.258.0

## 13.257.0

## 13.256.0

## 13.255.0

## 13.254.0

## 13.253.0

## 13.252.0

## 13.251.0

## 13.250.0

## 13.249.0

## 13.248.0

## 13.247.0

## 13.246.0

## 13.245.0

## 13.244.0

## 13.243.0

## 13.242.0

## 13.241.0

## 13.240.0

## 13.239.0

## 13.238.0

## 13.237.0

## 13.236.0

## 13.235.0

## 13.234.0

## 13.233.0

## 13.232.0

## 13.231.0

## 13.230.0

## 13.229.0

## 13.228.0

## 13.227.0

## 13.226.0

## 13.225.0

## 13.224.0

## 13.223.0

## 13.222.0

## 13.221.0

## 13.220.0

## 13.219.0

## 13.218.0

## 13.217.0

## 13.216.0

## 13.215.0

## 13.214.0

## 13.213.0

## 13.212.0

## 13.211.0

## 13.210.0

## 13.209.0

## 13.208.0

## 13.207.0

## 13.206.0

## 13.205.0

## 13.204.0

## 13.203.0

## 13.202.0

## 13.201.0

## 13.200.0

## 13.199.0

## 13.198.0

## 13.197.0

## 13.196.0

## 13.195.0

## 13.194.0

## 13.193.0

## 13.192.0

## 13.191.0

## 13.190.0

## 13.189.0

## 13.188.0

## 13.187.0

## 13.186.0

## 13.185.0

## 13.184.0

## 13.183.0

## 13.182.0

## 13.181.0

## 13.180.0

## 13.179.0

## 13.178.0

## 13.177.0

## 13.176.0

## 13.175.0

## 13.174.0

## 13.173.0

## 13.172.0

## 13.171.0

## 13.170.0

## 13.169.0

## 13.168.0

## 13.167.0

## 13.166.0

### Patch Changes

- [#4679](https://github.com/finos/legend-studio/pull/4679) [`66859fa`](https://github.com/finos/legend-studio/commit/66859fa3ac8cd6378b6cffcb1f82a9452abc454a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix critical security vulnerability in React Server Components (CVE-2025-55182) by upgrading React from 19.0.0 to 19.0.1.

  See: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
  CVE: https://www.cve.org/CVERecord?id=CVE-2025-55182

## 13.165.0

## 13.164.0

## 13.163.0

## 13.162.0

## 13.161.0

## 13.160.0

## 13.159.0

## 13.158.0

## 13.157.0

## 13.156.0

## 13.155.0

## 13.154.0

## 13.153.0

## 13.152.0

## 13.151.0

## 13.150.0

## 13.149.0

## 13.148.0

## 13.147.0

## 13.146.0

## 13.145.0

## 13.144.0

## 13.143.0

## 13.142.0

## 13.141.0

## 13.140.0

## 13.139.0

## 13.138.0

## 13.137.0

## 13.136.0

## 13.135.0

## 13.134.0

## 13.133.0

## 13.132.0

## 13.131.0

## 13.130.0

## 13.129.0

## 13.128.0

## 13.127.0

## 13.126.0

## 13.125.0

## 13.124.0

## 13.123.0

## 13.122.0

## 13.121.0

## 13.120.0

## 13.119.0

## 13.118.0

## 13.117.0

## 13.116.0

## 13.115.0

## 13.114.0

## 13.113.0

## 13.112.0

## 13.111.0

## 13.110.0

## 13.109.0

## 13.108.0

## 13.107.0

## 13.106.0

## 13.105.0

## 13.104.0

## 13.103.0

## 13.102.0

## 13.101.0

## 13.100.0

## 13.99.0

## 13.98.0

## 13.97.0

## 13.96.0

## 13.95.0

## 13.94.0

## 13.93.0

## 13.92.0

## 13.91.0

## 13.90.0

## 13.89.0

## 13.88.0

## 13.87.0

## 13.86.0

## 13.85.0

## 13.84.0

## 13.83.0

## 13.82.0

## 13.81.0

## 13.80.0

## 13.79.0

## 13.78.0

## 13.77.0

## 13.76.0

## 13.75.0

## 13.74.0

## 13.73.0

## 13.72.0

## 13.71.0

## 13.70.0

## 13.69.0

## 13.68.0

## 13.67.0

## 13.66.0

## 13.65.0

## 13.64.0

## 13.63.0

### Patch Changes

- [#4089](https://github.com/finos/legend-studio/pull/4089) [`bd3f5e3`](https://github.com/finos/legend-studio/commit/bd3f5e38a14bf428e69cc7fe479ba8178774c6e8) ([@travisstebbins](https://github.com/travisstebbins)) - Extract mui style overrides into their own file

## 13.62.0

## 13.61.0

## 13.60.0

## 13.59.0

## 13.58.0

## 13.57.0

## 13.56.0

### Patch Changes

- [#4055](https://github.com/finos/legend-studio/pull/4055) [`b2b969d`](https://github.com/finos/legend-studio/commit/b2b969d1edd26ffc151d32326af52c979c23ecd4) ([@travisstebbins](https://github.com/travisstebbins)) - Extract light mode styling

## 13.55.0

## 13.54.0

## 13.53.0

## 13.52.0

## 13.51.0

## 13.50.0

## 13.49.0

## 13.48.0

## 13.47.0

## 13.46.0

## 13.45.0

## 13.44.0

## 13.43.0

## 13.42.0

## 13.41.0

## 13.40.0

## 13.39.0

## 13.38.0

## 13.37.0

### Patch Changes

- [#3948](https://github.com/finos/legend-studio/pull/3948) [`47c9874`](https://github.com/finos/legend-studio/commit/47c9874ade0e23843be8d21d5b995dedfbe946bb) ([@kelly-thai](https://github.com/kelly-thai)) - Clean up Hosted DataCube workflow on Query

## 13.36.0

## 13.35.0

## 13.34.0

## 13.33.0

## 13.32.0

## 13.31.0

## 13.30.0

## 13.29.0

## 13.28.0

## 13.27.0

## 13.26.0

## 13.25.0

## 13.24.0

## 13.23.0

## 13.22.0

## 13.21.0

## 13.20.0

## 13.19.0

## 13.18.0

## 13.17.0

## 13.16.0

## 13.15.0

## 13.14.0

## 13.13.0

## 13.12.0

### Patch Changes

- [#3818](https://github.com/finos/legend-studio/pull/3818) [`62dd4ec`](https://github.com/finos/legend-studio/commit/62dd4ec844e152dfb34fee1dfc56dadabf8928b3) ([@travisstebbins](https://github.com/travisstebbins)) - Adjust css and vscode extension dependencies to support light mode in VSCode QueryBuilder

## 13.11.0

## 13.10.0

## 13.9.0

## 13.8.0

## 13.7.0

## 13.6.0

## 13.5.0

## 13.4.0

## 13.3.0

## 13.2.0

## 13.1.0

## 13.0.0

## 12.89.0

## 12.88.0

## 12.87.0

## 12.86.0

## 12.85.0

## 12.84.0

## 12.83.0

## 12.82.0

## 12.81.0

## 12.80.0

## 12.79.0

## 12.78.0

## 12.77.0

## 12.76.0

## 12.75.0

## 12.74.0

## 12.73.0

## 12.72.0

## 12.71.0

## 12.70.0

## 12.69.0

## 12.68.0

## 12.67.0

## 12.66.0

## 12.65.0

## 12.64.0

## 12.63.0

## 12.62.0

## 12.61.0

## 12.60.0

## 12.59.0

## 12.58.0

## 12.57.0

## 12.56.0

## 12.55.0

## 12.54.0

## 12.53.0

## 12.52.0

## 12.51.0

## 12.50.0

## 12.49.0

## 12.48.0

## 12.47.0

## 12.46.0

## 12.45.0

## 12.44.0

## 12.43.0

## 12.42.0

## 12.41.0

## 12.40.0

## 12.39.0

## 12.38.0

## 12.37.0

## 12.36.0

## 12.35.0

## 12.34.0

## 12.33.0

## 12.32.0

## 12.31.0

## 12.30.0

## 12.29.0

## 12.28.0

## 12.27.0

## 12.26.0

## 12.25.0

## 12.24.0

## 12.23.0

## 12.22.0

## 12.21.0

## 12.20.0

### Patch Changes

- [#3444](https://github.com/finos/legend-studio/pull/3444) [`4cb48d7`](https://github.com/finos/legend-studio/commit/4cb48d7509aeb5f99641c782b4798acc8aac40a1) ([@travisstebbins](https://github.com/travisstebbins)) - Revert "[Fix] Improve handling of changing const/param/derivation types"

## 12.19.0

### Patch Changes

- [#3434](https://github.com/finos/legend-studio/pull/3434) [`d7241ba`](https://github.com/finos/legend-studio/commit/d7241baf3790d253381672a0d7339f4be94e1782) ([@travisstebbins](https://github.com/travisstebbins)) - [Fix] Improve handling of changing const/param/derivation types

## 12.18.0

## 12.17.0

## 12.16.0

### Patch Changes

- [#3419](https://github.com/finos/legend-studio/pull/3419) [`d4c6052`](https://github.com/finos/legend-studio/commit/d4c6052eb96a7f0548f673702d272752bd0153f4) ([@travisstebbins](https://github.com/travisstebbins)) - Improve property search panel

## 12.15.0

## 12.14.0

## 12.13.0

### Patch Changes

- [#3389](https://github.com/finos/legend-studio/pull/3389) [`496be89`](https://github.com/finos/legend-studio/commit/496be891d1716f3e016c09012e07fa116fd9e0ae) ([@travisstebbins](https://github.com/travisstebbins)) - Improve property search

## 12.12.0

## 12.11.0

## 12.10.0

## 12.9.0

### Patch Changes

- [#3380](https://github.com/finos/legend-studio/pull/3380) [`ff6cb60`](https://github.com/finos/legend-studio/commit/ff6cb60c2185d86779af066ebce269121edfd0e4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix styling of derived property editor button in filter panel

## 12.8.0

## 12.7.0

## 12.6.0

### Patch Changes

- [#3340](https://github.com/finos/legend-studio/pull/3340) [`de22308`](https://github.com/finos/legend-studio/commit/de22308b1a931e73aabf363b78b6ab3ce917fd47) ([@travisstebbins](https://github.com/travisstebbins)) - Fix styling for DND columns to filter values in light mode

## 12.5.0

## 12.4.0

### Patch Changes

- [#3360](https://github.com/finos/legend-studio/pull/3360) [`643756b`](https://github.com/finos/legend-studio/commit/643756bfb875156529f2967934926dcb89024aba) ([@travisstebbins](https://github.com/travisstebbins)) - Add button to copy filter list values

## 12.3.0

## 12.2.0

## 12.1.0

### Patch Changes

- [#3339](https://github.com/finos/legend-studio/pull/3339) [`6b6f5c2`](https://github.com/finos/legend-studio/commit/6b6f5c26d67a45b5f8ac403561a2e2d29023ed41) ([@travisstebbins](https://github.com/travisstebbins)) - Fix light mode styling for post-filter panel

## 12.0.0

## 11.75.0

## 11.74.0

### Patch Changes

- [#3320](https://github.com/finos/legend-studio/pull/3320) [`4029e17`](https://github.com/finos/legend-studio/commit/4029e17217a01fa011752b5cdecca5b19b3d0488) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - data quality validations module

## 11.73.0

## 11.72.0

## 11.71.0

## 11.70.0

## 11.69.0

### Patch Changes

- [#3285](https://github.com/finos/legend-studio/pull/3285) [`2dd80ef`](https://github.com/finos/legend-studio/commit/2dd80efd96c6cdaf8e3923c1d7587f1cabfbffaf) ([@travisstebbins](https://github.com/travisstebbins)) - Update light mode styling

## 11.68.0

## 11.67.0

## 11.66.0

## 11.65.0

## 11.64.0

## 11.63.0

## 11.62.0

## 11.61.0

## 11.60.0

## 11.59.0

## 11.58.0

## 11.57.0

## 11.56.0

## 11.55.0

## 11.54.0

## 11.53.0

### Patch Changes

- [#3191](https://github.com/finos/legend-studio/pull/3191) [`1a59aa9`](https://github.com/finos/legend-studio/commit/1a59aa9ce3654fce91aa97fc2ca8f26d6ca32985) ([@travisstebbins](https://github.com/travisstebbins)) - Fix light mode style inconsitencies

## 11.52.0

### Patch Changes

- [#3170](https://github.com/finos/legend-studio/pull/3170) [`03bedff`](https://github.com/finos/legend-studio/commit/03bedff88acb177fe3512ad091431386400354c7) ([@travisstebbins](https://github.com/travisstebbins)) - Fix BasicValueSpecificationEditor error styling in light mode

## 11.51.0

## 11.50.0

### Patch Changes

- [#3146](https://github.com/finos/legend-studio/pull/3146) [`45fd4af`](https://github.com/finos/legend-studio/commit/45fd4afe2484a1ac8eecd9f06668fc7094137b52) ([@travisstebbins](https://github.com/travisstebbins)) - Update query builder setup styles

## 11.49.0

## 11.48.0

### Patch Changes

- [#3147](https://github.com/finos/legend-studio/pull/3147) [`31e07c3d1`](https://github.com/finos/legend-studio/commit/31e07c3d10e5707f5bbcf6d153e4bb5f495097ed) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query filter panel light mode styling

## 11.47.0

## 11.46.0

## 11.45.0

## 11.44.0

## 11.43.0

## 11.42.0

## 11.41.0

## 11.40.0

### Patch Changes

- [#3069](https://github.com/finos/legend-studio/pull/3069) [`47d754c2f`](https://github.com/finos/legend-studio/commit/47d754c2fdd194695456ba088746298e3ea39d89) ([@Oluwatobiadeoye](https://github.com/Oluwatobiadeoye)) - delete all mastery code

## 11.39.0

## 11.38.0

## 11.37.0

## 11.36.0

## 11.35.0

## 11.34.0

## 11.33.0

## 11.32.0

## 11.31.0

### Patch Changes

- [#3038](https://github.com/finos/legend-studio/pull/3038) [`598297842`](https://github.com/finos/legend-studio/commit/5982978427b58f874a054388807c4c289aae6eaf) ([@travisstebbins](https://github.com/travisstebbins)) - Fix filter panel text color in light mode

## 11.30.0

### Patch Changes

- [#3019](https://github.com/finos/legend-studio/pull/3019) [`13bd7ad50`](https://github.com/finos/legend-studio/commit/13bd7ad500a6133b136c5b6ae0ef98e95f16d7da) ([@travisstebbins](https://github.com/travisstebbins)) - Fix query light mode inconsistencies

## 11.29.0

## 11.28.0

## 11.27.0

## 11.26.0

## 11.25.0

## 11.24.0

### Patch Changes

- [#2994](https://github.com/finos/legend-studio/pull/2994) [`4f96e2f9c`](https://github.com/finos/legend-studio/commit/4f96e2f9c11efd8486630c0fb4ad6a5862b24dc1) ([@travisstebbins](https://github.com/travisstebbins)) - Update light mode query builder/editor styles

## 11.23.0

## 11.22.0

## 11.21.0

## 11.20.0

## 11.19.0

## 11.18.0

## 11.17.0

## 11.16.0

## 11.15.0

## 11.14.0

## 11.13.0

## 11.12.0

## 11.11.0

## 11.10.0

## 11.9.0

## 11.8.0

## 11.7.0

## 11.6.0

## 11.5.0

## 11.4.0

## 11.3.0

## 11.2.0

## 11.1.0

## 11.0.0

## 10.70.0

## 10.69.0

## 10.68.0

## 10.67.0

## 10.66.0

## 10.65.0

## 10.64.0

## 10.63.0

## 10.62.0

## 10.61.0

## 10.60.0

## 10.59.0

## 10.58.0

## 10.57.0

## 10.56.0

## 10.55.0

### Patch Changes

- [#2771](https://github.com/finos/legend-studio/pull/2771) [`8f6454120`](https://github.com/finos/legend-studio/commit/8f64541208d9c7eba383f8eb9b247ed3e5a63dcc) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Fix ag grid enterprise mode color in light mode

## 10.54.0

## 10.53.0

## 10.52.0

## 10.51.0

## 10.50.0

## 10.49.0

## 10.48.0

## 10.47.0

## 10.46.0

## 10.45.0

## 10.44.0

## 10.43.0

## 10.42.0

## 10.41.0

## 10.40.0

## 10.39.0

## 10.38.0

## 10.37.0

## 10.36.0

## 10.35.0

## 10.34.0

## 10.33.0

## 10.32.0

## 10.31.0

## 10.30.0

## 10.29.0

## 10.28.0

## 10.27.0

## 10.26.0

## 10.25.0

## 10.24.0

## 10.23.0

## 10.22.0

## 10.21.0

## 10.20.0

## 10.19.0

## 10.18.0

## 10.17.0

## 10.16.0

## 10.15.0

## 10.14.0

## 10.13.0

## 10.12.0

## 10.11.0

## 10.10.0

## 10.9.0

## 10.8.0

## 10.7.0

## 10.6.0

## 10.5.0

## 10.4.0

## 10.3.0

## 10.2.0

## 10.1.0

## 10.0.0

## 9.70.0

## 9.69.0

## 9.68.0

## 9.67.0

## 9.66.0

## 9.65.0

## 9.64.0

## 9.63.0

## 9.62.0

## 9.61.0

## 9.60.0

## 9.59.0

## 9.58.0

## 9.57.0

## 9.56.0

## 9.55.0

## 9.54.0

## 9.53.0

## 9.52.0

## 9.51.0

## 9.50.0

## 9.49.0

## 9.48.0

## 9.47.0

## 9.46.0

## 9.45.0

## 9.44.0

## 9.43.0

## 9.42.0

## 9.41.0

## 9.40.0

## 9.39.0

## 9.38.0

## 9.37.0

## 9.36.0

## 9.35.0

## 9.34.0

## 9.33.0

## 9.32.0

## 9.31.0

## 9.30.0

## 9.29.0

## 9.28.0

## 9.27.0

## 9.26.0

## 9.25.0

## 9.24.0

## 9.23.0

## 9.22.0

## 9.21.0

## 9.20.0

## 9.19.0

## 9.18.0

## 9.17.0

## 9.16.0

## 9.15.0

## 9.14.0

## 9.13.0

## 9.12.0

## 9.11.0

## 9.10.0

## 9.9.0

## 9.8.0

## 9.7.0

## 9.6.0

## 9.5.0

## 9.4.0

## 9.3.0

## 9.2.0

## 9.1.0

## 9.0.0

## 8.45.0

### Patch Changes

- [#1927](https://github.com/finos/legend-studio/pull/1927) [`e351947ff`](https://github.com/finos/legend-studio/commit/e351947fffc792113128678a83721b89f51b2361) ([@YannanGao-gs](https://github.com/YannanGao-gs)) - Support check entitlements in Dataspace.

## 8.44.0

## 8.43.0

### Patch Changes

- [#1939](https://github.com/finos/legend-studio/pull/1939) [`a6cb0d1c7`](https://github.com/finos/legend-studio/commit/a6cb0d1c7b35ac0b71fd29473d3e84d0bf2161e6) ([@xannem](https://github.com/xannem)) - Increase readability of query builder icon option buttons

## 8.42.0

## 8.41.0

## 8.40.0

### Patch Changes

- [#1911](https://github.com/finos/legend-studio/pull/1911) [`418d96ab7`](https://github.com/finos/legend-studio/commit/418d96ab772f2fab5ffd89ed8c34b96a7593e1b9) ([@xannem](https://github.com/xannem)) - Clarify status of sorting column in query.

## 8.39.0

## 8.38.0

### Patch Changes

- [#1882](https://github.com/finos/legend-studio/pull/1882) [`87c71c559`](https://github.com/finos/legend-studio/commit/87c71c5592e4d1cbcc04ef9d915d7ac2f072ad1f) ([@xannem](https://github.com/xannem)) - Styling feedbacks for query upon closing and running.

## 8.37.0

## 8.36.0

## 8.35.0

## 8.34.0

## 8.33.0

## 8.32.0

## 8.31.0

## 8.30.0

## 8.29.0

## 8.28.0

## 8.27.0

## 8.26.0

## 8.25.0

## 8.24.0

## 8.23.0

## 8.22.0

## 8.21.0

## 8.20.0

## 8.19.0

## 8.18.0

## 8.17.0

## 8.16.0

## 8.15.0

## 8.14.0

## 8.13.0

## 8.12.0

## 8.11.0

## 8.10.0

## 8.9.0

## 8.8.0

## 8.7.0

## 8.6.0

## 8.5.0

## 8.4.0

## 8.3.0

## 8.2.0

## 8.1.0

## 8.0.0

## 7.22.0

## 7.21.0

## 7.20.0

## 7.19.0

## 7.18.0

## 7.17.0

## 7.16.0

## 7.15.0

## 7.14.0

## 7.13.0

## 7.12.0

## 7.11.0

## 7.10.0

## 7.9.0

## 7.8.0

## 7.7.0

## 7.6.0

## 7.5.0

## 7.4.0

## 7.3.0

## 7.2.0

## 7.1.0

## 7.0.0

### Major Changes

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed package from `@finos/legend-query-app` to `@finos/legend-application-query-bootstrap`. Also, methods returning the collection of plugins and presets like `getLegendQueryPresetCollection()` and `getLegendQueryPluginCollection()` are no longer exported, instead, use `LegendQueryWebApplication.getPresetCollection()` and `LegendQueryWebApplication.getPluginCollection()`.
