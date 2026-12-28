import { expect, test } from "@playwright/test";
import { appText } from "../../src/app/text";
import { shellText } from "../../src/game/components/shellText";
import { trackErrors, trackRequests, useProductionHeaders } from "../helpers";
import {
  drivers,
  earnedStars,
  goToNext,
  levelTitle,
  playLevel,
} from "../levels";
import { pointer } from "../levels/player";

test("all 15 levels can be played without a mistake, from Start to the finish", async ({
  page,
}) => {
  test.setTimeout(300_000);
  // The security policy of the real host applies to the whole game.
  await useProductionHeaders(page);
  const errors = trackErrors(page);
  const external = trackRequests(page);
  const player = pointer(page);
  const health = (value: number) =>
    Promise.all(
      Object.values(shellText.health.meters).map((name) =>
        expect(page.getByRole("meter", { name, exact: true })).toHaveAttribute(
          "aria-valuenow",
          String(value),
        ),
      ),
    );

  await page.goto("/levels");
  await health(20);
  await page.goto("/");
  await page
    .getByRole("link", { name: appText.levels.start(1), exact: true })
    .click();

  expect(drivers).toHaveLength(15);
  for (const [index, driver] of drivers.entries()) {
    await test.step(levelTitle(driver), async () => {
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        levelTitle(driver),
      );
      await playLevel(player, driver);
      await expect(earnedStars(player, 3)).toBeVisible();
      await goToNext(player, drivers[index + 1]);
    });
  }

  await expect(page).toHaveURL("/finish");
  await expect(
    page.getByRole("heading", { level: 1, name: appText.finish.title }),
  ).toBeFocused();
  await expect(page.getByText(appText.levels.stars(45, 45))).toBeVisible();
  await expect(page.getByText(appText.finish.replay.none)).toBeVisible();

  await page.getByRole("link", { name: appText.nav.levels }).click();
  await health(100);
  await expect(page.getByRole("img", { name: "3 of 3 stars" })).toHaveCount(15);
  await expect(page.getByText(appText.levels.finished)).toBeVisible();
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
