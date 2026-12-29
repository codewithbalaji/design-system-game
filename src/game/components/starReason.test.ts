import { describe, expect, it } from "vitest";
import { starReason } from "./starReason";

describe("starReason", () => {
  it.each([
    [
      { stars: 3, mistakes: 0, hintUsed: false },
      /no mistakes and no hints\. /i,
    ],
    [{ stars: 2, mistakes: 1, hintUsed: false }, /^You made 1 mistake\. /],
    [{ stars: 2, mistakes: 0, hintUsed: true }, /^You used a hint/],
    [{ stars: 2, mistakes: 2, hintUsed: true }, /2 mistakes\. You used a hint/],
    [
      { stars: 1, mistakes: 3, hintUsed: true },
      /^You made 3 mistakes\. Finish/,
    ],
    [{ stars: 1, mistakes: 0, hintUsed: false }, /own star rules/],
    [
      { stars: 2, mistakes: 1, hintUsed: false, starRules: "Level rule." },
      /^Level rule\.$/,
    ],
  ] as const)("explains %o", (attempt, expected) => {
    expect(starReason(attempt)).toMatch(expected);
  });
});
