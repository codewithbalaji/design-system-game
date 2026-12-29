import { ChevronDown, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button, Icon } from "@/design-system/components";
import type { CodeSample } from "@/game/types";
import { shellText } from "./shellText";
import styles from "./CodePanel.module.css";

/**
 * When to use: in Concept, Fix and Result, to connect the idea to real code.
 * It starts closed, because no level needs it to win.
 */
export function CodePanel({ samples }: { samples: readonly CodeSample[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  if (samples.length === 0) return null;

  return (
    <div className={styles.root}>
      <Button
        variant="ghost"
        aria-expanded={open}
        aria-controls={id}
        className={styles.toggle}
        onClick={() => setOpen(!open)}
      >
        <Icon icon={open ? ChevronDown : ChevronRight} />
        {shellText.code.toggle}
      </Button>
      <div id={id} hidden={!open} className={styles.samples}>
        {open &&
          samples.map((sample) => (
            <CodeBlock key={sample.label} sample={sample} />
          ))}
      </div>
    </div>
  );
}

function CodeBlock({ sample }: { sample: CodeSample }) {
  const labelId = useId();
  const block = useRef<HTMLPreElement>(null);
  const [scrolls, setScrolls] = useState(false);

  // A block that scrolls must take focus, so arrow keys can scroll it.
  useEffect(() => {
    const element = block.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setScrolls(element.scrollWidth > element.clientWidth);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.sample}>
      <p id={labelId} className={styles.label}>
        {sample.label}
      </p>
      <pre
        ref={block}
        className={styles.code}
        {...(scrolls && {
          tabIndex: 0,
          role: "region",
          "aria-labelledby": labelId,
        })}
      >
        <code>{sample.source}</code>
      </pre>
    </div>
  );
}
