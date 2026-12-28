import { expect, test } from "@playwright/test";
import { expectHealthyPage, readSave, seedSave, trackErrors } from "../helpers";
import { drivers, earnedStars, levelTitle, playLevel } from "../levels";
import { pointer } from "../levels/player";

/**
 * Runs for a phone in light mode and a desktop in dark mode. Each state of a
 * level is checked with axe and for sideways scroll, also with a wrong answer.
 */
for (const driver of drivers) {
  const { id } = driver.content;
  test(`every state of ${levelTitle(driver)}`, async ({ page }) => {
    test.setTimeout(120_000);
    const errors = trackErrors(page);
    await seedSave(page);
    await page.goto(`/level/${id}`);
    const player = pointer(page, (name) =>
      test.step(name, () => expectHealthyPage(page)),
    );
    await playLevel(player, driver, { mistakes: 1 });

    // Level 15 has no wrong answers.
    await expect(earnedStars(player, id === 15 ? 3 : 2)).toBeVisible();
    expect((await readSave(page)).current.mistakes).toBe(id === 15 ? 0 : 1);
    expect(errors).toEqual([]);
  });
}
