import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { TextField, type TextFieldProps } from "./TextField";

function Example(props: Partial<TextFieldProps>) {
  const [value, setValue] = useState("");
  return (
    <TextField
      label="Email"
      value={value}
      onValueChange={setValue}
      {...props}
    />
  );
}

it("has a visible label and takes text from the keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(<Example type="email" required />);
  const field = screen.getByRole("textbox", { name: "Email" });
  expect(field).toHaveAttribute("type", "email");
  expect(field).toBeRequired();
  expect(field).not.toHaveAttribute("aria-invalid");
  await user.tab();
  await user.keyboard("ada@example.com");
  expect(field).toHaveValue("ada@example.com");
  await expectNoAxeViolations(container);
});

it("links the help and the error to the field", async () => {
  const { container } = render(
    <Example description="For your receipt" error="Enter an email address" />,
  );
  const field = screen.getByRole("textbox", { name: "Email" });
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription(
    "For your receipt Enter an email address",
  );
  await expectNoAxeViolations(container);
});
