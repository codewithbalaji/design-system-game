import type { Feedback } from "@/game/interactions/types";
import {
  MISSED_PLACES,
  screens,
  SKIP_AFTER,
  type SystemSize,
  type Team,
} from "./content";

export interface HandResult {
  edits: number;
  missed: number;
}

/** What `edits` recolored screens leave behind. */
export const handResult = (edits: number): HandResult => ({
  edits,
  missed: screens.length + MISSED_PLACES - edits,
});

/** Shown when the player skipped the Struggle, or its count is gone. */
export const typicalResult = handResult(screens.length);

export type FinishState = "tooEarly" | "canSkip" | "canFinish";

export function finishState(done: number): FinishState {
  if (done >= screens.length) return "canFinish";
  return done >= SKIP_AFTER ? "canSkip" : "tooEarly";
}

/** Seconds as minutes and seconds, for example 1:05. */
export function formatTime(seconds: number): string {
  const rest = String(seconds % 60).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${rest}`;
}

export function checkSize(team: Team, size: string): Feedback {
  return {
    correct: size === team.correct,
    text: team.outcomes[size as SystemSize].text,
  };
}
