import { describe, expect, it } from "vitest";
import { createDefaultSave } from "./defaults";
import {
  CURRENT_VERSION,
  migrate,
  NewerVersionError,
  runMigrations,
} from "./migrate";

describe("migrate", () => {
  it("leaves a current save as it is", () => {
    const save = createDefaultSave();
    expect(save.version).toBe(CURRENT_VERSION);
    expect(migrate(save)).toEqual(save);
  });

  it("rejects a save from a newer version", () => {
    expect(() => migrate({ version: CURRENT_VERSION + 1 })).toThrow(
      NewerVersionError,
    );
  });

  it.each([
    null,
    "text",
    1,
    [],
    {},
    { version: "1" },
    { version: 0 },
    { version: 0.5 },
  ])("rejects %j", (raw) => {
    expect(() => migrate(raw)).toThrow(Error);
    expect(() => migrate(raw)).not.toThrow(NewerVersionError);
  });
});

describe("runMigrations", () => {
  const steps = {
    1: (save: Record<string, unknown>) => ({ ...save, b: "added in 2" }),
    2: ({ a, ...rest }: Record<string, unknown>) => ({ ...rest, renamed: a }),
  };

  it("runs every step in order", () => {
    expect(runMigrations({ version: 1, a: 1 }, steps, 3)).toEqual({
      version: 3,
      b: "added in 2",
      renamed: 1,
    });
  });

  it("starts at the save's own version", () => {
    expect(runMigrations({ version: 2, a: 1 }, steps, 3)).toEqual({
      version: 3,
      renamed: 1,
    });
  });

  it("rejects a save when a step is missing", () => {
    expect(() => runMigrations({ version: 1 }, {}, 2)).toThrow(
      "Unknown save version 1",
    );
  });
});
