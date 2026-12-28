import { describe, expect, it } from "vitest";
import type { SaveData } from "@/game/types";
import { createDefaultSave } from "./defaults";
import { MAX_IMPORT_LENGTH, parseImport, serializeSave } from "./transfer";

const save: SaveData = {
  ...createDefaultSave(),
  levels: { 1: { stars: 3, completedAt: "2026-01-01T00:00:00.000Z" } },
  current: { levelId: 2, phase: "fix", mistakes: 1, hintUsed: true },
};

describe("export and import", () => {
  it("round-trips a save", () => {
    expect(parseImport(serializeSave(save))).toEqual({ ok: true, save });
  });

  it.each([
    ["", "not-json"],
    ["{ version: 1 }", "not-json"],
    ["null", "invalid"],
    ["[]", "invalid"],
    ['{"version":1}', "invalid"],
    ['{"version":2}', "newer-version"],
  ])("rejects %j as %s", (text, error) => {
    expect(parseImport(text)).toEqual({ ok: false, error });
  });

  it("rejects a file that is too large without reading it", () => {
    const text = serializeSave(save).padEnd(MAX_IMPORT_LENGTH + 1);
    expect(parseImport(text)).toEqual({ ok: false, error: "invalid" });
  });

  it("does not let a file change object prototypes", () => {
    const text = serializeSave(save).replace(
      "{",
      '{"__proto__":{"polluted":true},',
    );
    const result = parseImport(text);
    expect(result).toEqual({ ok: true, save });
    expect(result.ok && "polluted" in result.save).toBe(false);
    expect("polluted" in {}).toBe(false);
  });
});
