import type { Feedback } from "@/game/interactions/types";
import {
  tagRight,
  tagText,
  terms,
  type Chat,
  type Pair,
  type TermId,
} from "./content";

export const checkWord = (chat: Chat, word: string): Feedback =>
  word === chat.answer
    ? { correct: true, text: chat.right }
    : { correct: false, text: chat.wrong };

/** An item's id is the term that fits it. */
export function checkTag(itemId: string, term: string): Feedback {
  const item = itemId as TermId;
  return item === term
    ? { correct: true, text: tagRight[item] ?? "" }
    : {
        correct: false,
        text: tagText.wrong(terms[term as TermId].meaning, terms[item].find),
      };
}

export const checkPair = (pair: Pair, term: string): Feedback =>
  term === pair.answer
    ? { correct: true, text: pair.right }
    : { correct: false, text: pair.wrong };
