import { describe, expect, it } from "vitest";
import {
  brokenPaints,
  contrastRows,
  fixedPaints,
  formatRatio,
  hexOf,
} from "./colors";
import {
  ELEMENTS,
  NAME_OPTIONS,
  STATUS_OPTIONS,
  struggle,
  TOKENS,
} from "./content";
import { checkName, checkStatus, checkToken } from "./logic";

describe("reconnecting tokens", () => {
  it.each([
    ["title", "color-text"],
    ["helper", "color-text-muted"],
    ["error", "color-danger"],
    ["border", "color-border"],
    ["button", "color-primary"],
  ])("%s uses %s, and every other token explains why not", (id, token) => {
    expect(checkToken(id, token).correct).toBe(true);
    for (const { value } of TOKENS.filter((t) => t.value !== token)) {
      const feedback = checkToken(id, value);
      expect(feedback.correct).toBe(false);
      expect(feedback.text).not.toContain("undefined");
      expect(feedback.text.length).toBeGreaterThan(20);
    }
  });

  it("covers every element", () => {
    expect(ELEMENTS).toHaveLength(5);
  });
});

describe("single choices", () => {
  it.each([
    ["status", checkStatus, STATUS_OPTIONS, "icon-text"],
    ["name", checkName, NAME_OPTIONS, "color-danger"],
  ] as const)("%s has one right answer", (_, check, options, answer) => {
    for (const { value } of options) {
      expect(check(value).correct).toBe(value === answer);
      expect(check(value).text).not.toBe("");
    }
  });
});

describe("contrast", () => {
  const passes = (theme: "light" | "dark", paints = fixedPaints) =>
    contrastRows(paints).map((row) => row[theme] >= row.minimum);

  it("passes everywhere in both modes once every token is right", () => {
    expect(passes("light")).toEqual(Array(6).fill(true));
    expect(passes("dark")).toEqual(Array(6).fill(true));
  });

  it("starts readable in light mode and broken in dark mode", () => {
    expect(passes("light", brokenPaints)).not.toContain(false);
    // Only the white label on the blue button survives.
    expect(passes("dark", brokenPaints)).toEqual([
      false,
      false,
      false,
      false,
      true,
      false,
    ]);
    expect(formatRatio(contrastRows(brokenPaints)[0]?.dark ?? 0)).toBe("1.2");
  });

  it("uses the primitives from the spec", () => {
    expect(
      ["gray-900", "gray-700", "gray-600", "red-700", "blue-600"].map((name) =>
        hexOf(name, "dark"),
      ),
    ).toEqual(["#111827", "#374151", "#4b5563", "#b91c1c", "#2563eb"]);
  });

  it("offers no raw color in Struggle that works in both modes", () => {
    for (const { element, options } of struggle.steps) {
      const rows = options.map(({ value }) =>
        contrastRows({ ...brokenPaints, [element]: value }).find(
          (row) => row.id === element,
        ),
      );
      expect(rows.some((row) => row && row.dark >= 4.5)).toBe(true);
      for (const row of rows)
        expect(row && row.dark >= 4.5 && row.light >= 4.5).toBe(false);
    }
  });
});
