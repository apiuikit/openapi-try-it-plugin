// @vitest-environment node
import { expect, it } from "vitest";

// apiuikit loads this package while rendering, including on the server
// (Docusaurus, Next.js), so nothing in it may touch `document` on import.
it("can be imported without a DOM", async () => {
  expect(typeof document).toBe("undefined");
  const plugin = await import("../index");
  expect(plugin.TryItHeaderButton).toBeTypeOf("function");
});
