import { useState } from "react";
import { RadioGroup } from "@/design-system/components";
import { Answer } from "./Answer";
import type { ChooseOneProps } from "./types";
import { useAnswer } from "./useAnswer";
import { useShuffled } from "./useShuffled";
import styles from "./interactions.module.css";

/**
 * When to use: a question with exactly one right answer. When a scene swaps one
 * question for another, give each its own `key`.
 */
export function ChooseOne({
  legend,
  options,
  check,
  onMistake,
  onSolved,
  onSelect,
  shuffle = true,
}: ChooseOneProps) {
  const shown = useShuffled(options, shuffle);
  const [value, setValue] = useState<string | null>(null);
  const { feedback, submit, clear } = useAnswer(onMistake);

  return (
    <div className={styles.root}>
      <RadioGroup
        legend={legend}
        options={shown}
        value={value}
        disabled={feedback?.correct === true}
        onValueChange={(next) => {
          setValue(next);
          clear();
          onSelect?.(next);
        }}
      />
      <Answer
        feedback={feedback}
        ready={value !== null}
        onCheck={() => value !== null && submit(check(value))}
        onContinue={() => value !== null && onSolved(value)}
      />
    </div>
  );
}
