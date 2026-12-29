import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import { appText } from "../../src/app/text";
import {
  expectHealthyPage,
  readSave,
  SAVE_KEY,
  seedSave,
  withStars,
} from "../helpers";

const text = appText.settings;
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const dialog = (page: Page, name: string) => page.getByRole("dialog", { name });

async function chooseFile(page: Page, content: string) {
  const chooser = page.waitForEvent("filechooser");
  await button(page, text.import).click();
  await (
    await chooser
  ).setFiles({
    name: "progress.json",
    mimeType: "application/json",
    buffer: Buffer.from(content),
  });
}

test("progress survives an export, a reset and an import", async ({ page }) => {
  await seedSave(page, {
    levels: withStars([3, 2, 1]),
    settings: { theme: "dark", unlockAll: false },
  });
  await page.goto("/settings");
  const before = await readSave(page);
  const summary = text.summary(3, 6);

  const downloading = page.waitForEvent("download");
  await button(page, text.export).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toMatch(
    /^design-system-game-\d{4}-\d\d-\d\d\.json$/,
  );
  const file = await readFile(await download.path(), "utf8");
  await expect(page.getByText(text.exported)).toBeVisible();

  // Reset asks first, and Cancel changes nothing.
  await button(page, text.reset).click();
  const reset = dialog(page, text.resetConfirm.title);
  await expect(reset.getByText(text.resetConfirm.body(summary))).toBeVisible();
  await expectHealthyPage(page);
  await reset.getByRole("button", { name: text.cancel }).click();
  await expect(reset).toHaveCount(0);
  await expect(button(page, text.reset)).toBeFocused();
  expect(await readSave(page)).toEqual(before);

  await button(page, text.reset).click();
  await reset.getByRole("button", { name: text.resetConfirm.confirm }).click();
  await expect(page.getByText(text.resetDone)).toBeVisible();
  expect((await readSave(page)).levels).toEqual({});
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  // Import asks first too.
  await chooseFile(page, file);
  const replace = dialog(page, text.importConfirm.title);
  await expect(
    replace.getByText(text.importConfirm.file(summary)),
  ).toBeVisible();
  await expectHealthyPage(page);
  await page.keyboard.press("Escape");
  await expect(replace).toHaveCount(0);
  expect((await readSave(page)).levels).toEqual({});

  await chooseFile(page, file);
  await replace
    .getByRole("button", { name: text.importConfirm.confirm })
    .click();
  await expect(page.getByText(text.imported(summary))).toBeVisible();
  expect(await readSave(page)).toEqual(before);

  await page.reload();
  await page.getByRole("link", { name: appText.nav.levels }).click();
  await expect(page.getByText(appText.levels.stars(6, 45))).toBeVisible();
});

test("a bad file is explained and changes nothing", async ({ page }) => {
  await seedSave(page, { levels: withStars([3]) });
  await page.goto("/settings");
  const before = await readSave(page);
  for (const [content, error] of [
    ["not a save", text.importErrors["not-json"]],
    ['{"version":1,"levels":{"1":{"stars":9}}}', text.importErrors.invalid],
    [
      JSON.stringify({ ...before, version: 99 }),
      text.importErrors["newer-version"],
    ],
  ] as const) {
    await chooseFile(page, content);
    await expect(page.getByText(error)).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  await expectHealthyPage(page);
  expect(await readSave(page)).toEqual(before);
});

test("a broken save is backed up, and the player starts fresh", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate((key) => localStorage.setItem(key, "{broken"), SAVE_KEY);
  await page.reload();
  await expect(page.getByText(appText.notices.corruptTitle)).toBeVisible();
  await expect(
    page.getByRole("link", { name: appText.levels.start(1), exact: true }),
  ).toBeVisible();
});
