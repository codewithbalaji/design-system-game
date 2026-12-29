import type { LevelEntry, SaveData } from "@/game/types";

export interface ProgressSummary {
  /** Levels in this list with at least 1 star. */
  done: number;
  total: number;
  stars: number;
  maxStars: number;
  /** False for an empty list: a build without levels can't be finished. */
  isFinished: boolean;
}

/** Counts levels and stars. Saved levels that are not in `levels` are ignored. */
export function summarizeProgress(
  levels: readonly LevelEntry[],
  save: SaveData,
): ProgressSummary {
  const stars = levels.map(
    ({ content }) => save.levels[content.id]?.stars ?? 0,
  );
  const done = stars.filter((value) => value >= 1).length;
  return {
    done,
    total: levels.length,
    stars: stars.reduce<number>((sum, value) => sum + value, 0),
    maxStars: levels.length * 3,
    isFinished: levels.length > 0 && done === levels.length,
  };
}
