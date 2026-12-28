import { useId } from "react";
import { cx } from "../cx";
import styles from "./Meter.module.css";

export interface MeterProps {
  label: string;
  /** 0 to 100. Values outside are clamped, decimals are rounded. */
  value: number;
  className?: string | undefined;
}

/**
 * When to use: a level on a fixed 0 to 100 scale, such as Plank's health. For
 * steps in a flow, use Progress. It does not announce changes: do that in a
 * live region.
 */
export function Meter({ label, value, className }: MeterProps) {
  const labelId = useId();
  const shown = Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div className={cx(styles.root, className)}>
      <span id={labelId}>{label}</span>
      {/* Hidden because the meter role already gives the number. */}
      <span aria-hidden="true" className={styles.number}>
        {shown}
      </span>
      <div
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={shown}
        className={styles.track}
      >
        <div className={styles.fill} style={{ inlineSize: `${shown}%` }} />
      </div>
    </div>
  );
}
