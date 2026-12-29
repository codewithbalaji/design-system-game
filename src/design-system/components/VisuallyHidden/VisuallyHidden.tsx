import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./VisuallyHidden.module.css";

/**
 * When to use: text that screen readers need but sighted players already get
 * from the visuals. If everyone would benefit from the text, show it instead.
 */
export function VisuallyHidden({
  className,
  ...props
}: ComponentProps<"span">) {
  return <span {...props} className={cx(styles.root, className)} />;
}
