import { describe, expect, it } from "vitest";
import themes from "./tokens/themes.css?raw";
import { contrastRatio, parseThemeColors } from "./contrast";

const colors = parseThemeColors(themes);
const TEXT = 4.5;
const UI = 3;

const pairs: [foreground: string, background: string, minimum: number][] = [
  ...["bg", "surface", "surface-sunken"].flatMap((background) =>
    [
      ["text", TEXT],
      ["text-muted", TEXT],
      ["success", TEXT],
      ["warning", TEXT],
      ["danger", TEXT],
      ["border", UI],
      ["focus", UI],
      ["edge", UI],
    ].map(
      ([name, minimum]) =>
        [name, background, minimum] as [string, string, number],
    ),
  ),
  ["on-accent", "accent", TEXT],
  ["on-danger", "danger", TEXT],
  ["accent", "surface", UI],
];

describe("shell color contrast", () => {
  it("knows the WCAG extremes", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21);
    expect(contrastRatio("#ffffff", "#ffffff")).toBe(1);
  });

  describe.each(["light", "dark"] as const)("%s theme", (theme) => {
    it.each(pairs)(
      "%s on %s is at least %d:1",
      (foreground, background, minimum) => {
        const front = colors[`ds-color-${foreground}`];
        const back = colors[`ds-color-${background}`];
        if (!front || !back) throw new Error("Unknown token in contrast pair");
        expect(contrastRatio(front[theme], back[theme])).toBeGreaterThanOrEqual(
          minimum,
        );
      },
    );
  });
});
