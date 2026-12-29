import { useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import { useAnnounce } from "@/game/components/LiveRegion";
import type { SceneProps } from "@/game/types";
import { events, struggleText as text } from "./content";
import { ScreenBoard } from "./ScreenBoard";
import styles from "./scenes.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [shown, setShown] = useState(0);
  const isDone = shown === events.length;
  const label = isDone ? text.done : shown === 0 ? text.start : text.next;

  function showNext() {
    const event = events[shown];
    if (!event) return onComplete();
    setShown(shown + 1);
    const isLast = shown + 1 === events.length;
    announce(
      `${event.when}. ${event.title}. ${event.text} ${isLast ? text.disclaimer : ""}`,
    );
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <div className={styles.stack}>
          <ScreenBoard board={events[shown - 1]?.board ?? "today"} />
          <section aria-label={text.timeline} className={styles.timeline}>
            <h3 className={styles.timelineTitle}>{text.timeline}</h3>
            {shown === 0 && <p className={styles.muted}>{text.empty}</p>}
            <ol className={styles.events}>
              {events.slice(0, shown).map((event) => (
                <li key={event.when} className={styles.event}>
                  <span className={styles.when}>{event.when}</span>
                  <strong>{event.title}</strong>
                  <span>{event.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      }
      controls={
        <>
          {isDone && <Banner tone="info">{text.disclaimer}</Banner>}
          {/* One button for all steps, so keyboard focus stays in place. */}
          <Button variant="primary" onClick={showNext}>
            {label}
          </Button>
        </>
      }
    />
  );
}
