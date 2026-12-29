import { Fragment, useEffect, useRef, useState } from "react";
import { interactionText as text } from "./text";
import type { PartsProps } from "./types";
import styles from "./interactions.module.css";

/**
 * When to use: around a Fix with several parts. `render` returns the whole
 * scene of a part, and `next` goes on to the following part or finishes.
 */
export function Parts({ parts, onComplete }: PartsProps) {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const part = parts[index];

  // The shell puts focus on the phase heading, so the first part leaves it there.
  useEffect(() => {
    if (index > 0) heading.current?.focus();
  }, [index]);

  if (!part) return null;

  const next = () =>
    index + 1 < parts.length ? setIndex(index + 1) : onComplete();

  return (
    <div className={styles.part}>
      <h3 ref={heading} tabIndex={-1} className={styles.partTitle}>
        {parts.length > 1 && (
          <>
            <span className={styles.note}>
              {text.part(index + 1, parts.length)}:
            </span>{" "}
          </>
        )}
        {part.title}
      </h3>
      <Fragment key={part.id}>{part.render(next)}</Fragment>
    </div>
  );
}
