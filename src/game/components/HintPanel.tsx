import { Lightbulb } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { Button, Icon } from "@/design-system/components";
import { useAnnounce } from "./LiveRegion";
import { shellText } from "./shellText";
import styles from "./HintPanel.module.css";

export interface HintPanelProps {
  hints: readonly [string, string];
  /** How many hints are open. */
  shown: number;
  /** True once this attempt has used a hint, also after a refresh. */
  hintUsed: boolean;
  onShowNext: () => void;
}

/**
 * When to use: next to the controls in Struggle and Fix. It states the cost
 * before the first hint opens, and opens one hint at a time.
 */
export function HintPanel({
  hints,
  shown,
  hintUsed,
  onShowNext,
}: HintPanelProps) {
  const id = useId();
  const announce = useAnnounce();
  const text = shellText.hints;
  const next = hints[shown];
  const lastHint = useRef<HTMLLIElement>(null);
  const pressed = useRef(false);

  // The button goes away with the last hint, so focus moves to that hint.
  useEffect(() => {
    if (pressed.current && next === undefined) lastHint.current?.focus();
    pressed.current = false;
  }, [next]);

  function showNext() {
    pressed.current = true;
    if (shown + 1 < hints.length) {
      announce(`${text.label(shown + 1)}: ${next}`);
    }
    onShowNext();
  }

  return (
    <section aria-labelledby={`${id}-title`} className={styles.root}>
      <h3 id={`${id}-title`} className={styles.title}>
        <Icon icon={Lightbulb} />
        {text.heading}
      </h3>
      {shown > 0 && (
        <ol role="list" className={styles.list}>
          {hints.slice(0, shown).map((hint, index) => (
            <li
              key={hint}
              ref={index === hints.length - 1 ? lastHint : undefined}
              tabIndex={index === hints.length - 1 ? -1 : undefined}
              className={styles.hint}
            >
              <strong>{text.label(index + 1)}:</strong> {hint}
            </li>
          ))}
        </ol>
      )}
      <p id={`${id}-cost`} className={styles.cost}>
        {hintUsed ? text.used : text.cost}
      </p>
      {next !== undefined && (
        <Button
          size="sm"
          className={styles.button}
          aria-describedby={`${id}-cost`}
          onClick={showNext}
        >
          {shown === 0 ? text.first : text.second}
        </Button>
      )}
    </section>
  );
}
