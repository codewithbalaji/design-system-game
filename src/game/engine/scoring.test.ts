import { describe, expect, it } from "vitest";
import type { Stars } from "@/game/types";
import { attemptStars, bestStars } from "./scoring";

describe("attemptStars", () => {
  it.each<[number, boolean, Stars]>([
    [0, false, 3],
    [1, false, 2],
    [2, false, 2],
    [3, false, 1],
    [50, false, 1],
    [0, true, 2],
    [2, true, 2],
    [3, true, 1],
  ])("%i mistakes, hint %s gives %i", (mistakes, hintUsed, stars) => {
    expect(attemptStars({ mistakes, hintUsed })).toBe(stars);
  });

  it("lets a level decide its own stars, whatever the mistakes", () => {
    expect(attemptStars({ mistakes: 9, hintUsed: false, override: 3 })).toBe(3);
    expect(attemptStars({ mistakes: 0, hintUsed: false, override: 1 })).toBe(1);
  });

  it("applies the hint cap to a level's own stars", () => {
    expect(attemptStars({ mistakes: 0, hintUsed: true, override: 3 })).toBe(2);
    expect(attemptStars({ mistakes: 0, hintUsed: true, override: 1 })).toBe(1);
  });

  it("never gives less than 1 star for a completed Fix", () => {
    expect(attemptStars({ mistakes: 0, hintUsed: false, override: 0 })).toBe(1);
  });
});

describe("bestStars", () => {
  it("keeps the higher result", () => {
    expect(bestStars(3, 1)).toBe(3);
    expect(bestStars(1, 2)).toBe(2);
    expect(bestStars(2, 2)).toBe(2);
  });
});
