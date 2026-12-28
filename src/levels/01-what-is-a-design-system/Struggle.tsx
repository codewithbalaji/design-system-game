import { useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import {
  newPage,
  options,
  pages as firstPages,
  struggleText as text,
  type ButtonStyle,
} from "./content";
import { countMatching, mismatch } from "./logic";
import { PageBody, type ButtonLook } from "./SavePages";
import { Segments } from "./Segments";
import page from "./SavePages.module.css";
import styles from "./level.module.css";

const labelOf = (style: ButtonStyle) =>
  options.label.options.find((option) => option.value === style.label)?.label ??
  "";
const lookOf = (style: ButtonStyle): ButtonLook => ({
  ...style,
  label: labelOf(style),
});

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [buttons, setButtons] = useState(() =>
    firstPages.map(({ id, name, start }) => ({ id, name, style: start })),
  );
  const [selectedId, setSelectedId] = useState(firstPages[0]?.id);

  const selected = buttons.find(({ id }) => id === selectedId);
  const matching = countMatching(buttons.map(({ style }) => style));
  const arrived = buttons.length > firstPages.length;
  const allMatch = arrived && matching === buttons.length;

  function change(patch: Partial<ButtonStyle>) {
    if (!selected) return;
    const style = { ...selected.style, ...patch };
    const next = buttons.map((button) =>
      button === selected ? { ...button, style } : button,
    );
    const nextMatching = countMatching(next.map((button) => button.style));
    if (!arrived && nextMatching >= 2) {
      setButtons([
        ...next,
        { id: newPage.id, name: newPage.name, style: mismatch(style) },
      ]);
      announce(`${text.arrivedTitle}. ${text.arrived}`);
      return;
    }
    setButtons(next);
    if (nextMatching !== matching)
      announce(text.progress(nextMatching, next.length));
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Plank
          role="group"
          aria-label={text.scene}
          data-simulation=""
          className={page.plank}
        >
          <div className={page.pages}>
            {buttons.map(({ id, name, style }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === selectedId}
                onClick={() => setSelectedId(id)}
                className={cx(page.page, id === newPage.id && page.arriving)}
              >
                <PageBody
                  name={name}
                  tag={id === selectedId ? text.editing : text.edit}
                  look={lookOf(style)}
                />
              </button>
            ))}
          </div>
        </Plank>
      }
      controls={
        <>
          {selected && (
            <div className={styles.settings}>
              <h3 className={styles.heading}>{text.controls(selected.name)}</h3>
              <Segments
                {...options.blue}
                swatches
                value={selected.style.blue}
                onValueChange={(blue) => change({ blue })}
              />
              <Segments
                {...options.padding}
                value={selected.style.padding}
                onValueChange={(padding) => change({ padding })}
              />
              <Segments
                {...options.corners}
                value={selected.style.corners}
                onValueChange={(corners) => change({ corners })}
              />
              <Segments
                {...options.label}
                value={selected.style.label}
                onValueChange={(label) => change({ label })}
              />
            </div>
          )}
          <p className={styles.progress}>
            {text.progress(matching, buttons.length)}
          </p>
          {arrived && (
            <>
              <Banner
                tone={allMatch ? "success" : "info"}
                title={allMatch ? text.allMatchTitle : text.arrivedTitle}
              >
                {allMatch ? text.allMatch : text.arrived}
              </Banner>
              <Button variant="primary" onClick={() => onComplete()}>
                {allMatch ? text.finish : text.stop}
              </Button>
            </>
          )}
        </>
      }
    />
  );
}
