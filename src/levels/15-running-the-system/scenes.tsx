import type { LevelScenes } from "@/game/types";
import { visualText } from "./content";
import { Fix } from "./Fix";
import { Struggle } from "./Struggle";
import { TeamBoard } from "./TeamBoard";
import styles from "./level.module.css";

function ConceptVisual() {
  return (
    <figure aria-label={visualText.label} className={styles.loop}>
      <ol className={styles.loopSteps}>
        {visualText.steps.map(({ title, text }, index) => (
          <li key={title}>
            <span className={styles.loopNumber} aria-hidden="true">
              {index + 1}
            </span>
            <span>
              <strong className={styles.loopTitle}>{title}</strong>
              {text}
            </span>
          </li>
        ))}
      </ol>
      <p className={styles.strong}>{visualText.again}</p>
    </figure>
  );
}

const Before = () => <TeamBoard adoption={10} />;
const After = () => <TeamBoard adoption={60} />;

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
