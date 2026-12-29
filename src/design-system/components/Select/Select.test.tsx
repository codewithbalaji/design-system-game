import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Select } from "./Select";

function Example({ error }: { error?: string }) {
  const [value, setValue] = useState("");
  return (
    <Select
      label="List"
      value={value}
      onValueChange={setValue}
      placeholder="Choose a list"
      options={[
        { value: "home", label: "Home" },
        { value: "work", label: "Work" },
      ]}
      error={error}
    />
  );
}

it("starts empty and changes to the chosen option", async () => {
  const user = userEvent.setup();
  const { container } = render(<Example />);
  const select = screen.getByRole("combobox", { name: "List" });
  expect(select).toHaveDisplayValue("Choose a list");
  expect(screen.getByRole("option", { name: "Choose a list" })).toBeDisabled();
  await user.tab();
  expect(select).toHaveFocus();
  await user.selectOptions(select, "Work");
  expect(select).toHaveValue("work");
  await expectNoAxeViolations(container);
});

it("links the error to the field", async () => {
  const { container } = render(<Example error="Choose a list" />);
  const select = screen.getByRole("combobox", { name: "List" });
  expect(select).toBeInvalid();
  expect(select).toHaveAccessibleDescription("Choose a list");
  await expectNoAxeViolations(container);
});
