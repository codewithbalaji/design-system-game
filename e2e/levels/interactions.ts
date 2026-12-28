import { expect } from "@playwright/test";
import { interactionText as text } from "../../src/game/interactions/text";
import {
  button,
  find,
  radio,
  startsWith,
  type Player,
  visibleText,
} from "./player";

/** Drivers for the shared interactions in src/game/interactions. */

interface Labelled {
  id: string;
  label: string;
}

/** The heading of one part of a Fix. */
export async function part(player: Player, title: string) {
  await expect(
    player.page.getByRole("heading", { level: 3, name: title }),
  ).toBeVisible();
  await player.checkpoint(title);
}

const right = (player: Player) => visibleText(player.page, text.right);
const wrong = (player: Player) => visibleText(player.page, text.wrong);

export const check = (player: Player) =>
  player.press(button(player.page, text.check));

export const goOn = (player: Player) =>
  player.press(button(player.page, text.next));

export async function checkWrong(player: Player) {
  await check(player);
  await expect(wrong(player)).toBeVisible();
  await player.checkpoint("wrong answer");
}

/** Checks a right answer and continues. */
export async function solve(player: Player) {
  await check(player);
  await expect(right(player)).toBeVisible();
  await expect(wrong(player)).toHaveCount(0);
  await goOn(player);
}

/** ChooseOne. `mistake` is a wrong answer to give first. */
export async function chooseOne(
  player: Player,
  answer: string,
  mistake?: string,
) {
  if (mistake !== undefined) {
    await player.choose(radio(player.page, mistake));
    await checkWrong(player);
  }
  await player.choose(radio(player.page, answer));
  await solve(player);
}

/** MatchPairs asks for the items in a random order. Mistakes are made on the first ones. */
export async function matchPairs<Item extends Labelled>(
  player: Player,
  items: readonly Item[],
  answer: (item: Item) => string,
  { targets, mistakes }: { targets: string[]; mistakes: number },
) {
  for (let turn = 1; turn <= items.length; turn++) {
    const progress = `${text.progress(turn, items.length)}: `;
    const group = player.page.getByRole("group", {
      name: startsWith(progress),
    });
    const name = await group.getAttribute("aria-label");
    const item = find(items, ({ label }) => name === progress + label);
    await chooseOne(
      player,
      answer(item),
      turn <= mistakes
        ? find(targets, (target) => target !== answer(item))
        : undefined,
    );
  }
}

/** SortIntoGroups. Takes the items in the order on the page. */
export async function sort<Item extends Labelled>(
  player: Player,
  items: readonly Item[],
  answer: (item: Item) => string,
  mistake?: (item: Item) => string,
) {
  const { page } = player;
  const list = page.getByRole("list", { name: text.sort.items, exact: true });
  const place = (group: string) =>
    player.press(button(page, text.sort.placeIn(group)));

  for (let left = items.length; left > 0; left--) {
    await expect(visibleText(page, text.sort.remaining(left))).toBeVisible();
    const first = list.getByRole("button").first();
    const name =
      (await first.getAttribute("aria-label")) ?? (await first.innerText());
    const item = find(items, ({ label }) => startsWith(label).test(name));
    await player.press(first);
    if (mistake && left === items.length) {
      await place(mistake(item));
      await expect(wrong(player)).toBeVisible();
      await player.checkpoint("wrong answer");
    }
    await place(answer(item));
    await expect(right(player)).toBeVisible();
  }
  await player.checkpoint("everything sorted");
  await goOn(player);
}

/** OrderSteps, from the starting order to the answer. */
export async function order(
  player: Player,
  steps: readonly Labelled[],
  answer: readonly string[],
) {
  const now = steps.map(({ id }) => id);
  for (const [target, id] of answer.entries()) {
    const { label } = find(steps, (step) => step.id === id);
    while (now.indexOf(id) > target) {
      const at = now.indexOf(id);
      now.splice(at, 1);
      now.splice(at - 1, 0, id);
      await player.press(button(player.page, text.order.up(label)));
      await expect(player.page.getByTestId("live-region")).toContainText(
        text.order.moved(label, at, steps.length),
      );
    }
  }
  await solve(player);
}
