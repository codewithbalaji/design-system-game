import { useEffect, useRef, useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import {
  struggleText as text,
  TEAMS,
  teamText,
  type AnswerId,
} from "./content";
import { TeamScreens } from "./TeamScreens";
import styles from "./level.module.css";

const ANSWERS = ["fine", "undo"] as const;

export function Struggle({ onComplete }: SceneProps) {
  const [published, setPublished] = useState(false);
  const [tried, setTried] = useState<AnswerId[]>([]);
  const announce = useAnnounce();
  const prompt = useRef<HTMLParagraphElement>(null);
  const last = tried.at(-1);
  const isDone = ANSWERS.every((id) => tried.includes(id));

  useEffect(() => {
    // The Publish button is gone, so focus goes to what comes next.
    if (published) prompt.current?.focus();
  }, [published]);

  function publish() {
    setPublished(true);
    announce(text.published);
  }

  function answer(id: AnswerId) {
    setTried([...tried.filter((other) => other !== id), id]);
    announce(text.results[id]);
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <TeamScreens
          caption={published ? text.published : text.before}
          effect={() => (published ? "secondary" : "none")}
          top={
            <>
              <span className={styles.strong}>{text.noteLabel}</span>
              <span>{text.note}</span>
            </>
          }
        />
      }
      controls={
        published ? (
          <>
            <dl className={styles.reports}>
              {TEAMS.map((team) => (
                <div key={team}>
                  <dt>{teamText.names[team]}</dt>
                  <dd>{text.reports[team]}</dd>
                </div>
              ))}
            </dl>
            <p ref={prompt} tabIndex={-1}>
              {text.prompt}
            </p>
            <div className={styles.actions}>
              {ANSWERS.map((id) => (
                <Button key={id} onClick={() => answer(id)}>
                  {text.answers[id]}
                </Button>
              ))}
            </div>
            {last && <Banner tone="warning">{text.results[last]}</Banner>}
            {isDone && (
              <>
                <p>{text.bothTried}</p>
                <Button variant="primary" onClick={() => onComplete()}>
                  {text.continue}
                </Button>
              </>
            )}
          </>
        ) : (
          <Button variant="primary" onClick={publish}>
            {text.publish}
          </Button>
        )
      }
    />
  );
}
