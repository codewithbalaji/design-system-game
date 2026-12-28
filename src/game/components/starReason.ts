import { attemptStars } from "@/game/engine/scoring";
import type { Stars } from "@/game/types";
import { shellText } from "./shellText";

export interface StarAttempt {
  stars: Stars;
  mistakes: number;
  hintUsed: boolean;
}

/** Says why an attempt earned its stars, and what would earn more. */
export function starReason({ stars, mistakes, hintUsed }: StarAttempt): string {
  const text = shellText.stars;
  if (stars !== attemptStars({ mistakes, hintUsed })) return text.ownRules;
  if (stars === 3) return text.perfect;
  const reasons = [
    mistakes > 0 && text.mistakes(mistakes),
    // With 3 or more mistakes, the hint made no difference.
    hintUsed && stars === 2 && text.hint,
    stars === 2 ? text.threeStars : text.twoStars,
  ];
  return reasons.filter(Boolean).join(" ");
}
