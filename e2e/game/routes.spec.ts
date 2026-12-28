import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { expectHealthyPage, trackErrors } from "../helpers";

const routes = [
  { path: "/", heading: "Design System Game", title: "Design System Game" },
  { path: "/levels", heading: "Levels", title: "Levels | Design System Game" },
  {
    path: "/settings",
    heading: "Settings",
    title: "Settings | Design System Game",
  },
  {
    path: "/nope",
    heading: "Page not found",
    title: "Page not found | Design System Game",
  },
  {
    path: "/level/99",
    heading: "Page not found",
    title: "Page not found | Design System Game",
  },
];

for (const { path, heading, title } of routes) {
  for (const width of [360, 1280]) {
    for (const colorScheme of ["light", "dark"] as const) {
      test(`${path} at ${width}px in ${colorScheme}`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.emulateMedia({ colorScheme });
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        await expect(
          page.getByRole("heading", { level: 1, name: heading }),
        ).toBeVisible();
        await expect(page).toHaveTitle(title);
        await expectHealthyPage(page);
        expect(errors).toEqual([]);
      });
    }
  }
}

test("theme and motion choices apply at once and survive a refresh", async ({
  page,
}) => {
  await page.goto("/settings");
  await page.getByRole("radio", { name: "Dark" }).click();
  await page.getByRole("radio", { name: "Reduce motion" }).click();
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(html).toHaveAttribute("data-reduced-motion", "on");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(6, 34, 46)",
  );
});

test("navigation moves focus to the new page heading", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Settings" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Settings" }),
  ).toBeFocused();
});

test("no requests leave the site", async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    if (
      !request.url().startsWith(baseURL ?? "") &&
      !request.url().startsWith("data:")
    ) {
      external.push(request.url());
    }
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(external).toEqual([]);
});

test("the test levels are not in the build", () => {
  const assets = readdirSync("dist/assets").filter((file) =>
    file.endsWith(".js"),
  );
  const code = assets
    .map((file) => readFileSync(`dist/assets/${file}`, "utf8"))
    .join("");
  expect(assets.length).toBeGreaterThan(0);
  expect(code).not.toContain("Test level one");
});

test("the saved theme applies before the game script runs", async ({
  page,
}) => {
  await page.goto("/settings");
  await page.getByRole("radio", { name: "Dark" }).click();
  await page.route("**/assets/*.js", (route) => route.abort());
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
