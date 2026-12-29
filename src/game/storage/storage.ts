import type { SaveData } from "@/game/types";
import { createDefaultSave } from "./defaults";
import { parseSave } from "./parseSave";

export const SAVE_KEY = "design-system-game";
export const BACKUP_KEY = "design-system-game:backup";

/**
 * - `corrupt`: the save was unreadable. Its text is now under BACKUP_KEY.
 * - `unavailable`: nothing can be kept. Do not write, because there may be a
 *   save that could not be read or backed up.
 */
export type LoadStatus = "ok" | "empty" | "corrupt" | "unavailable";

export interface LoadResult {
  save: SaveData;
  status: LoadStatus;
}

/** Reading `window.localStorage` can itself throw when storage is blocked. */
export function getBrowserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadSave(
  storage: Storage | null = getBrowserStorage(),
): LoadResult {
  const fresh = (status: LoadStatus): LoadResult => ({
    save: createDefaultSave(),
    status,
  });

  if (!storage) return fresh("unavailable");
  try {
    const text = storage.getItem(SAVE_KEY);
    if (text === null) return fresh("empty");
    const result = parseSave(text);
    if (result.ok) return { save: result.save, status: "ok" };
    storage.setItem(BACKUP_KEY, text);
    return fresh("corrupt");
  } catch {
    return fresh("unavailable");
  }
}

/** Returns false when the save could not be stored. */
export function writeSave(
  save: SaveData,
  storage: Storage | null = getBrowserStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}
