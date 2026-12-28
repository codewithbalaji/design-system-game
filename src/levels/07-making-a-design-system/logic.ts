import type { Feedback } from "@/game/interactions";
import {
  orderMistakes,
  orderText,
  pilotResults,
  rolloutResults,
  type BoardId,
  type PilotId,
  type RolloutId,
} from "./content";

const firstMistake = (ids: string[]) =>
  orderMistakes.find(
    ({ before, after }) => ids.indexOf(before) > ids.indexOf(after),
  );

export function checkOrder(ids: string[]): Feedback {
  const mistake = firstMistake(ids);
  return { correct: !mistake, text: mistake?.text ?? orderText.correct };
}

/** How Plank looks after following the steps in this order. */
export const boardAfterOrder = (ids: string[]): BoardId =>
  firstMistake(ids)?.board ?? "planned";

export const checkPilot = (value: string): Feedback => ({
  correct: value === ("settings" satisfies PilotId),
  text: pilotResults[value as PilotId].text,
});

export const checkRollout = (value: string): Feedback => ({
  correct: value === ("gradual" satisfies RolloutId),
  text: rolloutResults[value as RolloutId].text,
});
