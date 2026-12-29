import type { MeterName, Meters } from "@/game/types";
import { shellText } from "./shellText";

export const METERS: readonly MeterName[] = [
  "consistency",
  "accessibility",
  "speed",
];

/** The meters that moved, in words, for the live region. */
export function describeHealthChanges(before: Meters, after: Meters): string {
  const { meters, announce } = shellText.health;
  return METERS.filter((meter) => before[meter] !== after[meter])
    .map((meter) => announce(meters[meter], after[meter] - before[meter]))
    .join(" ");
}
