import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** `text` is as high as a line of the surrounding text. */
  shape?: "text" | "block" | "circle";
  /** Any CSS length. Defaults to the full width, or 3rem for a circle. */
  width?: string;
  /** Any CSS length. For `block` only. */
  height?: string;
}

/**
 * When to use: to hold the place of content that takes a moment to load, in the
 * shape it will have. It is hidden from screen readers, so also say "Loading"
 * in an element with `role="status"`. For a single action, use Spinner.
 */
export function Skeleton({
  shape = "text",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cx(styles.root, styles[shape], className)}
      style={{ width, height, ...style }}
    />
  );
}
