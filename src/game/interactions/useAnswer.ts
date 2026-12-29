import { useState } from "react";
import { useAnnounce } from "@/game/components/LiveRegion";
import { interactionText as text } from "./text";
import type { Feedback } from "./types";

/**
 * Feedback on the current answer. `submit` announces it and counts a wrong
 * answer once: checking the same answer again only repeats the feedback. Call
 * `clear` when the player changes the answer.
 */
export function useAnswer(onMistake: () => void) {
  const announce = useAnnounce();
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function submit(next: Feedback) {
    setFeedback(next);
    announce(`${next.correct ? text.right : text.wrong}. ${next.text}`);
    if (!next.correct && feedback === null) onMistake();
  }

  return { feedback, submit, clear: () => setFeedback(null) };
}
