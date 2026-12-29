import { createContext, use, type ReactNode } from "react";
import { Stage } from "./Stage";
import styles from "./SceneLayout.module.css";

/** What the shell adds under the controls of a scene: hints and "Skip". */
export const SceneExtras = createContext<ReactNode>(null);

export interface SceneLayoutProps {
  /** What to do, in a sentence or two. */
  instructions: ReactNode;
  /** Plank, or the part of it the player works on. */
  scene: ReactNode;
  /** Choices, feedback and the main action. */
  controls: ReactNode;
}

/**
 * When to use: as the root of every Struggle and Fix scene. The order on a
 * phone and for a keyboard is instructions, scene, controls. From 900px the
 * scene moves to the left, and the rest stays in view on the right.
 */
export function SceneLayout({
  instructions,
  scene,
  controls,
}: SceneLayoutProps) {
  const extras = use(SceneExtras);
  return (
    <div className={styles.root}>
      <div className={styles.instructions}>{instructions}</div>
      <div className={styles.scene}>
        <Stage>{scene}</Stage>
      </div>
      <div className={styles.side}>
        <div className={styles.controls}>{controls}</div>
        {extras && <div className={styles.extras}>{extras}</div>}
      </div>
    </div>
  );
}
