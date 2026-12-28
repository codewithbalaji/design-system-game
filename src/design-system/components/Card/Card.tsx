import type { ComponentPropsWithoutRef, ElementType, Ref } from "react";
import { cx } from "../cx";
import styles from "./Card.module.css";

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  as?: "div" | "section" | "article" | "li";
  padding?: "md" | "lg";
  ref?: Ref<HTMLElement>;
}

/**
 * When to use: to group content that belongs together. A card is flat because
 * it can't be pressed: put a Button or link inside it. With `as="section"`, give
 * it a name through `aria-labelledby`.
 */
export function Card({
  as = "div",
  padding = "md",
  className,
  ...props
}: CardProps) {
  const Element = as as ElementType;
  return (
    <Element
      {...props}
      className={cx(styles.root, styles[padding], className)}
    />
  );
}
