import { use } from "react";
import { GameContext, type GameContextValue } from "./GameContext";

/** Progress, settings and the actions that change them. */
export function useGame(): GameContextValue {
  const game = use(GameContext);
  if (!game) throw new Error("useGame must be used inside GameProvider");
  return game;
}
