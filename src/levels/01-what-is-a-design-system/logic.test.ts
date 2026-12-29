import { describe, expect, it } from "vitest";
import { blueQuestion, options, pages, ruleQuestion } from "./content";
import { checkBlue, checkRule, countMatching, mismatch } from "./logic";

const starts = pages.map((page) => page.start);

describe("countMatching", () => {
  it("finds no match at the start", () => {
    expect(countMatching(starts)).toBe(1);
  });

  it("counts the biggest group of identical buttons", () => {
    const [first, second, third] = starts;
    if (!first || !second || !third) throw new Error("Three pages expected");
    expect(countMatching([first, { ...first }, third])).toBe(2);
    expect(countMatching([first, first, first, second])).toBe(3);
    expect(countMatching([first, { ...first, label: "ok" }])).toBe(1);
  });
});

it("makes a button that differs in every way", () => {
  for (const start of starts) {
    const other = mismatch(start);
    expect(other.blue).not.toBe(start.blue);
    expect(other.padding).not.toBe(start.padding);
    expect(other.corners).not.toBe(start.corners);
    expect(other.label).not.toBe(start.label);
  }
});

describe("checkBlue", () => {
  it("accepts every offered blue", () => {
    expect(blueQuestion.options.map(({ value }) => value)).toEqual(
      options.blue.options.map(({ value }) => value),
    );
    for (const { value } of blueQuestion.options)
      expect(checkBlue(value).correct).toBe(true);
  });

  it("rejects anything else", () => {
    const feedback = checkBlue("green");
    expect(feedback.correct).toBe(false);
    expect(feedback.text).not.toBe("");
  });
});

describe("checkRule", () => {
  it("accepts only the specific label rule", () => {
    const correct = ruleQuestion.options.filter(
      ({ value }) => checkRule(value).correct,
    );
    expect(correct.map(({ label }) => label)).toEqual([
      "Label buttons with the specific action, like Save changes.",
    ]);
  });

  it("explains what each wrong rule causes", () => {
    expect(checkRule("ok").text).toContain("Sam pressed OK");
    expect(checkRule("team").text).toContain("drift apart");
  });
});
