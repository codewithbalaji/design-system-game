import { useEffect, useRef, useState } from "react";
import { Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { checkoutText, PLAN_NAMES, struggleText } from "./content";
import { brokenCheckoutStart, pressEnter, pressTab } from "./logic";
import styles from "./level.module.css";
import messy from "./checkout.messy.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const [state, setState] = useState(brokenCheckoutStart);
  const announce = useAnnounce();
  const continueRef = useRef<HTMLButtonElement>(null);
  const isDone = state.payments === 2;

  useEffect(() => {
    // The keys are gone, so focus goes to what comes next.
    if (isDone) continueRef.current?.focus();
  }, [isDone]);

  function press(key: typeof pressTab) {
    const next = key(state);
    setState(next);
    announce(next.message);
  }

  return (
    <SceneLayout
      instructions={
        <>
          <p>{struggleText.instructions}</p>
          <p className={styles.note}>{struggleText.note}</p>
        </>
      }
      scene={
        <section
          aria-label={struggleText.region}
          data-simulation=""
          className={styles.figure}
        >
          <p className={styles.hidden}>{struggleText.description}</p>
          <Plank className={styles.window} aria-hidden="true" inert>
            <div className={styles.screen}>
              <h3 className={styles.title}>{checkoutText.title}</h3>
              <p className={styles.strong}>{checkoutText.plans}</p>
              {PLAN_NAMES.map((plan) => (
                <span key={plan} className={messy.plan}>
                  <span className={messy.radio} />
                  {plan}
                </span>
              ))}
              <span className={styles.strong}>{checkoutText.card}</span>
              <span className={messy.input}>{checkoutText.cardValue}</span>
              <span className={styles.row}>
                <span className={messy.pay}>{checkoutText.pay}</span>
                <span className={messy.cancel}>{checkoutText.cancel}</span>
              </span>
              {isDone && (
                <span className={styles.row}>
                  <span className={styles.receipt}>{struggleText.receipt}</span>
                  <span className={styles.receipt}>{struggleText.receipt}</span>
                </span>
              )}
            </div>
          </Plank>
          <p className={styles.message}>{state.message}</p>
          {!isDone && (
            <div className={styles.keys}>
              <Button onClick={() => press(pressTab)}>
                {struggleText.next}
              </Button>
              <Button onClick={() => press(pressEnter)}>
                {struggleText.press}
              </Button>
            </div>
          )}
        </section>
      }
      controls={
        isDone ? (
          <Button
            ref={continueRef}
            variant="primary"
            onClick={() => onComplete()}
          >
            {struggleText.continue}
          </Button>
        ) : (
          <>
            <p>{struggleText.giveUpNote}</p>
            <Button onClick={() => onComplete()}>{struggleText.giveUp}</Button>
          </>
        )
      }
    />
  );
}
