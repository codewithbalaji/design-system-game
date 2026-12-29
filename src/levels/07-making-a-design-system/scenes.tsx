import { ArrowDown } from "lucide-react";
import { Card, Icon } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { visual } from "./content";
import { Fix } from "./Fix";
import { ScreenBoard } from "./ScreenBoard";
import { Struggle } from "./Struggle";
import styles from "./scenes.module.css";

function ConceptVisual() {
  return (
    <figure aria-label={visual.label} className={styles.paths}>
      {visual.paths.map((path) => (
        <Card key={path.id} className={styles.path}>
          <h3 className={styles.pathTitle}>{path.title}</h3>
          <ol className={styles.pathSteps}>
            {path.steps.map((step, index) => (
              <li key={step} className={styles.pathStep}>
                {index > 0 && <Icon icon={ArrowDown} />}
                <span className={styles.pathText}>{step}</span>
              </li>
            ))}
          </ol>
        </Card>
      ))}
    </figure>
  );
}

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before: () => <ScreenBoard board="threeBroken" />,
  After: () => <ScreenBoard board="rolloutGradual" />,
};
