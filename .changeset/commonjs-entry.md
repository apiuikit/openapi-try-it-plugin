---
"@apiuikit/openapi-try-it-plugin": patch
---

Fix `require("@apiuikit/openapi-try-it-plugin")` failing in Node with `exports is not defined`. The CommonJS build is now `dist/openapi-try-it-plugin.cjs` instead of `dist/openapi-try-it-plugin.cjs.js`, which Node parsed as an ES module. `require()` also needs an `apiuikit` release with the same fix.
