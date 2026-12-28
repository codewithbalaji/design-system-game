import { expect, it } from "vitest";
import { messageParts, situations } from "./content";
import { checkPart } from "./logic";

it.each([
  ["Link copied", "toast"],
  ["Your trial ends in 3 days", "banner"],
  ["Delete this project? This can't be undone.", "modal"],
  ["Profile saved", "toast"],
  ["Payments are down. We're working on it.", "banner"],
  ["Leave this page? Your unsaved changes will be lost.", "modal"],
])("“%s” fits a %s and nothing else", (message, answer) => {
  const situation = situations.find((other) => other.message === message);
  if (!situation) throw new Error("No such situation");
  for (const { value } of messageParts) {
    const feedback = checkPart(situation, value);
    expect(feedback.correct).toBe(value === answer);
    expect(feedback.text).not.toBe("");
    expect(situation.reactions[value]).not.toBe("");
  }
});

it("has six situations, each with its own reactions", () => {
  expect(situations).toHaveLength(6);
  const reactions = situations.flatMap((s) => Object.values(s.reactions));
  expect(new Set(reactions).size).toBe(18);
});
