import { expect } from "@playwright/test";
import {
  breakingText,
  checklistText,
  content,
  partTitles,
  releaseText,
  struggleText,
  toolsText,
} from "../../src/levels/14-tooling-releases/content";
import type { LevelDriver } from "./driver";
import { matchPairs, order, part, solve } from "./interactions";
import { button, checkbox, find, visibleText } from "./player";

export const level14: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    await player.press(button(page, struggleText.publish));
    await expect(visibleText(page, struggleText.prompt)).toBeFocused();
    await player.press(button(page, struggleText.answers.fine));
    await player.press(button(page, struggleText.answers.undo));
    await player.checkpoint("both answers tried");
    await player.press(button(page, struggleText.continue));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, partTitles.releases);
    await matchPairs(
      player,
      releaseText.changes,
      ({ id }) =>
        find(
          releaseText.types,
          ({ value }) => value === releaseText.answers[id],
        ).label,
      { targets: releaseText.types.map(({ label }) => label), mistakes },
    );

    await part(player, partTitles.tools);
    await matchPairs(
      player,
      toolsText.tools,
      ({ id }) =>
        find(toolsText.jobs, ({ value }) => value === toolsText.answers[id])
          .label,
      { targets: [], mistakes: 0 },
    );

    await part(player, partTitles.checklist);
    for (const { id } of checklistText.missing)
      await player.toggle(
        checkbox(
          player.page,
          find(checklistText.options, ({ value }) => value === id).label,
        ),
      );
    await player.checkpoint("checklist filled in");
    await solve(player);

    await part(player, partTitles.breaking);
    await order(player, breakingText.steps, breakingText.answer);
  },
};
