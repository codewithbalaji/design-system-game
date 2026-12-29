import type { SaveData } from "@/game/types";
import { migrate, NewerVersionError } from "./migrate";
import { saveSchema } from "./schema";

export type SaveError = "not-json" | "invalid" | "newer-version";

export type ParseResult =
  { ok: true; save: SaveData } | { ok: false; error: SaveError };

/** Turns untrusted text into a valid, current save. Never throws. */
export function parseSave(text: string): ParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "not-json" };
  }
  try {
    return { ok: true, save: saveSchema.parse(migrate(raw)) };
  } catch (error) {
    const isNewer = error instanceof NewerVersionError;
    return { ok: false, error: isNewer ? "newer-version" : "invalid" };
  }
}
