---
'@finos/legend-extension-dsl-data-product': patch
---

The data product viewer now fetches only the user's contracts on the data product being viewed, fetches those contracts in a single call without their members, and fetches approved workforce users for all access point groups in a single call. Refreshing a data access request viewer now reloads it once instead of up to three times.
