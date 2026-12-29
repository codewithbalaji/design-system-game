import { expect } from "@playwright/test";
import {
  content,
  events,
  orderText,
  pilots,
  pilotText,
  rollouts,
  rolloutText,
  stepOrder,
  steps,
  struggleText,
} from "../../src/levels/07-making-a-design-system/content";
import {
  checkPilot,
  checkRollout,
} from "../../src/levels/07-making-a-design-system/logic";
import type { LevelDriver } from "./driver";
import { checkWrong, chooseOne, order, part } from "./interactions";
import { button, find, visibleText } from "./player";

export const level07: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const [index, { title }] of events.entries()) {
      await player.press(
        button(page, index === 0 ? struggleText.start : struggleText.next),
      );
      await expect(visibleText(page, title)).toBeVisible();
    }
    await player.checkpoint("the whole timeline");
    await player.press(button(page, struggleText.done));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, orderText.title);
    // The starting order is never the answer.
    if (mistakes > 0) await checkWrong(player);
    await order(player, steps, stepOrder);

    await part(player, pilotText.title);
    await chooseOne(
      player,
      find(pilots, ({ value }) => checkPilot(value).correct).label,
    );
    await part(player, rolloutText.title);
    await chooseOne(
      player,
      find(rollouts, ({ value }) => checkRollout(value).correct).label,
    );
  },
};
