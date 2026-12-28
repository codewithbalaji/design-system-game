import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GameProvider } from "@/game/state/GameContext";
import { createDefaultSave } from "@/game/storage/defaults";
import { SAVE_KEY } from "@/game/storage/storage";
import { expectNoAxeViolations } from "@/test/axe";
import { screens } from "./content";
import { clearHandEdits, saveHandEdits } from "./handEdits";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
const press = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("button", { name }));
const recolor = async (count: number) => {
  // One query for all screens. Finding each by name is slow on a busy machine.
  for (const button of screen.getAllByRole("button").slice(0, count))
    await userEvent.click(button);
};

afterEach(() => {
  vi.useRealTimers();
  clearHandEdits();
});

function renderStruggle(hideTimer = false) {
  const save = createDefaultSave();
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({ ...save, settings: { ...save.settings, hideTimer } }),
  );
  const onComplete = vi.fn();
  const view = render(
    <GameProvider levels={[]}>
      <Struggle onMistake={vi.fn()} onComplete={onComplete} />
    </GameProvider>,
  );
  return { ...view, onComplete };
}

describe("Struggle", () => {
  it("reveals two missed places after all 12 screens", async () => {
    const { container, onComplete } = renderStruggle();
    await expectNoAxeViolations(container);
    expect(screen.getByRole("button", { name: "I'm finished" })).toBeDisabled();
    await recolor(12);
    await press("I'm finished");
    expect(
      screen.getByRole("heading", { name: /Two places still use/ }),
    ).toHaveFocus();
    expect(screen.getAllByText("Missed")).toHaveLength(2);
    expect(screen.queryByText(/You also left/)).toBeNull();
    await expectNoAxeViolations(container);
    await press("Continue");
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("offers to skip the rest after 5 screens", async () => {
    renderStruggle();
    await recolor(4);
    expect(screen.queryByRole("button", { name: "Skip the rest" })).toBeNull();
    // A second press on a finished screen is not another edit.
    await press(/^Projects/);
    expect(screen.getByText("4 of 12 screens recolored")).toBeVisible();
    await press(/^Team/);
    await press("Skip the rest");
    expect(screen.getByText(/You also left 7 screens/)).toBeVisible();
  });

  it("counts time up, and stops at the end", () => {
    vi.useFakeTimers();
    renderStruggle();
    act(() => vi.advanceTimersByTime(65_000));
    expect(screen.getByRole("timer")).toHaveTextContent("1:05");
    for (const { name } of screens)
      fireEvent.click(
        screen.getByRole("button", { name: new RegExp(`^${name}`) }),
      );
    fireEvent.click(screen.getByRole("button", { name: "I'm finished" }));
    act(() => vi.advanceTimersByTime(9_000));
    expect(screen.getByText("This took you 1:05.")).toBeVisible();
  });

  it("hides time when the setting is on", async () => {
    renderStruggle(true);
    expect(screen.queryByRole("timer")).toBeNull();
    await recolor(12);
    await press("I'm finished");
    expect(screen.queryByText(/took you/)).toBeNull();
  });
});

describe("Fix", () => {
  it("plays to the end and counts mistakes", async () => {
    const onMistake = vi.fn();
    const onComplete = vi.fn();
    const { container } = render(
      <Fix onMistake={onMistake} onComplete={onComplete} />,
    );
    expect(screen.getAllByText("Still orange")).toHaveLength(2);
    await expectNoAxeViolations(container);
    await press("Change color-primary to blue");
    expect(screen.getAllByText("Updated")).toHaveLength(2);
    expect(screen.getByText("By hand, typically")).toBeVisible();
    expect(screen.getByText("12 edits, 2 missed")).toBeVisible();
    expect(screen.getByText("1 edit, 0 missed")).toBeVisible();
    await press("Continue");

    const answer = async (name: string) => {
      await userEvent.click(screen.getByRole("radio", { name }));
      await press("Check answer");
    };
    await answer("A full design system");
    expect(screen.getByText(/The event is over/)).toBeVisible();
    expect(screen.getByText("Very high")).toBeVisible();
    expect(onMistake).toHaveBeenCalledOnce();
    await answer("An existing library, or simple styles");
    await expectNoAxeViolations(container);
    await press("Continue");
    expect(screen.getByText("Nothing chosen yet")).toBeVisible();
    await answer("A few tokens + an existing library");
    await press("Continue");
    await answer("A full design system");
    expect(onComplete).not.toHaveBeenCalled();
    await press("Continue");
    expect(onComplete).toHaveBeenCalledOnce();
    expect(onMistake).toHaveBeenCalledOnce();
  });

  it("compares with the player's own count", async () => {
    saveHandEdits(5);
    render(<Fix onMistake={vi.fn()} onComplete={vi.fn()} />);
    await press("Change color-primary to blue");
    expect(screen.getByText("Your way by hand")).toBeVisible();
    expect(screen.getByText("5 edits, 9 missed")).toBeVisible();
  });
});

it("shows the concept without accessibility problems", async () => {
  const { container } = render(<ConceptVisual />);
  await expectNoAxeViolations(container);
});

it("Result: compares every place with the color in labelled pictures nobody can operate", async () => {
  if (!Before || !After) throw new Error("Before and After expected");
  const { container } = render(
    <>
      <Before />
      <After />
    </>,
  );
  const [before, after] = screen.getAllByRole("figure", {
    name: /^Simulation: /,
  });
  if (!before || !after) throw new Error("Two pictures expected");
  for (const picture of [before, after])
    expect(picture.querySelector("[data-simulation]")).toHaveAttribute("inert");
  expect(within(before).getAllByText(/old color/)).toHaveLength(12);
  expect(within(before).getAllByText("Still orange")).toHaveLength(2);
  expect(within(after).getAllByText(/new color/)).toHaveLength(12);
  expect(within(after).getAllByText("Updated")).toHaveLength(2);
  await expectNoAxeViolations(container);
});
