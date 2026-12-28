import { describe, expect, it } from "vitest";
import { contrastRatio, parseThemeColors } from "@/design-system/contrast";
import tokens from "./plank-tokens.css?raw";

const colors = parseThemeColors(tokens);
const THEMES = ["light", "dark"] as const;
type Theme = (typeof THEMES)[number];

function color(name: string, theme: Theme): string {
  const value = colors[`plank-color-${name}`];
  if (!value) throw new Error(`Unknown token "${name}"`);
  return value[theme];
}

const ratio = (front: string, back: string, theme: Theme) =>
  contrastRatio(color(front, theme), color(back, theme));

/** SPEC level 10 rounds down to one decimal. */
const roundDown = (value: number) => Math.floor(value * 10) / 10;

// SPEC section 8, level 10
const palette: [name: string, light: string, dark: string][] = [
  ["bg", "#ffffff", "#111827"],
  ["surface", "#f3f4f6", "#1f2937"],
  ["text", "#111827", "#f3f4f6"],
  ["text-muted", "#4b5563", "#9ca3af"],
  ["primary", "#2563eb", "#93c5fd"],
  ["on-primary", "#ffffff", "#111827"],
  ["danger", "#b91c1c", "#fca5a5"],
  ["border", "#6b7280", "#9ca3af"],
];

const quoted: [front: string, back: string, light: number, dark: number][] = [
  ["text", "bg", 17.7, 16.1],
  ["text-muted", "surface", 6.8, 5.7],
  ["on-primary", "primary", 5.1, 9.8],
  ["danger", "surface", 5.8, 7.7],
];

const minimums: [front: string, back: string, minimum: number][] = [
  ["on-primary", "primary", 4.5],
  ...["bg", "surface"].flatMap((back): [string, string, number][] => [
    ["text", back, 4.5],
    ["text-muted", back, 4.5],
    ["primary", back, 4.5],
    ["danger", back, 4.5],
    ["border", back, 3],
  ]),
];

describe("fixed Plank colors", () => {
  it("has exactly the palette from the spec", () => {
    expect(colors).toEqual(
      Object.fromEntries(
        palette.map(([name, light, dark]) => [
          `plank-color-${name}`,
          { light, dark },
        ]),
      ),
    );
  });

  it.each(quoted)("%s on %s matches the quoted ratios", (f, b, light, dark) => {
    expect(roundDown(ratio(f, b, "light"))).toBe(light);
    expect(roundDown(ratio(f, b, "dark"))).toBe(dark);
  });

  describe.each(THEMES)("%s theme", (theme) => {
    it.each(minimums)("%s on %s is at least %d:1", (front, back, minimum) => {
      expect(ratio(front, back, theme)).toBeGreaterThanOrEqual(minimum);
    });
  });

  it("shows the broken gray-900 title at only 1.2:1 on the dark surface", () => {
    const gray900 = "#111827";
    expect(roundDown(contrastRatio(gray900, color("surface", "dark")))).toBe(
      1.2,
    );
  });
});
