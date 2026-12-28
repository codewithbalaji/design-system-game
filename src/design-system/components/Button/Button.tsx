import type { ComponentProps, MouseEvent } from "react";
import { Spinner } from "../Spinner/Spinner";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";
import { cx } from "../cx";
import styles from "./Button.module.css";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md";
  /**
   * Shows a spinner and blocks presses, but keeps focus and width. Pass `false`
   * when idle rather than leaving it out, so "Loading" is announced reliably.
   */
  loading?: boolean;
}

/**
 * When to use: something happens on this page. Use one primary button per view
 * for the main step, secondary for the rest, danger for destructive actions and
 * ghost for low-priority ones. To go to another page, use ButtonLink or TextLink.
 */
export function Button({
  variant = "secondary",
  size = "md",
  loading,
  type = "button",
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      // Also stops a form submit, including one from Enter in a text field.
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <>
      <button
        {...props}
        type={type}
        aria-disabled={loading ? true : props["aria-disabled"]}
        onClick={handleClick}
        className={cx(
          styles.root,
          styles[variant],
          styles[size],
          loading && styles.loading,
          className,
        )}
      >
        <span className={styles.content}>{children}</span>
        {loading && <Spinner className={styles.spinner} />}
      </button>
      {/* Outside the button, so its accessible name stays the same. */}
      {loading !== undefined && (
        <VisuallyHidden role="status">
          {loading ? "Loading" : ""}
        </VisuallyHidden>
      )}
    </>
  );
}
