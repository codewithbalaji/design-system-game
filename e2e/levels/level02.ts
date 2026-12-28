import { expect } from "@playwright/test";
import {
  content,
  fixText,
  screens,
  sizes,
  struggleText,
  teams,
} from "../../src/levels/02-why-you-need-one/content";
import type { LevelDriver } from "./driver";
import { chooseOne, part } from "./interactions";
import { button, find, startsWith, visibleText } from "./player";

export const level02: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const [index, { name }] of screens.entries()) {
      await player.press(button(page, startsWith(name)));
      await expect(
        visibleText(page, struggleText.progress(index + 1)),
      ).toBeVisible();
    }
    await player.press(button(page, struggleText.finish));
    await expect(
      page.getByRole("heading", { name: struggleText.revealTitle }),
    ).toBeFocused();
    await player.checkpoint("two places missed");
    await player.press(button(page, struggleText.continue));
  },
  async fix(player, { mistakes = 0 } = {}) {
    const { page } = player;
    await part(player, fixText.parts.token);
    await player.press(button(page, fixText.token.apply));
    await expect(
      page.getByRole("heading", { name: fixText.token.done }),
    ).toBeFocused();
    await player.checkpoint("token changed");
    await player.press(button(page, fixText.token.continue));

    for (const [index, team] of teams.entries()) {
      await part(player, team.name);
      const answer = (isRight: boolean) =>
        find(sizes, ({ value }) => (value === team.correct) === isRight).label;
      await chooseOne(
        player,
        answer(true),
        index < mistakes ? answer(false) : undefined,
      );
    }
  },
};
