import { useEffect, useRef, useState } from "react";
import { Button, Meter, RadioGroup } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { shuffle } from "@/game/components/shuffle";
import type { SceneProps } from "@/game/types";
import { fixText, METERS, MONTHS, type OptionId } from "./content";
import { finalHealth, findOption, starsFor } from "./logic";
import { Review } from "./Review";
import { TeamBoard } from "./TeamBoard";
import styles from "./level.module.css";

/** No wrong answers here, so nothing calls onMistake. The end result sets the stars. */
export function Fix({ onComplete }: SceneProps) {
  const [run, setRun] = useState(1);
  const [choices, setChoices] = useState<OptionId[]>([]);
  const [isReviewing, setReviewing] = useState(false);

  if (isReviewing)
    return (
      <Review
        choices={choices}
        onAgain={() => {
          setChoices([]);
          setReviewing(false);
          setRun(run + 1);
        }}
        onFinish={() => onComplete({ stars: starsFor(finalHealth(choices)) })}
      />
    );

  return (
    <Months
      key={run}
      // The first time, the shell has put focus on the phase heading.
      takeFocus={run > 1}
      choices={choices}
      onDecide={(id) => setChoices([...choices, id])}
      onDone={() => setReviewing(true)}
    />
  );
}

interface MonthsProps {
  takeFocus: boolean;
  choices: OptionId[];
  onDecide: (id: OptionId) => void;
  onDone: () => void;
}

function Months({ takeFocus, choices, onDecide, onDone }: MonthsProps) {
  const [month, setMonth] = useState(0);
  const [value, setValue] = useState<OptionId | null>(null);
  const [months] = useState(() =>
    MONTHS.map(({ situation, options }) => ({
      situation,
      options: shuffle(options).map(({ id, label }) => ({ value: id, label })),
    })),
  );
  const question = months[month];
  const announce = useAnnounce();
  const heading = useRef<HTMLHeadingElement>(null);
  const isDecided = choices.length > month;
  const health = finalHealth(choices);
  const number = month + 1;
  const chosen = isDecided ? findOption(month, choices[month]) : null;

  const step = `${month}-${isDecided}`;
  const lastStep = useRef(takeFocus ? null : step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    heading.current?.focus();
  }, [step]);

  function decide() {
    if (value === null) return;
    const option = findOption(month, value);
    const next = finalHealth([...choices, value]);
    onDecide(value);
    announce(
      [
        fixText.changes(option.adoption, option.trust),
        option.reason,
        fixText.totals(next.adoption, next.trust),
      ].join(" "),
    );
  }

  function goOn() {
    if (number === MONTHS.length) return onDone();
    setMonth(number);
    setValue(null);
  }

  return (
    <SceneLayout
      instructions={
        <>
          <p>{fixText.instructions}</p>
          <p className={styles.note}>{fixText.goal}</p>
        </>
      }
      scene={
        <TeamBoard adoption={health.adoption}>
          <div className={styles.meters}>
            <Meter label={METERS.adoption} value={health.adoption} />
            <Meter label={METERS.trust} value={health.trust} />
            <p className={styles.note}>{fixText.simulated}</p>
          </div>
        </TeamBoard>
      }
      controls={
        <>
          <h3 ref={heading} tabIndex={-1} className={styles.month}>
            {isDecided ? fixText.happened(number) : fixText.month(number)}
          </h3>
          {chosen ? (
            <>
              <div className={styles.outcome}>
                <p className={styles.choice}>{chosen.label}</p>
                <p>{chosen.reason}</p>
                <p className={styles.strong}>
                  {fixText.changes(chosen.adoption, chosen.trust)}
                </p>
                <p>{fixText.totals(health.adoption, health.trust)}</p>
              </div>
              <Button variant="primary" onClick={goOn}>
                {number === MONTHS.length ? fixText.toReview : fixText.next}
              </Button>
            </>
          ) : (
            <>
              {question && (
                <RadioGroup
                  key={month}
                  legend={question.situation}
                  value={value}
                  onValueChange={setValue}
                  options={question.options}
                />
              )}
              <Button
                variant="primary"
                disabled={value === null}
                onClick={decide}
              >
                {fixText.decide}
              </Button>
            </>
          )}
        </>
      }
    />
  );
}
