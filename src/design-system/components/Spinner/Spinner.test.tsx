import { render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Spinner } from "./Spinner";

afterEach(() => {
  delete document.documentElement.dataset.reducedMotion;
});

it("offers its label as text and hides the icons", async () => {
  const { container } = render(<Spinner label="Loading level" />);
  expect(screen.getByText("Loading level")).toBeInTheDocument();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  await expectNoAxeViolations(container);
});

it("swaps the moving icon for a still one with reduced motion", () => {
  const { container } = render(<Spinner />);
  const [moving, still] = container.querySelectorAll("svg");
  expect(moving).toBeVisible();
  expect(still).not.toBeVisible();

  document.documentElement.dataset.reducedMotion = "on";
  expect(moving).not.toBeVisible();
  expect(still).toBeVisible();
});
