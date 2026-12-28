import type { LevelScenes } from "@/game/types";
import { releaseText, struggleText, visualText } from "./content";
import { Fix } from "./Fix";
import { Struggle } from "./Struggle";
import { TeamScreens } from "./TeamScreens";
import styles from "./level.module.css";

function ConceptVisual() {
  return (
    <div className={styles.visual}>
      <p className={styles.version}>{visualText.version}</p>
      <dl className={styles.parts}>
        {visualText.parts.map(({ number, name, meaning }) => (
          <div key={name} className={styles.part}>
            <dt>
              <span className={styles.digit}>{number}</span>
              {name}
            </dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
      <ul className={styles.tools}>
        {visualText.tools.map(({ name, job }) => (
          <li key={name}>
            <strong>{job}</strong>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Before = () => (
  <TeamScreens
    caption={struggleText.published}
    effect={() => "secondary"}
    top={
      <>
        <span className={styles.strong}>{struggleText.noteLabel}</span>
        <span>{struggleText.note}</span>
      </>
    }
  />
);

const After = () => (
  <TeamScreens
    caption={releaseText.feedback.default.major}
    effect={() => "none"}
    top={
      <>
        <span className={styles.strong}>{releaseText.after.version}</span>
        <span>{releaseText.after.note}</span>
      </>
    }
  />
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
