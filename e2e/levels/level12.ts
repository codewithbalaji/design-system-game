import {
  content,
  fix,
  FOUND_SIZES,
  GOOD_READING,
  ICON_BUTTONS,
  ICON_QUESTIONS,
  READING_CONTROLS,
  ROLES,
  struggle,
} from "../../src/levels/12-typography-icons/content";
import type { LevelDriver } from "./driver";
import {
  checkWrong,
  chooseOne,
  matchPairs,
  part,
  solve,
  sort,
} from "./interactions";
import { button, find } from "./player";

export const level12: LevelDriver = {
  content,
  async struggle(player) {
    const answer = (isRight: boolean) =>
      find(
        struggle.options,
        ({ value }) => (value === struggle.answer) === isRight,
      ).label;
    await chooseOne(player, answer(true), answer(false));
    await player.checkpoint("the readable text");
    await player.press(button(player.page, struggle.finish));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, fix.parts.reading);
    if (mistakes > 0) await checkWrong(player);
    for (const { id, label, scale } of READING_CONTROLS)
      await player.slide(
        player.page.getByRole("slider", { name: label, exact: true }),
        scale.indexOf(GOOD_READING[id]),
      );
    await solve(player);

    await part(player, fix.parts.sizes);
    await sort(
      player,
      FOUND_SIZES,
      ({ role }) => find(ROLES, ({ value }) => value === role).label,
    );

    await part(player, fix.parts.icons);
    for (const { intro, options } of ICON_QUESTIONS) {
      await player.checkpoint(intro);
      await chooseOne(player, find(options, (o) => o.correct).label);
    }

    await part(player, fix.parts.names);
    await matchPairs(player, ICON_BUTTONS, ({ name }) => name, {
      targets: [],
      mistakes: 0,
    });
  },
};
