import { expect, test, type Page } from "@playwright/test";
import { appText } from "../../src/app/text";
import { shellText } from "../../src/game/components/shellText";
import { interactionText } from "../../src/game/interactions/text";
import { struggleText } from "../../src/levels/02-why-you-need-one/content";
import {
  messageParts,
  situations,
} from "../../src/levels/03-system-vs-library/content";
import { checkPart } from "../../src/levels/03-system-vs-library/logic";
import {
  MONTHS,
  reviewText,
} from "../../src/levels/15-running-the-system/content";
import {
  finalHealth,
  starsFor,
} from "../../src/levels/15-running-the-system/logic";
import { expectHealthyPage, readSave, seedSave, withStars } from "../helpers";
import {
  answerRecall,
  earnedStars,
  expectStars,
  getDriver,
  levelTitle,
  phaseHeading,
  playToFix,
  skipToFix,
} from "../levels";
import { sixMonths } from "../levels/level15";
import { button, find, pointer, startsWith } from "../levels/player";

const link = (page: Page, name: string | RegExp) =>
  page.getByRole("link", { name, exact: true });
const showHint = (page: Page) => button(page, shellText.hints.first).click();
const savedStars = async (page: Page, id: number) =>
  (await readSave(page)).levels[id]?.stars;

/** Opens a level and skips to its Fix. */
async function openFix(page: Page, id: number) {
  await seedSave(page);
  await page.goto(`/level/${id}`);
  const player = pointer(page);
  await skipToFix(player);
  return { player, driver: getDriver(id) };
}

test.describe("stars of a normal level", () => {
  for (const [mistakes, stars] of [
    [0, 3],
    [2, 2],
    [3, 1],
  ] as const) {
    test(`${mistakes} mistakes give ${stars}`, async ({ page }) => {
      const { player, driver } = await openFix(page, 3);
      await driver.fix(player, { mistakes });
      await expectStars(player, stars);
      expect((await readSave(page)).current).toMatchObject({ mistakes });
      expect(await savedStars(page, 3)).toBe(stars);
    });
  }

  test("a hint warns first, then limits the attempt to 2", async ({ page }) => {
    const { player, driver } = await openFix(page, 3);
    const hints = page.getByRole("region", { name: shellText.hints.heading });
    const [first, second] = driver.content.hints;
    await expect(hints.getByText(shellText.hints.cost)).toBeVisible();
    await expect(hints.getByText(first)).toHaveCount(0);
    await showHint(page);
    await expect(hints.getByText(first)).toBeVisible();
    await expect(hints.getByText(second)).toHaveCount(0);
    await button(page, shellText.hints.second).click();
    await expect(hints.getByText(second)).toBeVisible();
    await expectHealthyPage(page);

    await driver.fix(player);
    await expectStars(player, 2);
    await expect(
      page.getByRole("region", { name: shellText.stars.heading }),
    ).toContainText(shellText.stars.hint);
  });

  test("a replay can improve the stars but never lower them", async ({
    page,
  }) => {
    const { player, driver } = await openFix(page, 3);
    await driver.fix(player, { mistakes: 1 });
    await expectStars(player, 2);

    await button(page, shellText.result.playFixAgain).click();
    await driver.fix(player);
    await expectStars(player, 3);

    await button(page, shellText.result.playAgain).click();
    await button(page, shellText.brief.skip).click();
    await driver.fix(player, { mistakes: 3 });
    await expectStars(player, 1);
    await expect(page.getByText(shellText.stars.best(3))).toBeVisible();
    expect(await savedStars(page, 3)).toBe(3);
  });

  test("the question at the end does not change the stars", async ({
    page,
  }) => {
    const { player, driver } = await openFix(page, 3);
    await driver.fix(player);
    await answerRecall(player, driver);
    await expect(earnedStars(player, 3)).toBeVisible();
    expect(await savedStars(page, 3)).toBe(3);
  });
});

