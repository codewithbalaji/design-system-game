import { useState } from "react";
import { cx } from "@/design-system/components/cx";
import { SceneLayout } from "@/game/components/SceneLayout";
import { MatchPairs } from "@/game/interactions";
import { Simulation } from "./Simulation";
import {
  tagItems,
  tagTargets,
  tagText as text,
  terms,
  type TermId,
} from "./content";
import { checkTag } from "./logic";
import { TagSample } from "./samples";
import styles from "./scene.module.css";

interface TagThingsProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function TagThings({ onMistake, onSolved }: TagThingsProps) {
  const [done, setDone] = useState<TermId[]>([]);
  const [wrong, setWrong] = useState<{ item: string; term: TermId } | null>(
    null,
  );

  // The label the player tried stays on the thing until the next try.
  function check(item: string, target: string) {
    const term = target as TermId;
    const feedback = checkTag(item, target);
    setWrong(feedback.correct ? null : { item, term });
    if (feedback.correct) setDone((all) => [...all, term]);
    return feedback;
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Simulation
          label={text.sceneLabel}
          description={text.describe(done.map((id) => terms[id].name))}
        >
          <div className={styles.tiles}>
            {tagItems.map(({ id }) => {
              const isDone = done.includes(id);
              const tried = wrong?.item === id ? wrong.term : null;
              return (
                <div key={id} className={styles.tile}>
                  <span
                    className={cx(
                      styles.tag,
                      isDone && styles.tagOn,
                      tried && styles.tagWrong,
                    )}
                  >
                    {isDone
                      ? terms[id].name
                      : tried
                        ? text.wrongTag(terms[tried].name)
                        : text.noTag}
                  </span>
                  <span className={styles.sample}>
                    <TagSample id={id} />
                  </span>
                </div>
              );
            })}
          </div>
        </Simulation>
      }
      controls={
        <MatchPairs
          legend={text.legend}
          items={tagItems}
          targets={tagTargets}
          check={check}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}
