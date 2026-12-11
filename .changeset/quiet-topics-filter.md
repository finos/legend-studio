---
'@finos/legend-application-marketplace': patch
'@finos/legend-extension-dsl-data-space': patch
---

Marketplace: add a Topics filter to the Data Spaces search results page. Topics are typed in and applied with Enter (comma-separated values accepted), shown as removable chips, and sent to search as a `topics` filter; results match any of the selected topics. Topics carry over when searching for something new, while the other filters still reset; "Clear all" removes them, and the taxonomy counts refresh when they change. The selected topics are kept in the page URL as a comma-separated `topics` param, so a filtered search can be linked to (see `generateLakehouseSearchResultsRoute`).

DataSpace viewer: show a DataSpace's topics right under its status badges (Verified, In Development, External), above the description. On Marketplace each topic is a link that opens the Data Spaces search for it in a new tab; hosts without a search, such as Studio, show them as plain text.
