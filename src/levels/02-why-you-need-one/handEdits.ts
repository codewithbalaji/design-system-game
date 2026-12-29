import { screens } from "./content";

/*
 * Carries the player's count from Struggle to Fix. It lives in sessionStorage,
 * so a refresh keeps it, and in memory, for browsers that block storage.
 */
const KEY = "design-system-game:level-2-edits";
let inMemory: number | null = null;

export function saveHandEdits(edits: number) {
  inMemory = edits;
  try {
    sessionStorage.setItem(KEY, String(edits));
  } catch {
    // The value in memory is enough until a refresh.
  }
}

export function clearHandEdits() {
  inMemory = null;
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was stored.
  }
}

/** `null` when the player recolored nothing by hand. */
export function readHandEdits(): number | null {
  let edits = inMemory;
  try {
    edits ??= Number(sessionStorage.getItem(KEY));
  } catch {
    // Keep the value in memory.
  }
  return edits !== null &&
    Number.isInteger(edits) &&
    edits >= 1 &&
    edits <= screens.length
    ? edits
    : null;
}
