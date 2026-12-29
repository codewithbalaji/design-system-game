import { useId } from "react";
import { cx } from "@/design-system/components/cx";
import type { Blue, Option } from "./content";
import blues from "./blues.messy.module.css";
import styles from "./Segments.module.css";

interface SegmentsProps<Value extends string> {
  name: string;
  options: Option<Value>[];
  value: Value | null;
  onValueChange: (value: Value) => void;
  /** Shows a color sample in front of each option. */
  swatches?: boolean;
}

/** A compact row of radio buttons, so four settings fit next to the scene. */
export function Segments<Value extends string>({
  name,
  options,
  value,
  onValueChange,
  swatches = false,
}: SegmentsProps<Value>) {
  const id = useId();
  return (
    <div role="radiogroup" aria-labelledby={id} className={styles.root}>
      <span id={id} className={styles.name}>
        {name}
      </span>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={option.value === value}
              onChange={() => onValueChange(option.value)}
              className={styles.input}
            />
            {swatches && (
              <span
                className={cx(styles.swatch, blues[option.value as Blue])}
              />
            )}
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}
