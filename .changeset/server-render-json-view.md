---
"@apiuikit/openapi-try-it-plugin": patch
---

Fix `document is not defined` when the plugin is loaded during server rendering, for example in a Docusaurus build with `show.tryIt` on. The bundled copy of `@microlink/react-json-view` read `document` on import. The plugin now requires 1.31.40 or later, which doesn't, and no longer bundles it: it's installed as a regular dependency.
