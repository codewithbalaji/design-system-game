import type { Feedback } from "@/game/interactions/types";
import {
  EDITS,
  sortRules,
  type Build,
  type Edit,
  type Level,
  type PieceId,
  type SortId,
} from "./content";

export type Placed = Partial<Record<string, PieceId>>;

/** Puts a piece in a slot. A piece is in one place at a time. */
export function place(placed: Placed, slot: string, piece: PieceId): Placed {
  const rest = Object.entries(placed).filter(([, other]) => other !== piece);
  return { ...Object.fromEntries(rest), [slot]: piece };
}

export function remove(placed: Placed, slot: string): Placed {
  return Object.fromEntries(
    Object.entries(placed).filter(([other]) => other !== slot),
  );
}

export const isFull = (build: Build, placed: Placed) =>
  build.slots.every((slot) => placed[slot.id]);

export function checkBuild(build: Build, placed: Placed): Feedback {
  if (build.slots.every((slot) => placed[slot.id] === slot.answer))
    return { correct: true, text: build.done };
  const stranger = build.slots
    .map((slot) => placed[slot.id])
    .find((piece) => piece && build.wrongPiece[piece]);
  const text = (stranger && build.wrongPiece[stranger]) ?? build.mixedUp;
  return { correct: false, text };
}

export function checkSort(itemId: string, group: string): Feedback {
  const rule = sortRules[itemId as SortId];
  if (group === rule.answer) return { correct: true, text: rule.right };
  if (group === rule.alsoFine?.level)
    return { correct: true, text: rule.alsoFine.note };
  return { correct: false, text: rule.wrong[group as Level] ?? "" };
}

export const isPageFixed = (edits: readonly Edit[]) =>
  EDITS.every((edit) => edits.includes(edit));
