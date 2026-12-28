import { CircleAlert } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Icon } from "./Icon/Icon";
import { cx } from "./cx";
import styles from "./Field.module.css";

export interface FieldProps {
  label: string;
  /** Help that is useful before typing. Stays visible with an error. */
  description?: string | undefined;
  /** Says what is wrong and how to fix it. Marks the field as invalid. */
  error?: string | undefined;
  className?: string | undefined;
}

interface ControlProps {
  id: string;
  className: string | undefined;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}

/** Internal: the label, help and error that TextField, Textarea and Select share. */
export function Field({
  label,
  description,
  error,
  className,
  children,
}: FieldProps & { children: (control: ControlProps) => ReactNode }) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const describedBy = [description && descriptionId, error && errorId]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cx(styles.root, className)}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      {children({
        id,
        className: styles.control,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      {error && (
        <p id={errorId} className={styles.error}>
          <Icon icon={CircleAlert} className={styles.errorIcon} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
