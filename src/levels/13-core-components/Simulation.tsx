import type { ReactNode } from "react";
import { Plank, type PlankTheme } from "@/plank/Plank";
import styles from "./level.module.css";

interface SimulationProps {
  label: string;
  /** Says in words what the picture shows. */
  caption: ReactNode;
  /** For a caption that only repeats the text in the picture. */
  hideCaption?: boolean;
  theme?: PlankTheme;
  children: ReactNode;
}

/** A picture of Plank that nobody operates, with its caption. */
export function Simulation({
  label,
  caption,
  hideCaption = false,
  theme = "light",
  children,
}: SimulationProps) {
  return (
    <figure aria-label={label} className={styles.figure}>
      <Plank
        theme={theme}
        className={styles.window}
        data-simulation=""
        aria-hidden="true"
        inert
      >
        {children}
      </Plank>
      <figcaption className={hideCaption ? styles.hidden : styles.caption}>
        {caption}
      </figcaption>
    </figure>
  );
}
