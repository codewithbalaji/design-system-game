import { useEffect, useId, type ReactNode } from "react";
import { Button, ButtonLink, Card } from "@/design-system/components";
import type {
  Attempt,
  LevelContent,
  LevelEntry,
  Meters,
  Stars,
} from "@/game/types";
import { CodePanel } from "./CodePanel";
import { HealthPanel } from "./HealthPanel";
import { RecallQuestion } from "./RecallQuestion";
import { StarResult } from "./StarResult";
import { shellText } from "./shellText";
import styles from "./phases.module.css";

interface ResultPhaseProps {
  content: LevelContent;
  heading: ReactNode;
  comparison: ReactNode;
  attempt: Attempt & { stars: Stars };
  best: Stars;
  health: Meters;
  previousHealth: Meters;
  /** The level after this one, if there is one. */
  next: LevelEntry | undefined;
  onLeave: () => void;
  onReplay: (from: "brief" | "fix") => void;
}

export function ResultPhase({
  content,
  heading,
  comparison,
  attempt,
  best,
  health,
  previousHealth,
  next,
  onLeave,
  onReplay,
}: ResultPhaseProps) {
  const id = useId();
  const text = shellText.result;

  // Most players go on, so the next level loads while they read. If it fails,
  // that level shows its own message.
  useEffect(() => {
    next?.load().catch(() => {});
  }, [next]);

  return (
    <div className={styles.result}>
      {heading}
      {comparison}
      <div className={styles.columns}>
        <div className={styles.column}>
          <section aria-labelledby={`${id}-without`}>
            <h3 id={`${id}-without`}>{text.without}</h3>
            <p>{content.withoutThis}</p>
          </section>
          <Card
            as="section"
            aria-labelledby={`${id}-takeaway`}
            className={styles.takeaway}
          >
            <h3 id={`${id}-takeaway`}>{text.takeaway}</h3>
            <p className={styles.large}>{content.takeaway}</p>
            {content.handbook[0] && (
              <ButtonLink
                variant="ghost"
                size="sm"
                to={`/handbook#${content.handbook[0]}`}
              >
                {text.handbook}
              </ButtonLink>
            )}
          </Card>
          <RecallQuestion recall={content.recall} />
        </div>
        <div className={styles.column}>
          <StarResult
            starRules={content.starRules}
            stars={attempt.stars}
            mistakes={attempt.mistakes}
            hintUsed={attempt.hintUsed}
            best={best}
          />
          <HealthPanel health={health} previous={previousHealth} />
        </div>
      </div>
      <CodePanel samples={content.code} />
      {!next && <p>{text.last}</p>}
      <div className={styles.actions}>
        {!next && (
          <ButtonLink variant="primary" to="/finish" onClick={onLeave}>
            {text.finish}
          </ButtonLink>
        )}
        {next && (
          <ButtonLink
            variant="primary"
            to={`/level/${next.content.id}`}
            onClick={onLeave}
          >
            {text.next(next.content.title)}
          </ButtonLink>
        )}
        <ButtonLink to="/levels" onClick={onLeave}>
          {shellText.backToLevels}
        </ButtonLink>
        <Button onClick={() => onReplay("brief")}>{text.playAgain}</Button>
        <Button onClick={() => onReplay("fix")}>{text.playFixAgain}</Button>
      </div>
    </div>
  );
}
