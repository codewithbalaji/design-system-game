import { Star } from "lucide-react";
import { Stage } from "@/game/components/Stage";
import type { LevelScenes } from "@/game/types";
import { Plank } from "@/plank/Plank";
import {
  BAD_READING,
  conceptText as text,
  GOOD_READING,
  ICON_BUTTONS,
  px,
  ROLES,
} from "./content";
import { Fix } from "./Fix";
import { ReaderScene } from "./IconScenes";
import iconStyles from "./IconScenes.module.css";
import { Struggle } from "./Struggle";
import { ReadingScene } from "./TextScenes";
import styles from "./TextScenes.module.css";

function ConceptVisual() {
  return (
    <Stage>
      <Plank role="figure" aria-label={text.scene} className={styles.window}>
        <ul className={styles.roles}>
          {ROLES.map(({ value, label, size }) => (
            <li key={value} className={styles.role}>
              <span
                className={size >= 20 ? styles.strong : undefined}
                style={{ fontSize: `${size / 16}rem` }}
              >
                {label}
              </span>
              <span className={styles.size}>{px(size)}</span>
            </li>
          ))}
        </ul>
        <div className={styles.icon}>
          <span className={iconStyles.button}>
            <Star size={20} aria-hidden="true" />
          </span>
          <div>
            <p className={styles.strong}>{text.star}</p>
            <p className={styles.size}>{text.starNote}</p>
          </div>
        </div>
      </Plank>
    </Stage>
  );
}

const Before = () => (
  <div className={styles.comparison}>
    <ReadingScene settings={BAD_READING} />
    <ReaderScene names={{}} />
  </div>
);
const After = () => (
  <div className={styles.comparison}>
    <ReadingScene settings={GOOD_READING} />
    <ReaderScene
      names={Object.fromEntries(ICON_BUTTONS.map(({ id, name }) => [id, name]))}
    />
  </div>
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
