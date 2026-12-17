---
'@finos/legend-cube': patch
---

Add the platform's `asOf()` and `asReproducible()`, which a data product's access points call, and `forWatermarkId()` and `forVectorJSON()`, which queries call, to Cube's list of relation functions: each keeps its input's columns and types.
