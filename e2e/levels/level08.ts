import { expect } from "@playwright/test";
import {
  answers,
  buttons,
  buttonsText,
  checklistText,
  content,
  dateOptions,
  dateText,
  groups,
  labelOptions,
  labelText,
  regions,
  regionText,
  struggleText,
} from "../../src/levels/08-visual-audit/content";
import {
  checkButton,
  checkDates,
  checkLabel,
} from "../../src/levels/08-visual-audit/logic";
import type { LevelDriver } from "./driver";
import { chooseOne, part, sort } from "./interactions";
import { button, find, radio, visibleText } from "./player";

export const level08: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    await player.press(button(page, struggleText.merge));
    await expect(
      visibleText(page, struggleText.consequencesTitle),
    ).toBeVisible();
    await player.checkpoint("everything merged");
    await player.press(button(page, struggleText.done));
  },
  async fix(player, { mistakes = 0 } = {}) {
    const { page } = player;
    await part(player, buttonsText.title);
    await sort(
      player,
      buttons,
      ({ kind }) => find(groups, ({ value }) => value === answers[kind]).label,
      mistakes > 0
        ? ({ id }) =>
            find(groups, ({ value }) => !checkButton(id, value).correct).label
        : undefined,
    );

    await part(player, dateText.title);
    await chooseOne(
      player,
      find(dateOptions, ({ value }) => checkDates(value).correct).label,
    );

    await part(player, regionText.title);
    for (const { value, label } of regions) {
      await player.choose(radio(page, label));
      await expect(visibleText(page, regionText.call(value))).toBeVisible();
    }
    await player.press(button(page, regionText.next));

    await part(player, labelText.title);
    await chooseOne(
      player,
      find(labelOptions, ({ value }) => checkLabel(value).correct).label,
    );

    await part(player, checklistText.title);
    await player.press(button(page, checklistText.done));
  },
};
