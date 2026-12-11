# @finos/legend-server-marketplace

## 0.2.33

### Patch Changes

- [#6022](https://github.com/finos/legend-studio/pull/6022) [`5bc9a6a`](https://github.com/finos/legend-studio/commit/5bc9a6a7ca290bfeba982e215dcdbf4e3f870762) ([@nguyenqchi](https://github.com/nguyenqchi)) - Sort DataSpace and Lakehouse Access search results on the server so the order holds across pages, instead of only within the current page.

## 0.2.32

## 0.2.31

## 0.2.30

## 0.2.29

## 0.2.28

## 0.2.27

## 0.2.26

### Patch Changes

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add a Lakehouse data product quality ("AI Readiness") badge to the Data Product viewer header, mirroring the DataSpace viewer's badge: it sits in the upper-right corner next to the Version/environment badges, with the title truncating (ellipsis, full name via tooltip) instead of overlapping it when the AI chat panel is open and resized.

- [#5905](https://github.com/finos/legend-studio/pull/5905) [`9775e72`](https://github.com/finos/legend-studio/commit/9775e7283cf2e768293db9982573cecbe8280c4b) ([@nguyenqchi](https://github.com/nguyenqchi)) - Share the AI-readiness badge, its tier roadmap and its styles between the data product and data space viewers, take the data product quality level and breakdown types from the quality response model, and count a data product whose columns can't be found as 0% documented, not 100%, so it isn't promoted to Diamond.

## 0.2.25

### Patch Changes

- [#5873](https://github.com/finos/legend-studio/pull/5873) [`ca138c9`](https://github.com/finos/legend-studio/commit/ca138c983a806e71714ddc65c4e323b567b0967a) ([@eradityash](https://github.com/eradityash)) - Introduces mandatory add-on enhancements across catalog tiles and the subscriptions experience, plus supporting model and config updates.

## 0.2.24

## 0.2.23

## 0.2.22

## 0.2.21

## 0.2.20

## 0.2.19

## 0.2.18

## 0.2.17

## 0.2.16

### Patch Changes

- [#5636](https://github.com/finos/legend-studio/pull/5636) [`104a011`](https://github.com/finos/legend-studio/commit/104a0112d46a315420c91900c893da00cc7455cb) ([@deekshith98](https://github.com/deekshith98)) - Marketplace: home page and DataSpaces tab search/autosuggest now query DataSpaces only, drop the stale Lakehouse Access "NEW" badge, and refresh both tabs' intro banners to reflect the split. The DataSpaces tab's banner now links directly to the Lakehouse Access tab, its result count reads "DataSpaces", and "Dataspaces" capitalization is unified to "DataSpaces" throughout. The legacy dataspace URL moves from `/dataProduct/legacy` to `/dataspace`, with the old path redirecting so existing links keep working — including Legend Query's "Open Data Space" button, which now points directly at the new `/dataspace` URL.

## 0.2.15

## 0.2.14

## 0.2.13

## 0.2.12

## 0.2.11

### Patch Changes

- [#5531](https://github.com/finos/legend-studio/pull/5531) [`36ce0a5`](https://github.com/finos/legend-studio/commit/36ce0a505791b5a244d17dafa53dadd034d12114) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add an "AI Readiness Badge" documentation-quality indicator (Bronze/Silver/Gold/Platinum/Diamond) to the legacy dataspace viewer header, with Platinum/Diamond tiers also showing an AI-Ready stamp. Quality is scored server-side via the vendor-data-marketplace `doc-quality/dataspace` endpoint.

- [#5535](https://github.com/finos/legend-studio/pull/5535) [`828d071`](https://github.com/finos/legend-studio/commit/828d071147922a7d97a9c70c2580c77765203b96) ([@eradityash](https://github.com/eradityash)) - Marketplace Subscriptions - Grouped Grid and UX Enhancements

  - Subscriptions KPI bar
  - Search and filter usability
  - Grouped grid and totals
  - Cancellation workflow improvements
  - Styling updates

## 0.2.10

### Patch Changes

- [#5517](https://github.com/finos/legend-studio/pull/5517) [`168dc68`](https://github.com/finos/legend-studio/commit/168dc681897eaf3d42682ddf8f37b28e38c8cca3) ([@eradityash](https://github.com/eradityash)) - Terminals and Add-Ons:

  - Add advanced search for Terminals and Add-Ons orders.
  - Fix Select button visibility in the terminal association modal
  - Replace the "See All>" links on the Terminals & Add-Ons page with a "View more" pill button
  - Fix the "Search within results" field on the Your Orders advanced search bar rendering with a search icon and floating label that were not readable/looked broken in dark mode

## 0.2.9

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Server client configs now extend `ServerClientConfig`, dropping bespoke `getAuthenticationToken`/`baseHeaders` fields that duplicated the base type. `DepotServerClientConfig`, `MarketplaceServerClientConfig`, `RegistryServerClientConfig`, and `PermitWorkflowServerClientConfig` spread `...config` into `super()`; `TerminalAccessServerClient`'s constructor is removed entirely (inherits `AbstractServerClient`'s). `SDLCServerClientConfig` extends `ServerClientConfig` too, but its constructor keeps forwarding fields explicitly (`baseUrl`, `baseHeaders`, `autoReAuthenticate`, `getAuthenticationToken`) rather than spreading, to keep the diff minimal on a client with its own custom 401 re-auth handling. `LakehouseIngestServerClient` and `LakehousePlatformServerClient` similarly drop their now-redundant `getAuthenticationToken` constructor parameter, relying on the shared default provider (see the `@finos/legend-application` changeset). Also fixes several Lakehouse/Permit clients sending a literal `Authorization: Bearer undefined` header.

## 0.2.8

### Patch Changes

- [#5507](https://github.com/finos/legend-studio/pull/5507) [`74fa8e9`](https://github.com/finos/legend-studio/commit/74fa8e9c0ea5c108101862e1ae7aa8bd5a3d4455) ([@eradityash](https://github.com/eradityash)) - Terminals and Add-Ons:

  - Add advanced search for Terminals and Add-Ons orders.
  - Fix Select button visibility in the terminal association modal
  - Replace the "See All>" links on the Terminals & Add-Ons page with a "View more" pill button
  - Fix the "Search within results" field on the Your Orders advanced search bar rendering with a search icon and floating label that were not readable/looked broken in dark mode

## 0.2.7

### Patch Changes

- [#5487](https://github.com/finos/legend-studio/pull/5487) [`1f2af74`](https://github.com/finos/legend-studio/commit/1f2af746605c68f2b744e39dcdce1c74b1f21d7b) ([@eradityash](https://github.com/eradityash)) - Add telemetry for Terminals/Add-ons, Orders, and Subscriptions flows

## 0.2.6

### Patch Changes

- [#5472](https://github.com/finos/legend-studio/pull/5472) [`d4b1712`](https://github.com/finos/legend-studio/commit/d4b1712006c8af46c9562cf0365434a34fe478a9) ([@eradityash](https://github.com/eradityash)) - Marketplace Terminals and Add-Ons - Owned Terminal Flow and Association Fixes

  - Owned terminal rendering and actions
  - Permission-aware add-on browsing
  - AddToCart modal and association-flow behavior fixes
  - Error handling and reliability cleanup
  - Model serialization support

- [#5478](https://github.com/finos/legend-studio/pull/5478) [`87eac9e`](https://github.com/finos/legend-studio/commit/87eac9ef6bed8b542f8cd96efd3f9fc0d971e68f) ([@eradityash](https://github.com/eradityash)) - Marketplace Terminals and Add-Ons - Order progress tracker update to reflect new approval stages

  - Order progress tracker now reflects the full Privilege Manager / Market Data First Approver / Fulfillment Approver / Business Analyst approval chain (branching on `order_type` and `bbg_terminal_flag`) with rejected/cancelled/auto-terminated terminal states
  - Track Order now links to the tracking URL of the order's _current_ workflow stage instead of always the Privilege Manager URL
  - Cancel Order is now available at any approval stage and is only disabled once the order reaches the RPM/fulfillment stage
  - Closure Information now shows the details of whichever stage actually closed the order (the rejecting stage, or the final approval/fulfillment stage) instead of always showing the Privilege Manager stage's details

- [#5481](https://github.com/finos/legend-studio/pull/5481) [`38dc221`](https://github.com/finos/legend-studio/commit/38dc2218b176a9fc09d9f2c08dc3660786f62ab5) ([@deekshith98](https://github.com/deekshith98)) - Add a dedicated "Lakehouse Access" search tab and rename Data Products tab to dataspaces

## 0.2.5

## 0.2.4

### Patch Changes

- [#5466](https://github.com/finos/legend-studio/pull/5466) [`2670b55`](https://github.com/finos/legend-studio/commit/2670b55871be4dc0af06856098a8a284b59acb34) ([@bojja-gs](https://github.com/bojja-gs)) - Add MCP server registry models and read them from `MarketplaceServerClient`:

  - `McpServer`, `McpServerPage`, `McpServerTool` and `McpServerToolsResponse` deserialize the MCP registry payloads. Nullable registry fields (`token_type`, `category`, `sample_questions`, `allowed_platforms`, `security_detail`, `mcp_support_info`) are mapped to `undefined` rather than `null`.
  - `MarketplaceServerClient.getMcpServers` and `getMcpServerTools` read the registry with a bearer token.

## 0.2.3

## 0.2.2

## 0.2.1

### Patch Changes

- [#5437](https://github.com/finos/legend-studio/pull/5437) [`85f0562`](https://github.com/finos/legend-studio/commit/85f05624141d5b115d78a1eea54763002ea62f2e) ([@eradityash](https://github.com/eradityash)) - Order Profile Add-to-Cart Fixes, Model-Aware Cart Logic & Add Service for Owned Terminals

  - Implement Order Profile Add-to-Cart Payload Fixes
  - Implement Model-Aware Cart Logic
  - Implement Order Profile Detail Modal Fixes
  - Implement "Add Service" for Owned Terminals functionality
  - Cart Drawer UI Overhaul & Refactors

## 0.2.0

### Minor Changes

- [#5425](https://github.com/finos/legend-studio/pull/5425) [`7604941`](https://github.com/finos/legend-studio/commit/76049418e1e3dba6f728a481b2a7b549b44356b2) ([@nguyenqchi](https://github.com/nguyenqchi)) - Added an "Access" filter (Enterprise, Partial Enterprise, Restricted, Undefined) to the Marketplace search filters panel, and an "Undefined" node to the Taxonomy filter tree for data products without a taxonomy tag.

## 0.1.88

## 0.1.87

### Patch Changes

- [#5378](https://github.com/finos/legend-studio/pull/5378) [`0836cfd`](https://github.com/finos/legend-studio/commit/0836cfd077eb22d59a33899f1603fe083350c311) ([@bojja-gs](https://github.com/bojja-gs)) - Wire Python code generation and "Open in DataCube" into the Legend AI chat for lakehouse access points. Scope conversation history per access point to prevent cross-AP literal contamination. Add URL encoding for search.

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

### Patch Changes

- [#5257](https://github.com/finos/legend-studio/pull/5257) [`91262ab`](https://github.com/finos/legend-studio/commit/91262abc10f25e13ab4ad97fd66c61aa185a2341) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add URL construction for native lakehouse data products (converted from dataspace)

## 0.1.73

### Patch Changes

- [#5232](https://github.com/finos/legend-studio/pull/5232) [`e20ed7a`](https://github.com/finos/legend-studio/commit/e20ed7aae7e326ce5e9df32e25f6063fd529ef52) ([@eradityash](https://github.com/eradityash)) - Order Profiles feature for Terminals & Add-Ons

  - Implement Order Profile sections alongside Terminal License and Add-Ons section.
  - Implement a modal per Order Profile listing all included Vendor Profiles and Service Pricing items.

- [#5246](https://github.com/finos/legend-studio/pull/5246) [`d386f88`](https://github.com/finos/legend-studio/commit/d386f88b6c17ab8e4de3f3ddcb25fa46dc1a08cd) ([@bojja-gs](https://github.com/bojja-gs)) - Marketplace server client: update endpoint signature to support AI chat API changes.

## 0.1.72

### Patch Changes

- [#5220](https://github.com/finos/legend-studio/pull/5220) [`414b610`](https://github.com/finos/legend-studio/commit/414b610f882ecd231e7085f5e61ab539cfdb9590) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 0.1.71

## 0.1.70

### Patch Changes

- [#5204](https://github.com/finos/legend-studio/pull/5204) [`431d6fd`](https://github.com/finos/legend-studio/commit/431d6fdb79b4a759bab3786be4901054fa1a6e5d) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented legend marketplace AI chatagent in intelligence and agents header bar with agentic UI/UX

## 0.1.69

## 0.1.68

### Patch Changes

- [#5185](https://github.com/finos/legend-studio/pull/5185) [`3ad3007`](https://github.com/finos/legend-studio/commit/3ad3007a4ecdc6d578a800da92353c0033367384) ([@nguyenqchi](https://github.com/nguyenqchi)) - Enhance Lakehouse field search results to better separate data products from datasets.

  - Add dedicated `Data Products` and `Datasets` columns in field search results.
  - Add dataset chip tooltip support and dataset click-to-query behavior for legacy products (with marketplace fallback for lakehouse products).
  - Extend field-search response models to include optional dataset metadata (`datasetDescription`, `defaultExecutionContext`) used by the UI.

## 0.1.67

## 0.1.66

## 0.1.65

## 0.1.64

### Patch Changes

- [#5149](https://github.com/finos/legend-studio/pull/5149) [`1c1342e`](https://github.com/finos/legend-studio/commit/1c1342eb1e13f8d6758e04adfa62b56a6900bf6f) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented Legend Marketplace AI in Data Space and Data Product viewer with Legend AI LLM integration.

## 0.1.63

## 0.1.62

## 0.1.61

### Patch Changes

- [#5121](https://github.com/finos/legend-studio/pull/5121) [`3d5d602`](https://github.com/finos/legend-studio/commit/3d5d602989bf9af9d7e01a0dc0d651383c5ff7b8) ([@bojja-gs](https://github.com/bojja-gs)) - Terminals and addons fixes and new implementations

- [#5124](https://github.com/finos/legend-studio/pull/5124) [`de7c62d`](https://github.com/finos/legend-studio/commit/de7c62d6d703765598cb9a84bef69cdb4cd85605) ([@bojja-gs](https://github.com/bojja-gs)) - Add field search UI for Marketplace

## 0.1.60

### Patch Changes

- [#5101](https://github.com/finos/legend-studio/pull/5101) [`c689f24`](https://github.com/finos/legend-studio/commit/c689f24490481dc3d0a1154a1b6649c9ea7eca4d) ([@nguyenqchi](https://github.com/nguyenqchi)) - Add `show_all` parameter to data product search API and set to False by default, `has_filtered_products` metadata field, and "Show all data products" telemetry event. Fall back to config file when trending endpoint returns fewer than 4 data products.

## 0.1.59

## 0.1.58

## 0.1.57

### Patch Changes

- [#5056](https://github.com/finos/legend-studio/pull/5056) [`2bc8050`](https://github.com/finos/legend-studio/commit/2bc805026d297aeee27685f171fc6c6dae7fde0c) ([@nguyenqchi](https://github.com/nguyenqchi)) - Overwrite trending section in config with actual top clicked data products from Analytics Endpoint

  Add `hygiene_score` and `meets_hygiene_threshold` fields to `DataProductSearchResult` model to filter search results by hygiene threshold, showing only qualifying data products by default.
  Add "Show all data products" option on the last page for users who can't find their data product.

## 0.1.56

### Patch Changes

- [#5036](https://github.com/finos/legend-studio/pull/5036) [`bf626c4`](https://github.com/finos/legend-studio/commit/bf626c40e01cc3f6c4df32076dd75a4d5d8a806d) ([@jackp5150](https://github.com/jackp5150)) - Add extra filter to check for null origins

## 0.1.55

## 0.1.54

### Patch Changes

- [#5002](https://github.com/finos/legend-studio/pull/5002) [`acfe11d`](https://github.com/finos/legend-studio/commit/acfe11d2a99b25b42336a5b665225f8c3715609b) ([@bojja-gs](https://github.com/bojja-gs)) - Marketplace filters implementation with data product source, type and taxonomy (renders dynamic), and removing flag for prod release and fixed tests.

## 0.1.53

## 0.1.52

## 0.1.51

## 0.1.50

### Patch Changes

- [#4943](https://github.com/finos/legend-studio/pull/4943) [`44cb49d`](https://github.com/finos/legend-studio/commit/44cb49df9d5eed8242a53d9e10bc2336523a665b) ([@bojja-gs](https://github.com/bojja-gs)) - New terminals and addons fixes and recommended modal implementations and prod release

- [#4944](https://github.com/finos/legend-studio/pull/4944) [`2da13d4`](https://github.com/finos/legend-studio/commit/2da13d49b4ce6e7b5558fa767df1eb7b25804fce) ([@bojja-gs](https://github.com/bojja-gs)) - feedback feature implementation with tracking user, page, search query, filters

## 0.1.49

### Patch Changes

- [#4932](https://github.com/finos/legend-studio/pull/4932) [`1338c93`](https://github.com/finos/legend-studio/commit/1338c93a782bac268c17e8b430b0476e8ed75e55) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented taxonomy filters feature for classic catalogue and search based filters

## 0.1.48

### Patch Changes

- [#4919](https://github.com/finos/legend-studio/pull/4919) [`8e0b7a0`](https://github.com/finos/legend-studio/commit/8e0b7a08c507fba8f4996039594a54e081bc3251) ([@jackp5150](https://github.com/jackp5150)) - Added classes to handle deserialization of search metadata

## 0.1.47

## 0.1.46

## 0.1.45

### Patch Changes

- [#4889](https://github.com/finos/legend-studio/pull/4889) [`2b95518`](https://github.com/finos/legend-studio/commit/2b95518660e13a5b6e5f3a092355e1972e0d9091) ([@bojja-gs](https://github.com/bojja-gs)) - Implemented autosuggestion feature for marketplace

## 0.1.44

## 0.1.43

## 0.1.42

## 0.1.41

## 0.1.40

### Patch Changes

- [#4844](https://github.com/finos/legend-studio/pull/4844) [`f2dddfe`](https://github.com/finos/legend-studio/commit/f2dddfeaab5552378900a5231726fa84e5cb9fd7) ([@kelly-thai](https://github.com/kelly-thai)) - Add RegistryServerClient

## 0.1.39

### Patch Changes

- [#4824](https://github.com/finos/legend-studio/pull/4824) [`a2a2053`](https://github.com/finos/legend-studio/commit/a2a2053b8d8a3830edcf8fc497886309d181a0a8) ([@bojja-gs](https://github.com/bojja-gs)) - Added 2 tags in data product cards (license and data product source)

## 0.1.38

### Patch Changes

- [#4813](https://github.com/finos/legend-studio/pull/4813) [`b0b19b1`](https://github.com/finos/legend-studio/commit/b0b19b15051bae5025ae88ddaa82adb7b8670944) ([@bojja-gs](https://github.com/bojja-gs)) - New backend response handling for terminal and addons with recommendations and small bug fixes

## 0.1.37

## 0.1.36

## 0.1.35

## 0.1.34

## 0.1.33

## 0.1.32

## 0.1.31

## 0.1.30

### Patch Changes

- [#4706](https://github.com/finos/legend-studio/pull/4706) [`fc24976`](https://github.com/finos/legend-studio/commit/fc24976c3d93cd8bc95febe5ebb1ab6219d6181c) ([@bojja-gs](https://github.com/bojja-gs)) - added cart and order stores for terminals and addons

## 0.1.29

## 0.1.28

## 0.1.27

### Patch Changes

- [#4661](https://github.com/finos/legend-studio/pull/4661) [`96658e2`](https://github.com/finos/legend-studio/commit/96658e2c29949243eb4ef1bd9ec113c84ce128b5) ([@bojja-gs](https://github.com/bojja-gs)) - Updated Models for subscriptions cancellations and your orders

## 0.1.26

## 0.1.25

## 0.1.24

### Patch Changes

- [#4598](https://github.com/finos/legend-studio/pull/4598) [`a4080ff`](https://github.com/finos/legend-studio/commit/a4080ffd3fd7d1488c910efa0084477cb80502c4) ([@travisstebbins](https://github.com/travisstebbins)) - Integrate Marketplace Search API

## 0.1.23

## 0.1.22

## 0.1.21

## 0.1.20

## 0.1.19

## 0.1.18

### Patch Changes

- [#4571](https://github.com/finos/legend-studio/pull/4571) [`7ab2dde`](https://github.com/finos/legend-studio/commit/7ab2dde288b8ca18494e5c819354518e0554ca2c) ([@jackp5150](https://github.com/jackp5150)) - Added terminal request flow to UI

## 0.1.17

## 0.1.16

### Patch Changes

- [#4561](https://github.com/finos/legend-studio/pull/4561) [`90aca84`](https://github.com/finos/legend-studio/commit/90aca84797103981c507716b2086b28fc155d3e2) ([@bojja-gs](https://github.com/bojja-gs)) - updated the cart models with marketplace server client

## 0.1.15

### Patch Changes

- [#4541](https://github.com/finos/legend-studio/pull/4541) [`0999186`](https://github.com/finos/legend-studio/commit/099918695166c66d23396276079737cd359675fa) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Cart models and server client updates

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

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#4378](https://github.com/finos/legend-studio/pull/4378) [`e730da2`](https://github.com/finos/legend-studio/commit/e730da2909e9bdc9129322f16515ec4413d0fa1a) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: initial support for lakehouse consumer

## 0.0.38

### Patch Changes

- [#4368](https://github.com/finos/legend-studio/pull/4368) [`1a6bc57`](https://github.com/finos/legend-studio/commit/1a6bc578a6cbf84f60b7260f57ae1a3604807e3e) ([@travisstebbins](https://github.com/travisstebbins)) - Add withMembers param to getDataContract

## 0.0.37

### Patch Changes

- [#4355](https://github.com/finos/legend-studio/pull/4355) [`dcd854e`](https://github.com/finos/legend-studio/commit/dcd854eacf1cede503623b3ff53e506afb22fb59) ([@travisstebbins](https://github.com/travisstebbins)) - Add LakehouseDataProduct tests

## 0.0.36

## 0.0.35

## 0.0.34

## 0.0.33

### Patch Changes

- [#4332](https://github.com/finos/legend-studio/pull/4332) [`24e7f03`](https://github.com/finos/legend-studio/commit/24e7f03e4536c28b8293ef71e43808d96179fe1d) ([@travisstebbins](https://github.com/travisstebbins)) - Use new lite data contracts API

## 0.0.32

## 0.0.31

## 0.0.30

### Patch Changes

- [#4275](https://github.com/finos/legend-studio/pull/4275) [`b7d27c0`](https://github.com/finos/legend-studio/commit/b7d27c0f2bdf022953ce9d9c9f514a4734c7eada) ([@travisstebbins](https://github.com/travisstebbins)) - Fetch Lakehouse DataProducts from new endpoint

## 0.0.29

## 0.0.28

## 0.0.27

### Patch Changes

- [#4288](https://github.com/finos/legend-studio/pull/4288) [`5d02840`](https://github.com/finos/legend-studio/commit/5d02840b3862f4bd3983cd259605c10c87a8b2d4) ([@travisstebbins](https://github.com/travisstebbins)) - Fix user access endpoint and DataProduct name comparison for contracts

## 0.0.26

## 0.0.25

## 0.0.24

### Patch Changes

- [#4258](https://github.com/finos/legend-studio/pull/4258) [`633cb47`](https://github.com/finos/legend-studio/commit/633cb47bcc6f7d879b87d3855e7be7f3dd8b6f5a) ([@travisstebbins](https://github.com/travisstebbins)) - Add new V1_EnrichedUserApprovalStatus enum for getContractUserStatus endpoint

## 0.0.23

### Patch Changes

- [#4255](https://github.com/finos/legend-studio/pull/4255) [`f6c4a71`](https://github.com/finos/legend-studio/commit/f6c4a71a55ed60904efbda7a1e0eef50537604f3) ([@travisstebbins](https://github.com/travisstebbins)) - Fix showing rejected contracts and multi-target user contracts

## 0.0.22

## 0.0.21

## 0.0.20

## 0.0.19

### Patch Changes

- [#4222](https://github.com/finos/legend-studio/pull/4222) [`a05bd6e`](https://github.com/finos/legend-studio/commit/a05bd6e32590a254bb6d6a196a8433bd9e0e2800) ([@bojja-gs](https://github.com/bojja-gs)) - Added new API to fetch data products on the home page, enabling dynamic population of data products for improved user experience.

## 0.0.18

## 0.0.17

## 0.0.16

### Patch Changes

- [#4207](https://github.com/finos/legend-studio/pull/4207) [`439db8b`](https://github.com/finos/legend-studio/commit/439db8bb99e63c6c83f8a2738c776cfb1255ad6e) ([@travisstebbins](https://github.com/travisstebbins)) - Use new Lakehouse contract creation endpoint

## 0.0.15

## 0.0.14

### Patch Changes

- [#4199](https://github.com/finos/legend-studio/pull/4199) [`485cad3`](https://github.com/finos/legend-studio/commit/485cad3c674ce7ce625a10bc0617c87f82e34743) ([@travisstebbins](https://github.com/travisstebbins)) - Move All Contracts and Subscriptions pages to new Lakehouse admin page

## 0.0.13

## 0.0.12

## 0.0.11

## 0.0.10

## 0.0.9

## 0.0.8

### Patch Changes

- [#4118](https://github.com/finos/legend-studio/pull/4118) [`eb16c88`](https://github.com/finos/legend-studio/commit/eb16c885808b782ffb397fc7c95a15e6cf1499b2) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse improve subscriptions flow

## 0.0.7

### Patch Changes

- [#4130](https://github.com/finos/legend-studio/pull/4130) [`71bcb9c`](https://github.com/finos/legend-studio/commit/71bcb9cafbcdfe8cc19c5647c66bce7369d393c0) ([@travisstebbins](https://github.com/travisstebbins)) - Lakehouse Home UI/UX Improvements + Sandbox DataProduct viewer

## 0.0.6

## 0.0.5

## 0.0.4

### Patch Changes

- [#4068](https://github.com/finos/legend-studio/pull/4068) [`519701f`](https://github.com/finos/legend-studio/commit/519701f97e7eb1d241553f4de86a4884a68d30c8) ([@kelly-thai](https://github.com/kelly-thai)) - Add Subscription class and new API call for fetching user subscriptions

## 0.0.3

### Patch Changes

- [#4029](https://github.com/finos/legend-studio/pull/4029) [`1be1d4d`](https://github.com/finos/legend-studio/commit/1be1d4db04caa8bc1ae6576c83c229e97b65ec35) ([@kelly-thai](https://github.com/kelly-thai)) - Added vendor API calls for Marketplace

## 0.0.2

### Patch Changes

- [#4010](https://github.com/finos/legend-studio/pull/4010) [`f0111cf`](https://github.com/finos/legend-studio/commit/f0111cf28045129a7bc27e06d3c0b285b0d8ffb0) ([@travisstebbins](https://github.com/travisstebbins)) - Marketplace Search Results page

- [#4006](https://github.com/finos/legend-studio/pull/4006) [`aa70eff`](https://github.com/finos/legend-studio/commit/aa70eff09347e043ca3af66767e4ad94d6f09a90) ([@travisstebbins](https://github.com/travisstebbins)) - Create Legend Marketplace home page
