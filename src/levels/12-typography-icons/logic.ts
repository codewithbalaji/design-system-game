import type { Feedback } from "@/game/interactions/types";
import {
  FOUND_SIZES,
  ICON_BUTTONS,
  ICON_QUESTIONS,
  nameFeedback,
  readingFeedback as text,
  ROLES,
  sizeFeedback,
  struggle,
  type ReadingSettings,
} from "./content";

/** Names every problem at once, so one check is enough to repair the text. */
export function checkReading(settings: ReadingSettings): Feedback {
  const { size, lineHeight, lineLength, headingLineHeight } = settings;
  const problems: string[] = [];
  if (size < 16) problems.push(text.size);
  if (lineHeight < 1.4) problems.push(text.lineTight);
  if (lineHeight > 1.7) problems.push(text.lineLoose);
  if (lineLength > 75) problems.push(text.long);
  if (lineLength < 45) problems.push(text.short);
  if (headingLineHeight < 1.1) problems.push(text.headingTight);
  if (headingLineHeight > 1.3) problems.push(text.headingLoose);
  return problems.length === 0
    ? { correct: true, text: text.correct }
    : { correct: false, text: problems.join(" ") };
}

export function checkSize(id: string, roleId: string): Feedback {
  const found = FOUND_SIZES.find((item) => item.id === id);
  const chosen = ROLES.find((role) => role.value === roleId);
  const right = ROLES.find((role) => role.value === found?.role);
  if (!found || !chosen || !right)
    throw new Error(`Unknown answer "${roleId}" for "${id}"`);
  if (chosen === right)
    return {
      correct: true,
      text: sizeFeedback.correct(found.size, right.size, right.label),
    };
  const effect = sizeFeedback[chosen.size > found.size ? "grows" : "shrinks"];
  return {
    correct: false,
    text: sizeFeedback.wrong(
      found.size,
      chosen.size,
      effect[chosen.value],
      right.size,
    ),
  };
}

export function checkIcon(value: string): Feedback {
  const option = ICON_QUESTIONS.flatMap(({ options }) => options).find(
    (o) => o.value === value,
  );
  if (!option) throw new Error(`Unknown answer "${value}"`);
  return { correct: option.correct, text: option.feedback };
}

export function checkName(id: string, name: string): Feedback {
  const button = ICON_BUTTONS.find((b) => b.id === id);
  if (!button) throw new Error(`Unknown button "${id}"`);
  if (name === button.name)
    return { correct: true, text: nameFeedback.correct(name) };
  const isPicture = ICON_BUTTONS.some(({ picture }) => picture === name);
  return {
    correct: false,
    text: isPicture ? nameFeedback.picture(name) : nameFeedback.action(name),
  };
}

export const checkStruggle = (value: string): Feedback =>
  value === struggle.answer
    ? { correct: true, text: struggle.correct }
    : { correct: false, text: struggle.wrong };
