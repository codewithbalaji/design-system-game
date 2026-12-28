import { useParams } from "react-router";
import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { ButtonLink } from "@/design-system/components";
import { LevelShell } from "@/game/components/LevelShell";
import { firstBlockingLevel, isUnlocked } from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import { NotFound } from "./NotFound";
import styles from "./pages.module.css";

export function LevelPlayer() {
  const { id = "" } = useParams();
  const { levels, save } = useGame();
  const entry = levels.find(({ content }) => String(content.id) === id);
  const ids = levels.map(({ content }) => content.id);

  if (!entry) return <NotFound />;
  if (!isUnlocked(ids, save, entry.content.id)) {
    return (
      <LockedLevel
        id={entry.content.id}
        blocking={firstBlockingLevel(ids, save, entry.content.id)}
      />
    );
  }
  return <OpenLevel key={entry.content.id} entry={entry} />;
}

function OpenLevel({ entry }: Parameters<typeof LevelShell>[0]) {
  const { id, title, concept } = entry.content;
  usePageMeta(appText.levels.level(id, title), `${title} ${concept.name}`);
  return <LevelShell entry={entry} />;
}

function LockedLevel({
  id,
  blocking,
}: {
  id: number;
  blocking: number | null;
}) {
  const { levels } = useGame();
  const title = appText.locked.title(id);
  usePageMeta(title);
  const target = levels.find(({ content }) => content.id === blocking)?.content;
  return (
    <div className={styles.message}>
      <h1 tabIndex={-1}>{title}</h1>
      <p>{appText.locked.body}</p>
      {target && (
        <ButtonLink variant="primary" to={`/level/${target.id}`}>
          {appText.levels.level(target.id, target.title)}
        </ButtonLink>
      )}
    </div>
  );
}
