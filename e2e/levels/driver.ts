import type { LevelContent } from "../../src/game/types";
import type { Player } from "./player";

export interface LevelDriver {
  content: LevelContent;
  /** Plays Struggle to its end, without the skip button of the shell. */
  struggle(player: Player): Promise<void>;
  /** Plays Fix to its end. `mistakes` first answers are wrong. Defaults to none. */
  fix(player: Player, options?: FixOptions): Promise<void>;
}

export interface FixOptions {
  /** Levels promise 1. Level 14 can make up to 6. Level 15 has no wrong answers. */
  mistakes?: number;
}
