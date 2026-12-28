import { readdirSync, readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { CHAPTERS } from "../../src/app/config";
import { appText } from "../../src/app/text";
import { shellText } from "../../src/game/components/shellText";
import {
  expectHealthyPage,
  seedSave,
  trackErrors,
  trackRequests,
  withStars,
} from "../helpers";
import { drivers, levelTitle } from "../levels";

const routes = [
  { path: "/", heading: "Design System Game", title: "Design System Game" },
  { path: "/levels", heading: "Levels", title: "Levels | Design System Game" },
  {
    path: "/handbook",
    heading: "Handbook",
    title: "Handbook | Design System Game",
  },
  {
    path: "/finish",
    heading: "You're not there yet",
    title: "You're not there yet | Design System Game",
  },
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

/** The one color that applies to the bar of a mobile browser. */
const expectBrowserColor = (page: Page, color: string) =>
  expect
    .poll(() =>
      page
        .locator('meta[name="theme-color"]')
        .evaluateAll((tags) =>
          tags
            .filter((tag) => matchMedia((tag as HTMLMetaElement).media).matches)
            .map((tag) => (tag as HTMLMetaElement).content),
        ),
    )
    .toEqual([color]);

test("theme and motion choices apply at once and survive a refresh", async ({
  page,
}) => {
  await page.goto("/settings");
  await expectBrowserColor(page, "#dff1f7");
  await page.getByRole("radio", { name: "Dark" }).click();
  await page.getByRole("radio", { name: "Reduce motion" }).click();
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(html).toHaveAttribute("data-reduced-motion", "on");
  await expectBrowserColor(page, "#06222e");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expectBrowserColor(page, "#06222e");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(6, 34, 46)",
  );
});

test("navigation moves focus to the new page heading, also when the page loads first", async ({
  page,
}) => {
  await page.goto("/");
  for (const name of ["Handbook", "Settings", "Levels"]) {
    await page
      .getByRole("navigation", { name: appText.nav.label })
      .getByRole("link", { name })
      .click();
    await expect(
      page.getByRole("heading", { level: 1, name, exact: true }),
    ).toBeFocused();
  }
});

test("Home and Settings don't load the Handbook or a level", async ({
  page,
}) => {
  const files: string[] = [];
  page.on("request", (request) => files.push(new URL(request.url()).pathname));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForLoadState("load");
  expect(files.filter((file) => /Settings|Handbook|scenes/.test(file))).toEqual(
    [],
  );
  await page.getByRole("link", { name: "Settings" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Settings" }),
  ).toBeVisible();
  expect(files.some((file) => file.includes("Settings"))).toBe(true);
  expect(files.filter((file) => /Handbook|scenes/.test(file))).toEqual([]);
});

test("the level map lists 5 chapters and 15 levels, with only the first one open", async ({
  page,
}) => {
  await page.goto("/levels");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(
    CHAPTERS.map(({ id, title }) => `${appText.levels.chapter(id)}: ${title}`),
  );
  const rows = page.getByRole("main").getByRole("listitem");
  await expect(rows).toHaveCount(15);
  for (const [index, driver] of drivers.entries())
    await expect(rows.nth(index)).toContainText(levelTitle(driver));
  await expect(rows.getByRole("link")).toHaveText([
    levelTitle(drivers[0] as (typeof drivers)[number]),
  ]);
  for (const name of Object.values(shellText.health.meters))
    await expect(
      page.getByRole("meter", { name, exact: true }),
    ).toHaveAttribute("aria-valuenow", "20");
});

for (const [width, colorScheme] of [
  [360, "light"],
  [1280, "dark"],
] as const) {
  test(`the finish, a full map and a played Handbook at ${width}px in ${colorScheme}`, async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width, height: 800 });
    await seedSave(page, {
      levels: withStars([1, 2, ...Array<number>(13).fill(3)]),
    });
    await page.goto("/finish");
    await expect(
      page.getByRole("heading", { level: 1, name: appText.finish.title }),
    ).toBeVisible();
    await expect(page.getByText(appText.levels.stars(42, 45))).toBeVisible();
    const replay = page.getByRole("region", {
      name: appText.finish.replay.title,
    });
    await expect(replay.getByRole("link")).toHaveText(
      drivers.slice(0, 2).map(levelTitle),
    );
    await expectHealthyPage(page);

    for (const name of ["Levels", "Handbook"]) {
      await page
        .getByRole("navigation", { name: appText.nav.label })
        .getByRole("link", { name })
        .click();
      await expect(
        page.getByRole("heading", { level: 1, name, exact: true }),
      ).toBeFocused();
      await expectHealthyPage(page);
    }
    expect(errors).toEqual([]);
  });
}

test("a page that fails to load keeps the navigation, and works after a reload", async ({
  page,
}) => {
  const chunk = "**/assets/Handbook-*.js";
  await page.route(chunk, (route) => route.abort());
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: appText.nav.label });
  await nav.getByRole("link", { name: "Handbook" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: appText.pageCrash.title }),
  ).toBeFocused();
  await expectHealthyPage(page);

  await nav.getByRole("link", { name: "Levels" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Levels" }),
  ).toBeFocused();
  await nav.getByRole("link", { name: "Handbook" }).click();
  await page.unroute(chunk);
  await page.getByRole("button", { name: appText.crash.action }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Handbook" }),
  ).toBeVisible();
});

test("no requests leave the site", async ({ page }) => {
  const external = trackRequests(page);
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
