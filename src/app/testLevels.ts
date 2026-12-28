import type { Chapter, LevelEntry, SaveData, Stars } from "@/game/types";
import { firstTestLevel } from "@/test/fixtures/levels/content";
import { createDefaultSave } from "@/game/storage/defaults";

/** 15 levels in 5 chapters, for page tests. They can't be played. */
export const testLevels: LevelEntry[] = Array.from({ length: 15 }, (_, i) => ({
  content: {
    ...firstTestLevel,
    id: i + 1,
    slug: `level-${i + 1}`,
    chapter: (Math.floor(i / 3) + 1) as Chapter,
    title: `Topic ${i + 1}`,
  },
  load: () => new Promise(() => {}),
}));

/** A save where level 1 has the first number of stars, level 2 the second, and so on. */
export function saveWithStars(stars: Stars[], patch: Partial<SaveData> = {}) {
  const completedAt = "2026-01-01T00:00:00.000Z";
  const save: SaveData = { ...createDefaultSave(), ...patch };
  stars.forEach((value, i) => {
    save.levels[i + 1] = { stars: value, completedAt };
  });
  return save;
}
