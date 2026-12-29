import type { SaveData, Settings } from "@/game/types";

export const DEFAULT_SETTINGS: Readonly<Settings> = {
  theme: "system",
  reducedMotion: "system",
  hideTimer: false,
  unlockAll: false,
};

/** A new save for a new player. */
export function createDefaultSave(): SaveData {
  return {
    version: 1,
    levels: {},
    current: null,
    settings: { ...DEFAULT_SETTINGS },
  };
}
