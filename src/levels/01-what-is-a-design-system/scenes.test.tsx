import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual, Before, After } = scenes;
const pick = async (group: string, option: string) =>
  userEvent.click(
    within(screen.getByRole("radiogroup", { name: group })).getByRole("radio", {
      name: option,
    }),
  );
const press = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("button", { name }));

it("Struggle: a fourth button arrives after two match, and all four can match", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <Struggle onMistake={vi.fn()} onComplete={onComplete} />,
  );
  expect(screen.getByText("No two buttons match yet.")).toBeVisible();
  await expectNoAxeViolations(container);

  const makeLikeProject = async () => {
    await pick("Blue", "Medium");
    await pick("Padding", "Medium");
    await pick("Corners", "Soft");
    await pick("Label", "Save");
  };
  await press(/^Settings/);
  await makeLikeProject();
  expect(screen.getByText("2 of 4 buttons match.")).toBeVisible();
  expect(
    screen.getByRole("button", { name: /^Reports Edit Submit/ }),
  ).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Stop matching by hand" }),
  ).toBeVisible();

  await press(/^Checkout/);
  await makeLikeProject();
  await press(/^Reports/);
  await makeLikeProject();
  expect(screen.getByText("All 4 buttons match.")).toBeVisible();
  await expectNoAxeViolations(container);
  expect(onComplete).not.toHaveBeenCalled();
  await press("I'm finished");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Fix: decides three things once and updates all four buttons", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <Fix onMistake={onMistake} onComplete={onComplete} />,
  );
  const scene = screen.getByRole("group", { name: /four Save buttons/ });
  await expectNoAxeViolations(container);

  await userEvent.click(screen.getByRole("radio", { name: "Vivid blue" }));
  expect(scene.textContent?.match(/vivid blue, /g)).toHaveLength(4);
  await press("Check answer");
  await press("Continue");

  await pick("Padding", "Small");
  await pick("Corners", "Round");
  expect(
    scene.textContent?.match(/vivid blue, small padding, round corners/g),
  ).toHaveLength(4);
  await press("Build the button");
  await press("Continue");
  expect(onMistake).not.toHaveBeenCalled();

  await userEvent.click(
    screen.getByRole("radio", { name: "Every button should say OK." }),
  );
  expect(within(scene).getAllByText("OK")).toHaveLength(4);
  await press("Check answer");
  expect(screen.getByText(/Sam pressed OK/)).toBeVisible();
  expect(onMistake).toHaveBeenCalledOnce();

  await userEvent.click(screen.getByRole("radio", { name: /specific action/ }));
  expect(within(scene).getByText("Save report")).toBeVisible();
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
  expect(onMistake).toHaveBeenCalledOnce();
});

it("shows the concept without accessibility problems", async () => {
  const { container } = render(<ConceptVisual />);
  await expectNoAxeViolations(container);
});

it("Result: compares the Save buttons in labelled pictures nobody can operate", async () => {
  if (!Before || !After) throw new Error("Before and After expected");
  const { container } = render(
    <>
      <Before />
      <After />
    </>,
  );
  const [before, after] = screen.getAllByRole("figure", {
    name: /^Simulation: /,
  });
  if (!before || !after) throw new Error("Two pictures expected");
  for (const picture of [before, after])
    expect(picture.querySelector("[data-simulation]")).toHaveAttribute("inert");
  for (const label of ["Save", "Submit", "OK", "Done"])
    expect(within(before).getByText(label)).toBeInTheDocument();
  for (const label of [
    "Save changes",
    "Save profile",
    "Save card",
    "Save report",
  ])
    expect(within(after).getByText(label)).toBeInTheDocument();
  expect(after.textContent?.match(/medium blue/g)).toHaveLength(4);
  await expectNoAxeViolations(container);
});
