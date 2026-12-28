import type { Stars } from "@/game/types";

export interface AttemptScore {
  mistakes: number;
  hintUsed: boolean;
  /** Stars decided by a level with its own star rules (14 and 15). */
  override?: Stars;
}

/** Stars for a completed Fix. Completing it is always worth at least 1. */
export function attemptStars({
  mistakes,
  hintUsed,
  override,
}: AttemptScore): Stars {
  const earned = override ?? defaultStars(mistakes);
  if (earned <= 1) return 1;
  return hintUsed ? 2 : earned;
}

function defaultStars(mistakes: number): Stars {
  if (mistakes === 0) return 3;
  return mistakes <= 2 ? 2 : 1;
}

export function bestStars(previous: Stars, next: Stars): Stars {
  return next > previous ? next : previous;
}
