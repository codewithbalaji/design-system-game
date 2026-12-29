import { expect } from "@playwright/test";
import { characters } from "../../src/game/components/characters";
import { shellText } from "../../src/game/components/shellText";
import type { FixOptions, LevelDriver } from "./driver";
import { level01 } from "./level01";
import { level02 } from "./level02";
import { level03 } from "./level03";
import { level04 } from "./level04";
import { level05 } from "./level05";
import { level06 } from "./level06";
import { level07 } from "./level07";
import { level08 } from "./level08";
import { level09 } from "./level09";
import { level10 } from "./level10";
import { level11 } from "./level11";
import { level12 } from "./level12";
import { level13 } from "./level13";
import { level14 } from "./level14";
import { level15 } from "./level15";
import { button, find, radio, type Player, visibleText } from "./player";

export const drivers: LevelDriver[] = [
  level01,
  level02,
  level03,
  level04,
  level05,
  level06,
  level07,
  level08,
  level09,
  level10,
  level11,
  level12,
  level13,
  level14,
  level15,
];

export const getDriver = (id: number) =>
  find(drivers, ({ content }) => content.id === id);

export const levelTitle = ({ content }: LevelDriver) =>
  shellText.levelTitle(content.id, content.title);

/** The heading of a phase. The shell gives it focus when the phase opens. */
export const phaseHeading = ({ page }: Player, name: string) =>
  page.getByRole("heading", { level: 2, name, exact: true });

async function phaseOpens(player: Player, name: string) {
  await expect(phaseHeading(player, name)).toBeFocused();
  await player.checkpoint(name);
}

/** From Brief to the start of Fix. Expects the level to be open. */
export async function playToFix(player: Player, driver: LevelDriver) {
  const { page } = player;
  const { brief, struggleOutro, concept } = driver.content;
  await expect(
    phaseHeading(player, shellText.brief.heading(characters[brief.from].name)),
  ).toBeVisible();
  await expect(visibleText(page, brief.text)).toBeVisible();
  await player.checkpoint("brief");
  await player.press(button(page, shellText.brief.start));

  await phaseOpens(player, shellText.struggle.heading);
  await driver.struggle(player);
  await expect(visibleText(page, struggleOutro)).toBeVisible();
  await phaseOpens(player, shellText.outro.heading);
  await player.press(button(page, shellText.outro.next));

  await phaseOpens(player, concept.name);
  await expect(visibleText(page, concept.text)).toBeVisible();
  await player.press(button(page, shellText.code.toggle));
  await player.checkpoint("code open");
  await player.press(button(page, shellText.concept.next));
  await phaseOpens(player, shellText.fix.heading);
}

/** Skips Struggle, for tests about Fix. */
export async function skipToFix(player: Player) {
  const { page } = player;
  await player.press(button(page, shellText.brief.start));
  await player.press(button(page, shellText.struggle.skip));
  await player.press(button(page, shellText.outro.next));
  await player.press(button(page, shellText.concept.next));
  await expect(phaseHeading(player, shellText.fix.heading)).toBeFocused();
}

/** The stars of this attempt on the result page, which opens with the focus. */
export async function expectStars(player: Player, stars: number) {
  await expect(phaseHeading(player, shellText.result.heading)).toBeFocused();
  await expect(earnedStars(player, stars)).toBeVisible();
}

export const earnedStars = ({ page }: Player, stars: number) =>
  page
    .getByRole("region", { name: shellText.stars.heading })
    .getByRole("img", { name: `${stars} of 3 stars` });

/** Answers the question on the result page, first wrong and then right. */
export async function answerRecall(player: Player, driver: LevelDriver) {
  const { page } = player;
  const { correct, wrong, why } = driver.content.recall;
  const mistake = find(wrong, () => true);
  await player.choose(radio(page, mistake));
  await player.press(button(page, shellText.recall.check));
  await expect(
    visibleText(page, shellText.recall.wrong(mistake)),
  ).toBeVisible();
  await player.checkpoint("recall wrong");
  await player.choose(radio(page, correct));
  await player.press(button(page, shellText.recall.check));
  await expect(visibleText(page, shellText.recall.right)).toBeVisible();
  await expect(visibleText(page, why)).toBeVisible();
  await player.checkpoint("recall right");
}

/** A whole level, up to and including the question at the end. */
export async function playLevel(
  player: Player,
  driver: LevelDriver,
  options?: FixOptions,
) {
  await playToFix(player, driver);
  await driver.fix(player, options);
  await phaseOpens(player, shellText.result.heading);
  await expect(visibleText(player.page, driver.content.takeaway)).toBeVisible();
  await answerRecall(player, driver);
}

/** Leaves a finished level for the next one, or for the end of the game. */
export const goToNext = (player: Player, next: LevelDriver | undefined) =>
  player.press(
    player.page.getByRole("link", {
      name: next
        ? shellText.result.next(next.content.title)
        : shellText.result.finish,
      exact: true,
    }),
  );
