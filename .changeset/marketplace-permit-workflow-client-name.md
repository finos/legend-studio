---
'@finos/legend-server-lakehouse': patch
'@finos/legend-application-marketplace': patch
---

Send a configurable `client_name` (`lakehouse.permitWorkflowClientName`) on permit workflow service requests so the query-server proxy validates the Bearer token instead of falling back to a session-cookie client.
