import type { SaveData } from "@/game/types";

function isCompleted(save: SaveData, id: number): boolean {
  return (save.levels[id]?.stars ?? 0) >= 1;
}

/** `levelIds` is the ordered list of levels in the game. */
export function isUnlocked(
  levelIds: readonly number[],
  save: SaveData,
  id: number,
): boolean {
  const index = levelIds.indexOf(id);
  if (index === -1) return false;
  if (index === 0 || save.settings.unlockAll) return true;
  // A finished level stays open, also after "Unlock all" is turned off.
  if (isCompleted(save, id)) return true;
  const previous = levelIds[index - 1];
  return previous !== undefined && isCompleted(save, previous);
}

function firstUnfinished(
  levelIds: readonly number[],
  save: SaveData,
): number | null {
  // The first unfinished level is always open: everything before it is done.
  return levelIds.find((id) => !isCompleted(save, id)) ?? null;
}

/** Which level to finish first when `id` is locked. Null when it is not locked. */
export function firstBlockingLevel(
  levelIds: readonly number[],
  save: SaveData,
  id: number,
): number | null {
  if (!levelIds.includes(id) || isUnlocked(levelIds, save, id)) return null;
  return firstUnfinished(levelIds, save);
}

/** Ids with at least 1 star, in ascending order. */
export function completedLevelIds(save: SaveData): number[] {
  return Object.keys(save.levels)
    .map(Number)
    .filter((id) => isCompleted(save, id))
    .sort((a, b) => a - b);
}

export interface ResumeTarget {
  levelId: number;
  /** True for a player with no progress: show "Start" instead of "Continue". */
  isStart: boolean;
}

/** Where the Home button leads. Null when every level is complete. */
export function resumeTarget(
  levelIds: readonly number[],
  save: SaveData,
): ResumeTarget | null {
  const { current } = save;
  if (
    current &&
    current.phase !== "result" &&
    isUnlocked(levelIds, save, current.levelId)
  ) {
    return { levelId: current.levelId, isStart: false };
  }
  const levelId = firstUnfinished(levelIds, save);
  if (levelId === null) return null;
  return { levelId, isStart: !levelIds.some((id) => isCompleted(save, id)) };
}
