---
'@finos/legend-application-data-cube-deployment': minor
'@finos/legend-application-marketplace-deployment': minor
'@finos/legend-application-query-deployment': minor
'@finos/legend-application-studio-deployment': minor
---

Run on `finos/legend-shared-server:1.0.7` (Java 17, Dropwizard 5, Jetty 12, pac4j 6). The session cookie and the SSO cookie default to `SameSite=Lax` (`SESSION_COOKIE_SAME_SITE`, `SESSION_TOKEN_SAME_SITE`), so signing in through an identity provider on another site, such as GitLab, keeps its login state. The Mongo session collection and the SSO cookie name can be overridden (`MONGO_SESSION_COLLECTION`, `SESSION_TOKEN_NAME`) to keep these apps apart from services still on pac4j 4. Studio serves `/popup-callback.html` itself instead of routing it to the app.
