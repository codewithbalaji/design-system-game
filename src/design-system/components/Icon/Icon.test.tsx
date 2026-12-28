import { render, screen } from "@testing-library/react";
import { Lock } from "lucide-react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Icon } from "./Icon";

it("is hidden from screen readers without a label", async () => {
  const { container } = render(<Icon icon={Lock} />);
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  await expectNoAxeViolations(container);
});

it("is an image with a name when labelled", async () => {
  const { container } = render(<Icon icon={Lock} label="Locked" size={24} />);
  const icon = screen.getByRole("img", { name: "Locked" });
  expect(icon).toHaveAttribute("width", "24");
  expect(icon).not.toHaveAttribute("aria-hidden");
  await expectNoAxeViolations(container);
});
