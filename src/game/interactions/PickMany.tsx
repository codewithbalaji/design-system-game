import { useId, useState } from "react";
import { Checkbox } from "@/design-system/components";
import { Answer } from "./Answer";
import type { PickManyProps } from "./types";
import { useAnswer } from "./useAnswer";
import { useShuffled } from "./useShuffled";
import styles from "./interactions.module.css";

/**
 * When to use: a question with any number of right answers. The values it
 * passes on follow the order of `options`, not the order of the clicks.
 */
export function PickMany({
  legend,
  options,
  check,
  onMistake,
  onSolved,
  onSelect,
  shuffle = true,
}: PickManyProps) {
  const legendId = useId();
  const shown = useShuffled(options, shuffle);
  const [values, setValues] = useState<string[]>([]);
  const { feedback, submit, clear } = useAnswer(onMistake);

  function toggle(value: string, checked: boolean) {
    const next = options
      .map((option) => option.value)
      .filter((v) => (v === value ? checked : values.includes(v)));
    setValues(next);
    clear();
    onSelect?.(next);
  }

  return (
    <div className={styles.root}>
      <div role="group" aria-labelledby={legendId} className={styles.options}>
        <p id={legendId} className={styles.legend}>
          {legend}
        </p>
        {shown.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            description={option.description}
            checked={values.includes(option.value)}
            disabled={feedback?.correct === true}
            onCheckedChange={(checked) => toggle(option.value, checked)}
          />
        ))}
      </div>
      <Answer
        feedback={feedback}
        ready={values.length > 0}
        onCheck={() => submit(check(values))}
        onContinue={() => onSolved(values)}
      />
    </div>
  );
}
