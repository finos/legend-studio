---
'@finos/legend-graph': patch
'@finos/legend-application-studio': patch
---

Local mode: the function activators' list (`functionActivator/list`), which the editor asks when it opens a project, can go to a local engine, the first call outside `pure/v1/` that can. A call outside `pure/v1/` goes local only if Studio lists it (`LOCAL_ENGINE_ROUTES_OUTSIDE_PURE_V1`), and the deployment and the engine list it too; it is named by its path below the engine's base URL. The current user stays on the engine server, as Studio uses it as the user's id there.
