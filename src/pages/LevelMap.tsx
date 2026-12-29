import { Check, Lock, Play } from "lucide-react";
import { Link } from "react-router";
import { CHAPTERS } from "@/app/config";
import { summarizeProgress, type ProgressSummary } from "@/app/progress";
import { StarTotal } from "@/app/StarTotal";
import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { Badge, ButtonLink, Stars } from "@/design-system/components";
import { HealthPanel } from "@/game/components/HealthPanel";
import {
  firstBlockingLevel,
  isUnlocked,
  resumeTarget,
} from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import type { LevelContent } from "@/game/types";
import styles from "./pages.module.css";

export function LevelMap() {
  const text = appText.levels;
  usePageMeta(text.title, text.description);
  const { levels, save, health } = useGame();
  const all = summarizeProgress(levels, save);
  const target = resumeTarget(
    levels.map(({ content }) => content.id),
    save,
  );

  if (levels.length === 0) {
    return (
      <>
        <h1 tabIndex={-1}>{text.title}</h1>
        <p className={styles.empty}>{text.empty}</p>
      </>
    );
  }
  return (
    <>
      <div className={styles.mapHeader}>
        <h1 tabIndex={-1}>{text.title}</h1>
        <ProgressLine progress={all} />
      </div>
      {/* The list is long on a phone, so the next step comes first. */}
      <div className={styles.mapNext}>
        {all.isFinished && <p>{text.finished}</p>}
        {target && (
          <ButtonLink variant="primary" to={`/level/${target.levelId}`}>
            {target.isStart
              ? text.start(target.levelId)
              : text.continue(target.levelId)}
          </ButtonLink>
        )}
        {all.isFinished && (
          <ButtonLink variant={target ? "secondary" : "primary"} to="/finish">
            {appText.home.finish}
          </ButtonLink>
        )}
      </div>
      <div className={styles.map}>
        <div className={styles.chapters}>
          {CHAPTERS.map((chapter) => (
            <ChapterSection key={chapter.id} chapter={chapter} />
          ))}
        </div>
        <div className={styles.health}>
          <HealthPanel health={health} />
        </div>
      </div>
    </>
  );
}

function ChapterSection({ chapter }: { chapter: (typeof CHAPTERS)[number] }) {
  const { levels, save } = useGame();
  const chapterLevels = levels.filter(
    ({ content }) => content.chapter === chapter.id,
  );
  if (chapterLevels.length === 0) return null;
  const headingId = `chapter-${chapter.id}`;
  return (
    <section aria-labelledby={headingId} className={styles.chapter}>
      <h2 id={headingId}>
        {appText.levels.chapter(chapter.id)}: {chapter.title}
      </h2>
      <p className={styles.muted}>{chapter.theme}</p>
      <ProgressLine progress={summarizeProgress(chapterLevels, save)} />
      <ul className={styles.levelList}>
        {chapterLevels.map(({ content }) => (
          <LevelRow key={content.id} content={content} />
        ))}
      </ul>
    </section>
  );
}

function ProgressLine({ progress }: { progress: ProgressSummary }) {
  return (
    <p className={styles.progressLine}>
      <span>
        {appText.levels.chapterProgress(progress.done, progress.total)}
      </span>
      <StarTotal earned={progress.stars} total={progress.maxStars} />
    </p>
  );
}

function LevelRow({ content }: { content: LevelContent }) {
  const text = appText.levels;
  const { save, levels } = useGame();
  const ids = levels.map((level) => level.content.id);
  const record = save.levels[content.id];
  const title = text.level(content.id, content.title);

  if (!isUnlocked(ids, save, content.id)) {
    const blocking = firstBlockingLevel(ids, save, content.id);
    return (
      <li className={styles.levelRow} data-locked>
        <span className={styles.levelTitle}>{title}</span>
        <Badge icon={Lock}>{text.locked}</Badge>
        {blocking !== null && (
          <span className={styles.muted}>{text.finishFirst(blocking)}</span>
        )}
      </li>
    );
  }
  return (
    <li className={styles.levelRow}>
      <Link className={styles.levelTitle} to={`/level/${content.id}`}>
        {title}
      </Link>
      {record?.stars ? (
        <>
          <Badge tone="success" icon={Check}>
            {text.done}
          </Badge>
          <Stars value={record.stars} size="sm" />
        </>
      ) : (
        <>
          <Badge icon={Play}>{text.open}</Badge>
          <span className={styles.muted}>{text.minutes(content.minutes)}</span>
        </>
      )}
    </li>
  );
}
