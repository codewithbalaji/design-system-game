import { contrastRatio, parseThemeColors } from "@/design-system/contrast";
import semanticCss from "@/plank/plank-tokens.css?raw";
import type { PlankTheme } from "@/plank/Plank";
import { ELEMENTS, type ElementId } from "./content";
import primitiveCss from "./tokens/primitives.css?raw";
import "./tokens/primitives.css";

const semantic = parseThemeColors(semanticCss);
const primitives = new Map(
  [...primitiveCss.matchAll(/--plank-raw-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(
    ([, name = "", hex = ""]) => [name, hex],
  ),
);

/** A semantic token such as `color-text`, or a primitive such as `gray-900`. */
export type Paint = string;
export type Paints = Record<ElementId, Paint>;

export function hexOf(paint: Paint, theme: PlankTheme): string {
  const hex = semantic[`plank-${paint}`]?.[theme] ?? primitives.get(paint);
  if (!hex) throw new Error(`Unknown color "${paint}"`);
  return hex;
}

const isToken = (paint: Paint) => paint.startsWith("color-");

export const cssVar = (paint: Paint) =>
  `var(--plank-${isToken(paint) ? "" : "raw-"}${paint})`;

/** The button's label was fixed to white. A token brings its own partner. */
export const buttonLabel = (button: Paint): Paint =>
  isToken(button) ? "color-on-primary" : "white";

const paintsBy = (key: "broken" | "token") =>
  Object.fromEntries(ELEMENTS.map((e) => [e.id, e[key]])) as Paints;

export const brokenPaints = paintsBy("broken");
export const fixedPaints = paintsBy("token");

export type RowId = ElementId | "buttonLabel";
export interface ContrastRow {
  id: RowId;
  minimum: number;
  light: number;
  dark: number;
}

/** WCAG AA: 4.5:1 for normal text, 3:1 for important parts such as input borders. */
export function contrastRows(paints: Paints): ContrastRow[] {
  const row = (
    id: RowId,
    minimum: number,
    front: Paint,
    back: Paint = "color-surface",
  ): ContrastRow => ({
    id,
    minimum,
    light: contrastRatio(hexOf(front, "light"), hexOf(back, "light")),
    dark: contrastRatio(hexOf(front, "dark"), hexOf(back, "dark")),
  });
  return [
    row("title", 4.5, paints.title),
    row("helper", 4.5, paints.helper),
    row("error", 4.5, paints.error),
    row("border", 3, paints.border),
    row("buttonLabel", 4.5, buttonLabel(paints.button), paints.button),
    row("button", 3, paints.button),
  ];
}

/** Rounded down, so a ratio never looks better than it is. */
export const formatRatio = (ratio: number) =>
  (Math.floor(ratio * 10) / 10).toFixed(1);
