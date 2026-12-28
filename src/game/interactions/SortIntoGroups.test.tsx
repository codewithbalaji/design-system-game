import { screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { SortIntoGroups } from ".";
import { play } from "./testUtils";

const answers: Record<string, string> = {
  blue: "tokens",
  gap: "tokens",
  card: "components",
};

function setup() {
  const props = { onMistake: vi.fn(), onSolved: vi.fn(), onPlaced: vi.fn() };
  const game = play(
    <SortIntoGroups
      legend="Sort the parts"
      items={[
        { id: "blue", label: "Brand blue", detail: "A color" },
        { id: "gap", label: "Card gap" },
        { id: "card", label: "Task card" },
      ]}
      groups={[
        { value: "tokens", label: "Tokens", description: "Named values" },
        { value: "components", label: "Components" },
      ]}
      shuffle={false}
      check={(item, group) =>
        answers[item] === group
          ? { correct: true, text: "It fits." }
          : { correct: false, text: "It is a value, not a part." }
      }
      {...props}
    />,
  );
  return { ...game, ...props };
}

const item = (name: string) => screen.getByRole("button", { name });

it("is played with the keyboard and keeps a wrongly placed item selected", async () => {
  const game = setup();
  await expectNoAxeViolations(game.container);
  expect(item("Brand blue")).toHaveAccessibleDescription("A color");

  await game.press("button", "Brand blue");
  expect(item("Brand blue")).toHaveAttribute("aria-pressed", "true");
  await game.press("button", "Place here: Components");
  await game.user.keyboard("{Enter}");
  expect(game.onMistake).toHaveBeenCalledOnce();
  expect(item("Brand blue")).toHaveAttribute("aria-pressed", "true");
  expect(item("Place here: Components")).toHaveFocus();
  game.announced("Not quite. It is a value, not a part.");
  const components = screen.getByRole("group", { name: "Components" });
  expect(within(components).getByText("Not quite")).toBeVisible();
  await expectNoAxeViolations(game.container);

  await game.press("button", "Place here: Tokens");
  expect(game.onPlaced).toHaveBeenCalledExactlyOnceWith("blue", "tokens");
  game.announced("That's right. It fits. 2 items left.");
  expect(
    screen.queryByRole("button", { name: "Brand blue" }),
  ).not.toBeInTheDocument();
  const tokens = screen.getByRole("group", { name: "Tokens" });
  expect(within(tokens).getByText("Brand blue")).toBeVisible();
  expect(item("Card gap")).toHaveFocus();

  await game.press("button", "Card gap");
  await game.press("button", "Place here: Tokens");
  expect(item("Task card")).toHaveFocus();
  await game.press("button", "Task card");
  await game.press("button", "Place here: Components");
  expect(item("Continue")).toHaveFocus();
  expect(screen.getByText("It fits.")).toBeVisible();
  await expectNoAxeViolations(game.container);
  expect(game.onSolved).not.toHaveBeenCalled();
  await game.user.keyboard("{Enter}");
  expect(game.onSolved).toHaveBeenCalledExactlyOnceWith({
    firstTry: 2,
    total: 3,
  });
  expect(game.onMistake).toHaveBeenCalledOnce();
});

it("asks for an item first, without counting a mistake", async () => {
  const game = setup();
  await game.press("button", "Place here: Tokens");
  game.announced("Select an item first");
  expect(game.onMistake).not.toHaveBeenCalled();
  await game.user.click(item("Card gap"));
  await game.user.click(item("Card gap"));
  expect(item("Card gap")).toHaveAttribute("aria-pressed", "false");
});
