import type { ButtonId, GroupId } from "./content";
import messy from "./buttons.messy.module.css";
import styles from "./level.module.css";

interface SampleProps {
  id: ButtonId;
  label: string;
  /** Shows the button after a decision. "Ask first" leaves it as it is. */
  group?: GroupId | undefined;
}

/** A picture of a Plank button. It can't be pressed. */
export function Sample({ id, label, group = "ask" }: SampleProps) {
  const look = group === "ask" ? messy[id] : styles[group];
  return <span className={`${styles.sample} ${look}`}>{label}</span>;
}

export function MergedSample({ label }: { label: string }) {
  return <span className={`${styles.sample} ${messy.merged}`}>{label}</span>;
}
