---
'@finos/legend-extension-dsl-data-product': patch
---

The Data Product Viewer now resolves an access point's compute platforms from its access point group's `targets` when the group declares any, as Lakehouse deploys them, instead of only from the access point's own `targetEnvironment`. A group targeting only Databricks (or another platform the viewer cannot query) now gets the not-supported message in its DataCube, SQL Playground, Legend Query and Power BI tabs, and each of its platforms shows as a chip; a group that targets Snowflake among others keeps those tabs, with the JDBC connection string on Snowflake.
