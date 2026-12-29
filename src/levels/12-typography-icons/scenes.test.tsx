import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  FOUND_SIZES,
  ICON_BUTTONS,
  ICON_QUESTIONS,
  READING_CONTROLS,
  ROLES,
  struggle,
  type ReadingSettings,
} from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
/** Pressing a button may move focus, but must never lose it. */
async function press(name: string | RegExp) {
  await userEvent.click(screen.getByRole("button", { name }));
  expect(document.body).not.toHaveFocus();
}
const pick = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("radio", { name }));
function setReading(id: keyof ReadingSettings, value: number) {
  const control = READING_CONTROLS.find((c) => c.id === id);
  if (!control) throw new Error(`No control for "${id}"`);
  fireEvent.change(screen.getByRole("slider", { name: control.label }), {
    target: { value: String(control.scale.indexOf(value)) },
  });
}

it("Struggle: find the answer, then see the same text with good settings", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <Struggle onMistake={vi.fn()} onComplete={onComplete} />,
  );
  await expectNoAxeViolations(container);
  await pick("Tuesday");
  await press("Check answer");
  expect(screen.getByText(struggle.wrong)).toBeVisible();
  await pick("Wednesday");
  await press("Check answer");
  await press("Continue");
  expect(screen.getByText(struggle.after)).toBeVisible();
  expect(onComplete).not.toHaveBeenCalled();
  await press("Finish");
  expect(onComplete).toHaveBeenCalledOnce();
});

// Plays every part in a row, which can take longer than the default 5 seconds.
it("Fix: text settings, four sizes, icon meanings and names", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <Fix onMistake={onMistake} onComplete={onComplete} />,
  );

  await press("Check answer");
  expect(screen.getByText(/lose their place/)).toBeVisible();
  expect(onMistake).toHaveBeenCalledTimes(1);
  setReading("size", 16);
  setReading("lineHeight", 1.5);
  expect(screen.getByText(/up to 120 characters per line/)).toBeVisible();
  setReading("lineLength", 60);
  expect(screen.getByText(/up to 60 characters per line/)).toBeVisible();
  setReading("headingLineHeight", 1.2);
  await expectNoAxeViolations(container);
  await press("Check answer");
  await press("Continue");

  expect(screen.getByText("Text sizes in use: 9")).toBeVisible();
  await press("21px");
  await press("Place here: Page title");
  expect(screen.getByText(/shout over the whole page/)).toBeVisible();
  expect(onMistake).toHaveBeenCalledTimes(2);
  await press("Place here: Card title");
  for (const { label, role, id } of FOUND_SIZES) {
    if (id === "21") continue;
    await press(label);
    await press(
      `Place here: ${ROLES.find(({ value }) => value === role)?.label}`,
    );
  }
  expect(screen.getByText("Text sizes in use: 4")).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  for (const { options } of ICON_QUESTIONS) {
    const wrong = options.find(({ correct }) => !correct);
    const right = options.find(({ correct }) => correct);
    if (!wrong || !right) throw new Error("A question needs both");
    await pick(wrong.label);
    await press("Check answer");
    expect(screen.getByText(wrong.feedback)).toBeVisible();
    await pick(right.label);
    await press("Check answer");
    await press("Continue");
  }
  expect(onMistake).toHaveBeenCalledTimes(5);

  const lines = () =>
    within(screen.getByRole("figure"))
      .getAllByRole("listitem")
      .map((line) => line.textContent);
  expect(lines()).toEqual(["button", "button", "button"]);
  // Only text: no live region may repeat what the simulation says.
  expect(
    screen.getByRole("figure").querySelector("[aria-live], [role=status]"),
  ).toBeNull();
  await expectNoAxeViolations(container);
  for (let count = 0; count < ICON_BUTTONS.length; count++) {
    const button = ICON_BUTTONS.find(({ label }) =>
      screen.queryByRole("group", { name: new RegExp(`: ${label}$`) }),
    );
    if (!button) throw new Error("No button is asked for");
    if (count === 0) {
      await pick(button.picture);
      await press("Check answer");
      expect(lines()).toContain(`${button.picture}, button`);
      expect(onMistake).toHaveBeenCalledTimes(6);
    }
    await pick(button.name);
    await press("Check answer");
    if (count === ICON_BUTTONS.length - 1)
      expect(lines()).toEqual([
        "Edit project, button",
        "Delete project, button",
        "Add to favorites, button",
      ]);
    await press("Continue");
  }
  expect(onComplete).toHaveBeenCalledOnce();
  expect(onMistake).toHaveBeenCalledTimes(6);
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
