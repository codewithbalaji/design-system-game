import { Tooltip as Radix } from "radix-ui";
import type { ReactElement } from "react";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** One short sentence, without links or buttons. */
  content: string;
  /** One element that can take focus, such as a Button or IconButton. */
  children: ReactElement;
  side?: "top" | "right" | "bottom" | "left";
}

/**
 * When to use: an extra hint about a control, for people with a mouse or
 * keyboard. It never appears on touch screens, so the page has to make sense
 * without it. It describes the control and does not name it: use `label` for
 * that.
 */
export function Tooltip({ content, children, side = "top" }: TooltipProps) {
  return (
    <Radix.Provider delayDuration={300}>
      <Radix.Root>
        <Radix.Trigger asChild>{children}</Radix.Trigger>
        <Radix.Portal>
          <Radix.Content
            side={side}
            sideOffset={8}
            collisionPadding={8}
            className={styles.root}
          >
            {content}
          </Radix.Content>
        </Radix.Portal>
      </Radix.Root>
    </Radix.Provider>
  );
}
