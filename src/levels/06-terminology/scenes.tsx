import { Card } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { Fix } from "./Fix";
import { Simulation } from "./Simulation";
import { Struggle } from "./Struggle";
import { conceptText, resultText, terms } from "./content";
import { DeleteButton, DeleteFlow } from "./samples";
import controls from "./controls.module.css";
import styles from "./scene.module.css";

const ConceptVisual = () => (
  <dl aria-label={conceptText.label} className={controls.terms}>
    {conceptText.order.map((id) => (
      <Card key={id}>
        <dt className={controls.term}>
          {id === "guideline" ? conceptText.guidelines : terms[id].name}
        </dt>
        <dd>{terms[id].card}</dd>
      </Card>
    ))}
  </dl>
);

function Outcome({ state }: { state: "before" | "after" }) {
  const { description, said } = resultText[state];
  return (
    <Simulation label={resultText.label} description={description}>
      <div className={styles.result}>
        <ul className={styles.chatList}>
          {said.map((line) => (
            <li key={line.who} className={styles.line}>
              <span className={styles.who}>{line.who}</span>
              {line.said}
            </li>
          ))}
        </ul>
        <div className={styles.built}>
          <span className={styles.who}>{resultText.built}</span>
          {state === "before" ? <DeleteButton /> : <DeleteFlow />}
        </div>
      </div>
    </Simulation>
  );
}

const Before = () => <Outcome state="before" />;
const After = () => <Outcome state="after" />;

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
