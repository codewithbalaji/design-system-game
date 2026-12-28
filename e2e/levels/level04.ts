import { expect } from "@playwright/test";
import {
  assembleText,
  builds,
  content,
  EDITS,
  editText,
  pages,
  parts,
  pieceNames,
  sortGroups,
  sortItems,
  sortRules,
  struggleText,
  styleOptions,
  type PieceId,
} from "../../src/levels/04-atomic-design/content";
import type { LevelDriver } from "./driver";
import { checkWrong, goOn, part, solve, sort } from "./interactions";
import { button, find, radio, type Player } from "./player";

async function place(
  player: Player,
  build: (typeof builds)[number],
  slotId: string,
  piece: PieceId,
) {
  const group = (name: string) =>
    player.page.getByRole("group", { name, exact: true });
  const name = pieceNames[piece];
  const index = build.slots.findIndex(({ id }) => id === slotId);
  const slot = find(build.slots, ({ id }) => id === slotId);
  // A piece that is already in a slot says so after its name.
  await player.press(
    group(assembleText.pieces).getByRole("button", {
      name: new RegExp(`^${name}( ?\\(${assembleText.placed}\\))?$`),
    }),
  );
  const slots = group(assembleText.slots).getByRole("button");
  await player.press(slots.nth(index));
  await expect(slots.nth(index)).toHaveText(
    assembleText.slot(index + 1, slot.label, name),
  );
}

export const level04: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const index of pages.keys()) {
      await expect(
        page.getByRole("heading", { name: struggleText.page(index) }),
      ).toBeVisible();
      for (const edit of EDITS)
        await player.press(button(page, struggleText.edits[edit]));
      await player.checkpoint(`page ${index + 1} edited`);
      const isLast = index === pages.length - 1;
      await player.press(
        button(page, isLast ? struggleText.finish : struggleText.next),
      );
    }
  },
  async fix(player, { mistakes = 0 } = {}) {
    const { page } = player;
    await part(player, parts.assemble);
    for (const [index, build] of builds.entries()) {
      await expect(
        page.getByRole("heading", { name: build.title }),
      ).toBeVisible();
      for (const slot of build.slots)
        await place(player, build, slot.id, slot.answer);
      if (index < mistakes) {
        const slot = find(build.slots, () => true);
        const stranger = find(
          build.tray,
          (piece) => !build.slots.some(({ answer }) => answer === piece),
        );
        await place(player, build, slot.id, stranger);
        await checkWrong(player);
        await place(player, build, slot.id, slot.answer);
      }
      await player.checkpoint(build.title);
      await solve(player);
    }

    await part(player, parts.edit);
    await player.choose(radio(page, find(styleOptions, () => true).label));
    await player.press(button(page, editText.save));
    await player.checkpoint("atom saved");
    await goOn(player);

    await part(player, parts.sort);
    await sort(
      player,
      sortItems,
      ({ id }) =>
        find(sortGroups, ({ value }) => value === sortRules[id].answer).label,
    );
  },
};
