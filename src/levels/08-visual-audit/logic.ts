import type { Feedback } from "@/game/interactions";
import {
  answers,
  buttons,
  dateFeedback,
  deadlines,
  labelFeedback,
  sortFeedback,
  type DateChoice,
  type GroupId,
  type LabelChoice,
} from "./content";

export function checkButton(id: string, group: string): Feedback {
  const button = buttons.find((other) => other.id === id);
  if (!button) throw new Error(`Unknown button: ${id}`);
  return {
    correct: answers[button.kind] === group,
    text: sortFeedback[button.kind][group as GroupId],
  };
}

export const checkDates = (value: string): Feedback => ({
  correct: value === ("ask" satisfies DateChoice),
  text: dateFeedback[value as DateChoice],
});

export const checkLabel = (value: string): Feedback => ({
  correct: value === ("grow" satisfies LabelChoice),
  text: labelFeedback[value as LabelChoice],
});

/** The one shared date function that this level is about. */
export const formatDate = (date: Date, region: string) =>
  new Intl.DateTimeFormat(region, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

export const toDate = ({ year, month, day }: (typeof deadlines)[number]) =>
  new Date(Date.UTC(year, month - 1, day));
