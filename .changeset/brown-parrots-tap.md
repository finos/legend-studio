---
'@finos/legend-graph': patch
'@finos/legend-data-cube': patch
'@finos/legend-application-data-cube': patch
'@finos/legend-extension-dsl-data-product': patch
---

Support parameterized Lakehouse access points in DataCube: the Lakehouse Consumer source builder now reads an access point's declared parameters, lets users supply values with the same value-spec editor used by Legend Query sources, and lets them change those values mid-session via a new "Edit Parameters" action. Opening a parameterized access point from outside DataCube (e.g. Marketplace's "Open in Datacube" button, which is no longer disabled for parameterized access points) now prompts for parameter values before the DataCube loads, instead of silently executing with meaningless default values. Marketplace's "Open in Legend Query" button remains disabled, as that app does not support parameterized access points yet. `V1_DataProductAccessor.parameters` is widened from `string[]` to `V1_ValueSpecification[]` to match the corresponding Lakehouse engine protocol change.
