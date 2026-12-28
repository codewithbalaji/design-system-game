import { useEffect, useRef, useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { useGame } from "@/game/state/useGame";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { HiddenPlaces, MiniScreen } from "./BrandScreens";
import { sceneText, screens, struggleText as text } from "./content";
import { clearHandEdits, saveHandEdits } from "./handEdits";
import { finishState, formatTime } from "./logic";
import brand from "./BrandScreens.module.css";
import styles from "./level.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const { hideTimer } = useGame().save.settings;
  const [recolored, setRecolored] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const seconds = useSeconds(!revealed);
  const heading = useRef<HTMLHeadingElement>(null);

  // A new try starts from zero, also when this one is skipped.
  useEffect(clearHandEdits, []);
  useEffect(() => {
    if (revealed) heading.current?.focus();
  }, [revealed]);

  const done = recolored.length;
  const state = finishState(done);

  function recolor(name: string) {
    setRecolored([...recolored, name]);
    saveHandEdits(done + 1);
    announce(text.recolored(name, done + 1));
  }

  const reveal = () => setRevealed(true);

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Plank
          role="group"
          aria-label={sceneText.scene}
          data-simulation=""
          className={brand.root}
        >
          <div className={brand.grid}>
            {screens.map((screen, index) => (
              <MiniScreen
                key={screen.name}
                screen={screen}
                index={index}
                isNew={recolored.includes(screen.name)}
                onRecolor={revealed ? undefined : () => recolor(screen.name)}
              />
            ))}
          </div>
          {revealed && <HiddenPlaces isNew={false} />}
        </Plank>
      }
      controls={
        revealed ? (
          <>
            <h3 ref={heading} tabIndex={-1} className={styles.heading}>
              {text.revealTitle}
            </h3>
            <Banner tone="warning">
              <p>{text.reveal}</p>
              {done < screens.length && (
                <p>{text.left(screens.length - done)}</p>
              )}
            </Banner>
            {!hideTimer && <p>{text.took(formatTime(seconds))}</p>}
            <Button variant="primary" onClick={() => onComplete()}>
              {text.continue}
            </Button>
          </>
        ) : (
          <>
            <div className={styles.status}>
              <p className={styles.strong}>{text.progress(done)}</p>
              {!hideTimer && (
                <p>
                  {text.time}{" "}
                  {/* A timer role is not announced when it changes. */}
                  <span role="timer" className={styles.time}>
                    {formatTime(seconds)}
                  </span>
                </p>
              )}
            </div>
            <Button
              variant="primary"
              disabled={state !== "canFinish"}
              onClick={reveal}
            >
              {text.finish}
            </Button>
            {state === "canSkip" && (
              <Button onClick={reveal}>{text.skip}</Button>
            )}
          </>
        )
      }
    />
  );
}

/** Whole seconds since the scene opened. Stops counting when not running. */
function useSeconds(running: boolean): number {
  const [seconds, setSeconds] = useState(0);
  const start = useRef<number | null>(null);
  useEffect(() => {
    if (!running) return;
    const from = (start.current ??= Date.now());
    const timer = setInterval(
      () => setSeconds(Math.floor((Date.now() - from) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, [running]);
  return seconds;
}
