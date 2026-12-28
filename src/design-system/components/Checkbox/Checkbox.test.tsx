import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Checkbox, type CheckboxProps } from "./Checkbox";

function Example(props: Partial<CheckboxProps>) {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      label="Guidelines"
      description="Rules for the parts"
      checked={checked}
      onCheckedChange={setChecked}
      {...props}
    />
  );
}

it("has a name and description, and toggles with the keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(<Example />);
  const box = screen.getByRole("checkbox", { name: "Guidelines" });
  expect(box).toHaveAccessibleDescription("Rules for the parts");
  expect(box).not.toBeChecked();
  await user.tab();
  expect(box).toHaveFocus();
  await user.keyboard(" ");
  expect(box).toBeChecked();
  await expectNoAxeViolations(container);
  await user.keyboard(" ");
  expect(box).not.toBeChecked();
});

it("toggles once when the row is clicked", async () => {
  const user = userEvent.setup();
  const onCheckedChange = vi.fn();
  render(<Example onCheckedChange={onCheckedChange} />);
  await user.click(screen.getByText("Rules for the parts"));
  expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
});

it("cannot be changed when disabled", async () => {
  const user = userEvent.setup();
  const onCheckedChange = vi.fn();
  render(<Example disabled onCheckedChange={onCheckedChange} />);
  await user.click(screen.getByText("Guidelines"));
  expect(onCheckedChange).not.toHaveBeenCalled();
});

it("takes part in a form when named", () => {
  const { container } = render(
    <form>
      <Example checked name="guidelines" />
    </form>,
  );
  const form = container.querySelector("form");
  expect(form && new FormData(form).get("guidelines")).toBe("on");
});
