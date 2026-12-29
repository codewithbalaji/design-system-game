import { describe, expect, it } from "vitest";
import {
  BAD_READING,
  FOUND_SIZES,
  GOOD_READING,
  ICON_BUTTONS,
  ICON_QUESTIONS,
  NAME_OPTIONS,
  READING_CONTROLS,
  ROLES,
  struggle,
} from "./content";
import {
  checkIcon,
  checkName,
  checkReading,
  checkSize,
  checkStruggle,
} from "./logic";

describe("reading settings", () => {
  it("accepts good settings, and 18px too", () => {
    expect(checkReading(GOOD_READING).correct).toBe(true);
    expect(checkReading({ ...GOOD_READING, size: 18 }).correct).toBe(true);
    expect(checkReading(BAD_READING).correct).toBe(false);
  });

  it.each([
    ["size", [16, 18]],
    ["lineHeight", [1.5]],
    ["lineLength", [60]],
    ["headingLineHeight", [1.2]],
  ] as const)("%s only accepts %j", (id, accepted) => {
    const scale = READING_CONTROLS.find((c) => c.id === id)?.scale ?? [];
    expect(
      scale.filter((value) => {
        const feedback = checkReading({ ...GOOD_READING, [id]: value });
        expect(feedback.text).not.toBe("");
        return feedback.correct;
      }),
    ).toEqual(accepted);
  });
});

describe("text sizes", () => {
  it.each([
    ["title", ["31", "30", "28"]],
    ["heading", ["21", "20"]],
    ["body", ["17", "16"]],
    ["caption", ["14", "13"]],
  ])("%s gets %j", (role, sizes) => {
    expect(
      FOUND_SIZES.filter(({ id }) => checkSize(id, role).correct).map(
        ({ id }) => id,
      ),
    ).toEqual(sizes);
  });

  it("explains every placement", () => {
    for (const { id } of FOUND_SIZES)
      for (const { value } of ROLES)
        expect(checkSize(id, value).text).not.toMatch(/undefined|^$/);
  });
});

describe("icons", () => {
  it.each([
    ["star", "label-save"],
    ["trash", "close"],
    ["styles", "one-style"],
  ])("%s is fixed by %s only", (id, answer) => {
    const question = ICON_QUESTIONS.find((q) => q.id === id);
    expect(question?.options).toHaveLength(3);
    for (const { value } of question?.options ?? []) {
      expect(checkIcon(value).correct).toBe(value === answer);
      expect(checkIcon(value).text).not.toBe("");
    }
  });

  it.each([
    ["edit", "Edit project"],
    ["delete", "Delete project"],
    ["favorite", "Add to favorites"],
  ])("%s is named %s", (id, answer) => {
    expect(ICON_BUTTONS).toHaveLength(3);
    for (const { value } of NAME_OPTIONS) {
      expect(checkName(id, value).correct).toBe(value === answer);
      expect(checkName(id, value).text).not.toBe("");
    }
  });
});

it("knows the answer to the reading question", () => {
  for (const { value } of struggle.options) {
    expect(checkStruggle(value).correct).toBe(value === "wednesday");
    expect(checkStruggle(value).text).not.toBe("");
  }
});
