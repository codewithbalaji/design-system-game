import type { LevelScenes } from "@/game/types";
import { After, Before } from "./Comparison";
import { ConceptVisual } from "./ConceptVisual";
import { Fix } from "./Fix";
import { Struggle } from "./Struggle";

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
