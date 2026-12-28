import { expect, test } from "@playwright/test";
import { SAVE_KEY } from "../helpers";

const pages = ["/", "/levels", "/handbook", "/settings", "/finish"];
const levels = Array.from({ length: 15 }, (_, index) => `/level/${index + 1}`);
const save = {
  version: 1,
  levels: {},
  current: null,
  settings: {
    theme: "system",
    reducedMotion: "on",
    hideTimer: false,
    unlockAll: true,
  },
};

test("text at 200% on a 360px phone never causes sideways scroll", async ({
  page,
}) => {
  test.slow();
  await page.setViewportSize({ width: 360, height: 740 });
  await page.addInitScript(([key, text]) => localStorage.setItem(key, text), [
    SAVE_KEY,
    JSON.stringify(save),
  ] as const);
  for (const path of [...pages, ...levels]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.addStyleTag({ content: "html { font-size: 200% !important }" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `sideways scroll on ${path}`).toBeLessThanOrEqual(0);
  }
});
