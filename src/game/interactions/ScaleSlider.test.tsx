import { fireEvent, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { ScaleSlider } from ".";
import { play } from "./testUtils";

it("only stops on the scale", async () => {
  const onValueChange = vi.fn();
  const { container } = play(
    <ScaleSlider
      label="Card gap"
      unit="px"
      scale={[4, 8, 16, 32]}
      value={15}
      onValueChange={onValueChange}
    />,
  );
  const slider = screen.getByRole("slider", { name: "Card gap" });
  // 15 is not on the scale, so it shows the closest value.
  expect(slider).toHaveAttribute("aria-valuetext", "16px");
  expect(slider).toHaveValue("2");
  expect(slider).toHaveAttribute("max", "3");
  fireEvent.change(slider, { target: { value: "3" } });
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(32);
  await expectNoAxeViolations(container);
});

it("takes any step in a range, and spaces longer units", () => {
  const onValueChange = vi.fn();
  play(
    <ScaleSlider
      label="Time"
      unit="days"
      min={1}
      max={9}
      value={3}
      onValueChange={onValueChange}
    />,
  );
  const slider = screen.getByRole("slider", { name: "Time" });
  expect(slider).toHaveAttribute("aria-valuetext", "3 days");
  fireEvent.change(slider, { target: { value: "4" } });
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(4);
});
