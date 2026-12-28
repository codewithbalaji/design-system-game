import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "../Icon/Icon";
import { cx } from "../cx";
import styles from "./Badge.module.css";

export interface BadgeProps extends ComponentProps<"span"> {
  tone?: "neutral" | "success" | "warning" | "accent";
  icon?: LucideIcon;
}

/**
 * When to use: a one or two word label for a status or category, such as
 * "Done". The words must say it all: the tone only supports them. Not pressable.
 */
export function Badge({
  tone = "neutral",
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span {...props} className={cx(styles.root, styles[tone], className)}>
      {icon && <Icon icon={icon} size={16} />}
      {children}
    </span>
  );
}
