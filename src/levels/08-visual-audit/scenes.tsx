import { CircleHelp, Combine, Lock, type LucideIcon } from "lucide-react";
import { Card, Icon } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { Outcome } from "./ButtonsPart";
import { visual } from "./content";
import { Fix } from "./Fix";
import { PlankParts, Struggle } from "./Struggle";
import styles from "./level.module.css";

const icons: Record<(typeof visual.answers)[number]["id"], LucideIcon> = {
  keep: Lock,
  merge: Combine,
  ask: CircleHelp,
};

function ConceptVisual() {
  return (
    <figure aria-label={visual.label} className={styles.question}>
      <p className={styles.questionText}>{visual.question}</p>
      <ul className={styles.answers}>
        {visual.answers.map(({ id, when, then }) => (
          <Card as="li" key={id} className={styles.answer}>
            <span>{when}</span>
            <strong className={styles.then}>
              <Icon icon={icons[id]} size={24} />
              {then}
            </strong>
          </Card>
        ))}
      </ul>
    </figure>
  );
}

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before: () => <PlankParts merged={false} />,
  After: Outcome,
};
