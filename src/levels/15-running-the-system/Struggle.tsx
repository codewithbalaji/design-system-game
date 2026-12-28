import { useEffect, useRef, useState } from "react";
import { Button } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { struggleText as text } from "./content";
import { TeamBoard } from "./TeamBoard";
import styles from "./level.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const [announced, setAnnounced] = useState(false);
  const later = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (announced) later.current?.focus();
  }, [announced]);

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={<TeamBoard adoption={announced ? 12 : 10} />}
      controls={
        announced ? (
          <>
            <h3 ref={later} tabIndex={-1}>
              {text.later}
            </h3>
            <p className={styles.big}>{text.result}</p>
            <p>{text.quote}</p>
            <Button variant="primary" onClick={() => onComplete()}>
              {text.continue}
            </Button>
          </>
        ) : (
          <>
            <p className={styles.mail}>{text.mail}</p>
            <Button variant="primary" onClick={() => setAnnounced(true)}>
              {text.announce}
            </Button>
          </>
        )
      }
    />
  );
}
