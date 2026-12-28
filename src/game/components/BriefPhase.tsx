import type { ReactNode } from "react";
import { Avatar, Button } from "@/design-system/components";
import type { LevelContent } from "@/game/types";
import { characters } from "./characters";
import { shellText } from "./shellText";
import styles from "./phases.module.css";

interface BriefPhaseProps {
  brief: LevelContent["brief"];
  heading: ReactNode;
  onStart: () => void;
  /** Only for a level that was completed before. */
  onSkipToFix: (() => void) | undefined;
}

export function BriefPhase({
  brief,
  heading,
  onStart,
  onSkipToFix,
}: BriefPhaseProps) {
  const { name, role } = characters[brief.from];
  return (
    <div className={styles.brief}>
      <Avatar name={name} size="lg" />
      <div className={styles.message}>
        {heading}
        <p className={styles.role}>{role}</p>
        <p className={styles.large}>{brief.text}</p>
      </div>
      <div className={styles.actions}>
        <Button variant="primary" onClick={onStart}>
          {shellText.brief.start}
        </Button>
        {onSkipToFix && (
          <Button onClick={onSkipToFix}>{shellText.brief.skip}</Button>
        )}
      </div>
    </div>
  );
}
