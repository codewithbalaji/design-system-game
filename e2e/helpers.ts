import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const SAVE_KEY = "design-system-game";

/**
 * Checks the page with axe and for sideways scroll.
 * Plank previews are labelled illustrations that can be broken on purpose (SPEC section 11), so they are excluded.
 */
export async function expectHealthyPage(page: Page) {
  // Colors that are still fading would be measured halfway. Spinners never end.
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        ({ playState, effect }) =>
          playState !== "running" ||
          effect?.getComputedTiming().endTime === Infinity,
      ),
  );
  const { violations } = await new AxeBuilder({ page })
    .exclude("[data-simulation]")
    .analyze();
  expect(
    violations.map(
      ({ id, nodes }) => `${id}: ${nodes.map((n) => n.html).join(" | ")}`,
    ),
  ).toEqual([]);
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow, "sideways scroll in px").toBeLessThanOrEqual(0);
}

/** Collects console errors and page errors, to assert there are none at the end. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

/** Collects requests to other sites, to assert there are none at the end. */
export function trackRequests(page: Page) {
  const external: string[] = [];
  page.on("request", (request) => {
    const { protocol, hostname } = new URL(request.url());
    if (protocol.startsWith("http") && hostname !== "localhost")
      external.push(request.url());
  });
  return external;
}

export const readSave = (page: Page) =>
  page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null"),
    SAVE_KEY,
  );

/** Opens every level, as the setting does. Settings and stars can be added. */
export async function seedSave(
  page: Page,
  { levels = {}, settings = {} }: SeededSave = {},
) {
  const save = {
    version: 1,
    levels,
    current: null,
    settings: {
      theme: "system",
      reducedMotion: "system",
      hideTimer: false,
      unlockAll: true,
      ...settings,
    },
  };
  // Runs on every load, so it must not undo what the game saved since.
  await page.addInitScript(
    ([key, value]) => {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
    },
    [SAVE_KEY, JSON.stringify(save)] as const,
  );
}

interface SeededSave {
  levels?: Record<number, { stars: number; completedAt: string }>;
  settings?: Record<string, unknown>;
}

/** A save with this number of stars in each of the first levels. */
export const withStars = (stars: number[]) =>
  Object.fromEntries(
    stars.map((value, index) => [
      index + 1,
      { stars: value, completedAt: "2026-01-01T00:00:00.000Z" },
    ]),
  );

/** The headers that the host adds to every page, from public/_headers. */
export function productionHeaders(): Record<string, string> {
  const lines = readFileSync("public/_headers", "utf8").split("\n");
  const start = lines.indexOf("/*") + 1;
  const end = lines.findIndex((line, i) => i >= start && !/^\s/.test(line));
  return Object.fromEntries(
    lines.slice(start, end).map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
}

/**
 * Serves the pages as the host does, with its security headers. The browser
 * logs a console error for everything the policy blocks, so use it together
 * with `trackErrors`.
 */
export async function useProductionHeaders(page: Page) {
  const headers = productionHeaders();
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), ...headers },
    });
  });
}
