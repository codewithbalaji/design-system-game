import { expect, test, type Page } from "@playwright/test";
import { getEntry, entries } from "../../src/handbook/entries";
import type { HandbookId } from "../../src/handbook/ids";
import { searchEntries } from "../../src/handbook/search";
import { handbookText as text } from "../../src/handbook/text";
import { expectHealthyPage, seedSave } from "../helpers";

const field = (page: Page) =>
  page.getByRole("searchbox", { name: text.search });
const entry = (page: Page, id: HandbookId) =>
  page.getByRole("article", { name: getEntry(id).term, exact: true });
const entryHeading = (page: Page, id: HandbookId) =>
  entry(page, id).getByRole("heading", { level: 3 });

async function expectOpenAt(page: Page, id: HandbookId) {
  await expect(entryHeading(page, id)).toBeFocused();
  await expect(entryHeading(page, id)).toBeInViewport();
  await expect(entry(page, id).getByText(getEntry(id).why)).toBeVisible();
}

test("searching for “delete” finds the parts of a safe delete", async ({
  page,
}) => {
  await page.goto("/handbook");
  await expect(page.getByRole("article")).toHaveCount(entries.length);
  await field(page).fill("delete");
  const found = searchEntries(entries, "delete");
  expect(found.map(({ id }) => id)).toContain("modal");
  await expect(page.getByRole("article")).toHaveCount(found.length);
  await expect(entry(page, "modal")).toBeVisible();
  await expect(page.getByRole("search").getByRole("status")).toHaveText(
    text.results(found.length, "delete"),
  );
  await expectHealthyPage(page);

  await page.getByRole("button", { name: text.clear }).click();
  await expect(field(page)).toBeFocused();
  await expect(page.getByRole("article")).toHaveCount(entries.length);
});

test("a search without results offers topics to start with", async ({
  page,
}) => {
  await page.goto("/handbook");
  await field(page).fill("zzzz");
  await expect(
    page.getByRole("heading", { name: text.emptyTitle("zzzz") }),
  ).toBeVisible();
  await expectHealthyPage(page);
  await page
    .getByRole("main")
    .getByRole("link", { name: getEntry("token").term, exact: true })
    .click();
  await expect(page).toHaveURL("/handbook#token");
  await expectOpenAt(page, "token");
});

test("a link to an entry opens it, also from another entry", async ({
  page,
}) => {
  await page.goto("/handbook#modal");
  await expectOpenAt(page, "modal");
  await expectHealthyPage(page);

  const related = getEntry("modal").related[0];
  if (!related) throw new Error("The modal entry has no related entry");
  await entry(page, "modal")
    .getByRole("link", { name: getEntry(related).term, exact: true })
    .click();
  await expect(page).toHaveURL(`/handbook#${related}`);
  await expectOpenAt(page, related);
  await page.goBack();
  await expectOpenAt(page, "modal");
});

test("an entry leads to its level only when that level is open", async ({
  page,
}) => {
  const level = getEntry("modal").levels.at(-1);
  if (!level) throw new Error("The modal entry has no level");
  const link = entry(page, "modal").getByRole("link", {
    name: new RegExp(`^Level ${level}:`),
  });
  await page.goto("/handbook#modal");
  await expect(
    entry(page, "modal").getByText(text.locked).first(),
  ).toBeVisible();
  await expect(link).toHaveCount(0);

  await page.evaluate(() => localStorage.clear());
  await seedSave(page);
  await page.reload();
  await link.click();
  await expect(page).toHaveURL(`/level/${level}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});
