import { Card } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { rewrites, visual } from "./content";
import { Fix } from "./Fix";
import { MessageScene } from "./MessageScene";
import { Struggle } from "./Struggle";
import styles from "./level.module.css";

function ConceptVisual() {
  return (
    <figure aria-label={visual.label}>
      <Card>
        <ol className={styles.anatomy}>
          {visual.parts.map(({ question, answer }) => (
            <li key={question}>
              <span className={styles.anatomyQuestion}>{question}</span>
              <strong className={styles.anatomyAnswer}>{answer}</strong>
            </li>
          ))}
        </ol>
      </Card>
    </figure>
  );
}

const [payment] = rewrites;
const best = payment?.options[payment.correct];

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before: () =>
    payment && (
      <MessageScene kind="payment" message={payment.bad} sam={payment.start} />
    ),
  After: () =>
    best && <MessageScene kind="payment" message={best.text} sam={best.sam} />,
};
