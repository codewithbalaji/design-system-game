import type { LucideIcon } from "lucide-react";
import { cx } from "../cx";
import styles from "./Icon.module.css";

export interface IconProps {
  icon: LucideIcon;
  size?: 16 | 20 | 24;
  /** Only for an icon that carries meaning no nearby text gives. */
  label?: string;
  className?: string | undefined;
}

/**
 * When to use: to support a text label. Without `label` the icon is decorative
 * and hidden from screen readers. For an icon that can be pressed, use IconButton.
 */
export function Icon({ icon: Glyph, size = 20, label, className }: IconProps) {
  const semantics = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };
  return (
    <Glyph
      size={size}
      focusable="false"
      className={cx(styles.root, className)}
      {...semantics}
    />
  );
}
