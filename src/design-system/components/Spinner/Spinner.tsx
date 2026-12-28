import { Hourglass, LoaderCircle } from "lucide-react";
import { Icon } from "../Icon/Icon";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";
import { cx } from "../cx";
import styles from "./Spinner.module.css";

export interface SpinnerProps {
  /** Text for screen readers. Leave out when nearby text already says it. */
  label?: string;
  size?: 16 | 20 | 24;
  className?: string | undefined;
}

/**
 * When to use: a short wait of unknown length. With reduced motion it shows a
 * still hourglass. It is not a live region: put it inside a `role="status"`
 * element if its appearance should be announced.
 */
export function Spinner({ label, size = 20, className }: SpinnerProps) {
  return (
    <span className={cx(styles.root, className)}>
      <Icon icon={LoaderCircle} size={size} className={styles.moving} />
      <Icon icon={Hourglass} size={size} className={styles.still} />
      {label && <VisuallyHidden>{label}</VisuallyHidden>}
    </span>
  );
}
