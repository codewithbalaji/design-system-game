import { useId, useState } from "react";
import { Banner, Button, Card, RadioGroup } from "@/design-system/components";
import type { RecallContent } from "@/game/types";
import { useAnnounce } from "./LiveRegion";
import { shellText } from "./shellText";
import { shuffle } from "./shuffle";
import styles from "./RecallQuestion.module.css";

/**
 * When to use: once in Result, to make the player recall the idea. It gives
 * feedback and allows any number of tries, but never changes the stars.
 */
export function RecallQuestion({ recall }: { recall: RecallContent }) {
  const text = shellText.recall;
  const titleId = useId();
  const announce = useAnnounce();
  const [options] = useState(() =>
    shuffle([recall.correct, ...recall.wrong]).map((answer) => ({
      value: answer,
      label: answer,
    })),
  );
  const [choice, setChoice] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const isRight = choice === recall.correct;
  const title = isRight ? text.right : text.wrong(choice ?? "");
  const body = isRight ? recall.why : `${recall.why} ${text.retry}`;

  function check() {
    setChecked(true);
    announce(`${title}. ${body}`);
  }

  return (
    <Card as="section" aria-labelledby={titleId} className={styles.root}>
      <div>
        <h3 id={titleId} className={styles.title}>
          {text.heading}
        </h3>
        <p className={styles.note}>{text.note}</p>
      </div>
      <RadioGroup
        legend={recall.question}
        value={choice}
        onValueChange={(value) => {
          setChoice(value);
          setChecked(false);
        }}
        options={options}
      />
      <Button disabled={choice === null} onClick={check}>
        {text.check}
      </Button>
      {checked && (
        <Banner tone={isRight ? "success" : "danger"} title={title}>
          {body}
        </Banner>
      )}
    </Card>
  );
}
