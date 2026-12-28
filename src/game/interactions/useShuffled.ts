import { useState } from "react";
import { shuffle } from "@/game/components/shuffle";

/** Shuffles once per mount, so nothing moves while the player tries. */
export function useShuffled<T>(items: T[], enabled: boolean): T[] {
  const [order] = useState(() => (enabled ? shuffle(items) : items));
  return order;
}
