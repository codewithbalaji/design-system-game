import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Avatar } from "./Avatar";

it.each([
  ["Mira", "M"],
  ["sam field", "SF"],
  ["Ana de Souza", "AS"],
])("shows the initials of %s, hidden from screen readers", (name, initials) => {
  render(<Avatar name={name} />);
  expect(screen.getByText(initials)).toHaveAttribute("aria-hidden", "true");
});

it("carries the name when it stands alone", async () => {
  const { container } = render(<Avatar name="Mira" decorative={false} />);
  expect(screen.getByRole("img", { name: "Mira" })).toBeInTheDocument();
  await expectNoAxeViolations(container);
});
