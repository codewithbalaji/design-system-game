import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  assignText,
  modalText,
  people,
  questions,
  roles,
  struggleText,
} from "./content";
import { checkMatch } from "./logic";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;

function setup(Scene: typeof Fix) {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const view = render(<Scene onMistake={onMistake} onComplete={onComplete} />);
  const user = userEvent.setup();
  const press = (name: string | RegExp) =>
    user.click(screen.getByRole("button", { name }));
  return { ...view, user, press, onMistake, onComplete };
}

it("Struggle: two seats, then every missing role leaves a defect", async () => {
  const { press, container, onComplete } = setup(Struggle);
  await press("Content writer");
  await press("Frontend developer");
  await press("Brand");
  expect(screen.getByText(struggleText.full)).toBeVisible();
  await expectNoAxeViolations(container);
  await press(struggleText.build);

  const defects = within(screen.getByRole("list")).getAllByRole("listitem");
  expect(defects).toHaveLength(5);
  const scene = screen.getByRole("figure", { name: modalText.label });
  for (const role of roles) {
    const isMissing = !["writer", "frontend"].includes(role.id);
    const text = scene.querySelector("figcaption")?.textContent ?? "";
    expect(text.includes(role.defect)).toBe(isMissing);
  }
  await press(struggleText.pressTab);
  expect(screen.getByText(struggleText.outcomes.focusBehind)).toBeVisible();
  await press(struggleText.pressButton);
  expect(screen.getByText(struggleText.outcomes.works)).toBeVisible();
  await expectNoAxeViolations(container);
  await press(struggleText.continue);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Fix: covers seven roles, explains blocked moves, matches questions", async () => {
  const { user, press, container, onMistake, onComplete } = setup(Fix);
  const give = (name: string) =>
    press(new RegExp(`^${assignText.give}.*${name}$`));

  await give("Dev");
  expect(screen.getByText(assignText.selectFirst)).toBeVisible();
  for (const role of roles.slice(0, 3)) {
    await press(role.name);
    await give("Dev");
  }
  await press("Content writer");
  await give("Dev");
  expect(screen.getByText(assignText.full("Dev"))).toBeVisible();
  await expectNoAxeViolations(container);
  await give("Isha");
  for (const [index, role] of roles.slice(4).entries()) {
    await press(role.name);
    await give(people[index === 0 ? 0 : 2]?.name ?? "");
  }
  expect(screen.getByText(assignText.done)).toBeVisible();
  expect(onMistake).not.toHaveBeenCalled();
  await press("Continue");

  for (let turn = 0; turn < questions.length; turn++) {
    const current = questions.find((question) =>
      screen.queryByText(question.label),
    );
    if (!current) throw new Error("No question");
    if (turn === 0) {
      await user.click(screen.getByRole("radio", { name: "Brand" }));
      await press("Check answer");
      expect(
        screen.getByText(checkMatch(current.id, "brand").text),
      ).toBeVisible();
      await expectNoAxeViolations(container);
    }
    const name = roles.find((role) => role.id === current.answer)?.name ?? "";
    await user.click(screen.getByRole("radio", { name }));
    await press("Check answer");
    await press("Continue");
  }
  expect(onMistake).toHaveBeenCalledTimes(1);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("the concept visual lists seven questions", async () => {
  const { container } = render(<ConceptVisual />);
  expect(screen.getAllByRole("listitem")).toHaveLength(7);
  await expectNoAxeViolations(container);
});
