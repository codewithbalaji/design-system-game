import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { ChooseOne, Parts } from ".";
import { play } from "./testUtils";

const part = (id: string, title: string) => ({
  id,
  title,
  render: (next: () => void) => (
    <ChooseOne
      legend={`Question ${id}`}
      options={[{ value: id, label: `Answer ${id}` }]}
      check={() => ({ correct: true, text: "Yes." })}
      onMistake={() => {}}
      onSolved={next}
    />
  ),
});

it("runs its parts in order and moves focus to each new one", async () => {
  const onComplete = vi.fn();
  const game = play(
    <Parts
      parts={[part("a", "Colors"), part("b", "Buttons")]}
      onComplete={onComplete}
    />,
  );
  const first = screen.getByRole("heading", { name: "Part 1 of 2: Colors" });
  expect(first).not.toHaveFocus();
  await expectNoAxeViolations(game.container);

  await game.pick("Answer a");
  await game.press("button", "Check answer");
  await game.press("button", "Continue");
  expect(
    screen.getByRole("heading", { name: "Part 2 of 2: Buttons" }),
  ).toHaveFocus();
  expect(screen.getByRole("radio", { name: "Answer b" })).not.toBeChecked();
  expect(onComplete).not.toHaveBeenCalled();

  await game.pick("Answer b");
  await game.press("button", "Check answer");
  await game.user.keyboard("{Enter}");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("leaves out the count for a single part", () => {
  play(<Parts parts={[part("a", "Colors")]} onComplete={() => {}} />);
  expect(screen.getByRole("heading", { name: "Colors" })).toBeVisible();
});
