import { useState } from "react";
import type { MessagePart, Situation } from "./content";

/** Which message is on screen, how it is shown, and whether Sam has reacted. */
export function useMessages(situations: Situation[]) {
  const [index, setIndex] = useState(0);
  const [part, setPart] = useState<MessagePart | null>(null);
  const [reacted, setReacted] = useState(false);

  return {
    situation: situations[index],
    part,
    reacted,
    choose(next: string) {
      setPart(next as MessagePart);
      setReacted(false);
    },
    react: () => setReacted(true),
    /** After the last message it stays until the shell takes over. */
    advance() {
      if (index + 1 >= situations.length) return;
      setIndex(index + 1);
      setPart(null);
      setReacted(false);
    },
  };
}
