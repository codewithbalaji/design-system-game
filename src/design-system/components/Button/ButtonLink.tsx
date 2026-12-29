import { Link, type LinkProps } from "react-router";
import { cx } from "../cx";
import type { ButtonProps } from "./Button";
import styles from "./Button.module.css";

export interface ButtonLinkProps
  extends LinkProps, Pick<ButtonProps, "variant" | "size"> {}

/**
 * When to use: a main step that goes to another page, such as "Start level 1".
 * It looks like a Button but is a real link. Inside running text, use TextLink.
 */
export function ButtonLink({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={cx(styles.root, styles[variant], styles[size], className)}
    >
      <span className={styles.content}>{children}</span>
    </Link>
  );
}
