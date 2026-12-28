import type { Feedback } from "@/game/interactions/types";
import {
  blueQuestion,
  options,
  ruleQuestion,
  type ButtonStyle,
  type Option,
} from "./content";

/** How many buttons are identical, counting the biggest group. */
export function countMatching(styles: ButtonStyle[]): number {
  const groups = new Map<string, number>();
  for (const { blue, padding, corners, label } of styles) {
    const key = [blue, padding, corners, label].join();
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  return Math.max(0, ...groups.values());
}

function nextOption<Value extends string>(
  list: Option<Value>[],
  value: Value,
): Value {
  const index = list.findIndex((option) => option.value === value);
  return list[(index + 1) % list.length]?.value ?? value;
}

/** A button that differs from the given one in every way. */
export function mismatch(style: ButtonStyle): ButtonStyle {
  return {
    blue: nextOption(options.blue.options, style.blue),
    padding: nextOption(options.padding.options, style.padding),
    corners: nextOption(options.corners.options, style.corners),
    label: nextOption(options.label.options, style.label),
  };
}

/** Every offered blue is right: the point is deciding once. */
export function checkBlue(value: string): Feedback {
  return options.blue.options.some((option) => option.value === value)
    ? { correct: true, text: blueQuestion.decided }
    : { correct: false, text: blueQuestion.missing };
}

export function checkRule(value: string): Feedback {
  const { feedback } = ruleQuestion;
  if (value === "specific") return { correct: true, text: feedback.specific };
  return {
    correct: false,
    text: value === "ok" ? feedback.ok : feedback.team,
  };
}
