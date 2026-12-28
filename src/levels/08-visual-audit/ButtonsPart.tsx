import { useState } from "react";
import { VisuallyHidden } from "@/design-system/components";
import { SortIntoGroups } from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Plank } from "@/plank/Plank";
import { Sample } from "./AuditButtons";
import {
  answers,
  buttons,
  buttonsText as text,
  groups,
  madeFrom,
  outcome,
  type ButtonId,
  type GroupId,
} from "./content";
import { checkButton } from "./logic";
import styles from "./level.module.css";

interface PartProps {
  onMistake: () => void;
  next: () => void;
}

/** What the player decided for each button, right or wrong. */
type Decisions = Partial<Record<ButtonId, { group: GroupId; right: boolean }>>;

export function ButtonsPart({ onMistake, next }: PartProps) {
  const [decisions, setDecisions] = useState<Decisions>({});
  const isDone = buttons.every(({ id }) => decisions[id]?.right);

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={isDone ? <Outcome /> : <Inspector decisions={decisions} />}
      controls={
        <SortIntoGroups
          legend={text.legend}
          items={buttons}
          groups={groups}
          check={(id, group) => {
            const feedback = checkButton(id, group);
            setDecisions({
              ...decisions,
              [id]: { group: group as GroupId, right: feedback.correct },
            });
            return feedback;
          }}
          renderItem={(item) => (
            <Sample id={item.id as ButtonId} label={item.label} />
          )}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

/** All buttons with their Inspect notes. A decided button shows its new look. */
function Inspector({ decisions }: { decisions: Decisions }) {
  return (
    <figure aria-label={text.scene}>
      <Plank className={styles.window} data-simulation="">
        <ul className={styles.shelf}>
          {buttons.map(({ id, label, detail }) => {
            const decision = decisions[id];
            const group = groups.find(({ value }) => value === decision?.group);
            return (
              <li key={id} className={styles.shelfItem}>
                <Sample id={id} label={label} group={decision?.group} />
                {group && (
                  <span className={styles.decision}>
                    {!decision?.right && `${text.trying}: `}
                    {group.label}
                  </span>
                )}
                <details className={styles.inspect}>
                  <summary>
                    {text.inspect}
                    <VisuallyHidden>: {label}</VisuallyHidden>
                  </summary>
                  <p>{detail}</p>
                </details>
              </li>
            );
          })}
        </ul>
      </Plank>
    </figure>
  );
}

const sampleId = (group: GroupId): ButtonId =>
  group === "ask" ? "pay" : "save";

export function Outcome() {
  return (
    <figure aria-label={text.outcome}>
      <Plank className={styles.window} data-simulation="">
        <h4 className={styles.outcomeTitle}>{text.outcomeTitle}</h4>
        <dl className={styles.outcome}>
          {outcome.map(({ group, name, sample }) => (
            <div key={group} className={styles.outcomeRow}>
              <dt>
                {name}
                <span className={styles.caption}>
                  {madeFrom(
                    buttons.filter(({ kind }) => answers[kind] === group)
                      .length,
                  )}
                </span>
              </dt>
              <dd>
                <Sample id={sampleId(group)} label={sample} group={group} />
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.caption}>{text.outcomeNote}</p>
      </Plank>
    </figure>
  );
}
