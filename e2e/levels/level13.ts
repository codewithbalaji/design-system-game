import { expect } from "@playwright/test";
import {
  apiText,
  checkoutText,
  content,
  controlsText,
  modalText,
  partTitles,
  payText,
  statesText,
  struggleText,
} from "../../src/levels/13-core-components/content";
import { checkApi } from "../../src/levels/13-core-components/logic";
import type { LevelDriver } from "./driver";
import {
  check,
  checkWrong,
  chooseOne,
  goOn,
  matchPairs,
  order,
  part,
} from "./interactions";
import { button, checkbox, find, visibleText } from "./player";

export const level13: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    // The second round puts Pay last. Nothing on the screen says so.
    for (let i = 0; i < 8; i++)
      await player.press(button(page, struggleText.next));
    await player.press(button(page, struggleText.press));
    await expect(
      page.getByRole("region", { name: struggleText.region }),
    ).toContainText(struggleText.paidOnce);
    await player.press(button(page, struggleText.press));
    await player.checkpoint("paid twice");
    await player.press(button(page, struggleText.continue));
  },
  async fix(player, { mistakes = 0 } = {}) {
    const { page } = player;
    await part(player, partTitles.states);
    const needed = statesText.missing.map(
      ({ id }) => find(statesText.options, ({ value }) => value === id).label,
    );
    for (const [index, label] of needed.entries()) {
      await player.toggle(checkbox(page, label));
      if (index === 0 && mistakes > 0) await checkWrong(player);
    }
    await check(player);
    await goOn(player);

    const checkout = page.getByRole("region", { name: payText.region });
    await player.pressTwice(button(checkout, checkoutText.pay));
    await expect(visibleText(checkout, payText.ignored(2))).toBeVisible();
    await expect(visibleText(checkout, payText.done)).toBeVisible();
    await player.checkpoint("paid once");
    await player.press(button(page, payText.continue));

    await part(player, partTitles.controls);
    await matchPairs(
      player,
      controlsText.needs,
      ({ id }) =>
        find(
          controlsText.controls,
          ({ value }) => value === controlsText.answers[id],
        ).label,
      { targets: [], mistakes: 0 },
    );

    await part(player, partTitles.modal);
    await order(player, modalText.steps, modalText.answer);

    await part(player, partTitles.api);
    await chooseOne(
      player,
      find(apiText.options, ({ value }) => checkApi(value).correct).label,
    );
  },
};
