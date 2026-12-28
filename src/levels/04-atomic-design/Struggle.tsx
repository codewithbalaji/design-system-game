import { Check } from "lucide-react";
import { useRef, useState } from "react";
import { Button, Icon } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { FivePages } from "./FivePages";
import { Simulation } from "./Simulation";
import { EDITS, pages, pagesText, struggleText, type Edit } from "./content";
import { isPageFixed } from "./logic";
import { driftedLook } from "./pieces";
import styles from "./controls.module.css";

/** Pages to finish by hand before the rest can be skipped. */
const SKIP_AFTER = 2;

export function Struggle({ onComplete }: SceneProps) {
  const [edits, setEdits] = useState<Edit[][]>(() => pages.map(() => []));
  const [current, setCurrent] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  const mine = edits[current] ?? [];
  const isLast = current === pages.length - 1;
  const fixed = edits.filter(isPageFixed).length;

  function toggle(edit: Edit) {
    const next = mine.includes(edit)
      ? mine.filter((other) => other !== edit)
      : [...mine, edit];
    setEdits(edits.map((page, index) => (index === current ? next : page)));
  }

  function goOn() {
    if (isLast) return onComplete();
    setCurrent(current + 1);
    heading.current?.focus();
  }

  return (
    <SceneLayout
      instructions={<p>{struggleText.instructions}</p>}
      scene={
        <Simulation
          label={pagesText.label}
          description={pagesText.describe(fixed)}
        >
          <FivePages
            current={current}
            looks={pages.map((page, index) =>
              driftedLook(index, page.messyLabel, edits[index] ?? []),
            )}
          />
        </Simulation>
      }
      controls={
        <>
          <h3 ref={heading} tabIndex={-1}>
            {struggleText.page(current)}
          </h3>
          <div className={styles.choices}>
            {EDITS.map((edit) => (
              <Button
                key={edit}
                aria-pressed={mine.includes(edit)}
                className={styles.toggle}
                onClick={() => toggle(edit)}
              >
                <span className={styles.mark}>
                  {mine.includes(edit) && <Icon icon={Check} />}
                </span>
                {struggleText.edits[edit]}
              </Button>
            ))}
          </div>
          <p>{struggleText.editsSoFar(edits.flat().length)}</p>
          <div className={styles.actions}>
            <Button
              variant="primary"
              disabled={!isPageFixed(mine)}
              onClick={goOn}
            >
              {isLast ? struggleText.finish : struggleText.next}
            </Button>
            {fixed >= SKIP_AFTER && !isLast && (
              <Button onClick={() => onComplete()}>
                {struggleText.skipRest}
              </Button>
            )}
          </div>
        </>
      }
    />
  );
}
