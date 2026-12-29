import { useState } from "react";
import {
  ChooseOne,
  MatchPairs,
  OrderSteps,
  Parts,
  PickMany,
} from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import {
  apiText,
  controlsText,
  modalText,
  partTitles,
  statesText,
  type ApiId,
  type ControlId,
  type NeedId,
} from "./content";
import {
  checkApi,
  checkControl,
  checkModal,
  checkStates,
  correctFromStart,
} from "./logic";
import { MiniControl } from "./MiniControl";
import { PayMoments } from "./PayMoments";
import { PayTest } from "./PayTest";
import { Simulation } from "./Simulation";
import styles from "./level.module.css";
import messy from "./checkout.messy.module.css";

interface PartProps {
  onMistake: () => void;
  next: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "states",
          title: partTitles.states,
          render: (next) => <StatesPart onMistake={onMistake} next={next} />,
        },
        {
          id: "controls",
          title: partTitles.controls,
          render: (next) => <ControlsPart onMistake={onMistake} next={next} />,
        },
        {
          id: "modal",
          title: partTitles.modal,
          render: (next) => <ModalPart onMistake={onMistake} next={next} />,
        },
        {
          id: "api",
          title: partTitles.api,
          render: (next) => <ApiPart onMistake={onMistake} next={next} />,
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}

function StatesPart({ onMistake, next }: PartProps) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  if (solved) return <PayTest onDone={next} />;

  return (
    <SceneLayout
      instructions={<p>{statesText.instructions}</p>}
      scene={<PayMoments label={statesText.sceneLabel} parts={chosen} />}
      controls={
        <PickMany
          legend={statesText.legend}
          options={statesText.options}
          check={checkStates}
          onMistake={onMistake}
          onSelect={setChosen}
          onSolved={() => setSolved(true)}
        />
      }
    />
  );
}

function ControlsPart({ onMistake, next }: PartProps) {
  /** The last control tried for each need, right or wrong. */
  const [placed, setPlaced] = useState<Partial<Record<NeedId, ControlId>>>({});
  const [latest, setLatest] = useState<{
    need: string;
    control: string;
  } | null>(null);
  const labelOf = (id: string) =>
    controlsText.controls.find((control) => control.value === id)?.label ?? id;
  const latestNeed = controlsText.needs.find(({ id }) => id === latest?.need);

  return (
    <SceneLayout
      instructions={<p>{controlsText.instructions}</p>}
      scene={
        <Simulation
          label={controlsText.sceneLabel}
          theme={placed.dark === "switch" ? "dark" : "light"}
          caption={
            latest && latestNeed
              ? controlsText.using(latestNeed.label, labelOf(latest.control))
              : controlsText.waiting
          }
        >
          <div className={styles.needs}>
            {controlsText.needs.map((need) => {
              const control = placed[need.id];
              return (
                <div
                  key={need.id}
                  className={styles.need}
                  data-latest={need.id === (latest?.need ?? "plan")}
                >
                  <span className={styles.strong}>{need.label}</span>
                  {control ? (
                    <MiniControl control={control} need={need.id} />
                  ) : (
                    <span className={styles.slot}>{controlsText.waiting}</span>
                  )}
                </div>
              );
            })}
          </div>
        </Simulation>
      }
      controls={
        <MatchPairs
          legend={controlsText.legend}
          items={controlsText.needs}
          targets={controlsText.controls}
          check={(itemId, target) => {
            setLatest({ need: itemId, control: target });
            setPlaced((last) => ({ ...last, [itemId]: target }));
            return checkControl(itemId, target);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function ModalPart({ onMistake, next }: PartProps) {
  const [right, setRight] = useState<number | null>(null);
  const isClosed = right === modalText.answer.length;
  const caption =
    right === null
      ? modalText.captions.start
      : isClosed
        ? modalText.captions.solved
        : modalText.captions[right as 0 | 1 | 2];
  /** Where the outline is drawn. Before the first check, nobody knows. */
  const focusOn = right === null ? null : right === 1 ? "link" : "open";
  const marker = <span className={styles.marker}>{modalText.focusHere}</span>;

  return (
    <SceneLayout
      instructions={<p>{modalText.instructions}</p>}
      scene={
        <Simulation label={modalText.sceneLabel} caption={caption}>
          <div className={styles.page}>
            <p className={styles.title}>{modalText.page}</p>
            <div className={styles.row}>
              <span className={styles.plain} data-focus={focusOn === "link"}>
                {modalText.pageLink}
              </span>
              <span className={styles.plain} data-focus={focusOn === "open"}>
                {modalText.open}
              </span>
            </div>
            {focusOn && marker}
            {!isClosed && (
              <div className={styles.modal}>
                <p className={styles.heading}>{modalText.title}</p>
                <p>{modalText.body}</p>
                <div className={styles.row}>
                  <span className={styles.danger}>{modalText.confirm}</span>
                  <span className={styles.plain}>{modalText.cancel}</span>
                </div>
              </div>
            )}
          </div>
        </Simulation>
      }
      controls={
        <OrderSteps
          legend={modalText.legend}
          steps={modalText.steps}
          check={(ids) => {
            setRight(correctFromStart(ids));
            return checkModal(ids);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function ApiPart({ onMistake, next }: PartProps) {
  const [choice, setChoice] = useState<ApiId | null>(null);
  return (
    <SceneLayout
      instructions={<p>{apiText.instructions}</p>}
      scene={
        <Simulation
          label={apiText.sceneLabel}
          caption={apiText.captions[choice ?? "none"]}
        >
          <div className={styles.api}>
            {choice === "one" && (
              <div className={styles.row}>
                {apiText.choices.map((name) => (
                  <span
                    key={name}
                    className={styles.setting}
                    data-on={name === apiText.chosen}
                  >
                    <span className={styles.settingRadio} />
                    {name}
                  </span>
                ))}
              </div>
            )}
            {choice === "two" && (
              <div className={styles.row}>
                {apiText.switches.map((name) => (
                  <span key={name} className={styles.setting} data-on>
                    <span className={styles.settingBox} />
                    {name}: {apiText.on}
                  </span>
                ))}
              </div>
            )}
            <span
              className={
                choice === "two"
                  ? messy.conflict
                  : choice === "one"
                    ? styles.danger
                    : styles.plain
              }
            >
              {apiText.button}
            </span>
          </div>
        </Simulation>
      }
      controls={
        <ChooseOne
          legend={apiText.legend}
          options={apiText.options}
          check={checkApi}
          onMistake={onMistake}
          onSelect={(value) => setChoice(value as ApiId)}
          onSolved={next}
        />
      }
    />
  );
}
