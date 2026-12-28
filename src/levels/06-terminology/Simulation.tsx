import type { ReactNode } from "react";
import { VisuallyHidden } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import styles from "./scene.module.css";

interface SimulationProps {
  label: string;
  /** What the picture shows, for people who can't see it. */
  description: string;
  children: ReactNode;
}

/** A labelled picture of Plank. Nothing in it can be operated. */
export function Simulation({ label, description, children }: SimulationProps) {
  return (
    <figure aria-label={label} className={styles.figure}>
      <Plank
        className={styles.canvas}
        data-simulation=""
        aria-hidden="true"
        inert
      >
        {children}
      </Plank>
      <figcaption>
        <VisuallyHidden>{description}</VisuallyHidden>
      </figcaption>
    </figure>
  );
}
