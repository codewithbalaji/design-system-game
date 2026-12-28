import type { ReactNode } from "react";
import { cx } from "@/design-system/components/cx";
import { VisuallyHidden } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import styles from "./pieces.module.css";

interface SimulationProps {
  label: string;
  /** What the picture shows, for people who can't see it. */
  description: string;
  className?: string | undefined;
  children: ReactNode;
}

/** A labelled picture of Plank. Nothing in it can be operated. */
export function Simulation({
  label,
  description,
  className,
  children,
}: SimulationProps) {
  return (
    <figure aria-label={label} className={styles.figure}>
      <Plank
        className={cx(styles.canvas, className)}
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