test.describe("stars of level 14: the releases that are right the first time", () => {
  for (const [mistakes, stars] of [
    [0, 3],
    [1, 2],
    [2, 1],
  ] as const) {
    test(`${6 - mistakes} of 6 give ${stars}`, async ({ page }) => {
      test.setTimeout(60_000);
      const { player, driver } = await openFix(page, 14);
      await driver.fix(player, { mistakes });
      await expectStars(player, stars);
      expect(await savedStars(page, 14)).toBe(stars);
    });
  }

  test("a hint limits all 6 to 2", async ({ page }) => {
    test.setTimeout(60_000);
    const { player, driver } = await openFix(page, 14);
    await showHint(page);
    await driver.fix(player);
    await expectStars(player, 2);
  });
});

test.describe("stars of level 15: adoption and trust after six months", () => {
  /** The option at this place in the content, for each month. */
  const paths = [
    { places: [1, 1, 1, 1, 1, 1], adoption: 60, trust: 100, stars: 3 },
    { places: [1, 1, 1, 0, 1, 2], adoption: 50, trust: 65, stars: 2 },
    { places: [2, 2, 2, 2, 0, 0], adoption: 0, trust: 0, stars: 1 },
  ];
  const options = (places: number[]) =>
    MONTHS.map((month, index) =>
      find(month.options, (o) => month.options.indexOf(o) === places[index]),
    );

  for (const { places, adoption, trust, stars } of paths) {
    test(`Adoption ${adoption} and Trust ${trust} give ${stars}`, async ({
      page,
    }) => {
      const { player } = await openFix(page, 15);
      const chosen = options(places);
      const end = finalHealth(chosen.map(({ id }) => id));
      expect({ ...end, stars: starsFor(end) }).toEqual({
        adoption,
        trust,
        stars,
      });
      await sixMonths(player, chosen);
      await expect(
        page.getByText(reviewText.result(adoption, trust)),
      ).toBeVisible();
      await expect(
        page.getByText(reviewText.suggestTitle, { exact: true }),
      ).toHaveCount(stars === 1 ? 1 : 0);
      await expectHealthyPage(page);
      await button(page, reviewText.finish).click();
      await expectStars(player, stars);
      expect(await savedStars(page, 15)).toBe(stars);
    });
  }

  test("a hint limits the best path to 2, and the months can be played again", async ({
    page,
  }) => {
    const { player, driver } = await openFix(page, 15);
    await showHint(page);
    await sixMonths(player, options([2, 2, 2, 2, 0, 0]));
    await button(page, reviewText.again).click();
    await driver.fix(player);
    await expectStars(player, 2);
  });
});

test("a refresh resumes at the start of each phase and keeps mistakes and hints", async ({
  page,
}) => {
  const driver = getDriver(2);
  const player = pointer(page);
  await seedSave(page);
  await page.goto("/level/2");
  const resumesAt = async (heading: string) => {
    await page.reload();
    await expect(phaseHeading(player, heading)).toBeVisible();
  };

  await button(page, shellText.brief.start).click();
  await resumesAt(shellText.struggle.heading);
  await driver.struggle(player);
  await button(page, shellText.outro.next).click();
  await resumesAt(driver.content.concept.name);
  await button(page, shellText.concept.next).click();
  await showHint(page);
  await driver.fix(player, { mistakes: 1 });
  await expectStars(player, 2);
  await page.reload();
  await expect(phaseHeading(player, shellText.result.heading)).toBeVisible();
  await expect(page.getByText(shellText.stars.mistakes(1))).toBeVisible();

  // In the middle of Fix. The mistakes stay, so a refresh can't earn 3 stars.
  await button(page, shellText.result.playFixAgain).click();
  await showHint(page);
  await resumesAt(shellText.fix.heading);
  await expect(page.getByText(shellText.hints.used)).toBeVisible();
  expect((await readSave(page)).current).toMatchObject({
    levelId: 2,
    phase: "fix",
    mistakes: 0,
    hintUsed: true,
  });
  await driver.fix(player);
  await expectStars(player, 2);
});

