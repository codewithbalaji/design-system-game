import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Button } from "../Button/Button";
import { Tooltip } from "./Tooltip";

it("describes its control on focus and closes with Escape", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <Tooltip content="Stars stay the same">
      <Button>Play again</Button>
    </Tooltip>,
  );
  expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  await user.tab();
  const button = screen.getByRole("button", { name: "Play again" });
  expect(screen.getByRole("tooltip")).toHaveTextContent("Stars stay the same");
  expect(button).toHaveAccessibleDescription("Stars stay the same");
  await expectNoAxeViolations(container);

  await user.keyboard("{Escape}");
  expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  expect(button).toHaveFocus();
});
