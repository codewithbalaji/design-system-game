import { Stage } from "@/game/components/Stage";
import type { LevelScenes } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { brokenPaints, cssVar, fixedPaints } from "./colors";
import { ProjectCard } from "./ColorScene";
import styles from "./ColorScene.module.css";
import { conceptText as text, preview } from "./content";
import { Fix } from "./Fix";
import { Struggle } from "./Struggle";

function ConceptVisual() {
  return (
    <Stage>
      <div className={styles.concept} role="group" aria-label={preview.concept}>
        {(["light", "dark"] as const).map((theme) => (
          <Plank key={theme} theme={theme} className={styles.window}>
            <p className={styles.mode}>{text[theme].theme}</p>
            <dl className={styles.chain}>
              <div>
                <dt>{text.raw}</dt>
                <dd>
                  <span
                    className={styles.swatch}
                    style={{ background: cssVar(text[theme].raw) }}
                  />
                  {text[theme].raw}
                </dd>
              </div>
              <div>
                <dt>{text.semantic}</dt>
                <dd>{text.token}</dd>
              </div>
              <div>
                <dt>{text.component}</dt>
                <dd>
                  <span
                    className={styles.title}
                    style={{ color: cssVar(text.token) }}
                  >
                    {preview.title}
                  </span>
                </dd>
              </div>
            </dl>
          </Plank>
        ))}
      </div>
    </Stage>
  );
}

const Before = () => (
  <ProjectCard paints={brokenPaints} theme="dark" label={preview.before} />
);
const After = () => (
  <ProjectCard paints={fixedPaints} theme="dark" label={preview.after} />
);

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
