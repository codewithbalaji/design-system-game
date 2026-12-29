import { defineConfig } from "@playwright/test";

const FIXTURES = "http://localhost:4310";
const GAME = "http://localhost:4311";
const phone = { width: 360, height: 740 };
const desktop = { width: 1280, height: 800 };

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { trace: "retain-on-failure" },
  projects: [
    // The shell and engine with test levels.
    ...(["light", "dark"] as const).flatMap((colorScheme) =>
      Object.entries({ phone, desktop }).map(([name, viewport]) => ({
        name: `fixtures-${name}-${colorScheme}`,
        testMatch: "fixtures/**/*.spec.ts",
        use: { baseURL: FIXTURES, viewport, colorScheme },
      })),
    ),
    // The build that players get.
    {
      name: "game",
      testMatch: "game/**/*.spec.ts",
      use: { baseURL: GAME, viewport: phone },
    },
    // Every state of every level. Two combinations cover both widths and both themes.
    {
      name: "levels-phone-light",
      testMatch: "health/**/*.spec.ts",
      use: { baseURL: GAME, viewport: phone, colorScheme: "light" },
    },
    {
      name: "levels-desktop-dark",
      testMatch: "health/**/*.spec.ts",
      use: { baseURL: GAME, viewport: desktop, colorScheme: "dark" },
    },
  ],
  webServer: [
    {
      command:
        "pnpm exec vite build --mode fixtures && pnpm exec vite preview --mode fixtures --port 4310 --strictPort",
      url: FIXTURES,
      reuseExistingServer: false,
    },
    {
      command:
        "pnpm exec vite build && pnpm exec vite preview --port 4311 --strictPort",
      url: GAME,
      reuseExistingServer: false,
    },
  ],
});
