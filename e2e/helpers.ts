import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const SAVE_KEY = "design-system-game";

/**
 * Checks the page with axe and for sideways scroll.
 * Plank previews are labelled illustrations that can be broken on purpose (SPEC section 11), so they are excluded.
 */
export async function expectHealthyPage(page: Page) {
  // Colors that are still fading would be measured halfway.
  await page.evaluate(() =>
    Promise.allSettled(
      document.getAnimations().map((animation) => animation.finished),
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

export const readSave = (page: Page) =>
  page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null"),
    SAVE_KEY,
  );
