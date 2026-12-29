import { expect } from "@playwright/test";
import {
  blueQuestion,
  content,
  fixText,
  newPage,
  options,
  pages,
  ruleQuestion,
  shapeQuestion,
  struggleText,
  type ButtonStyle,
} from "../../src/levels/01-what-is-a-design-system/content";
import { checkRule } from "../../src/levels/01-what-is-a-design-system/logic";
import type { LevelDriver } from "./driver";
import { chooseOne, goOn, part } from "./interactions";
import {
  button,
  find,
  radio,
  startsWith,
  type Player,
  visibleText,
} from "./player";

/** Sets one row of compact options, such as "Blue". */
async function set<Key extends keyof ButtonStyle>(
  player: Player,
  key: Key,
  value: ButtonStyle[Key],
) {
  const setting = options[key];
  const row = player.page.getByRole("radiogroup", {
    name: setting.name,
    exact: true,
  });
  const option = find(setting.options, (other) => other.value === value);
  await player.choose(radio(row, option.label));
}

async function copyFirstButton(player: Player, page: string) {
  const { blue, padding, corners, label } = find(pages, () => true).start;
  await player.press(button(player.page, startsWith(page)));
  await set(player, "blue", blue);
  await set(player, "padding", padding);
  await set(player, "corners", corners);
  await set(player, "label", label);
}

export const level01: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const [index, { name }] of [...pages.slice(1), newPage].entries()) {
      await copyFirstButton(player, name);
      await expect(
        visibleText(page, struggleText.progress(index + 2, 4)),
      ).toBeVisible();
      if (index === 0) {
        await expect(button(page, struggleText.stop)).toBeVisible();
        await player.checkpoint("a new page arrived");
      }
    }
    await player.checkpoint("all match");
    await player.press(button(page, struggleText.finish));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, fixText.parts.token);
    await chooseOne(player, find(blueQuestion.options, () => true).label);

    await part(player, fixText.parts.component);
    await set(player, "padding", "medium");
    await set(player, "corners", "soft");
    await player.press(button(player.page, shapeQuestion.apply));
    await goOn(player);

    await part(player, fixText.parts.guideline);
    const answer = (isRight: boolean) =>
      find(
        ruleQuestion.options,
        ({ value }) => checkRule(value).correct === isRight,
      ).label;
    await chooseOne(
      player,
      answer(true),
      mistakes > 0 ? answer(false) : undefined,
    );
  },
};
