import { z } from "zod";
import { PHASES, type SaveData } from "@/game/types";
import { DEFAULT_SETTINGS } from "./defaults";

const starsSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
]);

const levelRecordSchema = z.object({
  stars: starsSchema,
  completedAt: z.iso.datetime(),
});

const attemptSchema = z.object({
  levelId: z.int().positive(),
  phase: z.enum(PHASES),
  mistakes: z.int().nonnegative(),
  hintUsed: z.boolean(),
  stars: starsSchema.optional(),
});

// A missing or unknown setting falls back alone. Losing all progress because
// of one bad preference would be out of proportion.
const settingsSchema = z.object({
  theme: z.enum(["system", "light", "dark"]).catch(DEFAULT_SETTINGS.theme),
  reducedMotion: z.enum(["system", "on"]).catch(DEFAULT_SETTINGS.reducedMotion),
  hideTimer: z.boolean().catch(DEFAULT_SETTINGS.hideTimer),
  unlockAll: z.boolean().catch(DEFAULT_SETTINGS.unlockAll),
});

/** The current save format. Older formats go through `migrate` first. */
export const saveSchema: z.ZodType<SaveData> = z.object({
  version: z.literal(1),
  levels: z.record(z.string().regex(/^[1-9]\d{0,5}$/), levelRecordSchema),
  current: attemptSchema.nullable(),
  settings: settingsSchema.default(DEFAULT_SETTINGS),
});
