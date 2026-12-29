import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, ScaleSlider } from "@/game/interactions";
import { Plank } from "@/plank/Plank";
import styles from "./ColumnsPart.module.css";
import {
  COLUMN_OPTIONS,
  DEVICES,
  fix,
  px,
  resize,
  WIDTH,
  type Columns,
} from "./content";
import { checkColumns, deviceAt } from "./logic";

const text = fix.columns;

interface ColumnsPartProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function ColumnsPart({ onMistake, onSolved }: ColumnsPartProps) {
  const [step, setStep] = useState(0);
  const [width, setWidth] = useState(DEVICES[0]?.width ?? WIDTH.min);
  const [columns, setColumns] = useState<Columns>({
    phone: 3,
    tablet: 3,
    desktop: 3,
  });
  const progress = useRef<HTMLParagraphElement>(null);
  const device = DEVICES[step];

  // The new question replaces the button that had focus.
  useEffect(() => {
    if (step > 0) progress.current?.focus();
  }, [step]);

  function next() {
    const following = DEVICES[step + 1];
    if (following) setWidth(following.width);
    setStep(step + 1);
  }

  return (
    <SceneLayout
      instructions={
        <>
          {device && (
            <p ref={progress} tabIndex={-1} className={styles.progress}>
              {text.progress(step + 1, DEVICES.length)}
            </p>
          )}
          <p>{text.intro}</p>
        </>
      }
      scene={
        <div className={styles.scene}>
          <ScaleSlider
            label={text.slider}
            value={width}
            onValueChange={setWidth}
            unit="px"
            {...WIDTH}
          />
          <ProjectsGrid width={width} columns={columns} />
        </div>
      }
      controls={
        device ? (
          <ChooseOne
            key={device.id}
            legend={device.legend}
            options={COLUMN_OPTIONS}
            shuffle={false}
            check={(value) => checkColumns(device.id, value)}
            onSelect={(value) => {
              setColumns({ ...columns, [device.id]: Number(value) });
              setWidth(device.width);
            }}
            onMistake={onMistake}
            onSolved={next}
          />
        ) : (
          <>
            <p>{text.done}</p>
            <Button variant="primary" autoFocus onClick={onSolved}>
              {text.next}
            </Button>
          </>
        )
      }
    />
  );
}

/**
 * A real grid with container queries. The frame has the chosen width in CSS
 * pixels, and is drawn smaller when the page has less room.
 */
function ProjectsGrid({ width, columns }: { width: number; columns: Columns }) {
  const outer = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<number>(WIDTH.max);

  useEffect(() => {
    const element = outer.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setRoom(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const scale = Math.min(1, room / width);
  const deviceId = deviceAt(width);
  const device = DEVICES.find(({ id }) => id === deviceId);

  return (
    <div className={styles.preview}>
      <p className={styles.status}>
        {resize.status(device?.name ?? "", columns[deviceId])}
      </p>
      <div ref={outer} className={styles.room}>
        <div
          className={styles.frame}
          style={{ inlineSize: px(width), scale, blockSize: `${100 / scale}%` }}
        >
          <Plank
            role="figure"
            aria-label={resize.scene}
            data-simulation=""
            className={styles.window}
          >
            <div className={styles.page}>
              <p className={styles.title}>{resize.title}</p>
              <ul
                className={styles.grid}
                style={
                  {
                    "--phone": columns.phone,
                    "--tablet": columns.tablet,
                    "--desktop": columns.desktop,
                  } as CSSProperties
                }
              >
                {resize.cards.map((card) => (
                  <li key={card.name} className={styles.card}>
                    <span className={styles.name}>{card.name}</span>
                    <span className={styles.due}>{card.due}</span>
                    <span className={styles.buttons}>
                      <span className={styles.button}>{resize.open}</span>
                      <span className={styles.button}>{resize.invite}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Plank>
        </div>
      </div>
      <p className={styles.note}>{resize.shrunk}</p>
    </div>
  );
}
