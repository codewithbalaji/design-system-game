import type { ComponentProps } from "react";
import { Field, type FieldProps } from "../Field";

export interface TextFieldProps
  extends
    FieldProps,
    Omit<
      ComponentProps<"input">,
      | keyof FieldProps
      | "id"
      | "value"
      | "defaultValue"
      | "onChange"
      | "type"
      | "aria-invalid"
      | "aria-describedby"
    > {
  value: string;
  onValueChange: (value: string) => void;
  type?: "text" | "email" | "password" | "search" | "tel" | "url";
}

/**
 * When to use: one line of free text. For a longer answer use Textarea, and
 * for a known set of answers use RadioGroup or Select. Show an error after the
 * player leaves or submits the field, not while typing. After a failed submit,
 * move focus to the first field with an error, so it is read out.
 */
export function TextField({
  label,
  description,
  error,
  className,
  onValueChange,
  type = "text",
  ...props
}: TextFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      className={className}
    >
      {(control) => (
        <input
          {...props}
          {...control}
          type={type}
          onChange={(event) => onValueChange(event.currentTarget.value)}
        />
      )}
    </Field>
  );
}
