---
'@finos/legend-application-marketplace': patch
---

The entitlements dashboard now reads contract details from the pending tasks response, looks up data product environments and pending data request details in a single call each, approves or denies contract tasks with one call per batch, and refreshes a contract from a single call for its user statuses. The contract task and data access request pages no longer reload the request a second time when it is refreshed.
