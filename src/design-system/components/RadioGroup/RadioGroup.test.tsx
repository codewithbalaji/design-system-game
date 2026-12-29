import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { RadioGroup, type RadioGroupProps } from "./RadioGroup";

function Example({
  value: initial = null,
  onValueChange,
  ...props
}: Partial<RadioGroupProps>) {
  const [value, setValue] = useState(initial);
  return (
    <RadioGroup
      legend="Theme"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange?.(next);
      }}
      options={[
        { value: "light", label: "Light", description: "Always light" },
        { value: "dark", label: "Dark" },
      ]}
      {...props}
    />
  );
}

it("is a named group with named and described options, none chosen", async () => {
  const { container } = render(<Example />);
  expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
  const light = screen.getByRole("radio", { name: "Light" });
  expect(light).toHaveAccessibleDescription("Always light");
  expect(light).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "Dark" })).not.toBeChecked();
  await expectNoAxeViolations(container);
});

it("keeps the group name when the legend is hidden", () => {
  render(<Example hideLegend />);
  expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
});

it("selects by clicking anywhere on the row", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  render(<Example onValueChange={onValueChange} />);
  await user.click(screen.getByText("Always light"));
  expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("light");
});

it("works with the keyboard", async () => {
  const user = userEvent.setup();
  render(<Example />);
  await user.tab();
  expect(screen.getByRole("radio", { name: "Light" })).toHaveFocus();
  await user.keyboard(" ");
  expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
  await user.keyboard("{ArrowDown}");
  expect(screen.getByRole("radio", { name: "Dark" })).toHaveFocus();
  // Radix selects on focus while an arrow key is held.
  expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
});

it("cannot be changed when disabled", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  render(<Example value="light" disabled onValueChange={onValueChange} />);
  await user.click(screen.getByText("Dark"));
  expect(onValueChange).not.toHaveBeenCalled();
  expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
});

it("takes part in a form when named", () => {
  const { container } = render(
    <form>
      <Example value="dark" name="theme" />
    </form>,
  );
  const form = container.querySelector("form");
  expect(form && new FormData(form).get("theme")).toBe("dark");
});
