import type { ReactNode } from "react";
import { Banner, Button, Spinner } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { shellText } from "./shellText";
import type { ScenesState } from "./useScenes";
import styles from "./SceneGate.module.css";

export interface SceneGateProps {
  state: ScenesState;
  onRetry: () => void;
  children: (scenes: LevelScenes) => ReactNode;
}

/**
 * When to use: around everything that needs the lazily loaded part of a level.
 * It shows the wait and the failure, so phases only handle the ready state.
 */
export function SceneGate({ state, onRetry, children }: SceneGateProps) {
  const text = shellText.scenes;
  if (state.status === "ready") return children(state.scenes);
  return (
    <div role="status" className={styles.root}>
      {state.status === "loading" ? (
        <p className={styles.loading}>
          <Spinner />
          {text.loading}
        </p>
      ) : (
        <Banner tone="danger" title={text.failedTitle}>
          <p>{text.failed}</p>
          <Button className={styles.retry} onClick={onRetry}>
            {text.retry}
          </Button>
        </Banner>
      )}
    </div>
  );
}
