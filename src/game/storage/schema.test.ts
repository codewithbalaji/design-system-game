import { describe, expect, it } from "vitest";
import { createDefaultSave, DEFAULT_SETTINGS } from "./defaults";
import { saveSchema } from "./schema";

const record = { stars: 3, completedAt: "2026-01-01T00:00:00.000Z" };
const attempt = { levelId: 2, phase: "fix", mistakes: 1, hintUsed: true };
const valid = {
  ...createDefaultSave(),
  levels: { 1: record },
  current: attempt,
};

const isValid = (value: unknown) => saveSchema.safeParse(value).success;

describe("saveSchema", () => {
  it("accepts a new save and a save with progress, unchanged", () => {
    expect(saveSchema.parse(createDefaultSave())).toEqual(createDefaultSave());
    expect(saveSchema.parse(valid)).toEqual(valid);
    const inResult = {
      ...valid,
      current: { ...attempt, phase: "result", stars: 2 },
    };
    expect(saveSchema.parse(inResult)).toEqual(inResult);
  });

  it.each([
    ["not an object", null],
    ["an array", []],
    ["another version", { ...valid, version: 2 }],
    ["4 stars", { ...valid, levels: { 1: { ...record, stars: 4 } } }],
    ["half stars", { ...valid, levels: { 1: { ...record, stars: 1.5 } } }],
    ["negative stars", { ...valid, levels: { 1: { ...record, stars: -1 } } }],
    [
      "a bad date",
      { ...valid, levels: { 1: { ...record, completedAt: "x" } } },
    ],
    ["a level id that is no number", { ...valid, levels: { abc: record } }],
    ["level id 0", { ...valid, levels: { 0: record } }],
    ["negative mistakes", { ...valid, current: { ...attempt, mistakes: -1 } }],
    ["half mistakes", { ...valid, current: { ...attempt, mistakes: 0.5 } }],
    ["an unknown phase", { ...valid, current: { ...attempt, phase: "boss" } }],
    ["missing levels", { ...valid, levels: undefined }],
    ["settings that are no object", { ...valid, settings: "dark" }],
  ])("rejects %s", (_name, value) => {
    expect(isValid(value)).toBe(false);
  });

  it("falls back per setting and keeps the progress", () => {
    const parsed = saveSchema.parse({
      ...valid,
      settings: { theme: "neon", unlockAll: true },
    });
    expect(parsed.settings).toEqual({ ...DEFAULT_SETTINGS, unlockAll: true });
    expect(parsed.levels).toEqual(valid.levels);
    expect(
      saveSchema.parse({ ...valid, settings: undefined }).settings,
    ).toEqual(DEFAULT_SETTINGS);
  });

  it("drops unknown fields", () => {
    expect(saveSchema.parse({ ...valid, extra: "x" })).toEqual(valid);
  });
});
