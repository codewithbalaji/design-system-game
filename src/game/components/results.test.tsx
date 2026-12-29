import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { BeforeAfter } from "./BeforeAfter";
import { HealthPanel } from "./HealthPanel";
import { PhaseProgress } from "./PhaseProgress";
import { StarResult } from "./StarResult";
import { describeHealthChanges } from "./healthChanges";

const previous = { consistency: 20, accessibility: 20, speed: 20 };
const health = { consistency: 52, accessibility: 20, speed: 40 };

it("HealthPanel shows simulated scores, and changes only when asked", async () => {
  const { container, rerender } = render(<HealthPanel health={health} />);
  expect(screen.getByRole("meter", { name: "Consistency" })).toHaveAttribute(
    "aria-valuenow",
    "52",
  );
  expect(screen.getByText("Simulated scores.")).toBeVisible();
  expect(screen.queryByText(/^Up/)).not.toBeInTheDocument();

  rerender(<HealthPanel health={health} previous={previous} />);
  expect(screen.getByText("This level adds 32")).toBeVisible();
  expect(screen.getByText("No change")).toBeVisible();
  await expectNoAxeViolations(container);
});

it("describes only the meters that moved", () => {
  expect(describeHealthChanges(previous, health)).toBe(
    "This level adds 32 to Consistency. This level adds 20 to Speed of change.",
  );
});

it("StarResult explains the stars and mentions a better best", async () => {
  const { container, rerender } = render(
    <StarResult stars={2} best={3} mistakes={1} hintUsed={false} />,
  );
  expect(screen.getByRole("img", { name: "2 of 3 stars" })).toBeVisible();
  expect(screen.getByText(/You made 1 mistake\./)).toBeVisible();
  expect(screen.getByText("Your best is still 3 of 3 stars.")).toBeVisible();
  await expectNoAxeViolations(container);

  rerender(<StarResult stars={2} best={2} mistakes={1} hintUsed={false} />);
  expect(screen.queryByText(/Your best/)).not.toBeInTheDocument();
});

it("BeforeAfter labels both sides, before first", async () => {
  const { container } = render(
    <BeforeAfter before={<p>a</p>} after={<p>b</p>} />,
  );
  expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([
    "Before",
    "After",
  ]);
  await expectNoAxeViolations(container);
});

it("PhaseProgress marks the current phase", async () => {
  const { container } = render(<PhaseProgress phase="fix" />);
  expect(screen.getByRole("list", { name: "Level progress" })).toBeVisible();
  expect(container.querySelector("[aria-current=step]")).toHaveTextContent(
    "Fix",
  );
  await expectNoAxeViolations(container);
});
