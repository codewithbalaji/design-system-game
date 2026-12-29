import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  events,
  orderText,
  pilotResults,
  pilots,
  rollouts,
  stepOrder,
  steps,
  struggleText,
} from "./content";
import { scenes } from "./scenes";

const press = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));
const choose = (name: string) =>
  userEvent.click(screen.getByRole("radio", { name }));
const label = <T extends { value: string; label: string }>(
  list: T[],
  value: T["value"],
) => list.find((option) => option.value === value)?.label ?? "";

it("plays Struggle to the end and says that the outcome is not certain", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Struggle onMistake={() => {}} onComplete={onComplete} />,
  );
  await press(struggleText.start);
  expect(screen.getByText("Features are paused")).toBeVisible();
  for (let i = 1; i < events.length; i++) await press(struggleText.next);
  expect(screen.getAllByText("Broken")).toHaveLength(3);
  expect(screen.getByText(/not a certainty/)).toBeVisible();
  await expectNoAxeViolations(container);
  expect(onComplete).not.toHaveBeenCalled();
  await press(struggleText.done);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("plays Fix to the end and counts mistakes", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Fix onMistake={onMistake} onComplete={onComplete} />,
  );
  await press("Check answer");
  expect(onMistake).toHaveBeenCalledTimes(1);

  const order: string[] = steps.map(({ id }) => id);
  for (const [target, id] of stepOrder.entries()) {
    const name = steps.find((step) => step.id === id)?.label ?? "";
    while (order.indexOf(id) > target) {
      const at = order.indexOf(id);
      order.splice(at - 1, 2, id, order[at - 1] ?? "");
      await press(`Move up: ${name}`);
    }
  }
  await press("Check answer");
  expect(screen.getByText(orderText.correct)).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  await choose(label(pilots, "checkout"));
  await press("Check answer");
  expect(screen.getByText(pilotResults.checkout.text)).toBeVisible();
  expect(screen.getByText("Broken")).toBeVisible();
  await choose(label(pilots, "settings"));
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  await choose(label(rollouts, "stop"));
  await press("Check answer");
  expect(screen.getAllByText("Work paused")).toHaveLength(4);
  await choose(label(rollouts, "gradual"));
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  await waitFor(() => expect(onComplete).toHaveBeenCalledOnce());
  expect(onMistake).toHaveBeenCalledTimes(3);
});

it("has an accessible concept visual and comparison", async () => {
  const { ConceptVisual, Before, After } = scenes;
  if (!Before || !After) throw new Error("Missing comparison");
  const { container } = render(
    <>
      <ConceptVisual />
      <Before />
      <After />
    </>,
  );
  await expectNoAxeViolations(container);
});
