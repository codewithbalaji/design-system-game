import { Check, Lock, Play } from "lucide-react";
import { Link } from "react-router";
import { CHAPTERS } from "@/app/config";
import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { Badge, Stars } from "@/design-system/components";
import { firstBlockingLevel, isUnlocked } from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import type { LevelContent } from "@/game/types";
import styles from "./pages.module.css";

export function LevelMap() {
  const text = appText.levels;
  usePageMeta(text.title, text.description);
  const { levels } = useGame();

  return (
    <>
      <h1 tabIndex={-1}>{text.title}</h1>
      {levels.length === 0 && <p className={styles.empty}>{text.empty}</p>}
      {CHAPTERS.map((chapter) => {
        const chapterLevels = levels.filter(
          ({ content }) => content.chapter === chapter.id,
        );
        if (chapterLevels.length === 0) return null;
        return (
          <section
            key={chapter.id}
            aria-labelledby={`chapter-${chapter.id}`}
            className={styles.chapter}
          >
            <h2 id={`chapter-${chapter.id}`}>
              {text.chapter(chapter.id)}: {chapter.title}
            </h2>
            <p className={styles.muted}>{chapter.theme}</p>
            <ul className={styles.levelList}>
              {chapterLevels.map(({ content }) => (
                <LevelRow key={content.id} content={content} />
              ))}
            </ul>
          </section>
        );
      })}
    </>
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
      {record ? (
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
