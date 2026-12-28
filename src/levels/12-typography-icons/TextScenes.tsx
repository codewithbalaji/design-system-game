import { Plank } from "@/plank/Plank";
import {
  FOUND_SIZES,
  px,
  reading,
  ROLES,
  sizes as text,
  type ReadingSettings,
  type RoleId,
} from "./content";
import styles from "./TextScenes.module.css";

/** An average letter is a bit narrower than the "0" that `ch` measures. */
const CH_PER_CHARACTER = 0.88;

/** Pixels at the default text size, so the demo still grows with the browser. */
const rem = (value: number) => `${value / 16}rem`;

export function ReadingScene({ settings }: { settings: ReadingSettings }) {
  return (
    <Plank
      role="figure"
      aria-label={reading.scene}
      data-simulation=""
      className={styles.window}
    >
      <p
        className={styles.heading}
        style={{ lineHeight: settings.headingLineHeight }}
      >
        {reading.heading}
      </p>
      <p
        style={{
          maxInlineSize: `${settings.lineLength * CH_PER_CHARACTER}ch`,
          fontSize: rem(settings.size),
          lineHeight: settings.lineHeight,
        }}
      >
        {reading.text}
      </p>
    </Plank>
  );
}

export type Assigned = Partial<Record<string, RoleId>>;

/** Text from all over Plank. A size that has a role takes the size of that role. */
export function SizesScene({ assigned }: { assigned: Assigned }) {
  const shown = FOUND_SIZES.map((found) => ({
    ...found,
    size:
      ROLES.find(({ value }) => value === assigned[found.id])?.size ??
      found.size,
  }));
  return (
    <Plank
      role="figure"
      aria-label={text.scene}
      data-simulation=""
      className={styles.window}
    >
      <p className={styles.count}>
        {text.count(new Set(shown.map(({ size }) => size)).size)}
      </p>
      <ul className={styles.samples}>
        {shown.map(({ id, size, sample }) => (
          <li key={id} className={styles.sample}>
            <span className={styles.size}>{px(size)}</span>
            <span
              className={size >= 20 ? styles.strong : undefined}
              style={{ fontSize: rem(size) }}
            >
              {sample}
            </span>
          </li>
        ))}
      </ul>
    </Plank>
  );
}
