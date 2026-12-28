import { Link } from "react-router";
import { StarTotal } from "@/app/StarTotal";
import { CHAPTERS, REAL_SYSTEMS } from "@/app/config";
import { summarizeProgress } from "@/app/progress";
import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { ButtonLink, Stars } from "@/design-system/components";
import { BeforeAfter } from "@/game/components/BeforeAfter";
import { resumeTarget } from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import { PlankPreview } from "@/plank/PlankPreview";
import styles from "./pages.module.css";

export function Finish() {
  const { levels, save } = useGame();
  const { isFinished } = summarizeProgress(levels, save);
  return isFinished ? <Finished /> : <Unfinished />;
}

function Finished() {
  const text = appText.finish;
  usePageMeta(text.title, text.description);
  const { levels, save, completed } = useGame();
  const progress = summarizeProgress(levels, save);
  const starsOf = (id: number) => save.levels[id]?.stars ?? 0;
  const toReplay = levels.filter(({ content }) => starsOf(content.id) < 3);

  return (
    <div className={styles.finish}>
      <div className={styles.pitch}>
        <h1 tabIndex={-1} className={styles.gameTitle}>
          {text.title}
        </h1>
        <p className={styles.prose}>{text.lead}</p>
      </div>

      <section aria-labelledby="comparison" className={styles.block}>
        <h2 id="comparison">{text.comparison}</h2>
        <BeforeAfter
          before={<PlankPreview completedLevels={[]} />}
          after={<PlankPreview completedLevels={completed} />}
        />
      </section>

      <div className={styles.finishColumns}>
        <div className={styles.finish}>
          <section aria-labelledby="stars" className={styles.block}>
            <h2 id="stars">{text.stars.title}</h2>
            <StarTotal
              earned={progress.stars}
              total={progress.maxStars}
              size="lg"
            />
            <p className={styles.muted}>{text.stars.note}</p>
          </section>
          <section aria-labelledby="replay" className={styles.block}>
            <h2 id="replay">{text.replay.title}</h2>
            <p>{toReplay.length > 0 ? text.replay.body : text.replay.none}</p>
            {toReplay.length > 0 && (
              <ul className={styles.levelList}>
                {toReplay.map(({ content: { id, title } }) => (
                  <li key={id} className={styles.levelRow}>
                    <Link className={styles.levelTitle} to={`/level/${id}`}>
                      {appText.levels.level(id, title)}
                    </Link>
                    <Stars value={starsOf(id)} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section aria-labelledby="next" className={styles.block}>
          <h2 id="next">{text.next.title}</h2>
          <p>{text.next.handbook}</p>
          <div className={styles.actions}>
            <ButtonLink variant="primary" to="/handbook">
              {text.next.handbookLink}
            </ButtonLink>
          </div>
          <p>{text.next.systems}</p>
          <ul className={styles.linkList}>
            {REAL_SYSTEMS.map(({ name, url }) => (
              <li key={url}>
                <a className={styles.listLink} href={url} rel="noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/** Says how far the player is, without showing the fixed Plank. */
function Unfinished() {
  const text = appText.finish.unfinished;
  usePageMeta(text.title, text.description);
  const { levels, save } = useGame();
  const { done, total } = summarizeProgress(levels, save);
  const target = resumeTarget(
    levels.map(({ content }) => content.id),
    save,
  );
  const chaptersLeft = CHAPTERS.map((chapter) => ({
    ...chapter,
    progress: summarizeProgress(
      levels.filter(({ content }) => content.chapter === chapter.id),
      save,
    ),
  })).filter(({ progress }) => progress.done < progress.total);

  return (
    <div className={styles.message}>
      <h1 tabIndex={-1}>{text.title}</h1>
      <p className={styles.prose}>{text.left(total - done)}</p>
      <h2 className={styles.smallHeading}>{text.chapters}</h2>
      <ul className={styles.chaptersLeft}>
        {chaptersLeft.map(({ id, title, progress }) => (
          <li key={id}>
            <span>
              {appText.levels.chapter(id)}: {title}
            </span>
            <span className={styles.muted}>
              {appText.levels.chapterProgress(progress.done, progress.total)}
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        {target && (
          <ButtonLink variant="primary" to={`/level/${target.levelId}`}>
            {target.isStart
              ? appText.levels.start(target.levelId)
              : appText.levels.continue(target.levelId)}
          </ButtonLink>
        )}
        <ButtonLink to="/levels">{appText.home.allLevels}</ButtonLink>
      </div>
    </div>
  );
}
