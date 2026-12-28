import { useLayoutEffect } from "react";
import type { Settings } from "@/game/types";

/** Applies the display settings to <html>, where the token files read them. */
export function useThemeSettings({
  theme,
  reducedMotion,
}: Pick<Settings, "theme" | "reducedMotion">): void {
  // public/theme-init.js sets the saved theme before the first paint. This
  // keeps the attributes right from then on.
  useLayoutEffect(() => {
    const root = document.documentElement;
    setOrRemove(root, "data-theme", theme);
    setOrRemove(root, "data-reduced-motion", reducedMotion);
  }, [theme, reducedMotion]);
}

function setOrRemove(root: HTMLElement, name: string, value: string): void {
  if (value === "system") root.removeAttribute(name);
  else root.setAttribute(name, value);
}
