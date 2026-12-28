import { renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import type { Settings } from "@/game/types";
import { useThemeSettings } from "./useThemeSettings";

type Display = Pick<Settings, "theme" | "reducedMotion">;

it("sets the attributes, and removes them for system", () => {
  const root = document.documentElement;
  const initialProps: Display = { theme: "dark", reducedMotion: "on" };
  const { rerender } = renderHook(useThemeSettings, { initialProps });
  expect(root).toHaveAttribute("data-theme", "dark");
  expect(root).toHaveAttribute("data-reduced-motion", "on");

  rerender({ theme: "light", reducedMotion: "system" });
  expect(root).toHaveAttribute("data-theme", "light");
  expect(root).not.toHaveAttribute("data-reduced-motion");

  rerender({ theme: "system", reducedMotion: "system" });
  expect(root).not.toHaveAttribute("data-theme");
});
