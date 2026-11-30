---
'@finos/legend-application-studio': patch
---

Local mode in the project viewer and the showcase viewer: their engine client is given the local engine router, as the workspace editor's is, so the calls the deployment lists in `engine.local` go to the local engine there too.
