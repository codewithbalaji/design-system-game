import { useId } from "react";
import { Card, Stars } from "@/design-system/components";
import type { Stars as StarCount } from "@/game/types";
import { shellText } from "./shellText";
import { starReason, type StarAttempt } from "./starReason";
import styles from "./StarResult.module.css";

export interface StarResultProps extends StarAttempt {
  /** The best result so far, including this attempt. */
  best: StarCount;
}

/** When to use: in Result, to show the stars of this attempt and explain them. */
export function StarResult({ best, ...attempt }: StarResultProps) {
  const titleId = useId();
  const text = shellText.stars;
  return (
    <Card as="section" aria-labelledby={titleId} className={styles.root}>
      <h3 id={titleId} className={styles.title}>
        {text.heading}
      </h3>
      <Stars value={attempt.stars} className={styles.stars} />
      <p>{starReason(attempt)}</p>
      {best > attempt.stars && <p>{text.best(best)}</p>}
    </Card>
  );
}
