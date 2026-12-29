import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import { form as text, px, type Gaps } from "./content";
import styles from "./FormScene.module.css";

/** Pixels at the default text size, written in rem like the tokens. */
export const rem = (value: number) => `${value / 16}rem`;

/** An empty space that can show its size. */
export function Gap({ size, shown }: { size: number; shown: boolean }) {
  return (
    <div
      className={cx(styles.gap, shown && styles.shown)}
      style={{ blockSize: rem(size) }}
    >
      {shown && <span className={styles.size}>{px(size)}</span>}
    </div>
  );
}

export interface FormGaps {
  padding: number;
  heading: number;
  label: number;
  field: number;
  label2: number;
  section: number;
  heading2: number;
}

/** Four decisions fill the whole form. */
export const fromFour = ({
  label,
  field,
  section,
  padding,
}: Gaps): FormGaps => ({
  padding,
  section,
  field,
  label,
  label2: label,
  heading: field,
  heading2: field,
});

interface FormSceneProps {
  gaps: FormGaps;
  /** Shows every gap with its size. */
  overlay: boolean;
  label?: string;
}

/** A form that is only a picture: nothing in it can be operated. */
export function FormScene({
  gaps,
  overlay,
  label = text.scene,
}: FormSceneProps) {
  return (
    <Plank
      role="figure"
      aria-label={label}
      data-simulation=""
      className={styles.window}
    >
      <div className={styles.card} style={{ paddingInline: rem(gaps.padding) }}>
        <Gap size={gaps.padding} shown={overlay} />
        <p className={styles.heading}>{text.details}</p>
        <Gap size={gaps.heading} shown={overlay} />
        <p className={styles.label}>{text.name}</p>
        <Gap size={gaps.label} shown={overlay} />
        <p className={styles.input}>{text.nameValue}</p>
        <Gap size={gaps.field} shown={overlay} />
        <p className={styles.label}>{text.due}</p>
        <Gap size={gaps.label2} shown={overlay} />
        <p className={styles.input}>{text.dueValue}</p>
        <Gap size={gaps.section} shown={overlay} />
        <p className={styles.heading}>{text.team}</p>
        <Gap size={gaps.heading2} shown={overlay} />
        <p className={styles.label}>{text.people}</p>
        <Gap size={gaps.padding} shown={false} />
      </div>
    </Plank>
  );
}
