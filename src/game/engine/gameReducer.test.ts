import { describe, expect, it } from "vitest";
import { createDefaultSave } from "@/game/storage/defaults";
import type { Attempt, SaveData } from "@/game/types";
import { gameReducer, type GameAction } from "./gameReducer";

const FIRST = "2026-01-01T10:00:00.000Z";
const LATER = "2026-02-02T10:00:00.000Z";

function run(save: SaveData, ...actions: GameAction[]): SaveData {
  return actions.reduce(gameReducer, save);
}

function inPhase(
  phase: Attempt["phase"],
  extra: Partial<Attempt> = {},
): SaveData {
  return {
    ...createDefaultSave(),
    current: { levelId: 1, phase, mistakes: 0, hintUsed: false, ...extra },
  };
}

describe("a full level", () => {
  it("goes from Brief to a stored result", () => {
    const save = run(
      createDefaultSave(),
      { type: "startLevel", levelId: 1 },
      { type: "goToPhase", phase: "struggle" },
      { type: "recordMistake" },
      { type: "goToPhase", phase: "concept" },
      { type: "goToPhase", phase: "fix" },
      { type: "recordMistake" },
      { type: "completeFix", now: FIRST },
    );
    expect(save.current).toEqual({
      levelId: 1,
      phase: "result",
      mistakes: 1,
      hintUsed: false,
      stars: 2,
    });
    expect(save.levels).toEqual({ 1: { stars: 2, completedAt: FIRST } });
    expect(run(save, { type: "finishLevel" })).toEqual({
      ...save,
      current: null,
    });
  });
});

describe("startLevel", () => {
  it("starts a fresh attempt, also over an existing one", () => {
    const save = run(inPhase("fix", { mistakes: 4, hintUsed: true }), {
      type: "startLevel",
      levelId: 1,
    });
    expect(save.current).toEqual({
      levelId: 1,
      phase: "brief",
      mistakes: 0,
      hintUsed: false,
    });
  });

  it("allows Fix only after the level is completed", () => {
    const action: GameAction = { type: "startLevel", levelId: 1, from: "fix" };
    const fresh = createDefaultSave();
    expect(gameReducer(fresh, action)).toBe(fresh);

    const done = run(inPhase("fix"), { type: "completeFix", now: FIRST });
    expect(gameReducer(done, action).current).toEqual({
      levelId: 1,
      phase: "fix",
      mistakes: 0,
      hintUsed: false,
    });
  });
});

describe("mistakes and hints", () => {
  it("counts mistakes only in Fix", () => {
    for (const phase of ["brief", "struggle", "concept", "result"] as const) {
      const save = inPhase(phase);
      expect(gameReducer(save, { type: "recordMistake" })).toBe(save);
    }
    expect(
      gameReducer(inPhase("fix"), { type: "recordMistake" }).current?.mistakes,
    ).toBe(1);
  });

  it("allows hints only in Struggle and Fix", () => {
    for (const phase of ["brief", "concept", "result"] as const) {
      const save = inPhase(phase);
      expect(gameReducer(save, { type: "useHint" })).toBe(save);
    }
    for (const phase of ["struggle", "fix"] as const) {
      const save = gameReducer(inPhase(phase), { type: "useHint" });
      expect(save.current?.hintUsed).toBe(true);
      expect(gameReducer(save, { type: "useHint" })).toBe(save);
    }
  });

  it("keeps a Struggle hint and earlier mistakes when moving between phases", () => {
    const save = run(
      inPhase("struggle"),
      { type: "useHint" },
      { type: "goToPhase", phase: "concept" },
      { type: "goToPhase", phase: "fix" },
      { type: "recordMistake" },
      { type: "goToPhase", phase: "concept" },
      { type: "goToPhase", phase: "fix" },
    );
    expect(save.current).toMatchObject({ mistakes: 1, hintUsed: true });
  });
});

