import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;
const choose = (name: string) =>
  userEvent.click(screen.getByRole("radio", { name }));
const press = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));

it("Struggle: any choice works, and Sam reacts to it", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <Struggle onMistake={vi.fn()} onComplete={onComplete} />,
  );
  await expectNoAxeViolations(container);
  await choose("Modal");
  expect(screen.queryByText(/close this every time/)).toBeNull();
  await press("Show it to Sam");
  expect(
    screen.getByText("“Why do I have to close this every time?”"),
  ).toBeVisible();
  await expectNoAxeViolations(container);

  // Trying another part on the same message is allowed.
  await choose("Banner");
  await press("Show it to Sam");
  expect(screen.getByText(/an hour ago/)).toBeVisible();
  await press("Next message");

  await choose("Toast");
  await press("Show it to Sam");
  expect(screen.getByText(/gone before I could read it/)).toBeVisible();
  await press("Next message");
  await choose("Banner");
  await press("Show it to Sam");
  await press("Continue");
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Fix: plays all six situations and counts mistakes", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <Fix onMistake={onMistake} onComplete={onComplete} />,
  );
  await expectNoAxeViolations(container);

  await choose("Modal");
  await press("Check answer");
  expect(screen.getByText(/close this every time/)).toBeVisible();
  expect(screen.getByText(/A modal interrupts the user/)).toBeVisible();
  expect(onMistake).toHaveBeenCalledOnce();

  for (const answer of [
    "Toast",
    "Banner",
    "Modal",
    "Toast",
    "Banner",
    "Modal",
  ]) {
    expect(onComplete).not.toHaveBeenCalled();
    await choose(answer);
    await press("Check answer");
    await press("Continue");
  }
  expect(onComplete).toHaveBeenCalledOnce();
  expect(onMistake).toHaveBeenCalledOnce();
});

it("shows the concept without accessibility problems", async () => {
  const { container } = render(<ConceptVisual />);
  await expectNoAxeViolations(container);
});

it("shows a destructive action in the danger style, and only that", async () => {
  render(<Fix onMistake={vi.fn()} onComplete={vi.fn()} />);
  await choose("Modal");
  expect(screen.getByText("OK").className).not.toMatch(/danger/);
  cleanup();

  render(<ConceptVisual />);
  expect(screen.getByText("Delete project").className).toMatch(/danger/);
  expect(screen.getByText("Keep project").className).not.toMatch(/danger/);
});
