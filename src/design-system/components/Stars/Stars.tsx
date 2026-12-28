import { Star } from "lucide-react";
import { Icon } from "../Icon/Icon";
import { cx } from "../cx";
import styles from "./Stars.module.css";

export interface StarsProps {
  value: 0 | 1 | 2 | 3;
  size?: "sm" | "md";
  className?: string | undefined;
}

/**
 * When to use: to show how many of the three stars a level earned. Earned stars
 * are filled, the others are small outlines. It only shows a score: it can't be
 * pressed and does not announce changes.
 */
export function Stars({ value, size = "md", className }: StarsProps) {
  return (
    <span
      role="img"
      aria-label={`${value} of 3 stars`}
      className={cx(styles.root, className)}
    >
      {[1, 2, 3].map((star) => (
        <Icon
          key={star}
          icon={Star}
          size={size === "sm" ? 16 : 24}
          className={star <= value ? styles.earned : styles.unearned}
        />
      ))}
    </span>
  );
}
