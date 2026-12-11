# @finos/legend-server-lakehouse

## 0.4.15

### Patch Changes

- [#6032](https://github.com/finos/legend-studio/pull/6032) [`dd643f3`](https://github.com/finos/legend-studio/commit/dd643f3e06cfce411fe4b621f7e60d3c38e7136f) ([@ad-gs](https://github.com/ad-gs)) - Added Manage Computes to the access point group menu in the marketplace data product viewer, to link your computes to the access point group. It shows the environment of each compute.

## 0.4.14

### Patch Changes

- [#6014](https://github.com/finos/legend-studio/pull/6014) [`6620117`](https://github.com/finos/legend-studio/commit/6620117cff5b709c885de77958f33bf9c91368fb) ([@TharunRajeev](https://github.com/TharunRajeev)) - Send a configurable `client_name` (`lakehouse.permitWorkflowClientName`) on permit workflow service requests so the query-server proxy validates the Bearer token instead of falling back to a session-cookie client.

## 0.4.13

### Patch Changes

- [#5988](https://github.com/finos/legend-studio/pull/5988) [`5d1a7d4`](https://github.com/finos/legend-studio/commit/5d1a7d4abb4426955673fab5ebdfe7c662471ebc) ([@yash0024](https://github.com/yash0024)) - Add client methods for the new bulk and data-product-scoped lakehouse entitlements endpoints: bulk task approval and denial, data requests with workflows by ids, data products by id and deployment id, a contract's user statuses, the user's contracts on a data product, data contracts by ids, and approved workforce users of a data product.

## 0.4.12

## 0.4.11

## 0.4.10

## 0.4.9

## 0.4.8

### Patch Changes

- [#5928](https://github.com/finos/legend-studio/pull/5928) [`61b2e69`](https://github.com/finos/legend-studio/commit/61b2e6919f5688fb984cf3378f33264cdd7cd461) ([@TharunRajeev](https://github.com/TharunRajeev)) - Send the approval and rejection text for permit entitlement tasks as `comment` (optional for approve, mandatory for reject) instead of `justification`; cancellation continues to send `justification`.

## 0.4.7

## 0.4.6

## 0.4.5

## 0.4.4

### Patch Changes

- [#5795](https://github.com/finos/legend-studio/pull/5795) [`36d899c`](https://github.com/finos/legend-studio/commit/36d899c76b72f2f3302d41e868826555af9cb726) ([@yash0024](https://github.com/yash0024)) - Read-only data contract, task and data product lookups now go to the lakehouse contract read server (`datacontractsReader` / `dataproductsReader`) instead of the contract server.

## 0.4.3

## 0.4.2

## 0.4.1

## 0.4.0

### Minor Changes

- [#5680](https://github.com/finos/legend-studio/pull/5680) [`f659470`](https://github.com/finos/legend-studio/commit/f6594709fdfef186855ee0991d7374828ed2ae15) ([@TharunRajeev](https://github.com/TharunRajeev)) - Support subscriptions for approved data requests: list them in the Data Product Subscriptions viewer and allow creating them manually from the approved data requests alongside approved contracts.

### Patch Changes

- [#5671](https://github.com/finos/legend-studio/pull/5671) [`ab198ca`](https://github.com/finos/legend-studio/commit/ab198cab7f09587165430bbe0d4e505637a7173e) ([@TharunRajeev](https://github.com/TharunRajeev)) - Replace GET /datacontracts/{id}/approvedUsers (one call per contract)
  with POST /datacontracts/approvedUsers, sending all contract ids in
  the request body in a single call.

## 0.3.90

## 0.3.89

## 0.3.88

### Patch Changes

- [#5612](https://github.com/finos/legend-studio/pull/5612) [`2477706`](https://github.com/finos/legend-studio/commit/247770683d4fcf3a48c9568f8589f0339a4517c7) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add RMS Data requests approved users to Approved users list on Data product viewer page on Marketplace.

## 0.3.87

## 0.3.86

## 0.3.85

## 0.3.84

## 0.3.83

## 0.3.82

### Patch Changes

- [#5514](https://github.com/finos/legend-studio/pull/5514) [`de43280`](https://github.com/finos/legend-studio/commit/de432802e5e6076116ea9764af031bd4035299c4) ([@TharunRajeev](https://github.com/TharunRajeev)) - Server client configs now extend `ServerClientConfig`, dropping bespoke `getAuthenticationToken`/`baseHeaders` fields that duplicated the base type. `DepotServerClientConfig`, `MarketplaceServerClientConfig`, `RegistryServerClientConfig`, and `PermitWorkflowServerClientConfig` spread `...config` into `super()`; `TerminalAccessServerClient`'s constructor is removed entirely (inherits `AbstractServerClient`'s). `SDLCServerClientConfig` extends `ServerClientConfig` too, but its constructor keeps forwarding fields explicitly (`baseUrl`, `baseHeaders`, `autoReAuthenticate`, `getAuthenticationToken`) rather than spreading, to keep the diff minimal on a client with its own custom 401 re-auth handling. `LakehouseIngestServerClient` and `LakehousePlatformServerClient` similarly drop their now-redundant `getAuthenticationToken` constructor parameter, relying on the shared default provider (see the `@finos/legend-application` changeset). Also fixes several Lakehouse/Permit clients sending a literal `Authorization: Bearer undefined` header.

## 0.3.81

## 0.3.80

### Patch Changes

- [#5490](https://github.com/finos/legend-studio/pull/5490) [`5703b61`](https://github.com/finos/legend-studio/commit/5703b617c31d41bcd42ea75337c9fd68b413ac26) ([@TharunRajeev](https://github.com/TharunRajeev)) - Made business justification optional when approving entitlement contract requests, while keeping it required when denying them.

## 0.3.79

## 0.3.78

## 0.3.77

## 0.3.76

## 0.3.75

## 0.3.74

## 0.3.73

### Patch Changes

- [#5397](https://github.com/finos/legend-studio/pull/5397) [`fd37444`](https://github.com/finos/legend-studio/commit/fd37444b0ef470dcf738dc31b5bf4ea1c3f65ae6) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Replace per-ingest-environment fan-out for Snowflake account options with a single `GET /subscriptions/targets` call. Adds `V1_DataSubscriptionTargetsResponse` (with `V1_dataSubscriptionTargetsResponseModelSchema` and `V1_deserializeDataSubscriptionTargetsResponse`), exposes `LakehouseContractServerClient.getSubscriptionTargets`, and wires a new `subscriptionTargets` observable on `DataProductDataAccessState` that is lazily populated (once per store instance) when the Create Subscription dialog is opened. Removes the `lakehouseIngestEnvironmentDetails` state and `fetchLakehouseIngestEnvironmentDetails` fan-out from `DataProductDataAccessState`, and drops the URN-based "Suggested Accounts" grouping in the subscription creator in favor of a flat list sourced from the targets API. Also renames the internal helper `V1_deseralizeDataSubscriptionTarget` to `V1_deserializeDataSubscriptionTarget` (now exported).

## 0.3.72

## 0.3.71

## 0.3.70

### Patch Changes

- [#5350](https://github.com/finos/legend-studio/pull/5350) [`3f0d50a`](https://github.com/finos/legend-studio/commit/3f0d50aae254a0026ca93ea9b168c4b90f9e72ef) ([@TharunRajeev](https://github.com/TharunRajeev)) - Added `getApprovedWorkforceUsersForAPG` to `LakehouseContractServerClient` to fetch the approved workforce users for an access point group.

## 0.3.69

## 0.3.68

## 0.3.67

## 0.3.66

## 0.3.65

## 0.3.64

### Patch Changes

- [#5308](https://github.com/finos/legend-studio/pull/5308) [`7680cc3`](https://github.com/finos/legend-studio/commit/7680cc3c3e40ad37442ab3673b5e5754f4bbdfab) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Fix owners apis in lakehouse.
  Add EntityWithOrigin to legend-storage.

## 0.3.63

### Patch Changes

- [#5293](https://github.com/finos/legend-studio/pull/5293) [`1a9b8d4`](https://github.com/finos/legend-studio/commit/1a9b8d45cbe07b09757cda297bc5c65e77917a0a) ([@TharunRajeev](https://github.com/TharunRajeev)) - Org membership check after RMS data access request creation for Request button state update.

- [#5303](https://github.com/finos/legend-studio/pull/5303) [`ffae4ed`](https://github.com/finos/legend-studio/commit/ffae4ed432fde501ffbfac818cdda80ed5a23b11) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add model types, serialization schemas, and deserializers for pending data request task entries and responses.

## 0.3.62

## 0.3.61

## 0.3.60

## 0.3.59

## 0.3.58

## 0.3.57

### Patch Changes

- [#5227](https://github.com/finos/legend-studio/pull/5227) [`eefc7dd`](https://github.com/finos/legend-studio/commit/eefc7dd4a99a7a54b79a79c0977b9eaa7e93bcfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add permit data access request support with live task overlay, marketplace and eTask timeline links, standalone permit page, and escalation handling.
  Added Permit Workflow client.

## 0.3.56

## 0.3.55

### Patch Changes

- [#5205](https://github.com/finos/legend-studio/pull/5205) [`d485724`](https://github.com/finos/legend-studio/commit/d485724f64627e9288aa03f08b7fb0f773964cfe) ([@TharunRajeev](https://github.com/TharunRajeev)) - Add permit data access request support with live task overlay, marketplace and eTask timeline links, standalone permit page, and escalation handling.
  Added Permit Workflow client.

## 0.3.54

### Patch Changes

- [#5196](https://github.com/finos/legend-studio/pull/5196) [`6a1171a`](https://github.com/finos/legend-studio/commit/6a1171a15ffadb4d01073ad2de713fd522069bee) ([@jackp5150](https://github.com/jackp5150)) - Adding api endpoint function to server client to call contract sync api

## 0.3.53

## 0.3.52

## 0.3.51

## 0.3.50

## 0.3.49

## 0.3.48

## 0.3.47

## 0.3.46

## 0.3.45

## 0.3.44

### Patch Changes

- [#5027](https://github.com/finos/legend-studio/pull/5027) [`ce3c032`](https://github.com/finos/legend-studio/commit/ce3c0323e8456345bf58fe8e4609d8275823ce38) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: changing lakehouse producer flow

## 0.3.43

### Patch Changes

- [#5028](https://github.com/finos/legend-studio/pull/5028) [`722c878`](https://github.com/finos/legend-studio/commit/722c878af088fee55048a1f391e26f2181defc43) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add paginated data product fetching via `getDataProductsLitePaginated` and `getAllLiteDataProducts` to `LakehouseContractServerClient`, replacing the removed `getDataProductsLite` endpoint. Update marketplace and data-cube consumers to use the new paginated API.

## 0.3.42

### Patch Changes

- [#5020](https://github.com/finos/legend-studio/pull/5020) [`cf60dde`](https://github.com/finos/legend-studio/commit/cf60ddeb041baf8b79050d37729d104771316cd9) ([@travisstebbins](https://github.com/travisstebbins)) - Fix paginated subscriptions API

- [#5004](https://github.com/finos/legend-studio/pull/5004) [`784a284`](https://github.com/finos/legend-studio/commit/784a28460fc29b213105c849693c4d5d1674aa73) ([@travisstebbins](https://github.com/travisstebbins)) - Add data access request endpoints and models

## 0.3.41

## 0.3.40

### Patch Changes

- [#4976](https://github.com/finos/legend-studio/pull/4976) [`00062e2`](https://github.com/finos/legend-studio/commit/00062e2f060d73412435bf6c4a9291b910bb536b) ([@travisstebbins](https://github.com/travisstebbins)) - Remove use of deprecated lakehouse contract/data product APIs

- [#4981](https://github.com/finos/legend-studio/pull/4981) [`5c9f346`](https://github.com/finos/legend-studio/commit/5c9f3464072cc4a6f83936006331dbd3b7e301ed) ([@travisstebbins](https://github.com/travisstebbins)) - Add data access request endpoints and models

## 0.3.39

## 0.3.38

## 0.3.37

## 0.3.36

## 0.3.35

## 0.3.34

### Patch Changes

- [#4868](https://github.com/finos/legend-studio/pull/4868) [`f4d6050`](https://github.com/finos/legend-studio/commit/f4d6050830222ac60eef3191c00fa22dc96ea02a) ([@travisstebbins](https://github.com/travisstebbins)) - Show entitlements sync status in DataProductDataAccess

## 0.3.33

## 0.3.32

## 0.3.31

### Patch Changes

- [#4856](https://github.com/finos/legend-studio/pull/4856) [`1f9a666`](https://github.com/finos/legend-studio/commit/1f9a666208a439073a9201fc220f633efd804d87) ([@travisstebbins](https://github.com/travisstebbins)) - Show Lakehouse env and owners on DataProduct search result cards and DataProduct viewer

## 0.3.30

## 0.3.29

## 0.3.28

### Patch Changes

- [#4816](https://github.com/finos/legend-studio/pull/4816) [`e659bac`](https://github.com/finos/legend-studio/commit/e659bac19667c7b0067ce7eb27428f7f9718c009) ([@travisstebbins](https://github.com/travisstebbins)) - Update LakehouseIngestServerClient to support extension and abort controllers

## 0.3.27

## 0.3.26

### Patch Changes

- [#4784](https://github.com/finos/legend-studio/pull/4784) [`11521ea`](https://github.com/finos/legend-studio/commit/11521eae2d4eb60634dca69f9d039c8690e2a88d) ([@jackp5150](https://github.com/jackp5150)) - Add API call to optimized contract retrieval endpoint

## 0.3.25

### Patch Changes

- [#4750](https://github.com/finos/legend-studio/pull/4750) [`d4177ed`](https://github.com/finos/legend-studio/commit/d4177ede7df4b062cc5ddcc6a1ef60db2bd24b23) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: adding helper functions for consumer flow backward compatibility

- [#4781](https://github.com/finos/legend-studio/pull/4781) [`60406ba`](https://github.com/finos/legend-studio/commit/60406ba88e4328422c0d28e7ec15b67ef0158630) ([@travisstebbins](https://github.com/travisstebbins)) - Use new user contracts apis for Lakehouse Entitlements and improve Entitlements UX

## 0.3.24

## 0.3.23

### Patch Changes

- [#4741](https://github.com/finos/legend-studio/pull/4741) [`caf4bc6`](https://github.com/finos/legend-studio/commit/caf4bc65a86f9b98cfdadd6973a83124375e0753) ([@travisstebbins](https://github.com/travisstebbins)) - Add ability to invalidate Marketplace lakehouse contract

## 0.3.22

## 0.3.21

## 0.3.20

### Patch Changes

- [#4707](https://github.com/finos/legend-studio/pull/4707) [`84e50cb`](https://github.com/finos/legend-studio/commit/84e50cb42fcd513f915ea774de317c1a26e2c362) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Provide default level for `findProducerServer`.

## 0.3.19

## 0.3.18

## 0.3.17

### Patch Changes

- [#4637](https://github.com/finos/legend-studio/pull/4637) [`2f99ad0`](https://github.com/finos/legend-studio/commit/2f99ad0660f45e4467f73b899731d0e4f66ee1e7) ([@travisstebbins](https://github.com/travisstebbins)) - Fix return type of createContract function

## 0.3.16

## 0.3.15

## 0.3.14

## 0.3.13

### Patch Changes

- [#4608](https://github.com/finos/legend-studio/pull/4608) [`7fda83e`](https://github.com/finos/legend-studio/commit/7fda83e746d4b76681ee40fee4afec94b82f3425) ([@travisstebbins](https://github.com/travisstebbins)) - Fix Marketplace "My Closed Requests" view

## 0.3.12

### Patch Changes

- [#4602](https://github.com/finos/legend-studio/pull/4602) [`8c9e370`](https://github.com/finos/legend-studio/commit/8c9e3702d76fe82a0089b00a81ecac5a78c62c94) ([@travisstebbins](https://github.com/travisstebbins)) - Add contract escalation feature for Marketplace Lakehouse entitlements requests

## 0.3.11

## 0.3.10

### Patch Changes

- [#4590](https://github.com/finos/legend-studio/pull/4590) [`6520522`](https://github.com/finos/legend-studio/commit/652052207031fc696a0da4668672ef5bc9b7acaf) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Add `getUserEntitlementEnvs` for entitlements environment and leverage for open in data cube.

## 0.3.9

### Patch Changes

- [#4571](https://github.com/finos/legend-studio/pull/4571) [`7ab2dde`](https://github.com/finos/legend-studio/commit/7ab2dde288b8ca18494e5c819354518e0554ca2c) ([@jackp5150](https://github.com/jackp5150)) - Added serialization for terminals

## 0.3.8

## 0.3.7

### Patch Changes

- [#4551](https://github.com/finos/legend-studio/pull/4551) [`69bc7f2`](https://github.com/finos/legend-studio/commit/69bc7f270080b56414da6525aca51b61a2a83cbf) ([@travisstebbins](https://github.com/travisstebbins)) - Remove unused getDeployedIngestDefinitions function

## 0.3.6

## 0.3.5

## 0.3.4

### Patch Changes

- [#4515](https://github.com/finos/legend-studio/pull/4515) [`26d6a5d`](https://github.com/finos/legend-studio/commit/26d6a5d44d3d61efca85d107c34f6c2bdb97e6f1) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: retreive data products from lakehouse

## 0.3.3

## 0.3.2

## 0.3.1

## 0.3.0

### Minor Changes

- [#4424](https://github.com/finos/legend-studio/pull/4424) [`6bd1936`](https://github.com/finos/legend-studio/commit/6bd1936f17d07ff0c09e3e54f350713256b2ce71) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support iceberg querying flow for lakehouse producers
  Description:
  If a lakehouse ingested tabled is iceberg enabled, we allow querying the table via duckdb using iceberg extension
  Initially we fetch all the data for a particular dataset from a catalog and cache the data. Subsequent operations happen on top of the stored cache.

## 0.2.8

### Patch Changes

- [#4471](https://github.com/finos/legend-studio/pull/4471) [`acc1d25`](https://github.com/finos/legend-studio/commit/acc1d25daa0b3e76ca9ca09e46332faeaa863c43) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: fixing incompatible protocol for ingest from datacube

## 0.2.7

## 0.2.6

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

## 0.2.1

## 0.2.0

### Minor Changes

- [#4378](https://github.com/finos/legend-studio/pull/4378) [`e730da2`](https://github.com/finos/legend-studio/commit/e730da2909e9bdc9129322f16515ec4413d0fa1a) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: initial support for lakehouse consumer

## 0.1.6

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- [#4318](https://github.com/finos/legend-studio/pull/4318) [`7fb8eaf`](https://github.com/finos/legend-studio/commit/7fb8eafffc244226762c5e63ed0f4791712a565b) ([@gs-gunjan](https://github.com/gs-gunjan)) - datacube: support ingest definition data cube source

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

### Patch Changes

- [#4205](https://github.com/finos/legend-studio/pull/4205) [`ca74ba8`](https://github.com/finos/legend-studio/commit/ca74ba8c96a7cb4bf0b47cff520f68db09fd10ba) ([@travisstebbins](https://github.com/travisstebbins)) - Differentiate ingest environment classifications on Lakehouse home

## 0.0.2

### Patch Changes

- [#4196](https://github.com/finos/legend-studio/pull/4196) [`0e087a1`](https://github.com/finos/legend-studio/commit/0e087a1becf4288581554e4ac919327a9fc73fa4) ([@travisstebbins](https://github.com/travisstebbins)) - Improve Lakehouse data product viewer

- [#4193](https://github.com/finos/legend-studio/pull/4193) [`57d8cc9`](https://github.com/finos/legend-studio/commit/57d8cc9ac1d7a07334c90415350bd1d7a5ab7e6a) ([@MauricioUyaguari](https://github.com/MauricioUyaguari)) - Create workspace to hold all lakehouse calls
