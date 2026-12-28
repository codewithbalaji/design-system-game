import { expect } from "@playwright/test";
import {
  chats,
  content,
  pairs,
  pairText,
  parts,
  struggleText,
  tagItems,
  tagTargets,
  terms,
} from "../../src/levels/06-terminology/content";
import type { LevelDriver } from "./driver";
import { chooseOne, matchPairs, part } from "./interactions";
import { find, visibleText } from "./player";

export const level06: LevelDriver = {
  content,
  async struggle(player) {
    for (const [index, chat] of chats.entries()) {
      await expect(
        visibleText(player.page, struggleText.progress(index + 1)),
      ).toBeVisible();
      const answer = (isRight: boolean) =>
        find(chat.options, ({ value }) => (value === chat.answer) === isRight)
          .label;
      await chooseOne(
        player,
        answer(true),
        index === 0 ? answer(false) : undefined,
      );
    }
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, parts.tag);
    await matchPairs(player, tagItems, ({ id }) => terms[id].name, {
      targets: tagTargets.map(({ label }) => label),
      mistakes,
    });
    await part(player, parts.pairs);
    for (const [index, pair] of pairs.entries()) {
      await expect(
        visibleText(player.page, pairText.progress(index + 1)),
      ).toBeVisible();
      await player.checkpoint(pair.example);
      await chooseOne(player, terms[pair.answer].name);
    }
  },
};
