import { Check } from "lucide-react";
import { Switch as Radix } from "radix-ui";
import { useId } from "react";
import { Icon } from "../Icon/Icon";
import { cx } from "../cx";
import styles from "./Switch.module.css";

export interface SwitchProps {
  /** Names the setting, not the action: "Hide the timer". It never changes. */
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  description?: string | undefined;
  disabled?: boolean;
  className?: string | undefined;
}

/**
 * When to use: to turn one setting on or off, right away. If a button has to
 * confirm the choice first, use Checkbox.
 */
export function Switch({
  label,
  checked,
  onCheckedChange,
  description,
  disabled = false,
  className,
}: SwitchProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  return (
    <label className={cx(styles.root, className)}>
      <span className={styles.text}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        {description && (
          <span id={descriptionId} className={styles.description}>
            {description}
          </span>
        )}
      </span>
      <Radix.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        className={styles.track}
      >
        <Radix.Thumb className={styles.thumb}>
          {checked && <Icon icon={Check} size={16} />}
        </Radix.Thumb>
      </Radix.Root>
    </label>
  );
}
