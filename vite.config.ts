import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: [
      // `--mode fixtures` swaps the real level list for test levels.
      // Normal builds never import the fixtures, so they cannot ship.
      ...(mode === "fixtures"
        ? [
            {
              find: "@/levels/registry",
              replacement: fromRoot("./src/test/fixtures/levels/registry.ts"),
            },
          ]
        : []),
      { find: /^@\//, replacement: fromRoot("./src/") },
    ],
  },
  build: {
    outDir: mode === "fixtures" ? "dist-fixtures" : "dist",
    // Keep light-dark() as written instead of expanding it for older browsers.
    cssTarget: ["chrome123", "firefox120", "safari17.5"],
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    restoreMocks: true,
    // Some tests play a whole level, which takes long on a busy machine.
    testTimeout: 20_000,
    // Contrast tests read the real token files.
    css: true,
  },
}));
