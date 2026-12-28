import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  answers,
  buttons,
  buttonsText,
  checklist,
  checklistText,
  dateOptions,
  groups,
  labelOptions,
  sortFeedback,
  struggleText,
  type GroupId,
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
const place = (group: GroupId) => press(`Place here: ${label(groups, group)}`);

it("plays Struggle to the end", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Struggle onMistake={() => {}} onComplete={onComplete} />,
  );
  await press(struggleText.merge);
  for (const line of struggleText.consequences) {
    expect(screen.getByText(line)).toBeVisible();
  }
  await expectNoAxeViolations(container);
  await press(struggleText.done);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("plays Fix to the end and counts mistakes", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Fix onMistake={onMistake} onComplete={onComplete} />,
  );
  expect(container.querySelectorAll("details")).toHaveLength(11);
  await expectNoAxeViolations(container);

  await press("Delete");
  const note = buttons.find(({ id }) => id === "delete")?.detail ?? "";
  // Once in the closed Inspect note, once next to the choices.
  expect(screen.getAllByText(note).at(-1)).toBeVisible();
  await press("Delete");
  expect(screen.getByText(buttonsText.pick)).toBeVisible();
  await press("Delete");
  await place("primary");
  expect(screen.getByText(sortFeedback.red.primary)).toBeVisible();
  expect(
    screen.getAllByText(`${buttonsText.trying}: ${label(groups, "primary")}`),
  ).toHaveLength(2);
  await expectNoAxeViolations(container);
  await place("danger");
  for (const button of buttons.filter(({ id }) => id !== "delete")) {
    await press(button.label);
    await place(answers[button.kind]);
  }
  expect(screen.getByText(buttonsText.outcomeTitle)).toBeVisible();
  expect(screen.getByText("From 5 styles")).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  await choose(label(dateOptions, "one"));
  await press("Check answer");
  expect(screen.getByText("Reads May 12")).toBeVisible();
  await choose(label(dateOptions, "ask"));
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  expect(screen.getByText("Due 28/12/2026")).toBeVisible();
  await choose("United States");
  expect(screen.getByText("Due 12/28/2026")).toBeVisible();
  await expectNoAxeViolations(container);
  await press("Continue");

  await choose(label(labelOptions, "cut"));
  await press("Check answer");
  await choose(label(labelOptions, "grow"));
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  for (const { topic } of checklist) {
    expect(screen.getByText(topic)).toBeVisible();
  }
  await expectNoAxeViolations(container);
  expect(onComplete).not.toHaveBeenCalled();
  await press(checklistText.done);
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
