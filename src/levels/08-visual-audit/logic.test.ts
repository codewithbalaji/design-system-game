import { describe, expect, it } from "vitest";
import {
  answers,
  buttons,
  dateOptions,
  deadlines,
  groups,
  labelOptions,
  type GroupId,
} from "./content";
import {
  checkButton,
  checkDates,
  checkLabel,
  formatDate,
  toDate,
} from "./logic";

describe("level 8 logic", () => {
  it("has the 11 buttons from the spec", () => {
    const count = (group: GroupId) =>
      buttons.filter(({ kind }) => answers[kind] === group).length;
    expect(groups.map(({ value }) => count(value))).toEqual([5, 3, 1, 1, 1]);
    expect(new Set(buttons.map(({ label }) => label)).size).toBe(11);
  });

  it("accepts one group for each button and explains the others", () => {
    for (const { id, kind } of buttons) {
      for (const { value } of groups) {
        const feedback = checkButton(id, value);
        expect(feedback.correct).toBe(value === answers[kind]);
        expect(feedback.text).not.toBe("");
      }
    }
    expect(() => checkButton("nope", "primary")).toThrow();
  });

  it.each([
    ["dates", dateOptions, checkDates, "ask"],
    ["label", labelOptions, checkLabel, "grow"],
  ] as const)("has one right answer for the %s", (_, options, check, right) => {
    for (const { value } of options) {
      const feedback = check(value);
      expect(feedback.correct).toBe(value === right);
      expect(feedback.text).not.toBe("");
    }
  });

  it("formats one date by region", () => {
    const date = toDate(deadlines[0] ?? expect.fail());
    expect(formatDate(date, "en-GB")).toBe("28/12/2026");
    expect(formatDate(date, "en-US")).toBe("12/28/2026");
    expect(formatDate(date, "de-DE")).toBe("28.12.2026");
    expect(formatDate(date, "ja-JP")).toBe("2026/12/28");
  });
});
