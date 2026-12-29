import type { LevelContent, MeterName, Meters } from "@/game/types";

const START = 20;
const RANGE = 80;

type LevelMeters = Pick<LevelContent, "id" | "meters">;

/** Plank's health from 20 (nothing done) to 100 (every level in `levels` done). */
export function plankHealth(
  levels: readonly LevelMeters[],
  completedIds: readonly number[],
): Meters {
  const done = levels.filter(({ id }) => completedIds.includes(id));

  const score = (meter: MeterName): number => {
    const total = sum(levels, meter);
    if (total === 0) return START;
    return Math.round(START + RANGE * (sum(done, meter) / total));
  };

  return {
    consistency: score("consistency"),
    accessibility: score("accessibility"),
    speed: score("speed"),
  };
}

function sum(levels: readonly LevelMeters[], meter: MeterName): number {
  return levels.reduce((total, level) => total + level.meters[meter], 0);
}
