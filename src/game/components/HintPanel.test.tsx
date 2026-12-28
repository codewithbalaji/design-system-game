import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { HintPanel } from "./HintPanel";
import { LiveRegion } from "./LiveRegion";

function Harness({ used = false }) {
  const [shown, setShown] = useState(0);
  return (
    <LiveRegion>
      <HintPanel
        hints={["First nudge.", "Almost the answer."]}
        shown={shown}
        hintUsed={used || shown > 0}
        onShowNext={() => setShown(shown + 1)}
      />
    </LiveRegion>
  );
}

it("states the cost before the first hint, then opens one hint at a time", async () => {
  const user = userEvent.setup();
  const { container } = render(<Harness />);
  const show = screen.getByRole("button", { name: "Show a hint" });
  expect(show).toHaveAccessibleDescription(/limits this attempt to 2 stars/);
  expect(screen.queryByText("First nudge.")).not.toBeInTheDocument();

  await user.tab();
  await user.keyboard("{Enter}");
  expect(screen.getByText("First nudge.")).toBeVisible();
  expect(screen.queryByText("Almost the answer.")).not.toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Hint 1: First nudge.");
  await expectNoAxeViolations(container);

  // The same button now opens the second hint, and then goes away.
  await user.keyboard("{Enter}");
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  expect(screen.getAllByRole("listitem")[1]).toHaveFocus();
  await expectNoAxeViolations(container);
});

it("does not warn again after a refresh", () => {
  render(<Harness used />);
  expect(screen.queryByText(/limits this attempt/)).not.toBeInTheDocument();
  expect(screen.getByText(/You used a hint/)).toBeVisible();
  expect(screen.getByRole("button", { name: "Show a hint" })).toBeVisible();
});
