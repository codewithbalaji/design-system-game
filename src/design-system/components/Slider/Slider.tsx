import { useId, type CSSProperties } from "react";
import { cx } from "../cx";
import styles from "./Slider.module.css";

export interface SliderProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** What the value means, such as "16px". Shown and read out. Defaults to the number. */
  valueText?: string;
  disabled?: boolean;
  /** Set it to submit the value with a form. */
  name?: string;
  className?: string | undefined;
}

/**
 * When to use: to try values from a range and see the effect right away. If the
 * exact number matters more than the effect, use a TextField. It is a native
 * range input, so arrow keys, Home, End, Page up and Page down all work.
 */
export function Slider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  valueText = String(value),
  disabled = false,
  name,
  className,
}: SliderProps) {
  const id = useId();
  const filled = max > min ? (value - min) / (max - min) : 0;
  return (
    <div
      className={cx(styles.root, className)}
      style={{ "--filled": filled } as CSSProperties}
    >
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {/* Screen readers get the value from the slider itself. */}
      <span aria-hidden="true" className={styles.value}>
        {valueText}
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        name={name}
        disabled={disabled}
        aria-valuetext={valueText}
        onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
        className={styles.input}
      />
    </div>
  );
}
