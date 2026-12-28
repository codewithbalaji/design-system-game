import { LoaderCircle, TriangleAlert } from "lucide-react";
import type { LevelScenes } from "@/game/types";
import { checkoutText, statesText, visualText } from "./content";
import { Fix } from "./Fix";
import { PayMoments } from "./PayMoments";
import { Simulation } from "./Simulation";
import { Struggle } from "./Struggle";
import styles from "./level.module.css";

const STATES = Object.keys(
  visualText.states,
) as (keyof typeof visualText.states)[];

function ConceptVisual() {
  return (
    <Simulation
      label={visualText.label}
      caption={visualText.description}
      hideCaption
    >
      <div className={styles.states}>
        {STATES.map((state) => (
          <div key={state} className={styles.state}>
            <span className={styles.muted}>{visualText.states[state]}</span>
            <span className={styles.stateButton} data-state={state}>
              {state === "loading" && <LoaderCircle size={16} />}
              {state === "loading" ? checkoutText.paying : checkoutText.pay}
            </span>
            {state === "error" && (
              <span className={styles.error}>
                <TriangleAlert size={16} />
                {visualText.error}
              </span>
            )}
          </div>
        ))}
      </div>
    </Simulation>
  );
}

const Before = () => <PayMoments label={statesText.before} parts={[]} />;
const After = () => (
  <PayMoments
    label={statesText.after}
    parts={statesText.missing.map(({ id }) => id)}
  />
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
