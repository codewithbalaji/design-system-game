import { Stage } from "@/game/components/Stage";
import type { LevelScenes } from "@/game/types";
import { Plank } from "@/plank/Plank";
import styles from "./CardScenes.module.css";
import {
  conceptText as text,
  FIXED_GAPS,
  form,
  LEFTOVER_GAPS,
  SCALE,
  STRUGGLE_START,
} from "./content";
import { Fix } from "./Fix";
import { FormScene, fromFour, rem } from "./FormScene";
import { Struggle } from "./Struggle";

function ConceptVisual() {
  return (
    <Stage>
      <Plank role="figure" aria-label={text.scene} className={styles.window}>
        <ul className={styles.steps}>
          <li className={styles.end}>{text.joins}</li>
          {SCALE.map((size, index) => (
            <li key={size} className={styles.stepRow}>
              <span className={styles.number}>{size}</span>
              <span className={styles.bar} style={{ inlineSize: rem(size) }} />
              <span>{text.uses[index]}</span>
            </li>
          ))}
          <li className={styles.end}>{text.separates}</li>
        </ul>
      </Plank>
    </Stage>
  );
}

const Before = () => (
  <FormScene
    overlay
    gaps={{ ...LEFTOVER_GAPS, ...STRUGGLE_START }}
    label={form.before}
  />
);
const After = () => (
  <FormScene overlay gaps={fromFour(FIXED_GAPS)} label={form.after} />
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
