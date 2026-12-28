import type { LevelContent, LevelEntry, LevelScenes } from "@/game/types";

/** Each level folder exports `content` from content.ts and `scenes` from scenes.tsx. */
const contents = import.meta.glob<LevelContent>("./*/content.ts", {
  eager: true,
  import: "content",
});
const scenes = import.meta.glob<LevelScenes>("./*/scenes.tsx", {
  import: "scenes",
});

/** Playable levels in order. The text loads at once, the scenes when a level opens. */
export const levels: LevelEntry[] = Object.entries(contents)
  .map(([path, content]) => {
    const load = scenes[path.replace("content.ts", "scenes.tsx")];
    if (!load) throw new Error(`Missing scenes.tsx next to ${path}`);
    return { content, load };
  })
  .sort((a, b) => a.content.id - b.content.id);
