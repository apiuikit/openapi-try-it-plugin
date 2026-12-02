import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [react(), dts({ rollupTypes: false })],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "OpenApiTryItPlugin",
      // Must be `.cjs`: the package is "type": "module", so Node parses any
      // `.js` file, including `.cjs.js`, as ESM and require() fails.
      fileName: (format) => `openapi-try-it-plugin.${format === "es" ? "es.js" : "cjs"}`,
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      // Never bundle apiuikit or React — apiuikit/plugin's useDocumentContext
      // must resolve to the same context instance the host app's own
      // `apiuikit` import provides. See apiuikit-website's plugins.md
      // "Publishing" section for why this matters.
      // react-json-view is a runtime dependency, so consumers install their
      // own copy. Bundling it as well would pin them to whichever version was
      // installed here at build time.
      external: [
        "apiuikit",
        "apiuikit/plugin",
        "react",
        "react-dom",
        "react/jsx-runtime",
        "@microlink/react-json-view",
      ],
    },
  },
});
