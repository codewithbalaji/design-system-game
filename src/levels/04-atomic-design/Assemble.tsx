import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Answer } from "@/game/interactions/Answer";
import { useAnswer } from "@/game/interactions/useAnswer";
import { AssemblyScene } from "./AssemblyScene";
import {
  assembleText as text,
  builds,
  pieceNames,
  type Build,
  type PieceId,
} from "./content";
import { checkBuild, isFull, place, remove, type Placed } from "./logic";
import styles from "./controls.module.css";

interface AssembleProps {
  onMistake: () => void;
  onSolved: () => void;
}

/** Four builds in a row. Each one uses what the last one made. */
export function Assemble({ onMistake, onSolved }: AssembleProps) {
  const [index, setIndex] = useState(0);
  const build = builds[index];
  if (!build) return null;
  return (
    <BuildStep
      key={build.id}
      build={build}
      takeFocus={index > 0}
      onMistake={onMistake}
      onSolved={() =>
        index + 1 < builds.length ? setIndex(index + 1) : onSolved()
      }
    />
  );
}

interface BuildStepProps extends AssembleProps {
  build: Build;
  takeFocus: boolean;
}

function BuildStep({ build, takeFocus, onMistake, onSolved }: BuildStepProps) {
  const id = useId();
  const announce = useAnnounce();
  const heading = useRef<HTMLHeadingElement>(null);
  const tray = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<PieceId | null>(null);
  const [placed, setPlaced] = useState<Placed>({});
  const { feedback, submit, clear } = useAnswer(onMistake);
  const solved = feedback?.correct === true;

  useEffect(() => {
    if (takeFocus) heading.current?.focus();
  }, [takeFocus]);

  function select(piece: PieceId) {
    setSelected(selected === piece ? null : piece);
    if (selected !== piece) announce(text.selected(pieceNames[piece]));
  }

  function pressSlot(slot: Build["slots"][number], event: MouseEvent) {
    const current = placed[slot.id];
    if (!selected) {
      if (!current) return announce(text.selectFirst);
      setPlaced(remove(placed, slot.id));
      clear();
      return announce(text.removed(pieceNames[current]));
    }
    const next = place(placed, slot.id, selected);
    setPlaced(next);
    setSelected(null);
    clear();
    announce(text.placedIn(pieceNames[selected], slot.label));
    // Saves a trip back through the slots.
    if (!isFull(build, next)) {
      const used = Object.values(next);
      const free = build.tray.findIndex((piece) => !used.includes(piece));
      const buttons = tray.current?.querySelectorAll("button");
      buttons?.item(free)?.focus({ preventScroll: event.detail > 0 });
    }
  }

  return (
    <SceneLayout
      instructions={
        <>
          <h4 ref={heading} tabIndex={-1} className={styles.title}>
            {build.title}
          </h4>
          <p>{text.instructions}</p>
        </>
      }
      scene={<AssemblyScene build={build} placed={placed} solved={solved} />}
      controls={
        <>
          {!solved && (
            <>
              <div
                role="group"
                aria-labelledby={`${id}-pieces`}
                className={styles.group}
              >
                <p id={`${id}-pieces`} className={styles.step}>
                  {text.pieces}
                </p>
                <div ref={tray} className={styles.tray}>
                  {build.tray.map((piece) => (
                    <Button
                      key={piece}
                      aria-pressed={selected === piece}
                      className={styles.piece}
                      onClick={() => select(piece)}
                    >
                      {pieceNames[piece]}
                      {Object.values(placed).includes(piece) && (
                        <span className={styles.placed}>({text.placed})</span>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
              <div
                role="group"
                aria-labelledby={`${id}-slots`}
                className={styles.group}
              >
                <p id={`${id}-slots`} className={styles.step}>
                  {text.slots}
                </p>
                {build.slots.map((slot, index) => {
                  const piece = placed[slot.id];
                  return (
                    <Button
                      key={slot.id}
                      className={styles.slot}
                      data-filled={piece !== undefined}
                      onClick={(event) => pressSlot(slot, event)}
                    >
                      {text.slot(
                        index + 1,
                        slot.label,
                        piece ? pieceNames[piece] : text.empty,
                      )}
                    </Button>
                  );
                })}
              </div>
            </>
          )}
          <Answer
            feedback={feedback}
            ready={isFull(build, placed)}
            onCheck={() => submit(checkBuild(build, placed))}
            onContinue={onSolved}
          />
        </>
      }
    />
  );
}