describe("completeFix", () => {
  it("keeps the best stars and the first date on a worse replay", () => {
    const save = run(
      inPhase("fix"),
      { type: "completeFix", now: FIRST },
      { type: "startLevel", levelId: 1, from: "fix" },
      { type: "useHint" },
      { type: "completeFix", now: LATER },
    );
    expect(save.current?.stars).toBe(2);
    expect(save.levels[1]).toEqual({ stars: 3, completedAt: FIRST });
  });

  it("raises the stars on a better replay, keeping the first date", () => {
    const save = run(
      inPhase("fix", { mistakes: 5 }),
      { type: "completeFix", now: FIRST },
      { type: "startLevel", levelId: 1 },
      { type: "goToPhase", phase: "struggle" },
      { type: "goToPhase", phase: "concept" },
      { type: "goToPhase", phase: "fix" },
      { type: "completeFix", now: LATER },
    );
    expect(save.levels[1]).toEqual({ stars: 3, completedAt: FIRST });
  });

  it("replaces the date of a record that has 0 stars", () => {
    const save = inPhase("fix");
    save.levels[1] = { stars: 0, completedAt: FIRST };
    expect(
      gameReducer(save, { type: "completeFix", now: LATER }).levels[1],
    ).toEqual({ stars: 3, completedAt: LATER });
  });

  it("uses a level's own stars, capped by the hint", () => {
    const save = run(inPhase("fix", { hintUsed: true }), {
      type: "completeFix",
      override: 3,
      now: FIRST,
    });
    expect(save.levels[1]?.stars).toBe(2);
  });

  it("does nothing outside Fix, so a double click is harmless", () => {
    const done = run(inPhase("fix"), { type: "completeFix", now: FIRST });
    const again: GameAction = { type: "completeFix", now: LATER };
    expect(gameReducer(done, again)).toBe(done);
    const fresh = createDefaultSave();
    expect(gameReducer(fresh, again)).toBe(fresh);
  });
});

describe("goToPhase", () => {
  it("ignores skipping ahead, Result, the same phase and no attempt", () => {
    const save = inPhase("concept");
    const fresh = createDefaultSave();
    expect(gameReducer(save, { type: "goToPhase", phase: "result" })).toBe(
      save,
    );
    expect(gameReducer(save, { type: "goToPhase", phase: "concept" })).toBe(
      save,
    );
    expect(gameReducer(fresh, { type: "goToPhase", phase: "fix" })).toBe(fresh);
    const brief = inPhase("brief");
    expect(gameReducer(brief, { type: "goToPhase", phase: "fix" })).toBe(brief);
  });
});

describe("settings, replace and reset", () => {
  it("changes only the given settings", () => {
    const save = gameReducer(createDefaultSave(), {
      type: "updateSettings",
      patch: { theme: "dark" },
    });
    expect(save.settings).toEqual({
      ...createDefaultSave().settings,
      theme: "dark",
    });
    expect(
      gameReducer(save, { type: "updateSettings", patch: { theme: "dark" } }),
    ).toBe(save);
  });

  it("replaces the whole save", () => {
    const next = inPhase("fix");
    expect(
      gameReducer(createDefaultSave(), { type: "replaceSave", save: next }),
    ).toBe(next);
  });

  it("resets progress but keeps settings", () => {
    const save = run(
      inPhase("fix"),
      { type: "completeFix", now: FIRST },
      { type: "updateSettings", patch: { theme: "dark", unlockAll: true } },
      { type: "reset" },
    );
    expect(save.levels).toEqual({});
    expect(save.current).toBeNull();
    expect(save.settings).toMatchObject({ theme: "dark", unlockAll: true });
  });

  it("finishLevel without an attempt changes nothing", () => {
    const save = createDefaultSave();
    expect(gameReducer(save, { type: "finishLevel" })).toBe(save);
  });

  it("does not change the state it was given", () => {
    const save = inPhase("fix");
    const copy = structuredClone(save);
    run(save, { type: "recordMistake" }, { type: "completeFix", now: FIRST });
    expect(save).toEqual(copy);
  });
});
