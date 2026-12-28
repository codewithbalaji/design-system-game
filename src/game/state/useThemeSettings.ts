import { useLayoutEffect } from "react";
import type { Settings } from "@/game/types";

/** Applies the display settings to <html>, where the token files read them. */
export function useThemeSettings({
  theme,
  reducedMotion,
}: Pick<Settings, "theme" | "reducedMotion">): void {
  // A layout effect runs before the browser paints, so the saved theme does
  // not flash.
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
