import { RadioGroup as Radix } from "radix-ui";
import { useId } from "react";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";
import choice from "../choice.module.css";
import { cx } from "../cx";
import styles from "./RadioGroup.module.css";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  /** The question the options answer. */
  legend: string;
  /** Keeps the legend for screen readers only, when a heading already shows it. */
  hideLegend?: boolean;
  /** `null` when nothing is chosen yet. */
  value: string | null;
  onValueChange: (value: string) => void;
  options: RadioOption[];
  disabled?: boolean;
  /** Set it to submit the value with a form. */
  name?: string;
  className?: string | undefined;
}

/**
 * When to use: pick exactly one of two to about six options that are worth
 * seeing side by side. Arrow keys move between options and select them, so do
 * not submit from `onValueChange`: add a Button for that.
 */
export function RadioGroup({
  legend,
  hideLegend = false,
  value,
  onValueChange,
  options,
  disabled = false,
  name,
  className,
}: RadioGroupProps) {
  const id = useId();
  const legendId = `${id}-legend`;

  return (
    <div className={cx(styles.root, className)}>
      {hideLegend ? (
        <VisuallyHidden id={legendId}>{legend}</VisuallyHidden>
      ) : (
        <span id={legendId} className={styles.legend}>
          {legend}
        </span>
      )}
      <Radix.Root
        aria-labelledby={legendId}
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        {...(name !== undefined && { name })}
        className={styles.options}
      >
        {options.map((option, index) => {
          const labelId = `${id}-${index}-label`;
          const descriptionId = `${id}-${index}-description`;
          return (
            <label key={option.value} className={choice.option}>
              <Radix.Item
                value={option.value}
                aria-labelledby={labelId}
                aria-describedby={
                  option.description ? descriptionId : undefined
                }
                className={styles.radio}
              >
                <Radix.Indicator className={styles.dot} />
              </Radix.Item>
              <span className={choice.text}>
                <span id={labelId} className={choice.label}>
                  {option.label}
                </span>
                {option.description && (
                  <span id={descriptionId} className={choice.description}>
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </Radix.Root>
    </div>
  );
}
