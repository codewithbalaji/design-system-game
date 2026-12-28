import type { ComponentProps } from "react";
import { Field, type FieldProps } from "../Field";
import { cx } from "../cx";
import styles from "./Textarea.module.css";

export interface TextareaProps
  extends
    FieldProps,
    Omit<
      ComponentProps<"textarea">,
      | keyof FieldProps
      | "id"
      | "value"
      | "defaultValue"
      | "onChange"
      | "aria-invalid"
      | "aria-describedby"
    > {
  value: string;
  onValueChange: (value: string) => void;
}

/**
 * When to use: text that can take more than one line. Set `rows` to the length
 * you expect. For a single line use TextField.
 */
export function Textarea({
  label,
  description,
  error,
  className,
  onValueChange,
  rows = 4,
  ...props
}: TextareaProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      className={className}
    >
      {(control) => (
        <textarea
          {...props}
          {...control}
          rows={rows}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          className={cx(control.className, styles.textarea)}
        />
      )}
    </Field>
  );
}
