import { useEffect, useRef, useState } from "react";
import { Banner, Button, RadioGroup } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { badMessages, struggleText as text } from "./content";
import { MessageScene } from "./MessageScene";
import styles from "./level.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState<string | null>(null);
  const [guessed, setGuessed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const message = badMessages[index];

  // The shell puts focus on the phase heading, so the first message leaves it there.
  useEffect(() => {
    if (index > 0) heading.current?.focus();
  }, [index]);

  if (!message) return null;
  const isLast = index + 1 === badMessages.length;

  function press() {
    if (!message) return;
    if (!guessed) {
      setGuessed(true);
      announce(`${text.truthTitle}. ${message.truth}`);
    } else if (isLast) {
      onComplete();
    } else {
      setIndex(index + 1);
      setValue(null);
      setGuessed(false);
    }
  }

  return (
    <SceneLayout
      instructions={
        <>
          <h3 ref={heading} tabIndex={-1} className={styles.progress}>
            {text.progress(index + 1, badMessages.length)}
          </h3>
          <p>{text.instructions}</p>
        </>
      }
      scene={<MessageScene kind={message.kind} message={message.text} />}
      controls={
        <>
          <RadioGroup
            key={index}
            legend={text.legend}
            options={message.options}
            value={value}
            disabled={guessed}
            onValueChange={setValue}
          />
          {guessed && (
            <Banner tone="info" title={text.truthTitle}>
              {message.truth}
            </Banner>
          )}
          <Button variant="primary" disabled={value === null} onClick={press}>
            {!guessed ? text.guess : isLast ? text.done : text.next}
          </Button>
        </>
      }
    />
  );
}
