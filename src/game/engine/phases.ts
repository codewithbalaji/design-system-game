import { PHASES, type Phase } from "@/game/types";

/** The phase after this one, or null after Result. */
export function nextPhase(phase: Phase): Phase | null {
  return PHASES[PHASES.indexOf(phase) + 1] ?? null;
}

/**
 * Moving back is allowed, moving forward only one phase at a time.
 * Result is entered by completing Fix and left by finishing or replaying.
 */
export function canGoToPhase(from: Phase, to: Phase): boolean {
  if (from === "result" || to === "result") return false;
  return PHASES.indexOf(to) <= PHASES.indexOf(from) + 1;
}
