import { expect } from "@playwright/test";
import {
  assignText,
  content,
  MAX_ROLES,
  parts,
  people,
  questions,
  roles,
  SEATS,
  struggleText,
} from "../../src/levels/05-stakeholders/content";
import type { LevelDriver } from "./driver";
import { goOn, matchPairs, part } from "./interactions";
import { button, find, startsWith, visibleText } from "./player";

export const level05: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    for (const { name } of roles.slice(0, SEATS))
      await player.press(button(page, name));
    await player.press(button(page, struggleText.build));
    await expect(
      page.getByRole("heading", { name: struggleText.tryHeading }),
    ).toBeFocused();
    await player.press(button(page, struggleText.pressTab));
    await expect(
      visibleText(page, struggleText.outcomes.focusBehind),
    ).toBeVisible();
    await player.checkpoint("modal built");
    await player.press(button(page, struggleText.continue));
  },
  async fix(player, { mistakes = 0 } = {}) {
    const { page } = player;
    await part(player, parts.assign);
    for (const [index, role] of roles.entries()) {
      const person = find(
        people,
        (other) => people.indexOf(other) === Math.floor(index / MAX_ROLES),
      );
      await player.press(button(page, startsWith(role.name)));
      if (index === 0) await player.checkpoint("role selected");
      await player.press(
        page.getByRole("button", {
          name: new RegExp(
            `^${assignText.give} ?${assignText.giveTo(person.name)}$`,
          ),
        }),
      );
      if (index < roles.length - 1)
        await expect(
          visibleText(page, assignText.covered(index + 1)),
        ).toBeVisible();
    }
    await player.checkpoint("all roles covered");
    await goOn(player);

    await part(player, parts.match);
    await matchPairs(
      player,
      questions,
      ({ answer }) => find(roles, ({ id }) => id === answer).name,
      { targets: roles.map(({ name }) => name), mistakes },
    );
  },
};
