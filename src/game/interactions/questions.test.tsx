import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { ChooseOne, MatchPairs, PickMany } from ".";
import { play } from "./testUtils";

const options = [
  { value: "tokens", label: "Tokens" },
  { value: "components", label: "Components" },
  { value: "guidelines", label: "Guidelines" },
];

describe("ChooseOne", () => {
  function setup() {
    const props = {
      onMistake: vi.fn(),
      onSolved: vi.fn(),
      onSelect: vi.fn(),
    };
    const game = play(
      <ChooseOne
        legend="What is missing?"
        options={options}
        check={(value) =>
          value === "guidelines"
            ? { correct: true, text: "Now everyone knows the rule." }
            : { correct: false, text: "Plank already has those." }
        }
        {...props}
      />,
    );
    return { ...game, ...props };
  }

  it("is played with the keyboard: wrong, right, continue", async () => {
    const game = setup();
    const { container, onMistake, onSolved, onSelect } = game;
    expect(
      screen.getByRole("radiogroup", { name: "What is missing?" }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Check answer" })).toBeDisabled();

    await game.pick("Tokens");
    expect(onSelect).toHaveBeenLastCalledWith("tokens");
    await game.press("button", "Check answer");
    expect(screen.getByText("Not quite")).toBeVisible();
    game.announced("Not quite. Plank already has those.");
    expect(screen.getByRole("button", { name: "Check answer" })).toHaveFocus();
    await expectNoAxeViolations(container);

    // The same answer again is the same mistake.
    await game.user.keyboard("{Enter}");
    expect(onMistake).toHaveBeenCalledOnce();

    await game.pick("Guidelines");
    expect(screen.queryByText("Not quite")).not.toBeInTheDocument();
    await game.press("button", "Check answer");
    game.announced("That's right. Now everyone knows the rule.");
    expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
    expect(screen.getByRole("radio", { name: "Guidelines" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Tokens" })).toBeDisabled();
    expect(onSolved).not.toHaveBeenCalled();
    await expectNoAxeViolations(container);

    await game.user.keyboard("{Enter}");
    expect(onSolved).toHaveBeenCalledExactlyOnceWith("guidelines");
    expect(onMistake).toHaveBeenCalledOnce();
  });

  it("counts every wrong answer the player submits", async () => {
    const game = setup();
    for (const name of ["Tokens", "Components", "Tokens"]) {
      await game.user.click(screen.getByRole("radio", { name }));
      await game.user.click(
        screen.getByRole("button", { name: "Check answer" }),
      );
    }
    expect(game.onMistake).toHaveBeenCalledTimes(3);
  });

  it("keeps the given order without shuffling", () => {
    play(
      <ChooseOne
        legend="Pick"
        options={options}
        shuffle={false}
        check={() => ({ correct: true, text: "" })}
        onMistake={vi.fn()}
        onSolved={vi.fn()}
      />,
    );
    expect(
      screen.getAllByRole("radio").map((radio) => radio.getAttribute("value")),
    ).toEqual(["tokens", "components", "guidelines"]);
  });
});

it("PickMany is played with the keyboard and reports values in option order", async () => {
  const onMistake = vi.fn();
  const onSolved = vi.fn();
  const onSelect = vi.fn();
  const game = play(
    <PickMany
      legend="Which are part of it?"
      options={options}
      check={(values) =>
        values.length === 2 && !values.includes("components")
          ? { correct: true, text: "Both are needed." }
          : { correct: false, text: "One is missing." }
      }
      onMistake={onMistake}
      onSolved={onSolved}
      onSelect={onSelect}
    />,
  );
  expect(
    screen.getByRole("group", { name: "Which are part of it?" }),
  ).toBeVisible();
  const check = screen.getByRole("button", { name: "Check answer" });
  expect(check).toBeDisabled();

  await game.press("checkbox", "Guidelines");
  await game.press("button", "Check answer");
  await game.user.keyboard("{Enter}");
  game.announced("Not quite. One is missing.");
  expect(onMistake).toHaveBeenCalledOnce();
  await expectNoAxeViolations(game.container);

  await game.press("checkbox", "Tokens");
  expect(onSelect).toHaveBeenLastCalledWith(["tokens", "guidelines"]);
  expect(screen.queryByText("One is missing.")).not.toBeInTheDocument();
  await game.press("button", "Check answer");
  game.announced("That's right. Both are needed.");
  expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
  expect(screen.getByRole("checkbox", { name: "Components" })).toBeDisabled();
  await expectNoAxeViolations(game.container);
  await game.user.keyboard("{Enter}");
  expect(onSolved).toHaveBeenCalledExactlyOnceWith(["tokens", "guidelines"]);
  expect(onMistake).toHaveBeenCalledOnce();
});

it("MatchPairs goes item by item, moves focus and counts first tries", async () => {
  const onMistake = vi.fn();
  const onSolved = vi.fn();
  const onMatched = vi.fn();
  const answers: Record<string, string> = {
    blue: "tokens",
    card: "components",
  };
  const game = play(
    <MatchPairs
      legend="Where does it belong?"
      items={[
        { id: "blue", label: "The brand blue", detail: "Used on 3 screens" },
        { id: "card", label: "The task card" },
      ]}
      targets={options}
      shuffle={false}
      check={(item, target) =>
        answers[item] === target
          ? { correct: true, text: `Yes, ${target}.` }
          : { correct: false, text: `No, not ${target}.` }
      }
      onMistake={onMistake}
      onSolved={onSolved}
      onMatched={onMatched}
    />,
  );
  expect(screen.getByText("1 of 2")).toBeVisible();
  expect(screen.getByText("Used on 3 screens")).toBeVisible();
  await expectNoAxeViolations(game.container);

  for (const wrong of ["Guidelines", "Components"]) {
    await game.pick(wrong);
    await game.press("button", "Check answer");
  }
  expect(onMistake).toHaveBeenCalledTimes(2);
  expect(onMatched).not.toHaveBeenCalled();
  await game.pick("Tokens");
  await game.press("button", "Check answer");
  game.announced("That's right. Yes, tokens.");
  expect(onMatched).toHaveBeenCalledExactlyOnceWith("blue", "tokens");
  await game.press("button", "Continue");

  expect(
    screen.getByRole("group", { name: "2 of 2: The task card" }),
  ).toHaveFocus();
  expect(screen.queryByText("Yes, tokens.")).not.toBeInTheDocument();
  for (const radio of screen.getAllByRole("radio")) {
    expect(radio).not.toBeChecked();
    expect(radio).toBeEnabled();
  }
  await game.pick("Components");
  await game.press("button", "Check answer");
  expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
  expect(onSolved).not.toHaveBeenCalled();
  await game.user.keyboard("{Enter}");
  expect(onSolved).toHaveBeenCalledExactlyOnceWith({ firstTry: 1, total: 2 });
});
