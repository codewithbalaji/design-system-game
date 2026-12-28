import type { SaveData } from "@/game/types";
import { parseSave, type ParseResult } from "./parseSave";

/** Far more than a real save needs (a complete one is about 2,000). */
export const MAX_IMPORT_LENGTH = 100_000;

/** The contents of an exported progress file. */
export function serializeSave(save: SaveData): string {
  return JSON.stringify(save, null, 2);
}

/** Reads an exported progress file. The text can be anything. */
export function parseImport(text: string): ParseResult {
  if (text.length > MAX_IMPORT_LENGTH) return { ok: false, error: "invalid" };
  return parseSave(text);
}
