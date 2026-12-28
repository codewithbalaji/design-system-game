import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { ELEMENTS, preview, struggle } from "./content";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
/** Pressing a button may move focus, but must never lose it. */
async function press(name: string | RegExp) {
  await userEvent.click(screen.getByRole("button", { name }));
  expect(document.body).not.toHaveFocus();
}
const pick = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("radio", { name }));
const plank = () => screen.getByRole("figure");

it("Struggle: colors that repair dark mode break light mode", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <Struggle onMistake={vi.fn()} onComplete={onComplete} />,
  );
  expect(plank()).toHaveAttribute("data-theme", "dark");
  expect(screen.getAllByLabelText("Too low")).toHaveLength(3);

  await press("Use this color");
  expect(screen.getByText(struggle.pickFirst)).toBeVisible();

  await pick("gray-700");
  await press("Use this color");
  expect(screen.getByText(/contrast is only 1\.4:1/)).toBeVisible();

  await pick("gray-100");
  await press("Use this color");
  await pick("gray-400");
  await press("Use this color");
  await pick("red-300");
  await press("Use this color");
  expect(screen.getAllByLabelText("Passes")).toHaveLength(3);
  await expectNoAxeViolations(container);

  await press("Switch to light mode");
  expect(plank()).toHaveAttribute("data-theme", "light");
  expect(screen.getAllByLabelText("Too low")).toHaveLength(3);
  expect(onComplete).not.toHaveBeenCalled();
  await press("Finish");
  expect(onComplete).toHaveBeenCalledOnce();
});

// Plays every part in a row, which can take longer than the default 5 seconds.
it("Fix: reconnects five elements, repairs the status and picks a name", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <Fix onMistake={onMistake} onComplete={onComplete} />,
  );
  await expectNoAxeViolations(container);

  for (let count = 0; count < ELEMENTS.length; count++) {
    const element = ELEMENTS.find(({ label }) =>
      screen.queryByRole("group", { name: new RegExp(`: ${label}$`) }),
    );
    if (!element) throw new Error("No element is asked for");
    if (count === 0) {
      const wrong =
        element.token === "color-danger" ? "color-text" : "color-danger";
      await pick(wrong);
      await press("Check answer");
      expect(screen.getByText("Not quite")).toBeVisible();
    }
    await pick(
      element.token === "color-primary" ? /^color-primary/ : element.token,
    );
    await press("Check answer");
    await press("Continue");
    if (count === 0) expect(onMistake).toHaveBeenCalledOnce();
  }

  expect(screen.getByRole("heading")).toHaveTextContent("Show a failed task");
  expect(screen.queryByText("Failed")).not.toBeInTheDocument();
  await pick("Use a brighter red");
  await press("Check answer");
  await pick("Add an icon and the word Failed");
  await press("Check answer");
  // Both the full color list and the simulated one say it.
  expect(screen.getAllByText("Failed")).toHaveLength(2);
  await expectNoAxeViolations(container);
  await press("Continue");

  await userEvent.click(screen.getByRole("switch"));
  expect(plank()).toHaveAttribute("data-theme", "light");
  await pick("color-red");
  await press("Check answer");
  await pick("color-danger");
  expect(plank()).toHaveTextContent("var(--color-danger)");
  await press("Check answer");
  expect(onComplete).not.toHaveBeenCalled();
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
  expect(onMistake).toHaveBeenCalledTimes(3);
}, 20_000);

it("Fix: both modes pass once every token is right", async () => {
  render(<Fix onMistake={vi.fn()} onComplete={vi.fn()} />);
  expect(screen.getAllByLabelText("Too low")).toHaveLength(5);
  for (let count = 0; count < ELEMENTS.length; count++) {
    if (count > 0) await press("Continue");
    const element = ELEMENTS.find(({ label }) =>
      screen.queryByRole("group", { name: new RegExp(`: ${label}$`) }),
    );
    await pick(
      element?.token === "color-primary"
        ? /^color-primary/
        : (element?.token ?? ""),
    );
    await press("Check answer");
  }
  expect(screen.queryByLabelText("Too low")).not.toBeInTheDocument();
  expect(screen.getAllByLabelText("Passes")).toHaveLength(12);
});

it("draws the concept, before and after", async () => {
  if (!Before || !After) throw new Error("Level 10 has its own comparison");
  const { container } = render(
    <>
      <ConceptVisual />
      <Before />
      <After />
    </>,
  );
  expect(screen.getByRole("figure", { name: preview.before })).toBeVisible();
  await expectNoAxeViolations(container);
});
