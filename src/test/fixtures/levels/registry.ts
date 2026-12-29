import type { LevelEntry } from "@/game/types";
import { firstTestLevel, secondTestLevel } from "./content";

const load = () => import("./scenes").then((module) => module.scenes);

/** Replaces `@/levels/registry` in `--mode fixtures`. */
export const levels: LevelEntry[] = [
  { content: firstTestLevel, load },
  { content: secondTestLevel, load },
];
