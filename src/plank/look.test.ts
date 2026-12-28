import { describe, expect, it } from "vitest";
import { getPlankLook, LOOK_FLAGS } from "./look";

const allLevels = Array.from({ length: 15 }, (_, index) => index + 1);
const fixed = (levels: number[]) => {
  const look = getPlankLook(levels);
  return LOOK_FLAGS.filter((flag) => look[flag]);
};

describe("getPlankLook", () => {
  it("fixes nothing before the first level", () => {
    expect(fixed([])).toEqual([]);
  });

  it("fixes everything after all 15 levels", () => {
    expect(fixed(allLevels)).toEqual(LOOK_FLAGS);
  });

  it.each([
    [1, "buttons"],
    [2, "brandColor"],
    [3, "messages"],
    [4, "search"],
    [8, "audit"],
    [9, "copy"],
    [10, "color"],
    [11, "spacing"],
    [12, "type"],
    [13, "componentStates"],
  ])("level %d fixes only %s", (level, flag) => {
    expect(fixed([level])).toEqual([flag]);
  });

  it("ignores order, duplicates and unknown levels", () => {
    expect(getPlankLook([3, 1, 1, 99])).toEqual(getPlankLook([1, 3]));
  });

  it("does not change its input", () => {
    const levels = Object.freeze([2, 1]);
    expect(() => getPlankLook(levels)).not.toThrow();
  });
});
