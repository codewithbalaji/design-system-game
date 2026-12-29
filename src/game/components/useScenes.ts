import { useCallback, useEffect, useState } from "react";
import type { LevelEntry, LevelScenes } from "@/game/types";

export type ScenesState =
  | { status: "loading" }
  | { status: "failed" }
  | { status: "ready"; scenes: LevelScenes };

/** Loads the scenes of a level. `retry` loads them again after a failure. */
export function useScenes({ load }: LevelEntry): {
  state: ScenesState;
  retry: () => void;
} {
  const [state, setState] = useState<ScenesState>({ status: "loading" });
  const [tries, setTries] = useState(0);

  useEffect(() => {
    let active = true;
    load().then(
      (scenes) => {
        if (active) setState({ status: "ready", scenes });
      },
      () => {
        if (active) setState({ status: "failed" });
      },
    );
    return () => {
      active = false;
    };
  }, [load, tries]);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setTries((count) => count + 1);
  }, []);

  return { state, retry };
}
