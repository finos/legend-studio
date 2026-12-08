---
'@finos/legend-application': patch
---

Expire the `legend-access-token` cookie instead of writing an access token that has already expired. Before, such a token was written without `max-age`, so it stayed in the browser as a session cookie and every request carrying it was rejected with a 401 until the cookie was cleared.
