import { createDefaultSave } from "@/game/storage/defaults";
import type { Attempt, Phase, SaveData, Settings, Stars } from "@/game/types";
import { canGoToPhase } from "./phases";
import { attemptStars, bestStars } from "./scoring";

export type GameAction =
  | { type: "startLevel"; levelId: number; from?: "brief" | "fix" }
  | { type: "goToPhase"; phase: Phase }
  | { type: "recordMistake" }
  | { type: "useHint" }
  | { type: "completeFix"; override?: Stars; now: string }
  | { type: "finishLevel" }
  | { type: "updateSettings"; patch: Partial<Settings> }
  | { type: "syncSave"; save: SaveData }
  | { type: "replaceSave"; save: SaveData }
  | { type: "reset" };

/** Actions that make no sense in the current state return the same state. */
export function gameReducer(save: SaveData, action: GameAction): SaveData {
  const { current } = save;

  switch (action.type) {
    case "startLevel":
      return startLevel(save, action.levelId, action.from ?? "brief");

    case "goToPhase":
      if (!current || current.phase === action.phase) return save;
      if (!canGoToPhase(current.phase, action.phase)) return save;
      return withAttempt(save, { ...current, phase: action.phase });

    case "recordMistake":
      if (current?.phase !== "fix") return save;
      return withAttempt(save, { ...current, mistakes: current.mistakes + 1 });

    case "useHint":
      if (current?.phase !== "struggle" && current?.phase !== "fix")
        return save;
      if (current.hintUsed) return save;
      return withAttempt(save, { ...current, hintUsed: true });

    case "completeFix":
      if (current?.phase !== "fix") return save;
      return completeFix(save, current, action.now, action.override);

    case "finishLevel":
      return current ? { ...save, current: null } : save;

    case "updateSettings":
      return updateSettings(save, action.patch);

    case "syncSave":
      // Another tab saved. Take its progress, but keep playing this attempt.
      return { ...action.save, current: save.current };

    case "replaceSave":
      return action.save;

    case "reset":
      return { ...createDefaultSave(), settings: save.settings };
  }
}

function withAttempt(save: SaveData, current: Attempt): SaveData {
  return { ...save, current };
}

function startLevel(
  save: SaveData,
  levelId: number,
  from: "brief" | "fix",
): SaveData {
  // Going straight to Fix is only for levels the player has already completed.
  if (from === "fix" && !save.levels[levelId]?.stars) return save;
  return withAttempt(save, {
    levelId,
    phase: from,
    mistakes: 0,
    hintUsed: false,
  });
}

function completeFix(
  save: SaveData,
  current: Attempt,
  now: string,
  override?: Stars,
): SaveData {
  const { levelId, mistakes, hintUsed } = current;
  const stars = attemptStars({ mistakes, hintUsed, override });
  const previous = save.levels[levelId];
  // A record with 0 stars was never completed, so its date does not count.
  const completedAt = previous?.stars ? previous.completedAt : now;

  return {
    ...save,
    levels: {
      ...save.levels,
      [levelId]: { stars: bestStars(previous?.stars ?? 0, stars), completedAt },
    },
    current: { ...current, phase: "result", stars },
  };
}

function updateSettings(save: SaveData, patch: Partial<Settings>): SaveData {
  const settings = { ...save.settings, ...patch };
  const keys = Object.keys(patch) as (keyof Settings)[];
  const changed = keys.some((key) => settings[key] !== save.settings[key]);
  return changed ? { ...save, settings } : save;
}
