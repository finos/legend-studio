---
'@finos/legend-extension-dsl-data-product': patch
'@finos/legend-application-marketplace': patch
---

Create New Subscription in the marketplace data product viewer can now create a Databricks subscription, to a Databricks account and workspace, suggested from the existing Databricks subscriptions. It offers only the target types the access point group is deployed to, and says so when it can create none. A typed Snowflake account is now sent without pressing Enter, and is always the one the field shows. The subscriptions grids name each target type, and show what each subscription delivers to in one Target column (a Snowflake account with its region and network, or a Databricks account and workspace), whose tooltip names each part, in place of the Snowflake Account ID, Region and Network columns. The auto-created subscription of a data access request names its Databricks workspace.
