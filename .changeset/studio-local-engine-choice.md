---
'@finos/legend-application-studio': patch
---

Local mode: where plugins provide several local engines, the Dev Tool panel chooses among them for this browser (`engine.local.engine` stays the default). A local engine can skip the WebAssembly GC check (`requiresWebAssemblyGC: false`) and show its own fields in the Dev Tool panel (`renderDevToolSettings`), e.g. for a credential; their `retry()` returns the session to local mode.
