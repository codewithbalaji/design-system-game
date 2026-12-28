import { expect } from "@playwright/test";
import {
  badMessages,
  content,
  logoAnswers,
  logoPlaces,
  logos,
  logoText,
  principles,
  principleText,
  rewrites,
  struggleText,
  wordPlaces,
  words,
  wordText,
} from "../../src/levels/09-design-language/content";
import { checkPrinciple } from "../../src/levels/09-design-language/logic";
import type { LevelDriver } from "./driver";
import { chooseOne, matchPairs, part } from "./interactions";
import { button, find, radio, visibleText } from "./player";

export const level09: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const [index, { options, truth }] of badMessages.entries()) {
      await expect(
        page.getByRole("heading", {
          name: struggleText.progress(index + 1, badMessages.length),
        }),
      ).toBeVisible();
      await player.choose(radio(page, find(options, () => true).label));
      await player.press(button(page, struggleText.guess));
      await expect(visibleText(page, truth)).toBeVisible();
      await player.checkpoint("the truth");
      const isLast = index === badMessages.length - 1;
      await player.press(
        button(page, isLast ? struggleText.done : struggleText.next),
      );
    }
  },
  async fix(player, { mistakes = 0 } = {}) {
    for (const [index, rewrite] of rewrites.entries()) {
      await part(player, rewrite.title);
      const answer = (isRight: boolean) =>
        find(
          Object.entries(rewrite.options),
          ([id]) => (id === rewrite.correct) === isRight,
        )[1].text;
      await chooseOne(
        player,
        answer(true),
        index < mistakes ? answer(false) : undefined,
      );
    }

    await part(player, wordText.title);
    // Any word is right, as long as it is the same one every time.
    const word = find(words, () => true).label;
    await matchPairs(player, wordPlaces, () => word, {
      targets: [],
      mistakes: 0,
    });

    await part(player, principleText.title);
    await chooseOne(
      player,
      find(principles, ({ value }) => checkPrinciple(value).correct).label,
    );

    await part(player, logoText.title);
    await matchPairs(
      player,
      logoPlaces,
      ({ id }) => find(logos, ({ value }) => value === logoAnswers[id]).label,
      { targets: [], mistakes: 0 },
    );
  },
};
