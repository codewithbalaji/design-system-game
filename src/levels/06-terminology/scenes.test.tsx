import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { chats, pairs, tagItems, terms } from "./content";
import { checkTag } from "./logic";
import { scenes } from "./scenes";

const { Struggle, Fix, ConceptVisual } = scenes;

function setup(Scene: typeof Fix) {
  const onMistake = vi.fn();
  const onComplete = vi.fn();
  const view = render(<Scene onMistake={onMistake} onComplete={onComplete} />);
  const user = userEvent.setup();
  const answer = async (name: string) => {
    await user.click(screen.getByRole("radio", { name }));
    await user.click(screen.getByRole("button", { name: "Check answer" }));
  };
  const goOn = () =>
    user.click(screen.getByRole("button", { name: "Continue" }));
  return { ...view, answer, goOn, onMistake, onComplete };
}

it("Struggle: finds the word in three chats, without scoring", async () => {
  const { answer, goOn, container, onMistake, onComplete } = setup(Struggle);
  for (const chat of chats) {
    const other = chat.options.find(({ value }) => value !== chat.answer);
    await answer(other?.label ?? "");
    expect(screen.getByText(chat.wrong)).toBeVisible();
    await answer(chat.answer);
    expect(screen.getByText(new RegExp(chat.meant.Dev))).toBeVisible();
    await expectNoAxeViolations(container);
    await goOn();
  }
  expect(onMistake).not.toHaveBeenCalled();
  expect(onComplete).toHaveBeenCalledOnce();
});

it("Fix: labels eight things and solves three pairs", async () => {
  const { answer, goOn, container, onMistake, onComplete } = setup(Fix);
  for (let turn = 0; turn < tagItems.length; turn++) {
    const item = tagItems.find(({ label }) =>
      screen.queryByRole("group", { name: (name) => name.endsWith(label) }),
    );
    if (!item) throw new Error("No item");
    if (turn === 0) {
      const wrong = item.id === "token" ? "pilot" : "token";
      await answer(terms[wrong].name);
      expect(screen.getByText(checkTag(item.id, wrong).text)).toBeVisible();
      expect(screen.getByText(`${terms[wrong].name}?`)).toBeInTheDocument();
      expect(onMistake).toHaveBeenCalledTimes(1);
      await expectNoAxeViolations(container);
    }
    await answer(terms[item.id].name);
    await goOn();
  }
  for (const pair of pairs) {
    const wrong = pair.options.find((term) => term !== pair.answer);
    if (wrong) await answer(terms[wrong].name);
    expect(screen.getByText(pair.wrong)).toBeVisible();
    await answer(terms[pair.answer].name);
    expect(screen.getByText(pair.right)).toBeVisible();
    await expectNoAxeViolations(container);
    await goOn();
  }
  expect(onMistake).toHaveBeenCalledTimes(4);
  expect(onComplete).toHaveBeenCalledOnce();
});

it("the concept visual shows ten terms", async () => {
  const { container } = render(<ConceptVisual />);
  expect(screen.getAllByRole("term")).toHaveLength(10);
  await expectNoAxeViolations(container);
});
