import {
  CircleCheck,
  Info,
  OctagonAlert,
  TriangleAlert,
  X,
} from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "../Icon/Icon";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../cx";
import styles from "./Banner.module.css";

export interface BannerProps extends Omit<ComponentProps<"div">, "title"> {
  tone: "info" | "success" | "warning" | "danger";
  title?: string;
  /** Shows a dismiss button. The caller hides the banner and moves focus. */
  onDismiss?: () => void;
}

const tones = {
  info: { icon: Info, label: "Information" },
  success: { icon: CircleCheck, label: "Success" },
  warning: { icon: TriangleAlert, label: "Warning" },
  danger: { icon: OctagonAlert, label: "Error" },
};

/**
 * When to use: a message that stays on the page, such as feedback on an answer.
 * It is not a live region. If it appears after an action, render it inside an
 * element with `role="status"` that was already on the page, so it is announced.
 */
export function Banner({
  tone,
  title,
  onDismiss,
  className,
  children,
  ...props
}: BannerProps) {
  const { icon, label } = tones[tone];
  return (
    <div {...props} className={cx(styles.root, styles[tone], className)}>
      <Icon icon={icon} size={24} label={label} className={styles.icon} />
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        <div>{children}</div>
      </div>
      {onDismiss && (
        <IconButton
          label="Dismiss message"
          icon={X}
          onClick={onDismiss}
          className={styles.dismiss}
        />
      )}
    </div>
  );
}
