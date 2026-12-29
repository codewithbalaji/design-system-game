import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Switch, type SwitchProps } from "./Switch";

function Example(props: Partial<SwitchProps>) {
  const [checked, setChecked] = useState(false);
  return (
    <Switch
      label="Hide the timer"
      description="In levels with a clock"
      checked={checked}
      onCheckedChange={setChecked}
      {...props}
    />
  );
}

it("has a name and description, and works with the keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(<Example />);
  const control = screen.getByRole("switch", { name: "Hide the timer" });
  expect(control).toHaveAccessibleDescription("In levels with a clock");
  expect(control).not.toBeChecked();
  await user.tab();
  expect(control).toHaveFocus();
  await user.keyboard(" ");
  expect(control).toBeChecked();
  await user.keyboard("{Enter}");
  expect(control).not.toBeChecked();
  await expectNoAxeViolations(container);
});

it("toggles once when the label is clicked, and never when disabled", async () => {
  const user = userEvent.setup();
  const onCheckedChange = vi.fn();
  const { rerender } = render(<Example onCheckedChange={onCheckedChange} />);
  await user.click(screen.getByText("Hide the timer"));
  expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);

  rerender(<Example disabled onCheckedChange={onCheckedChange} />);
  await user.click(screen.getByText("Hide the timer"));
  expect(onCheckedChange).toHaveBeenCalledOnce();
});
