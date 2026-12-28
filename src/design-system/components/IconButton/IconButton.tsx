import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "../Icon/Icon";
import { cx } from "../cx";
import styles from "./IconButton.module.css";

export interface IconButtonProps extends Omit<
  ComponentProps<"button">,
  "children" | "aria-label" | "aria-labelledby"
> {
  /** Accessible name: what pressing it does, such as "Close". */
  label: string;
  icon: LucideIcon;
  variant?: "ghost" | "secondary";
}

/**
 * When to use: tight spaces and icons people already know, such as close or
 * settings. If the meaning is not obvious, use a Button with text.
 */
export function IconButton({
  label,
  icon,
  variant = "ghost",
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={cx(styles.root, styles[variant], className)}
    >
      <Icon icon={icon} />
    </button>
  );
}
