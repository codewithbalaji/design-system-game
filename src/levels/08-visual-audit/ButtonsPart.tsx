import { ArrowRight } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Icon, VisuallyHidden } from "@/design-system/components";
import { SortIntoGroups } from "@/game/interactions";
import { useAnnounce } from "@/game/components/LiveRegion";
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
  const announce = useAnnounce();
  const [decisions, setDecisions] = useState<Decisions>({});
  /** The button in the panel, and whether it is still selected in the list. */
  const [current, setCurrent] = useState<{ id: ButtonId; selected: boolean }>();
  const isDone = buttons.every(({ id }) => decisions[id]?.right);

  // SortIntoGroups doesn't report a selection, so this listens for the click on
  // an item and follows the same rule: a second click clears it.
  function followSelection(event: MouseEvent) {
    const item = (event.target as Element).closest("button");
    const id = item?.querySelector<HTMLElement>("[data-audit-button]")?.dataset
      .auditButton;
    const button = buttons.find((other) => other.id === id);
    if (!button) return;
    const isCleared = current?.selected && current.id === button.id;
    setCurrent(isCleared ? undefined : { id: button.id, selected: true });
    if (!isCleared) announce(button.detail);
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={isDone ? <Outcome /> : <Inspector decisions={decisions} />}
      controls={
        <div className={styles.sorting} onClick={followSelection}>
          {!isDone && <CurrentButton id={current?.id} decisions={decisions} />}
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
              <span data-audit-button={item.id}>
                <Sample id={item.id as ButtonId} label={item.label} />
              </span>
            )}
            onPlaced={(id) =>
              setCurrent({ id: id as ButtonId, selected: false })
            }
            onMistake={onMistake}
            onSolved={next}
          />
        </div>
      }
    />
  );
}

interface CurrentButtonProps {
  id: ButtonId | undefined;
  decisions: Decisions;
}

/** Stays in view while the player decides: the Inspect note, and what the last try did. */
function CurrentButton({ id, decisions }: CurrentButtonProps) {
  const button = buttons.find((other) => other.id === id);
  const decision = id && decisions[id];
  const group = groups.find(({ value }) => value === decision?.group);
  return (
    <Plank className={styles.current}>
      {button ? (
        <>
          <p className={styles.currentLook}>
            <Sample id={button.id} label={button.label} />
            {group && (
              <>
                <Icon icon={ArrowRight} />
                <Sample
                  id={button.id}
                  label={button.label}
                  group={group.value}
                />
              </>
            )}
          </p>
          {group && (
            <p className={styles.decision}>
              {!decision?.right && `${text.trying}: `}
              {group.label}
            </p>
          )}
          <p>{button.detail}</p>
        </>
      ) : (
        <p>{text.pick}</p>
      )}
    </Plank>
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
