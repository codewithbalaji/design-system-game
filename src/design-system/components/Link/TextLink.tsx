import type { ComponentProps } from "react";
import { Link, type LinkProps } from "react-router";
import { cx } from "../cx";
import styles from "./TextLink.module.css";

type InternalProps = LinkProps & { href?: never };
type ExternalProps = ComponentProps<"a"> & { href: string; to?: never };
export type TextLinkProps = InternalProps | ExternalProps;

/**
 * When to use: links inside running text. Pass `to` for a page in the game and
 * `href` for another site. A link that stands alone needs a bigger touch area,
 * so use ButtonLink there.
 */
export function TextLink(props: TextLinkProps) {
  const className = cx(styles.root, props.className);
  if (props.href !== undefined) {
    return <a {...props} rel="noreferrer" className={className} />;
  }
  return <Link {...props} className={className} />;
}
