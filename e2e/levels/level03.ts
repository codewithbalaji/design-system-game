import { expect } from "@playwright/test";
import {
  content,
  fixText,
  messageParts,
  situations,
  struggleSituations,
  struggleText,
} from "../../src/levels/03-system-vs-library/content";
import { checkPart } from "../../src/levels/03-system-vs-library/logic";
import type { LevelDriver } from "./driver";
import { chooseOne, part } from "./interactions";
import { button, find, radio, visibleText } from "./player";

export const level03: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const [
      index,
      { page: name, reactions },
    ] of struggleSituations.entries()) {
      await part(player, struggleText.title(name));
      const choice = find(messageParts, ({ value }) => value === "modal");
      await player.choose(radio(page, choice.label));
      await player.press(button(page, struggleText.show));
      await expect(visibleText(page, `“${reactions.modal}”`)).toBeVisible();
      await player.checkpoint("Sam reacts");
      const isLast = index === struggleSituations.length - 1;
      await player.press(
        button(page, isLast ? struggleText.finish : struggleText.next),
      );
    }
  },
  async fix(player, { mistakes = 0 } = {}) {
    for (const [index, situation] of situations.entries()) {
      await part(player, fixText.title(situation.page));
      const answer = (isRight: boolean) =>
        find(
          messageParts,
          ({ value }) => checkPart(situation, value).correct === isRight,
        ).label;
      await chooseOne(
        player,
        answer(true),
        index < mistakes ? answer(false) : undefined,
      );
    }
  },
};
