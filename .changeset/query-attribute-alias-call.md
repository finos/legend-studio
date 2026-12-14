---
'@finos/legend-graph': patch
'@finos/legend-application-query': patch
---

Notify the exec server when a query is created or updated, so it can ingest the query's attribute alias (`ingestQueryAttributeAlias` on the graph manager and engine client). The query is sent as the request body, and the exec server reads its project coordinates (`groupId`, `artifactId`, `originalVersionId`) from it. The outcome is reported as `query-editor.query-attribute-alias-enrichment.launch` / `.success` / `.failure` telemetry, with the query identity and, on failure, the error fields.
