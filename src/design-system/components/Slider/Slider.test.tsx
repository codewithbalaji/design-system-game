import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Slider } from "./Slider";

// jsdom does not move a range input with the arrow keys. That is native
// behaviour, so these tests cover the wiring.
it("is a named native slider that reports numbers", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const { container } = render(
    <Slider
      label="Gap"
      value={16}
      onValueChange={onValueChange}
      min={0}
      max={64}
      step={4}
      valueText="16px"
    />,
  );
  const slider = screen.getByRole("slider", { name: "Gap" });
  expect(slider).toHaveValue("16");
  expect(slider).toHaveAttribute("aria-valuetext", "16px");
  expect(slider).toHaveAttribute("max", "64");
  expect(screen.getByText("16px")).toBeVisible();
  await user.tab();
  expect(slider).toHaveFocus();
  fireEvent.change(slider, { target: { value: "20" } });
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(20);
  await expectNoAxeViolations(container);
});

it("shows the number without a value text and can be disabled", () => {
  render(<Slider label="Gap" value={3} onValueChange={() => {}} disabled />);
  expect(screen.getByText("3")).toBeVisible();
  expect(screen.getByRole("slider")).toBeDisabled();
});
