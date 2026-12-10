---
'@finos/legend-application-marketplace': patch
---

Add a search overview page that shows Data Products and Data Spaces side by side for the default home page search. Also fix the loading indicator of a list-view search result covering the page, where a click anywhere opened that result, and log and report a failed Data Spaces or Data Products search to telemetry, with the page it was made from. Rename the Lakehouse Access tab to Data Products, at `/dataProducts/results`; the old `/lakehouseAccess/results` URL redirects there, keeping its query and filters. Spell Data Spaces with a space throughout, as Data Products is.
