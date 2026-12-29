import { describe, expect, it } from "vitest";
import { plankHealth } from "./health";

const levels = [
  { id: 1, meters: { consistency: 1, accessibility: 0, speed: 2 } },
  { id: 2, meters: { consistency: 2, accessibility: 0, speed: 2 } },
];
const start = { consistency: 20, accessibility: 20, speed: 20 };

describe("plankHealth", () => {
  it("starts at 20", () => {
    expect(plankHealth(levels, [])).toEqual(start);
  });

  it("adds each level's share of the total, rounded", () => {
    // 20 + 80 / 3 = 46.67
    expect(plankHealth(levels, [1])).toEqual({
      consistency: 47,
      accessibility: 20,
      speed: 60,
    });
  });

  it("reaches 100, and stays at 20 for a meter no level adds to", () => {
    expect(plankHealth(levels, [1, 2])).toEqual({
      consistency: 100,
      accessibility: 20,
      speed: 100,
    });
  });

  it("ignores unknown and repeated ids", () => {
    expect(plankHealth(levels, [1, 1, 99])).toEqual(plankHealth(levels, [1]));
  });

  it("copes with no levels", () => {
    expect(plankHealth([], [1])).toEqual(start);
  });
});
