import { useEffect, useRef, useState } from "react";
import { cx } from "@/design-system/components/cx";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne } from "@/game/interactions";
import { Simulation } from "./Simulation";
import {
  pairs,
  pairText as text,
  tagText,
  terms,
  type TermId,
} from "./content";
import { checkPair } from "./logic";
import { PairSample } from "./samples";
import controls from "./controls.module.css";
import styles from "./scene.module.css";

interface TrickyPairsProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function TrickyPairs({ onMistake, onSolved }: TrickyPairsProps) {
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<TermId | null>(null);
  const progress = useRef<HTMLParagraphElement>(null);
  const pair = pairs[index];

  useEffect(() => {
    if (index > 0) progress.current?.focus();
  }, [index]);

  if (!pair) return null;

  const isRight = tried === pair.answer;
  const label = tried && terms[tried].name;

  function next() {
    if (index + 1 === pairs.length) return onSolved();
    setTried(null);
    setIndex(index + 1);
  }

  return (
    <SceneLayout
      instructions={
        <>
          <p>{text.instructions}</p>
          <p ref={progress} tabIndex={-1} className={controls.progress}>
            {text.progress(index + 1)}
          </p>
        </>
      }
      scene={
        <Simulation label={text.sceneLabel} description={pair.example}>
          <div className={styles.tile}>
            <span
              className={cx(
                styles.tag,
                tried && (isRight ? styles.tagOn : styles.tagWrong),
              )}
            >
              {!label
                ? tagText.noTag
                : isRight
                  ? label
                  : tagText.wrongTag(label)}
            </span>
            <span className={styles.sample}>
              <PairSample id={pair.id} />
            </span>
          </div>
        </Simulation>
      }
      controls={
        <ChooseOne
          key={pair.id}
          legend={text.legend(pair.example)}
          options={pair.options.map((term) => ({
            value: term,
            label: terms[term].name,
          }))}
          check={(term) => {
            setTried(term as TermId);
            return checkPair(pair, term);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}
