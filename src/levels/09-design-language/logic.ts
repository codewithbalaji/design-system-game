import type { Feedback } from "@/game/interactions";
import {
  logoAnswers,
  logoFeedback,
  principleResults,
  wordText,
  type LogoId,
  type LogoPlace,
  type PrincipleId,
  type Rewrite,
} from "./content";

export function checkRewrite(rewrite: Rewrite, value: string): Feedback {
  const option = rewrite.options[value];
  if (!option) throw new Error(`Unknown message: ${value}`);
  return { correct: value === rewrite.correct, text: option.why };
}

/** Any word is right for the first button. After that, only the same word is. */
export function checkWord(word: string, chosen: string | null): Feedback {
  if (chosen === null) return { correct: true, text: wordText.first(word) };
  return word === chosen
    ? { correct: true, text: wordText.same(word) }
    : { correct: false, text: wordText.different(word, chosen) };
}

export const checkPrinciple = (value: string): Feedback => ({
  correct: value === ("clarity" satisfies PrincipleId),
  text: principleResults[value as PrincipleId].why,
});

export const checkLogo = (place: string, logo: string): Feedback => ({
  correct: logoAnswers[place as LogoPlace] === logo,
  text: logoFeedback[place as LogoPlace][logo as LogoId],
});
