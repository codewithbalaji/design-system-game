import { describe, expect, it } from "vitest";
import { MONTHS, START } from "./content";
import {
  applyEffect,
  bestOption,
  finalHealth,
  findOption,
  mostHarmfulMonth,
  simulate,
  starsFor,
  teamsUsing,
} from "./logic";

const BEST = ["pilot", "review", "docs", "patch", "major", "ask"];
const WORST = ["force", "own", "ignore", "workaround", "quiet", "delete"];

describe("the six months", () => {
  it("has the effects of the spec", () => {
    expect(START).toEqual({ adoption: 10, trust: 40 });
    expect(
      MONTHS.map(({ options }) =>
        options.map(({ adoption, trust }) => [adoption, trust]),
      ),
    ).toEqual([
      [
        [5, 0],
        [10, 10],
        [5, -20],
      ],
      [
        [0, -10],
        [10, 10],
        [-5, -5],
      ],
      [
        [0, 0],
        [10, 10],
        [-5, -15],
      ],
      [
        [0, -10],
        [5, 15],
        [-5, -10],
      ],
      [
        [-10, -20],
        [10, 10],
        [0, -5],
      ],
      [
        [-5, -10],
        [5, 5],
        [0, -5],
      ],
    ]);
    for (const { options } of MONTHS)
      for (const { reason } of options) expect(reason).not.toBe("");
  });

  it("ends the best path at Adoption 60 and Trust 100", () => {
    expect(MONTHS.map((month) => bestOption(month).id)).toEqual(BEST);
    expect(finalHealth(BEST)).toEqual({ adoption: 60, trust: 100 });
  });

  it("gives one value per month", () => {
    expect(simulate([])).toEqual([]);
    expect(finalHealth([])).toEqual(START);
    expect(simulate(["email", "review"])).toEqual([
      { adoption: 15, trust: 40 },
      { adoption: 25, trust: 50 },
    ]);
  });

  it("clamps after every month, not only at the end", () => {
    // Trust runs 40, 20, 15, 0 (not -0 or below), then stays usable.
    expect(
      applyEffect({ adoption: 3, trust: 10 }, findOption(4, "quiet")),
    ).toEqual({ adoption: 0, trust: 0 });
    expect(
      applyEffect({ adoption: 98, trust: 95 }, findOption(0, "pilot")),
    ).toEqual({
      adoption: 100,
      trust: 100,
    });
    // Adoption: 15, 10, 5, 0, then 0 instead of -10, so the last +5 counts fully.
    const low = ["force", "own", "ignore", "workaround", "quiet", "ask"];
    expect(simulate(low).map(({ adoption }) => adoption)).toEqual([
      15, 10, 5, 0, 0, 5,
    ]);
    expect(finalHealth(low)).toEqual({ adoption: 5, trust: 5 });
    expect(finalHealth(WORST)).toEqual({ adoption: 0, trust: 0 });
  });

  it("rejects an unknown option", () => {
    expect(() => simulate(["nope"])).toThrow();
  });
});

describe("stars", () => {
  it.each([
    [55, 80, 3],
    [54, 80, 2],
    [55, 79, 2],
    [45, 60, 2],
    [44, 60, 1],
    [45, 59, 1],
    [44, 100, 1],
    [0, 0, 1],
  ])("Adoption %i and Trust %i give %i", (adoption, trust, stars) => {
    expect(starsFor({ adoption, trust })).toBe(stars);
  });
});

describe("the most harmful decision", () => {
  it("is null after the best path", () => {
    expect(mostHarmfulMonth(BEST)).toBeNull();
  });

  it("finds the one bad month", () => {
    expect(mostHarmfulMonth(BEST.with(4, "quiet"))).toBe(4);
    expect(mostHarmfulMonth(BEST.with(1, "refuse"))).toBe(1);
  });

  it("names the biggest loss among several", () => {
    const choices = ["email", "review", "docs", "quarterly", "quiet", "more"];
    expect(mostHarmfulMonth(choices)).toBe(4);
  });

  it("always has an answer below 2 stars", () => {
    const paths = MONTHS.reduce<string[][]>(
      (all, { options }) =>
        all.flatMap((path) => options.map(({ id }) => [...path, id])),
      [[]],
    );
    expect(paths).toHaveLength(729);
    for (const path of paths)
      if (starsFor(finalHealth(path)) < 2)
        expect(mostHarmfulMonth(path)).not.toBeNull();
  });
});

it("turns adoption into teams", () => {
  expect([0, 10, 12, 60, 100].map(teamsUsing)).toEqual([0, 1, 1, 6, 10]);
});
