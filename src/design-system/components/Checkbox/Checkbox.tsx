import { Check } from "lucide-react";
import { Checkbox as Radix } from "radix-ui";
import { useId } from "react";
import { Icon } from "../Icon/Icon";
import choice from "../choice.module.css";
import { cx } from "../cx";
import styles from "./Checkbox.module.css";

export interface CheckboxProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  description?: string | undefined;
  disabled?: boolean;
  /** Set it to submit the value with a form. */
  name?: string;
  className?: string | undefined;
}

/**
 * When to use: to pick any number of options, or to agree to something that a
 * button then confirms. For a setting that applies right away, use Switch. Wrap
 * several checkboxes in an element with `role="group"` and a name.
 */
export function Checkbox({
  label,
  checked,
  onCheckedChange,
  description,
  disabled = false,
  name,
  className,
}: CheckboxProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  return (
    <label className={cx(choice.option, className)}>
      <Radix.Root
        checked={checked}
        onCheckedChange={(next) => onCheckedChange(next === true)}
        disabled={disabled}
        {...(name !== undefined && { name })}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        className={styles.box}
      >
        <Radix.Indicator className={styles.indicator}>
          <Icon icon={Check} size={16} />
        </Radix.Indicator>
      </Radix.Root>
      <span className={choice.text}>
        <span id={labelId} className={choice.label}>
          {label}
        </span>
        {description && (
          <span id={descriptionId} className={choice.description}>
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
