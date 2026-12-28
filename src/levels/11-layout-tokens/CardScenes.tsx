import type { ReactNode } from "react";
import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import styles from "./CardScenes.module.css";
import { offScale, px, SCALE, units, type OffScaleAnswer } from "./content";
import { Gap } from "./FormScene";
import messy from "./units.messy.module.css";

const ODD_SIZE = 15;

/** The design with one odd size, and the spacing scale below it. */
export function CardsScene({ answer }: { answer: OffScaleAnswer | null }) {
  const first = answer === "use-16" ? 16 : ODD_SIZE;
  const scale =
    answer === "add-token" ? [...SCALE, ODD_SIZE].sort((a, b) => a - b) : SCALE;
  return (
    <Plank
      role="figure"
      aria-label={offScale.scene}
      data-simulation=""
      className={styles.window}
    >
      <ul className={styles.cards}>
        {offScale.cards.map((name, index) => (
          <li key={name} className={styles.card}>
            <Gap size={index === 0 ? first : 16} shown />
            {name}
          </li>
        ))}
      </ul>
      <p className={styles.caption}>{offScale.scale}</p>
      <ul className={styles.scale}>
        {scale.map((size) => (
          <li
            key={size}
            className={cx(styles.step, size === ODD_SIZE && styles.odd)}
          >
            {size}
          </li>
        ))}
      </ul>
    </Plank>
  );
}

interface UnitsSceneProps {
  /** The simulated default text size of the browser. */
  size: number;
  children: ReactNode;
}

/**
 * The rem card is written in em inside a box with the simulated size. That
 * gives the same result as rem without changing the player's own page.
 */
export function UnitsScene({ size, children }: UnitsSceneProps) {
  return (
    <div className={styles.units}>
      {children}
      <Plank
        role="figure"
        aria-label={units.scene}
        data-simulation=""
        className={styles.window}
      >
        <div className={styles.pair}>
          <div>
            <p className={styles.caption}>{units.px}</p>
            <div className={cx(messy.card, styles.paint)}>
              <p className={messy.title}>{units.title}</p>
              <p className={messy.text}>{units.text}</p>
            </div>
          </div>
          <div>
            <p className={styles.caption}>{units.rem}</p>
            <div style={{ fontSize: px(size) }}>
              <div className={cx(styles.emCard, styles.paint)}>
                <p className={styles.emTitle}>{units.title}</p>
                <p>{units.text}</p>
              </div>
            </div>
          </div>
        </div>
      </Plank>
    </div>
  );
}