test("a mistake survives a refresh in the middle of Fix", async ({ page }) => {
  const { player, driver } = await openFix(page, 7);
  await button(page, interactionText.check).click();
  await expect(
    page.getByText(interactionText.wrong, { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText(interactionText.wrong, { exact: true }),
  ).toHaveCount(0);
  await page.goto("/");
  await link(page, appText.levels.continue(7)).click();
  await driver.fix(player);
  await expectStars(player, 2);
});

test("a locked level says which one to finish first", async ({ page }) => {
  const player = pointer(page);
  const locked = async (blocking: number) => {
    await page.goto("/level/3");
    await expect(
      page.getByRole("heading", { level: 1, name: appText.locked.title(3) }),
    ).toBeVisible();
    await expect(page.getByRole("main").getByRole("link")).toHaveText(
      levelTitle(getDriver(blocking)),
    );
    await expectHealthyPage(page);
  };
  await locked(1);
  await page.getByRole("main").getByRole("link").click();
  await playToFix(player, getDriver(1));
  await getDriver(1).fix(player);
  await expectStars(player, 3);
  await locked(2);
});

test("unlock all opens every level and gives no stars", async ({ page }) => {
  await page.goto("/levels");
  await expect(
    page.getByText(appText.levels.locked, { exact: true }),
  ).toHaveCount(14);
  await link(page, startsWith(appText.nav.settings)).click();
  await page.getByRole("switch", { name: appText.settings.unlockAll }).click();
  await link(page, appText.nav.levels).click();
  await expect(
    page.getByText(appText.levels.locked, { exact: true }),
  ).toHaveCount(0);
  await expect(page.getByText(appText.levels.stars(0, 45))).toBeVisible();
  await expect(page.getByRole("img", { name: /of 3 stars/ })).toHaveCount(0);
  await link(page, levelTitle(getDriver(15))).click();
  await expect(button(page, shellText.brief.start)).toBeVisible();
  expect((await readSave(page)).levels).toEqual({});
});

test("the timer of level 2 can be hidden", async ({ page }) => {
  const openStruggle = async () => {
    await page.goto("/level/2");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const start = button(page, shellText.brief.start);
    if ((await readSave(page))?.current === null) await start.click();
    await expect(page.getByText(struggleText.progress(0))).toBeVisible();
  };
  await seedSave(page, { levels: withStars([3]) });
  await openStruggle();
  await expect(page.getByRole("timer")).toHaveText(/^\d:\d\d$/);
  await page.goto("/settings");
  await page.getByRole("switch", { name: appText.settings.hideTimer }).click();
  await openStruggle();
  await expect(page.getByRole("timer")).toHaveCount(0);
  await expect(page.getByText(struggleText.time, { exact: true })).toHaveCount(
    0,
  );
});

test("a finished level stays open when unlock all is turned off", async ({
  page,
}) => {
  await seedSave(page, {
    levels: { 9: { stars: 2, completedAt: "2026-01-01T00:00:00.000Z" } },
  });
  await page.goto("/settings");
  const unlockAll = page.getByRole("switch", {
    name: appText.settings.unlockAll,
  });
  await expect(unlockAll).toBeChecked();
  await unlockAll.click();
  await link(page, appText.nav.levels).click();
  // Level 1, the finished level, and the one after it.
  await expect(
    page.getByRole("main").getByRole("listitem").getByRole("link"),
  ).toHaveText([1, 9, 10].map((id) => levelTitle(getDriver(id))));
  await page.goto("/level/9");
  await expect(button(page, shellText.brief.skip)).toBeVisible();
});

test("holding Enter does not skip the feedback on a right answer", async ({
  page,
}) => {
  await openFix(page, 3);
  const first = find(situations, () => true);
  const answer = find(
    messageParts,
    ({ value }) => checkPart(first, value).correct,
  ).label;
  await page.getByRole("radio", { name: answer, exact: true }).click();
  await button(page, interactionText.check).focus();
  await page.keyboard.down("Enter");
  // The same key, still down: the browser reports repeats.
  for (let i = 0; i < 5; i++) await page.keyboard.down("Enter");
  await page.keyboard.up("Enter");
  await expect(
    page.getByText(interactionText.right, { exact: true }),
  ).toBeVisible();
  await expect(button(page, interactionText.next)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByText(interactionText.right, { exact: true }),
  ).toHaveCount(0);
});
