import { useEffect, useRef, useState } from "react";
import { RadioGroup } from "@/design-system/components";
import { Answer } from "./Answer";
import { interactionText as text } from "./text";
import type { MatchPairsProps } from "./types";
import { useAnswer } from "./useAnswer";
import { useShuffled } from "./useShuffled";
import styles from "./interactions.module.css";

/**
 * When to use: several short items that each fit one of the same few targets,
 * when every pair deserves its own explanation. To compare all items at once,
 * use SortIntoGroups.
 */
export function MatchPairs({
  legend,
  items,
  targets,
  check,
  onMistake,
  onSolved,
  onMatched,
  renderItem,
  shuffle = true,
  shuffleTargets = shuffle,
}: MatchPairsProps) {
  const queue = useShuffled(items, shuffle);
  const options = useShuffled(targets, shuffleTargets);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState<string | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const itemRef = useRef<HTMLDivElement>(null);
  const item = queue[index];
  const { feedback, submit, clear } = useAnswer(() => {
    if (item) setMissed((ids) => [...new Set([...ids, item.id])]);
    onMistake();
  });

  useEffect(() => {
    if (index > 0) itemRef.current?.focus();
  }, [index]);

  if (!item) return null;

  const progress = text.progress(index + 1, queue.length);

  function submitMatch(id: string, target: string) {
    const result = check(id, target);
    submit(result);
    if (result.correct) onMatched?.(id, target);
  }

  function next() {
    if (index + 1 === queue.length) {
      onSolved({
        firstTry: queue.length - missed.length,
        total: queue.length,
      });
      return;
    }
    setIndex(index + 1);
    setValue(null);
    clear();
  }

  return (
    <div className={styles.root}>
      <div
        ref={itemRef}
        tabIndex={-1}
        role="group"
        aria-label={`${progress}: ${item.label}`}
        className={styles.current}
      >
        <p className={styles.note}>{progress}</p>
        {renderItem ? (
          renderItem(item)
        ) : (
          <>
            <p className={styles.itemLabel}>{item.label}</p>
            {item.detail && <p>{item.detail}</p>}
          </>
        )}
      </div>
      <RadioGroup
        key={item.id}
        legend={legend}
        options={options}
        value={value}
        disabled={feedback?.correct === true}
        onValueChange={(target) => {
          setValue(target);
          clear();
        }}
      />
      <Answer
        feedback={feedback}
        ready={value !== null}
        onCheck={() => value !== null && submitMatch(item.id, value)}
        onContinue={next}
      />
    </div>
  );
}
