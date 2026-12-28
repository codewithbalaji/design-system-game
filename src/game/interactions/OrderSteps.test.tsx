import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { OrderSteps } from ".";
import { play } from "./testUtils";

it("is played with the keyboard, and focus follows the step", async () => {
  const onMistake = vi.fn();
  const onSolved = vi.fn();
  const game = play(
    <OrderSteps
      legend="Put the steps in order"
      steps={[
        { id: "build", label: "Build" },
        { id: "audit", label: "Audit" },
        { id: "plan", label: "Plan" },
      ]}
      check={(ids) =>
        ids.join() === "audit,plan,build"
          ? { correct: true, text: "First look, then build." }
          : { correct: false, text: "You built before you knew what." }
      }
      onMistake={onMistake}
      onSolved={onSolved}
    />,
  );
  const button = (name: string) => screen.getByRole("button", { name });
  const order = () =>
    screen.getAllByRole("listitem").map((row) => row.textContent);

  expect(
    screen.getByRole("list", { name: "Put the steps in order" }),
  ).toBeVisible();
  expect(button("Move up: Build")).toBeDisabled();
  expect(button("Move down: Plan")).toBeDisabled();
  await expectNoAxeViolations(game.container);

  await game.press("button", "Check answer");
  await game.user.keyboard("{Enter}");
  expect(onMistake).toHaveBeenCalledOnce();
  game.announced("Not quite. You built before you knew what.");
  await expectNoAxeViolations(game.container);

  button("Move down: Build").focus();
  await game.user.keyboard("{Enter}");
  expect(order()).toEqual(["1Audit", "2Build", "3Plan"]);
  game.announced("Build is now number 2 of 3.");
  expect(button("Move down: Build")).toHaveFocus();
  expect(screen.queryByText("Not quite")).not.toBeInTheDocument();

  // At the bottom "Move down" is disabled, so focus goes to "Move up".
  await game.user.keyboard("{Enter}");
  expect(order()).toEqual(["1Audit", "2Plan", "3Build"]);
  expect(button("Move down: Build")).toBeDisabled();
  expect(button("Move up: Build")).toHaveFocus();

  await game.press("button", "Check answer");
  game.announced("That's right. First look, then build.");
  expect(button("Continue")).toHaveFocus();
  expect(
    screen.queryByRole("button", { name: /Move/ }),
  ).not.toBeInTheDocument();
  await expectNoAxeViolations(game.container);
  await game.user.keyboard("{Enter}");
  expect(onSolved).toHaveBeenCalledOnce();
  expect(onMistake).toHaveBeenCalledOnce();
});
