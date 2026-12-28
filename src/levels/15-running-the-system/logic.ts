import type { Stars } from "@/game/types";
import {
  MONTHS,
  START,
  type Month,
  type MonthOption,
  type OptionId,
} from "./content";

export interface Health {
  adoption: number;
  trust: number;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/** One month: the effects are added, then each value is kept within 0 to 100. */
export const applyEffect = (
  health: Health,
  effect: Pick<MonthOption, "adoption" | "trust">,
): Health => ({
  adoption: clamp(health.adoption + effect.adoption),
  trust: clamp(health.trust + effect.trust),
});

export function findOption(
  month: number,
  id: OptionId | undefined,
): MonthOption {
  const option = MONTHS[month]?.options.find((option) => option.id === id);
  if (!option) throw new Error(`No option "${id}" in month ${month + 1}`);
  return option;
}

/** The values after each decision so far. */
export function simulate(choices: readonly OptionId[]): Health[] {
  let health: Health = START;
  return choices.map(
    (id, month) => (health = applyEffect(health, findOption(month, id))),
  );
}

export const finalHealth = (choices: readonly OptionId[]): Health =>
  simulate(choices).at(-1) ?? START;

/** Level 15's own star rule. The shell limits an attempt with a hint to 2. */
export function starsFor({ adoption, trust }: Health): Exclude<Stars, 0> {
  if (adoption >= 55 && trust >= 80) return 3;
  return adoption >= 45 && trust >= 60 ? 2 : 1;
}

const sum = ({ adoption, trust }: Health) => adoption + trust;

export const bestOption = ({ options }: Month): MonthOption =>
  options.reduce((best, option) => (sum(option) > sum(best) ? option : best));

/**
 * The month where the strongest choice would have improved the final result
 * most, or null after a perfect run. Needs all six choices. On a tie, the earliest one.
 */
export function mostHarmfulMonth(choices: readonly OptionId[]): number | null {
  const actual = sum(finalHealth(choices));
  let worst: number | null = null;
  let mostGained = 0;
  MONTHS.forEach((month, index) => {
    const gained =
      sum(finalHealth(choices.with(index, bestOption(month).id))) - actual;
    if (gained > mostGained) {
      worst = index;
      mostGained = gained;
    }
  });
  return worst;
}

/** How many of the ten teams on the board use the system. */
export const teamsUsing = (adoption: number): number =>
  Math.round(adoption / 10);
