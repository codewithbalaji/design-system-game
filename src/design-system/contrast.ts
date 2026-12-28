/** WCAG 2 contrast ratio between two `#rrggbb` colors. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [
    number,
    number,
  ];
  return (hi + 0.05) / (lo + 0.05);
}

function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex))
    throw new Error(`Expected #rrggbb, got "${hex}"`);
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export type ThemeColors = Record<string, { light: string; dark: string }>;

/** Reads `--name: light-dark(#light, #dark);` declarations out of a token stylesheet. */
export function parseThemeColors(css: string): ThemeColors {
  const colors: ThemeColors = {};
  const pattern =
    /--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi;
  for (const [, name, light, dark] of css.matchAll(pattern)) {
    if (name && light && dark) colors[name] = { light, dark };
  }
  return colors;
}
