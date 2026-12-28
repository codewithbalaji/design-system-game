import { ArrowDown, ArrowUp } from "lucide-react";
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IconButton } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { Answer } from "./Answer";
import { interactionText } from "./text";
import type { OrderStepsProps } from "./types";
import { useAnswer } from "./useAnswer";
import styles from "./interactions.module.css";

const text = interactionText.order;

/** When to use: when the order itself is the answer. Keep it to about six steps. */
export function OrderSteps({
  legend,
  steps,
  check,
  onMistake,
  onSolved,
}: OrderStepsProps) {
  const legendId = useId();
  const announce = useAnnounce();
  const [order, setOrder] = useState(steps);
  const { feedback, submit, clear } = useAnswer(onMistake);
  const solved = feedback?.correct === true;
  const list = useRef<HTMLOListElement>(null);

  function move(index: number, by: -1 | 1) {
    const step = order[index];
    const to = index + by;
    if (!step || to < 0 || to >= order.length) return;
    const next = order.toSpliced(index, 1).toSpliced(to, 0, step);
    flushSync(() => {
      setOrder(next);
      clear();
    });
    announce(text.moved(step.label, to + 1, order.length));

    // Focus follows the step. At the end of the list the button that was
    // pressed is disabled, so the other one takes over.
    const [up, down] =
      list.current?.children[to]?.querySelectorAll("button") ?? [];
    const pressed = by === -1 ? up : down;
    (pressed?.disabled ? (by === -1 ? down : up) : pressed)?.focus();
  }

  return (
    <div className={styles.root}>
      <p id={legendId} className={styles.legend}>
        {legend}
      </p>
      <ol
        ref={list}
        role="list"
        aria-labelledby={legendId}
        className={styles.options}
      >
        {order.map((step, index) => (
          <li key={step.id} className={styles.step}>
            <span className={styles.number}>{index + 1}</span>
            <span className={styles.itemText}>
              <span className={styles.itemLabel}>{step.label}</span>
              {step.detail && (
                <span className={styles.note}>{step.detail}</span>
              )}
            </span>
            {!solved && (
              <span className={styles.moves}>
                <IconButton
                  label={text.up(step.label)}
                  icon={ArrowUp}
                  variant="secondary"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                />
                <IconButton
                  label={text.down(step.label)}
                  icon={ArrowDown}
                  variant="secondary"
                  disabled={index === order.length - 1}
                  onClick={() => move(index, 1)}
                />
              </span>
            )}
          </li>
        ))}
      </ol>
      <Answer
        feedback={feedback}
        ready
        onCheck={() => submit(check(order.map((step) => step.id)))}
        onContinue={onSolved}
      />
    </div>
  );
}
