import { expect } from "@playwright/test";
import {
  content,
  fixText,
  MONTHS,
  reviewText,
  struggleText,
} from "../../src/levels/15-running-the-system/content";
import { bestOption } from "../../src/levels/15-running-the-system/logic";
import type { LevelDriver } from "./driver";
import { button, radio, type Player, visibleText } from "./player";

type Option = (typeof MONTHS)[number]["options"][number];

/** Plays six months and stops at the review. */
export async function sixMonths(player: Player, options: readonly Option[]) {
  const { page } = player;
  for (const [index, option] of options.entries()) {
    const heading = (name: string) =>
      page.getByRole("heading", { name, exact: true });
    await expect(heading(fixText.month(index + 1))).toBeVisible();
    await player.choose(radio(page, option.label));
    await player.press(button(page, fixText.decide));
    await expect(heading(fixText.happened(index + 1))).toBeFocused();
    await expect(visibleText(page, option.reason)).toBeVisible();
    if (index === 0) await player.checkpoint("the first month");
    const isLast = index === options.length - 1;
    await player.press(button(page, isLast ? fixText.toReview : fixText.next));
  }
  await expect(
    page.getByRole("heading", { name: reviewText.heading }),
  ).toBeFocused();
}

export const level15: LevelDriver = {
  content,
  async struggle(player) {
    const { page } = player;
    await player.press(button(page, struggleText.announce));
    await expect(
      page.getByRole("heading", { name: struggleText.later }),
    ).toBeFocused();
    await player.checkpoint("one month later");
    await player.press(button(page, struggleText.continue));
  },
  async fix(player) {
    await sixMonths(player, MONTHS.map(bestOption));
    await player.checkpoint("the review");
    await player.press(button(player.page, reviewText.finish));
  },
};
