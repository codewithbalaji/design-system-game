import { Banner, Button } from "@/design-system/components";
import { interactionText as text } from "./text";
import type { Feedback } from "./types";

export function FeedbackBanner({ feedback }: { feedback: Feedback }) {
  return (
    <Banner
      tone={feedback.correct ? "success" : "danger"}
      title={feedback.correct ? text.right : text.wrong}
    >
      {feedback.text}
    </Banner>
  );
}

export interface AnswerProps {
  feedback: Feedback | null;
  /** False until there is an answer to check. */
  ready: boolean;
  onCheck: () => void;
  onContinue: () => void;
}

/**
 * When to use: under the options of a question. "Check answer" keeps its place
 * and focus while the player tries. After a correct answer "Continue" takes the
 * focus. It sits below the feedback and ignores a held key, so a double click or
 * a long press can't skip that.
 */
export function Answer({ feedback, ready, onCheck, onContinue }: AnswerProps) {
  const solved = feedback?.correct === true;
  return (
    <>
      {!solved && (
        <Button variant="primary" disabled={!ready} onClick={onCheck}>
          {text.check}
        </Button>
      )}
      {feedback && <FeedbackBanner feedback={feedback} />}
      {solved && <Continue onClick={onContinue} />}
    </>
  );
}

export function Continue({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="primary"
      autoFocus
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.repeat) event.preventDefault();
      }}
    >
      {text.next}
    </Button>
  );
}
