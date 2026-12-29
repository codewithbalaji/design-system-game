import { cx } from "../cx";
import styles from "./Avatar.module.css";

export interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  /** Set to false only when the name is not shown next to the avatar. */
  decorative?: boolean;
  className?: string | undefined;
}

function initialsOf(name: string) {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words.at(-1)] : words;
  return letters
    .map((word) => Array.from(word ?? "")[0] ?? "")
    .join("")
    .toUpperCase();
}

/**
 * When to use: next to the name of a person who speaks or acts. It is hidden
 * from screen readers by default, because the name beside it says the same.
 */
export function Avatar({
  name,
  size = "md",
  decorative = true,
  className,
}: AvatarProps) {
  const semantics = decorative
    ? { "aria-hidden": true }
    : { role: "img", "aria-label": name };
  return (
    <span className={cx(styles.root, styles[size], className)} {...semantics}>
      {initialsOf(name)}
    </span>
  );
}
