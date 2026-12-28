import { useEffect, useRef } from "react";
import { Banner, Button, Card, Stars } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Chart } from "./Chart";
import { fixText, MONTHS, reviewText as text, type OptionId } from "./content";
import {
  bestOption,
  finalHealth,
  findOption,
  mostHarmfulMonth,
  simulate,
  starsFor,
} from "./logic";
import styles from "./level.module.css";

interface ReviewProps {
  choices: OptionId[];
  onAgain: () => void;
  onFinish: () => void;
}

/** After month 6: the result, the chart, every decision and the short cards. */
export function Review({ choices, onAgain, onFinish }: ReviewProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  const end = finalHealth(choices);
  const stars = starsFor(end);
  const harmful = stars < 2 ? mostHarmfulMonth(choices) : null;
  const decisions = MONTHS.map((month, index) => ({
    month: index,
    situation: month.situation,
    chosen: findOption(index, choices[index]),
    best: bestOption(month),
  }));
  const worst = decisions.find(({ month }) => month === harmful);

  return (
    <div className={styles.review}>
      <SceneLayout
        instructions={
          <>
            <h3 ref={heading} tabIndex={-1}>
              {text.heading}
            </h3>
            <Stars value={stars} />
            <p>
              {text.result(end.adoption, end.trust)} {text.stars[stars]}
            </p>
            <p className={styles.note}>{fixText.simulated}</p>
          </>
        }
        scene={<Chart months={simulate(choices)} />}
        controls={
          <>
            {worst && (
              <Banner tone="info" title={text.suggestTitle}>
                {text.suggest(
                  worst.month + 1,
                  worst.chosen.label,
                  worst.best.label,
                )}
              </Banner>
            )}
            <div className={styles.actions}>
              <Button variant="primary" onClick={onFinish}>
                {text.finish}
              </Button>
              <Button onClick={onAgain}>{text.again}</Button>
            </div>
          </>
        }
      />
      <section aria-labelledby="level-15-decisions" className={styles.section}>
        <h3 id="level-15-decisions">{text.decisions}</h3>
        <ol className={styles.grid}>
          {decisions.map(({ month, situation, chosen, best }) => (
            <Card as="li" key={month} className={styles.card}>
              <p className={styles.note}>
                {text.chart.monthLabel(month + 1)}: {situation}
              </p>
              <p className={styles.strong}>{chosen.label}</p>
              <p>{fixText.changes(chosen.adoption, chosen.trust)}</p>
              <p>{chosen.reason}</p>
              <p className={styles.verdict}>
                {chosen.id === best.id ? text.best : text.better(best.label)}
              </p>
            </Card>
          ))}
        </ol>
      </section>
      <section aria-labelledby="level-15-cards" className={styles.section}>
        <h3 id="level-15-cards">{text.cardsHeading}</h3>
        <ul className={styles.grid}>
          {text.cards.map(({ title, text: body, example }) => (
            <Card as="li" key={title} className={styles.card}>
              <p className={styles.strong}>{title}</p>
              <p>{body}</p>
              <p className={styles.note}>{example}</p>
            </Card>
          ))}
        </ul>
      </section>
    </div>
  );
}
