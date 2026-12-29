import type { Feedback } from "@/game/interactions/types";
import {
  DEVICES,
  gapFeedback as text,
  GAPS,
  OFF_SCALE_OPTIONS,
  UNIT_OPTIONS,
  type DeviceId,
  type Gaps,
} from "./content";

/** Names every problem at once, so one check is enough to repair the form. */
export function checkGaps(gaps: Gaps): Feedback {
  const { label, field, section, padding } = gaps;
  const fits = (id: keyof Gaps) =>
    GAPS.find((gap) => gap.id === id)?.correct.includes(gaps[id]) === true;

  const problems: string[] = [];
  if (label >= field) problems.push(text.labelNotSmaller);
  else if (!fits("label")) problems.push(text.label);
  if (field >= section) problems.push(text.fieldNotSmaller);
  else if (!fits("section")) problems.push(text.section);
  if (!fits("field") && label < field && field < section)
    problems.push(field < 16 ? text.fieldSmall : text.fieldBig);
  if (!fits("padding"))
    problems.push(padding < 16 ? text.paddingSmall : text.paddingBig);

  return problems.length === 0
    ? { correct: true, text: text.correct }
    : { correct: false, text: problems.join(" ") };
}

export function checkColumns(deviceId: DeviceId, value: string): Feedback {
  const device = DEVICES.find(({ id }) => id === deviceId);
  const feedback = device?.feedback[Number(value)];
  if (!device || !feedback)
    throw new Error(`Unknown answer "${value}" for "${deviceId}"`);
  return { correct: Number(value) === device.columns, text: feedback };
}

function checkOption(
  options: { value: string; correct: boolean; feedback: string }[],
  value: string,
): Feedback {
  const option = options.find((o) => o.value === value);
  if (!option) throw new Error(`Unknown answer "${value}"`);
  return { correct: option.correct, text: option.feedback };
}

export const checkOffScale = (value: string) =>
  checkOption(OFF_SCALE_OPTIONS, value);
export const checkUnit = (value: string) => checkOption(UNIT_OPTIONS, value);

export const deviceAt = (width: number): DeviceId =>
  DEVICES.findLast(({ from }) => width >= from)?.id ?? "phone";
