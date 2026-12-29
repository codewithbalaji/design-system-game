import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Textarea } from "./Textarea";

function Example({ error }: { error?: string }) {
  const [value, setValue] = useState("");
  return (
    <Textarea
      label="Note"
      value={value}
      onValueChange={setValue}
      error={error}
    />
  );
}

it("has a visible label and takes several lines", async () => {
  const user = userEvent.setup();
  const { container } = render(<Example />);
  await user.tab();
  await user.keyboard("One{Enter}Two");
  expect(screen.getByRole("textbox", { name: "Note" })).toHaveValue("One\nTwo");
  await expectNoAxeViolations(container);
});

it("links the error to the field", async () => {
  const { container } = render(<Example error="Write a word" />);
  const field = screen.getByRole("textbox", { name: "Note" });
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription("Write a word");
  await expectNoAxeViolations(container);
});
