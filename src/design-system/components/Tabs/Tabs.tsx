import { Tabs as Radix } from "radix-ui";
import type { ReactNode } from "react";
import { cx } from "../cx";
import styles from "./Tabs.module.css";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  /** Names the set of tabs for screen readers. */
  label: string;
  items: TabItem[];
  /** The `id` of the tab to open first. Defaults to the first one. */
  defaultValue?: string | undefined;
  className?: string | undefined;
}

/**
 * When to use: a few views of the same thing that nobody needs to compare, such
 * as the CSS and TSX of one example. Not for steps in a flow (use Progress) or
 * for going to another page (use links). Arrow keys move between the tabs.
 */
export function Tabs({ label, items, defaultValue, className }: TabsProps) {
  const first = defaultValue ?? items[0]?.id;
  if (first === undefined) return null;
  return (
    <Radix.Root defaultValue={first} className={cx(styles.root, className)}>
      <Radix.List aria-label={label} className={styles.list}>
        {items.map((item) => (
          <Radix.Trigger key={item.id} value={item.id} className={styles.tab}>
            {item.label}
          </Radix.Trigger>
        ))}
      </Radix.List>
      {items.map((item) => (
        <Radix.Content key={item.id} value={item.id} className={styles.panel}>
          {item.content}
        </Radix.Content>
      ))}
    </Radix.Root>
  );
}
