import { expect } from "@playwright/test";
import {
  content,
  ELEMENTS,
  fix,
  NAME_OPTIONS,
  STATUS_OPTIONS,
  struggle,
  TOKENS,
} from "../../src/levels/10-color-tokens/content";
import type { LevelDriver } from "./driver";
import { chooseOne, matchPairs, part } from "./interactions";
import { button, find, radio, visibleText } from "./player";

/** Readable on a dark card. */
const LIGHT = { title: "gray-100", helper: "gray-400", error: "red-300" };

export const level10: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const { element, legend } of struggle.steps) {
      await expect(
        page.getByRole("radiogroup", { name: legend }),
      ).toBeVisible();
      await player.choose(radio(page, LIGHT[element]));
      await player.press(button(page, struggle.use));
    }
    await expect(visibleText(page, struggle.darkDone)).toBeVisible();
    await player.checkpoint("dark mode is readable");
    await player.press(button(page, struggle.toLight));
    await player.checkpoint("light mode is not");
    await player.press(button(page, struggle.finish));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, fix.parts.tokens);
    await matchPairs(
      player,
      ELEMENTS,
      ({ token }) => find(TOKENS, ({ value }) => value === token).label,
      { targets: TOKENS.map(({ label }) => label), mistakes },
    );

    await part(player, fix.parts.status);
    await chooseOne(player, find(STATUS_OPTIONS, (o) => o.correct).label);

    await part(player, fix.parts.name);
    await player.toggle(player.page.getByRole("main").getByRole("switch"));
    await player.checkpoint("the other mode");
    await chooseOne(player, find(NAME_OPTIONS, (o) => o.correct).label);
  },
};
