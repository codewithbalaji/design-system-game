import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  builds,
  editText,
  pieceNames,
  sortGroups,
  sortItems,
  sortRules,
  struggleText,
  styleOptions,
  type PieceId,
} from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;

function lastOf<T>(list: T[]): T {
  const last = list.at(-1);
  if (last === undefined) throw new Error("Empty list");
  return last;
}

function setup(Scene: typeof Fix) {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const view = render(<Scene onMistake={onMistake} onComplete={onComplete} />);
  const user = userEvent.setup();
  const press = (name: string | RegExp) =>
    user.click(screen.getByRole("button", { name }));
  return { ...view, user, press, onMistake, onComplete };
}

it("Struggle can be skipped after two pages", async () => {
  const { press, container, onComplete } = setup(Struggle);
  for (const page of [0, 1]) {
    expect(screen.queryByText(struggleText.skipRest)).toBeNull();
    expect(screen.getByText(struggleText.page(page))).toBeVisible();
    for (const label of Object.values(struggleText.edits)) await press(label);
    if (page === 0) await press(struggleText.next);
  }
  await expectNoAxeViolations(container);
  await press(struggleText.skipRest);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Struggle can be finished page by page", async () => {
  const { press, onComplete } = setup(Struggle);
  for (let page = 0; page < 5; page++) {
    for (const label of Object.values(struggleText.edits)) await press(label);
    await press(page < 4 ? struggleText.next : struggleText.finish);
  }
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Fix: builds, edits and sorts, and counts mistakes", async () => {
  const { user, press, container, onMistake, onComplete } = setup(Fix);
  const pick = (piece: PieceId) =>
    user.click(
      screen.getByRole("button", {
        name: (name) =>
          name === pieceNames[piece] ||
          name === `${pieceNames[piece]} (placed)`,
      }),
    );

  for (const [index, build] of builds.entries()) {
    expect(screen.getByRole("button", { name: "Check answer" })).toBeDisabled();
    for (const slot of build.slots) {
      await pick(slot.answer);
      await press(new RegExp(slot.label));
    }
    if (index === 0) {
      // Swap one piece for one that doesn't belong, then put it right.
      const slot = lastOf(build.slots);
      await pick("logo");
      await press(new RegExp(slot.label));
      await press("Check answer");
      expect(screen.getByText(build.wrongPiece.logo ?? "")).toBeVisible();
      expect(onMistake).toHaveBeenCalledTimes(1);
      await expectNoAxeViolations(container);
      await pick(slot.answer);
      await press(new RegExp(slot.label));
    }
    await press("Check answer");
    expect(screen.getByText(build.done)).toBeVisible();
    await press("Continue");
  }

  await user.click(
    screen.getByRole("radio", { name: lastOf(styleOptions).label }),
  );
  await press(editText.save);
  expect(screen.getByText(editText.done(15))).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  const placeIn = (group: string) =>
    user.click(
      within(screen.getByRole("group", { name: group })).getByRole("button"),
    );
  const nameOf = (value: string) =>
    sortGroups.find((group) => group.value === value)?.label ?? "";

  await press(/^Avatar/);
  await placeIn("Page");
  expect(screen.getByText(sortRules.avatar.wrong.page ?? "")).toBeVisible();
  expect(onMistake).toHaveBeenCalledTimes(2);
  expect(screen.getByText("Page?")).toBeInTheDocument();
  await press(/^Avatar/); // Unselect, so the loop below starts clean.

  for (const item of sortItems) {
    await press(new RegExp(`^${item.label}`));
    // The second accepted answer is not a mistake.
    await placeIn(
      item.id === "commentBox" ? "Organism" : nameOf(sortRules[item.id].answer),
    );
    if (item.id === "commentBox")
      expect(screen.getByText(/^Fair choice/)).toBeVisible();
  }
  expect(screen.queryByText("Page?")).toBeNull();
  await expectNoAxeViolations(container);
  expect(onMistake).toHaveBeenCalledTimes(2);
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("the concept visual has no accessibility problems", async () => {
  const { container } = render(<ConceptVisual />);
  expect(screen.getAllByRole("listitem").length).toBe(5);
  await expectNoAxeViolations(container);
});
