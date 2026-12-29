import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import {
  badMessages,
  logoAnswers,
  logoPlaces,
  logos,
  principleResults,
  principles,
  rewrites,
  struggleText,
  wordText,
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

it("plays Struggle to the end", async () => {
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Struggle onMistake={() => {}} onComplete={onComplete} />,
  );
  for (const [index, message] of badMessages.entries()) {
    expect(screen.getByText(message.text)).toBeVisible();
    await choose(message.options[index]?.label ?? "");
    await press(struggleText.guess);
    expect(screen.getByText(message.truth)).toBeVisible();
    await expectNoAxeViolations(container);
    const isLast = index === badMessages.length - 1;
    await press(isLast ? struggleText.done : struggleText.next);
    if (!isLast) {
      expect(
        screen.getByRole("heading", { name: `Message ${index + 2} of 3` }),
      ).toHaveFocus();
    }
  }
  expect(onComplete).toHaveBeenCalledOnce();
});

it("plays Fix to the end and counts mistakes", async () => {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const { container } = render(
    <scenes.Fix onMistake={onMistake} onComplete={onComplete} />,
  );

  for (const { options, correct } of rewrites) {
    const wrong = Object.keys(options).find((id) => id !== correct) ?? "";
    for (const id of [wrong, correct]) {
      const option = options[id] ?? expect.fail();
      await choose(option.text);
      expect(screen.getByText("Reading")).toBeVisible();
      await press("Check answer");
      expect(screen.getByText(option.why)).toBeVisible();
      expect(screen.getByText(`“${option.sam.thought}”`)).toBeVisible();
    }
    expect(screen.getByText("Relieved")).toBeVisible();
    await expectNoAxeViolations(container);
    await press("Continue");
  }
  expect(onMistake).toHaveBeenCalledTimes(4);

  await choose("Trash");
  await press("Check answer");
  await press("Continue");
  await choose("Delete");
  await press("Check answer");
  expect(screen.getByText(wordText.different("Delete", "Trash"))).toBeVisible();
  await choose("Trash");
  await press("Check answer");
  await press("Continue");
  await choose("Trash");
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  await choose(label(principles, "beautiful"));
  await press("Check answer");
  expect(screen.getByText(principleResults.beautiful.verdict)).toBeVisible();
  await choose(label(principles, "clarity"));
  await press("Check answer");
  await expectNoAxeViolations(container);
  await press("Continue");

  for (let i = 0; i < logoPlaces.length; i++) {
    const group = screen.getByRole("group", { name: /^\d of 3/ });
    const place =
      logoPlaces.find((item) =>
        group.getAttribute("aria-label")?.endsWith(item.label),
      ) ?? expect.fail();
    await choose(label(logos, logoAnswers[place.id]));
    await press("Check answer");
    await expectNoAxeViolations(container);
    await press("Continue");
  }

  await waitFor(() => expect(onComplete).toHaveBeenCalledOnce());
  expect(onMistake).toHaveBeenCalledTimes(6);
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
