import { expect, test } from "@playwright/test";
import { appText } from "../../src/app/text";
import { seedSave, trackErrors } from "../helpers";
import {
  drivers,
  earnedStars,
  goToNext,
  levelTitle,
  playLevel,
} from "../levels";
import { keyboard } from "../levels/player";

/** Tab, arrows, Space and Enter only. The player fails a test that loses focus. */
for (const [index, driver] of drivers.entries()) {
  test(`${levelTitle(driver)} works with only a keyboard`, async ({ page }) => {
    test.setTimeout(120_000);
    const errors = trackErrors(page);
    await seedSave(page);
    const player = keyboard(page);
    const link = (name: string) =>
      page.getByRole("link", { name, exact: true });

    // The real way in: Home, the level map, the level.
    await page.goto("/");
    await player.press(link(appText.home.allLevels));
    await player.press(link(levelTitle(driver)));

    // A mistake first, so the way back from feedback is played too.
    await playLevel(player, driver, { mistakes: 1 });
    await expect(
      earnedStars(player, driver.content.id === 15 ? 3 : 2),
    ).toBeVisible();
    await goToNext(player, drivers[index + 1]);
    expect(errors).toEqual([]);
  });
}
