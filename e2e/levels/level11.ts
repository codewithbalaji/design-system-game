import {
  COLUMN_OPTIONS,
  content,
  DEVICES,
  fix,
  FONT_SIZES,
  GAPS,
  OFF_SCALE_OPTIONS,
  SCALE,
  struggle,
  STRUGGLE_SLIDERS,
  UNIT_OPTIONS,
  WIDTH,
} from "../../src/levels/11-layout-tokens/content";
import type { LevelDriver } from "./driver";
import { checkWrong, chooseOne, part, solve } from "./interactions";
import { button, find, type Player } from "./player";

const slider = (player: Player, name: string) =>
  player.page.getByRole("slider", { name, exact: true });

export const level11: LevelDriver = {
  content,
  async struggle(player) {
    for (const id of STRUGGLE_SLIDERS)
      await player.slide(slider(player, struggle.sliders[id]), 12);
    await player.press(button(player.page, struggle.done));
    await player.checkpoint("every gap measured");
    await player.press(button(player.page, struggle.finish));
  },
  async fix(player, { mistakes = 0 } = {}) {
    await part(player, fix.parts.gaps);
    if (mistakes > 0) await checkWrong(player);
    // A slider with a scale counts steps, not pixels.
    for (const { label, correct } of GAPS)
      await player.slide(
        slider(player, label),
        SCALE.indexOf(find(correct, () => true)),
      );
    await solve(player);

    await part(player, fix.parts.offScale);
    await chooseOne(player, find(OFF_SCALE_OPTIONS, (o) => o.correct).label);

    await part(player, fix.parts.columns);
    for (const { columns } of DEVICES)
      await chooseOne(
        player,
        find(COLUMN_OPTIONS, ({ value }) => value === String(columns)).label,
      );
    await player.slide(slider(player, fix.columns.slider), WIDTH.min);
    await player.checkpoint("the narrowest Plank");
    await player.press(button(player.page, fix.columns.next));

    await part(player, fix.parts.units);
    await player.slide(slider(player, fix.units.slider), FONT_SIZES.length - 1);
    await player.checkpoint("the biggest text");
    await chooseOne(player, find(UNIT_OPTIONS, (o) => o.correct).label);
  },
};
