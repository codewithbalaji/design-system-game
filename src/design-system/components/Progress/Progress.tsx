import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "../Icon/Icon";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";
import { cx } from "../cx";
import styles from "./Progress.module.css";

export interface ProgressStep {
  id: string;
  label: string;
}

export interface ProgressProps extends Omit<ComponentProps<"ol">, "children"> {
  steps: ProgressStep[];
  /** The `id` of the current step. The steps before it count as completed. */
  current: string;
}

/**
 * When to use: to show where someone is in a short flow of up to about five
 * steps. It only shows the position: the steps are not links. In a narrow space
 * only the current label is visible, but screen readers still get them all.
 */
export function Progress({
  steps,
  current,
  className,
  ...props
}: ProgressProps) {
  const currentIndex = steps.findIndex((step) => step.id === current);
  return (
    <div className={styles.container}>
      {/* Safari drops list semantics without markers, so the role is explicit. */}
      <ol
        role="list"
        aria-label="Progress"
        {...props}
        className={cx(styles.root, className)}
      >
        {steps.map((step, index) => {
          const completed = index < currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className={cx(
                styles.step,
                completed && styles.completed,
                isCurrent && styles.current,
              )}
            >
              <span aria-hidden="true" className={styles.marker}>
                {completed ? <Icon icon={Check} size={16} /> : index + 1}
              </span>
              <span className={styles.label}>
                {step.label}
                {completed && <VisuallyHidden> (completed)</VisuallyHidden>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
