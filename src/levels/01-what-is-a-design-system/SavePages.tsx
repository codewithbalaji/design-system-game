import { VisuallyHidden } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { styleWords, type Blue, type Corners, type Padding } from "./content";
import blues from "./blues.messy.module.css";
import styles from "./SavePages.module.css";

export interface ButtonLook {
  blue: Blue;
  padding: Padding;
  corners: Corners;
  label: string;
}

const paddings = {
  small: blues.paddingSmall,
  medium: blues.paddingMedium,
  large: blues.paddingLarge,
};
const corners = {
  square: blues.cornersSquare,
  soft: blues.cornersSoft,
  round: blues.cornersRound,
};

/** A picture of a Plank button. The pages around it decide what can be pressed. */
export function SaveButton({ look }: { look: ButtonLook }) {
  return (
    <span
      className={cx(
        styles.save,
        blues.button,
        blues[look.blue],
        paddings[look.padding],
        corners[look.corners],
      )}
    >
      {look.label}
    </span>
  );
}

/** The inside of one small Plank page: a title, some content and its button. */
export function PageBody({
  name,
  tag,
  look,
}: {
  name: string;
  tag?: string | undefined;
  look: ButtonLook;
}) {
  return (
    <>
      <span className={styles.bar}>
        <span className={styles.name}>{name}</span>{" "}
        {tag && <span className={styles.tag}>{tag}</span>}
      </span>{" "}
      <span className={styles.body}>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.slot}>
          <SaveButton look={look} />
          <VisuallyHidden>, {styleWords.describe(look)}</VisuallyHidden>
        </span>
      </span>
    </>
  );
}
