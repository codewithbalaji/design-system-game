import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Progress } from "./Progress";

const steps = [
  { id: "brief", label: "Brief" },
  { id: "fix", label: "Fix" },
  { id: "result", label: "Result" },
];

it("marks completed, current and upcoming steps in text", async () => {
  const { container } = render(<Progress steps={steps} current="fix" />);
  expect(screen.getByRole("list", { name: "Progress" })).toBeInTheDocument();
  const [brief, fix, result] = screen.getAllByRole("listitem");
  expect(brief).toHaveTextContent("Brief (completed)");
  expect(brief).not.toHaveAttribute("aria-current");
  expect(fix).toHaveAttribute("aria-current", "step");
  expect(fix).not.toHaveTextContent("completed");
  expect(result).toHaveTextContent("Result");
  expect(result).not.toHaveTextContent("completed");
  await expectNoAxeViolations(container);
});

it("accepts its own name", () => {
  render(
    <Progress steps={steps} current="brief" aria-label="Level progress" />,
  );
  expect(
    screen.getByRole("list", { name: "Level progress" }),
  ).toBeInTheDocument();
});
