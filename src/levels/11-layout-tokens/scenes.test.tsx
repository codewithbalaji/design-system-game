import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { fix, SCALE, struggle } from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
/** Pressing a button may move focus, but must never lose it. */
async function press(name: string | RegExp) {
  await userEvent.click(screen.getByRole("button", { name }));
  expect(document.body).not.toHaveFocus();
}
const pick = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("radio", { name }));
const slide = (name: string, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name }), {
    target: { value: String(value) },
  });
/** A scale slider counts steps, not pixels. */
const slideTo = (name: string, size: number) =>
  slide(name, SCALE.indexOf(size));

it("Struggle: any pixel value goes, and the overlay counts the mess", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <Struggle onMistake={vi.fn()} onComplete={onComplete} />,
  );
  slide(struggle.sliders.label, 5);
  expect(
    screen.getByRole("slider", { name: struggle.sliders.label }),
  ).toHaveAttribute("aria-valuetext", "5px");
  await expectNoAxeViolations(container);

  await press(struggle.done);
  expect(screen.getByText(/7 gaps in 7 different sizes/)).toBeVisible();
  expect(screen.getByText("19px")).toBeVisible();
  expect(onComplete).not.toHaveBeenCalled();
  await press(struggle.finish);
  expect(onComplete).toHaveBeenCalledOnce();
});

// Plays every part in a row, which can take longer than the default 5 seconds.
it("Fix: gaps, an odd size, columns and units", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <Fix onMistake={onMistake} onComplete={onComplete} />,
  );

  await press("Check answer");
  expect(screen.getByText(/wrong box/)).toBeVisible();
  expect(onMistake).toHaveBeenCalledTimes(1);
  slideTo("Label to its input", 8);
  expect(screen.queryByText(/wrong box/)).not.toBeInTheDocument();
  slideTo("Field to field", 16);
  slideTo("Section to section", 32);
  slideTo("Card padding", 24);
  await expectNoAxeViolations(container);
  await press("Check answer");
  await press("Continue");

  await pick("Hardcode 15px");
  await press("Check answer");
  expect(onMistake).toHaveBeenCalledTimes(2);
  await pick("Use 16 and tell the designer");
  await press("Check answer");
  await press("Continue");

  expect(screen.getByText("Phone: 3 columns")).toBeVisible();
  await pick("2 columns");
  expect(screen.getByText("Phone: 2 columns")).toBeVisible();
  await press("Check answer");
  expect(onMistake).toHaveBeenCalledTimes(3);
  await pick("1 column");
  await press("Check answer");
  await press("Continue");
  expect(screen.getByText("Screen 2 of 3")).toHaveFocus();
  await pick("2 columns");
  await press("Check answer");
  await press("Continue");
  await pick("3 columns");
  await press("Check answer");
  await press("Continue");
  slide(fix.columns.slider, 700);
  expect(screen.getByText("Tablet: 2 columns")).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  const root = document.documentElement.getAttribute("style");
  await pick("px");
  await press("Check answer");
  expect(onMistake).toHaveBeenCalledTimes(4);
  expect(
    screen.getByRole("slider", { name: fix.units.slider }),
  ).toHaveAttribute("aria-valuetext", "24px");
  expect(document.documentElement.getAttribute("style")).toBe(root);
  await pick("rem");
  await press("Check answer");
  await expectNoAxeViolations(container);
  expect(onComplete).not.toHaveBeenCalled();
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
}, 20_000);

it("draws the concept, before and after", async () => {
  if (!Before || !After) throw new Error("This level has its own comparison");
  const { container } = render(
    <>
      <ConceptVisual />
      <Before />
      <After />
    </>,
  );
  expect(screen.getAllByRole("figure").length).toBeGreaterThanOrEqual(3);
  await expectNoAxeViolations(container);
});
