import { useState } from "react";
import { Banner, Button, VisuallyHidden } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import { useAnnounce } from "@/game/components/LiveRegion";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { MergedSample, Sample } from "./AuditButtons";
import { buttons, parts, struggleText as text, type ButtonId } from "./content";
import styles from "./level.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [merged, setMerged] = useState(false);

  function press() {
    if (merged) return onComplete();
    setMerged(true);
    announce([text.consequencesTitle, ...text.consequences].join(" "));
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={<PlankParts merged={merged} />}
      controls={
        <>
          {merged && (
            <Banner tone="warning" title={text.consequencesTitle}>
              <ul className={styles.bullets}>
                {text.consequences.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Banner>
          )}
          <Button variant="primary" onClick={press}>
            {merged ? text.done : text.merge}
          </Button>
        </>
      }
    />
  );
}

/** Plank with all 11 button styles where people meet them. */
export function PlankParts({ merged }: { merged: boolean }) {
  const show = (id: ButtonId) => {
    const label = buttons.find((button) => button.id === id)?.label ?? "";
    return merged ? (
      <MergedSample label={label} />
    ) : (
      <Sample id={id} label={label} />
    );
  };
  const row = (...ids: ButtonId[]) => (
    <div className={styles.row}>
      {ids.map((id) => (
        <span key={id}>{show(id)}</span>
      ))}
    </div>
  );

  return (
    <figure aria-label={text.scene} className={styles.figure}>
      <Plank className={styles.window} data-simulation="" aria-hidden="true">
        <div className={styles.block}>
          <h4>{parts.projects}</h4>
          {parts.rows.map((name) => (
            <div key={name} className={styles.tableRow}>
              <span className={styles.cut}>{name}</span>
              {show("open")}
            </div>
          ))}
          {row("create")}
        </div>
        <div className={styles.block}>
          <h4>{parts.project}</h4>
          {row("send", "export", "delete")}
        </div>
        <div className={styles.block}>
          <h4>{parts.settings}</h4>
          {row("save", "cancel", "invite")}
        </div>
        <div className={styles.block}>
          <h4>{parts.checkout}</h4>
          {row("pay", "upgrade", "back")}
        </div>
      </Plank>
      <figcaption>
        <VisuallyHidden>{merged ? text.after : text.before}</VisuallyHidden>
      </figcaption>
    </figure>
  );
}
