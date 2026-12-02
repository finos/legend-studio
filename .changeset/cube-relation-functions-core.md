---
'@finos/legend-cube': patch
---

Add the relation function step, `RelationFunction`, and Cube's list of relation functions, `CUBE_RELATION_FUNCTIONS`, with the engine's `union`, `unionAll`, `intersect`, `intersectAll`, `except`, `exceptAll`, `asOfJoin` and `project`, and a data product's `latest()`, which keeps its input's columns: a call of a listed function is no longer taken for a source.
