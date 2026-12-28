import { ButtonLink } from "@/design-system/components";
import { GAME_PITCH, GAME_TITLE } from "@/app/config";
import { summarizeProgress } from "@/app/progress";
import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { resumeTarget } from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import { PlankPreview } from "@/plank/PlankPreview";
import styles from "./pages.module.css";

export function Home() {
  usePageMeta(null);
  const { save, levels, completed } = useGame();
  const target = resumeTarget(
    levels.map(({ content }) => content.id),
    save,
  );

  const { isFinished } = summarizeProgress(levels, save);

  return (
    <div className={styles.home}>
      <div className={styles.pitch}>
        <h1 tabIndex={-1} className={styles.gameTitle}>
          {GAME_TITLE}
        </h1>
        <p className={styles.lead}>{GAME_PITCH}</p>
        {levels.length > 0 && (
          <div className={styles.actions}>
            {target && (
              <ButtonLink variant="primary" to={`/level/${target.levelId}`}>
                {target.isStart
                  ? appText.levels.start(target.levelId)
                  : appText.levels.continue(target.levelId)}
              </ButtonLink>
            )}
            {isFinished && (
              <ButtonLink
                variant={target ? "secondary" : "primary"}
                to="/finish"
              >
                {appText.home.finish}
              </ButtonLink>
            )}
            <ButtonLink to="/levels">{appText.home.allLevels}</ButtonLink>
          </div>
        )}
      </div>
      <section aria-labelledby="plank-heading" className={styles.preview}>
        <h2 id="plank-heading">{appText.home.plank}</h2>
        <PlankPreview completedLevels={completed} />
      </section>
    </div>
  );
}
