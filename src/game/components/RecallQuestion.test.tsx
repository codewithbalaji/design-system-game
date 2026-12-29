import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { LiveRegion } from "./LiveRegion";
import { RecallQuestion } from "./RecallQuestion";

const recall = {
  question: "What is missing?",
  correct: "Guidelines",
  wrong: ["Tokens", "More components"],
  why: "The parts exist, but not the rule.",
};

it("explains a wrong answer, allows a retry and confirms the right one", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <LiveRegion>
      <RecallQuestion recall={recall} />
    </LiveRegion>,
  );
  const check = screen.getByRole("button", { name: "Check answer" });
  expect(check).toBeDisabled();
  expect(
    screen.getByRole("radiogroup", { name: recall.question }),
  ).toBeVisible();

  await user.click(screen.getByRole("radio", { name: "Tokens" }));
  await user.click(check);
  expect(screen.getByText("It's not “Tokens”")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent(recall.why);
  await expectNoAxeViolations(container);

  await user.click(screen.getByRole("radio", { name: "Guidelines" }));
  expect(screen.queryByText("It's not “Tokens”")).not.toBeInTheDocument();
  await user.tab();
  expect(check).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByText("That's right")).toBeVisible();
  expect(check).toHaveFocus();
  await expectNoAxeViolations(container);
});

it("keeps the order of the answers while the player tries", async () => {
  const user = userEvent.setup();
  render(<RecallQuestion recall={recall} />);
  const order = () =>
    screen
      .getAllByRole("radio")
      .map((r) => r.ariaLabel ?? r.getAttribute("value"));
  const before = order();
  await user.click(screen.getByRole("radio", { name: "Tokens" }));
  await user.click(screen.getByRole("button"));
  expect(order()).toEqual(before);
});
