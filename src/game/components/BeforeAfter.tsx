import type { ReactNode } from "react";
import { Stage } from "./Stage";
import { shellText } from "./shellText";
import styles from "./BeforeAfter.module.css";

export interface BeforeAfterProps {
  before: ReactNode;
  after: ReactNode;
}

/** When to use: in Result, to show what a level changed in Plank. */
export function BeforeAfter({ before, after }: BeforeAfterProps) {
  const text = shellText.beforeAfter;
  return (
    <div className={styles.root}>
      <div className={styles.side}>
        <h3 className={styles.label}>{text.before}</h3>
        <Stage>{before}</Stage>
      </div>
      <div className={styles.side}>
        <h3 className={styles.label}>{text.after}</h3>
        <Stage>{after}</Stage>
      </div>
    </div>
  );
}
