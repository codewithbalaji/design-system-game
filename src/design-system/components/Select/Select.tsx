import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { Field, type FieldProps } from "../Field";
import { Icon } from "../Icon/Icon";
import { cx } from "../cx";
import styles from "./Select.module.css";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends
    FieldProps,
    Omit<
      ComponentProps<"select">,
      | keyof FieldProps
      | "id"
      | "value"
      | "defaultValue"
      | "onChange"
      | "multiple"
      | "children"
      | "aria-invalid"
      | "aria-describedby"
    > {
  /** An empty string when nothing is chosen yet. Then pass a `placeholder` too. */
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  /** Shown while nothing is chosen, such as "Choose a country". Can't be picked. */
  placeholder?: string;
}

/**
 * When to use: pick one of more than about six known options, or where space is
 * tight. For fewer options use RadioGroup, which shows them all. It is a native
 * select, so phones open their own picker.
 */
export function Select({
  label,
  description,
  error,
  className,
  onValueChange,
  options,
  placeholder,
  ...props
}: SelectProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      className={className}
    >
      {(control) => (
        <span className={styles.wrapper}>
          <select
            {...props}
            {...control}
            onChange={(event) => onValueChange(event.currentTarget.value)}
            className={cx(control.className, styles.select)}
          >
            {placeholder !== undefined && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon icon={ChevronDown} className={styles.arrow} />
        </span>
      )}
    </Field>
  );
}
