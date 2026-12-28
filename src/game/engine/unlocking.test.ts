import { describe, expect, it } from "vitest";
import { createDefaultSave } from "@/game/storage/defaults";
import type { Attempt, SaveData, Stars } from "@/game/types";
import {
  completedLevelIds,
  firstBlockingLevel,
  isUnlocked,
  resumeTarget,
} from "./unlocking";

// Not consecutive on purpose: order comes from the list, not from the numbers.
const ids = [1, 2, 5, 9];

function saveWith(
  stars: Record<number, Stars>,
  options: { unlockAll?: boolean; current?: Partial<Attempt> } = {},
): SaveData {
  const save = createDefaultSave();
  for (const [id, value] of Object.entries(stars)) {
    save.levels[Number(id)] = {
      stars: value,
      completedAt: "2026-01-01T00:00:00.000Z",
    };
  }
  save.settings.unlockAll = options.unlockAll ?? false;
  if (options.current) {
    save.current = {
      levelId: 1,
      phase: "brief",
      mistakes: 0,
      hintUsed: false,
      ...options.current,
    };
  }
  return save;
}

describe("isUnlocked", () => {
  it("opens only the first level for a new player", () => {
    const save = saveWith({});
    expect(ids.filter((id) => isUnlocked(ids, save, id))).toEqual([1]);
  });

  it("opens a level when the one before it in the list has a star", () => {
    const save = saveWith({ 1: 1, 2: 1 });
    expect(isUnlocked(ids, save, 5)).toBe(true);
    expect(isUnlocked(ids, save, 9)).toBe(false);
  });

  it("does not count a record with 0 stars", () => {
    expect(isUnlocked(ids, saveWith({ 1: 0 }), 2)).toBe(false);
  });

  it("opens everything that exists with unlockAll", () => {
    const save = saveWith({}, { unlockAll: true });
    expect(isUnlocked(ids, save, 9)).toBe(true);
    expect(isUnlocked(ids, save, 3)).toBe(false);
  });

  it("treats an empty list and unknown ids as locked", () => {
    expect(isUnlocked([], saveWith({}), 1)).toBe(false);
    expect(isUnlocked(ids, saveWith({}), Number.NaN)).toBe(false);
  });
});

describe("firstBlockingLevel", () => {
  it("names the earliest unfinished level", () => {
    expect(firstBlockingLevel(ids, saveWith({}), 9)).toBe(1);
    expect(firstBlockingLevel(ids, saveWith({ 1: 2 }), 9)).toBe(2);
  });

  it("keeps levels finished with unlockAll open", () => {
    const save = saveWith({ 1: 1, 5: 3 });
    expect(isUnlocked(ids, save, 5)).toBe(true);
    expect(firstBlockingLevel(ids, save, 5)).toBeNull();
    expect(firstBlockingLevel(ids, save, 9)).toBeNull();
  });

  it("is null for an open or unknown level", () => {
    expect(firstBlockingLevel(ids, saveWith({}), 1)).toBeNull();
    expect(firstBlockingLevel(ids, saveWith({}), 77)).toBeNull();
    expect(
      firstBlockingLevel(ids, saveWith({}, { unlockAll: true }), 9),
    ).toBeNull();
  });
});

describe("completedLevelIds", () => {
  it("returns sorted numbers with at least 1 star", () => {
    expect(completedLevelIds(saveWith({ 10: 1, 2: 3, 1: 0 }))).toEqual([2, 10]);
  });
});

describe("resumeTarget", () => {
  it("starts a new player at the first level", () => {
    expect(resumeTarget(ids, saveWith({}))).toEqual({
      levelId: 1,
      isStart: true,
    });
  });

  it("continues the current attempt, also when it is a replay", () => {
    const save = saveWith({ 1: 1 }, { current: { phase: "fix" } });
    expect(resumeTarget(ids, save)).toEqual({ levelId: 1, isStart: false });
  });

  it("moves on when the current attempt is in Result", () => {
    const save = saveWith({ 1: 3 }, { current: { phase: "result" } });
    expect(resumeTarget(ids, save)).toEqual({ levelId: 2, isStart: false });
  });

  it("ignores an attempt on a missing or locked level", () => {
    const start = { levelId: 1, isStart: true };
    expect(
      resumeTarget(ids, saveWith({}, { current: { levelId: 77 } })),
    ).toEqual(start);
    expect(
      resumeTarget(ids, saveWith({}, { current: { levelId: 9 } })),
    ).toEqual(start);
  });

  it("is null when everything is complete or there are no levels", () => {
    expect(resumeTarget(ids, saveWith({ 1: 1, 2: 1, 5: 1, 9: 1 }))).toBeNull();
    expect(resumeTarget([], saveWith({}))).toBeNull();
  });
});
