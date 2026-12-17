# @finos/legend-application-studio-bootstrap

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

### Patch Changes

- [#5900](https://github.com/finos/legend-studio/pull/5900) [`655b368`](https://github.com/finos/legend-studio/commit/655b3686eaef0706de076d9ca55b8812d8cc88f5) ([@marsah-gs](https://github.com/marsah-gs)) - Register the GraphQL store extension (`@finos/legend-extension-store-graphql`) in Legend Studio.

## 13.280.0

## 13.279.0

## 13.278.0

## 13.277.0

## 13.276.0

## 13.275.0

## 13.274.0

### Patch Changes

- [#5710](https://github.com/finos/legend-studio/pull/5710) [`022f425`](https://github.com/finos/legend-studio/commit/022f425d36688d95a6eaf3e71ed9cf8399e72f25) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Studio declares its backend servers (SDLC, engine, engine query, depot, showcase, lakehouse contract, Legend AI) so they can be overridden from the backend servers dialog, reached from Developer Tools' new Backend Servers section; overriding the SDLC server also points SDLC authorization at it. The local development config enables backend overrides.

## 13.273.0

## 13.272.0

## 13.271.0

## 13.270.0

### Patch Changes

- [#5690](https://github.com/finos/legend-studio/pull/5690) [`b33fba5`](https://github.com/finos/legend-studio/commit/b33fba599d8bb530d1587ff7c564e3f8dfa81afe) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Legend Cube in Studio: an ingest definition's editor offers Create MatView with Cube (behind `NonProductionFeatureFlag`). Cube opens full screen over Studio and reads only the project's own ingest definitions and data products, as the workspace holds them: the source dialog lists them by name, each path muted beside it, with no class, deployment or search to pick, and runs use the workspace and the project's lakehouse runtime, as Studio's own queries do. Add as MatView adds the step that runs to the definition as a materialized view (a `FunctionSource` data set). Cube's host can now name the one project its sources come from (`CubeHost.project`), turn off its sample data and examples, give the engine its own ingest definitions and data product model, and add buttons to the header; the floating step editor stays above a dialog that hosts the page; the Ingest tab picks the only producer deployment and starts on the environment's warehouse; a dialog's primary button is an accent button in every theme; and the canvas keeps its controls' colours where React Flow 11's stylesheet is loaded too.

## 13.269.0

## 13.268.0

## 13.267.0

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

### Patch Changes

- [#4669](https://github.com/finos/legend-studio/pull/4669) [`08f0211`](https://github.com/finos/legend-studio/commit/08f0211ea0d3f96a5ae5308016cbc62b56b1967f) ([@jackp5150](https://github.com/jackp5150)) - Changed dependencies to reference new dsl-diagram-studio package

## 13.164.0

## 13.163.0

## 13.162.0

## 13.161.0

## 13.160.0

## 13.159.0

## 13.158.0

## 13.157.0

## 13.156.0

### Patch Changes

- [#4611](https://github.com/finos/legend-studio/pull/4611) [`5dabccf`](https://github.com/finos/legend-studio/commit/5dabccf9ddbdb87a58d339a07ce3f1764df8ef6b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add Data Product Dashboard to studio application extension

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

### Patch Changes

- [#4488](https://github.com/finos/legend-studio/pull/4488) [`bc14406`](https://github.com/finos/legend-studio/commit/bc144069d63896b9ca6a5fabecaad31df8545e3c) ([@travisstebbins](https://github.com/travisstebbins)) - Add Data Product preview to DataProductEditor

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

### Patch Changes

- [#4263](https://github.com/finos/legend-studio/pull/4263) [`3cf0305`](https://github.com/finos/legend-studio/commit/3cf0305d7188c2141e787dc292ce684bb56a608f) ([@AFine-gs](https://github.com/AFine-gs)) - add initial version of lineage viewer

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

### Patch Changes

- [#4107](https://github.com/finos/legend-studio/pull/4107) [`0a1e923`](https://github.com/finos/legend-studio/commit/0a1e9236da2428648cead56019d4272a1f282cb7) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Enable type ahead in function editor as well as data product editor.
  Add TypeAheadEnable option for global setting of type ahead.

  Improve data product editor by asking for title in creation.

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

## 12.19.0

## 12.18.0

## 12.17.0

## 12.16.0

## 12.15.0

## 12.14.0

## 12.13.0

## 12.12.0

## 12.11.0

## 12.10.0

## 12.9.0

## 12.8.0

## 12.7.0

## 12.6.0

## 12.5.0

## 12.4.0

## 12.3.0

## 12.2.0

## 12.1.0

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

## 11.52.0

## 11.51.0

## 11.50.0

## 11.49.0

## 11.48.0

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

### Patch Changes

- [#3078](https://github.com/finos/legend-studio/pull/3078) [`960d8c4c4`](https://github.com/finos/legend-studio/commit/960d8c4c498e4848148e1f4d4d3a8ffd85eb085b) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Seperate dsl-dataspace-studio into own module.

## 11.37.0

## 11.36.0

## 11.35.0

## 11.34.0

## 11.33.0

## 11.32.0

## 11.31.0

## 11.30.0

## 11.29.0

## 11.28.0

## 11.27.0

## 11.26.0

## 11.25.0

## 11.24.0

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

## 8.44.0

## 8.43.0

## 8.42.0

## 8.41.0

## 8.40.0

## 8.39.0

## 8.38.0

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

- [#1332](https://github.com/finos/legend-studio/pull/1332) [`5f0c6f6b`](https://github.com/finos/legend-studio/commit/5f0c6f6b40ece8a3b87c32b52f15f542fe68f7d4) ([@akphi](https://github.com/akphi)) - **BREAKING CHANGE:** Renamed package from `@finos/legend-studio-app` to `@finos/legend-application-studio-bootstrap`. Also, methods returning the collection of plugins and presets like `getLegendStudioPresetCollection()` and `getLegendStudioPluginCollection()` are no longer exported, instead, use `LegendStudioWebApplication.getPresetCollection()` and `LegendStudioWebApplication.getPluginCollection()`.
