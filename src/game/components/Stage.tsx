import type { ReactNode } from "react";
import styles from "./Stage.module.css";

/**
 * When to use: around anything that shows Plank. The ink frame marks where the
 * game ends and the simulated app begins.
 */
export function Stage({ children }: { children: ReactNode }) {
  return <div className={styles.root}>{children}</div>;
}
