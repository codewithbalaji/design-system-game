import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Meter } from "./Meter";

it("shows its value as a number and as a named meter", async () => {
  const { container } = render(<Meter label="Speed" value={40} />);
  const meter = screen.getByRole("meter", { name: "Speed" });
  expect(meter).toHaveAttribute("aria-valuenow", "40");
  expect(meter).toHaveAttribute("aria-valuemin", "0");
  expect(meter).toHaveAttribute("aria-valuemax", "100");
  expect(screen.getByText("40")).toBeVisible();
  await expectNoAxeViolations(container);
});

it.each([
  [-5, "0"],
  [140, "100"],
  [33.4, "33"],
])("turns %d into %s", (value, shown) => {
  render(<Meter label="Speed" value={value} />);
  expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", shown);
  expect(screen.getByText(shown)).toBeVisible();
});
