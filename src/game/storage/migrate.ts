export const CURRENT_VERSION = 1;

type RawSave = Record<string, unknown>;
type MigrationStep = (save: RawSave) => RawSave;

/**
 * One step per old version: `steps[1]` turns a version 1 save into version 2.
 * When the format changes: raise CURRENT_VERSION, add a step here, never edit
 * an old one, and test it with a real save from the old version.
 */
const STEPS: Record<number, MigrationStep> = {};

/** The save comes from a newer release of the game. */
export class NewerVersionError extends Error {
  override name = "NewerVersionError";
}

/**
 * Brings a raw save up to the current version. The result still needs to be
 * validated. Throws when the version is missing, unknown or from the future.
 */
export function migrate(raw: unknown): unknown {
  return runMigrations(raw, STEPS, CURRENT_VERSION);
}

export function runMigrations(
  raw: unknown,
  steps: Record<number, MigrationStep>,
  target: number,
): unknown {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("The save is not an object");
  }
  let save = raw as RawSave;
  const { version } = save;
  if (typeof version !== "number" || !Number.isInteger(version)) {
    throw new Error("The save has no version");
  }
  if (version > target) {
    throw new NewerVersionError(`Save version ${String(version)} is too new`);
  }
  for (let from = version; from < target; from++) {
    const step = steps[from];
    if (!step) throw new Error(`Unknown save version ${String(from)}`);
    save = { ...step(save), version: from + 1 };
  }
  return save;
}
