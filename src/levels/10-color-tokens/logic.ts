import type { Feedback } from "@/game/interactions/types";
import {
  ELEMENT_FIXED,
  ELEMENT_JOB,
  ELEMENTS,
  NAME_OPTIONS,
  STATUS_OPTIONS,
  TOKEN_EFFECT,
} from "./content";

export function checkToken(elementId: string, token: string): Feedback {
  const element = ELEMENTS.find((e) => e.id === elementId);
  if (!element) throw new Error(`Unknown element "${elementId}"`);
  return element.token === token
    ? { correct: true, text: ELEMENT_FIXED[element.id] }
    : {
        correct: false,
        text: `${TOKEN_EFFECT[token]} ${ELEMENT_JOB[element.id]}`,
      };
}

function checkOption(
  options: { value: string; correct: boolean; feedback: string }[],
  value: string,
): Feedback {
  const option = options.find((o) => o.value === value);
  if (!option) throw new Error(`Unknown answer "${value}"`);
  return { correct: option.correct, text: option.feedback };
}

export const checkStatus = (value: string) =>
  checkOption(STATUS_OPTIONS, value);
export const checkName = (value: string) => checkOption(NAME_OPTIONS, value);
