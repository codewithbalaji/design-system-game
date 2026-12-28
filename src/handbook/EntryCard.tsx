import { Check, Lock, ThumbsDown, ThumbsUp } from "lucide-react";
import { Link } from "react-router";
import {
  Badge,
  Card,
  Icon,
  TextLink,
  VisuallyHidden,
} from "@/design-system/components";
import { isUnlocked } from "@/game/engine/unlocking";
import { useGame } from "@/game/state/useGame";
import { demos } from "./demos";
import { getEntry } from "./entries";
import styles from "./EntryCard.module.css";
import { handbookText as text } from "./text";
import type { HandbookEntry } from "./types";

/** The heading takes focus when a link points at the entry. */
export const headingId = (id: string) => `${id}-heading`;

/**
 * When to use: one Handbook topic. The definition is always visible, and the
 * reason and example open on demand, so the page stays easy to scan.
 */
export function EntryCard({ entry }: { entry: HandbookEntry }) {
  const { completed } = useGame();
  const played = entry.levels.some((level) => completed.includes(level));
  const Demo = demos[entry.id];

  return (
    <Card
      as="article"
      id={entry.id}
      aria-labelledby={headingId(entry.id)}
      className={styles.entry}
    >
      <div className={styles.header}>
        <h3 id={headingId(entry.id)} tabIndex={-1}>
          {entry.term}
        </h3>
        {played && (
          <Badge tone="success" icon={Check}>
            {text.played}
          </Badge>
        )}
      </div>
      <p>{entry.definition}</p>

      {Demo && (
        <div
          role="group"
          aria-label={text.tryIt(entry.term)}
          className={styles.demo}
        >
          <Demo />
        </div>
      )}
      {entry.useWhen && entry.avoidWhen && (
        <dl className={styles.advice}>
          <div>
            <dt>
              <Icon icon={ThumbsUp} size={16} /> {text.useWhen}
            </dt>
            <dd>{entry.useWhen}</dd>
          </div>
          <div>
            <dt>
              <Icon icon={ThumbsDown} size={16} /> {text.avoidWhen}
            </dt>
            <dd>{entry.avoidWhen}</dd>
          </div>
        </dl>
      )}
      {entry.links && (
        <ul className={styles.links}>
          {entry.links.map(({ label, url }) => (
            <li key={url}>
              <TextLink href={url}>{label}</TextLink>
            </li>
          ))}
        </ul>
      )}

      <details className={styles.details}>
        <summary>
          {text.more}
          <VisuallyHidden>: {entry.term}</VisuallyHidden>
        </summary>
        <div className={styles.more}>
          <h4>{text.why}</h4>
          <p>{entry.why}</p>
          <h4>{text.example}</h4>
          <p>{entry.example}</p>
          {entry.points && (
            <>
              <h4>{text.points}</h4>
              <ul className={styles.points}>
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </>
          )}
          <h4>{text.related}</h4>
          <ul className={styles.links}>
            {entry.related.map((id) => (
              <li key={id}>
                <Link to={{ hash: `#${id}` }}>{getEntry(id).term}</Link>
              </li>
            ))}
          </ul>
        </div>
      </details>
      {entry.levels.length > 0 && <LevelLinks ids={entry.levels} />}
    </Card>
  );
}

function LevelLinks({ ids }: { ids: number[] }) {
  const { levels, save } = useGame();
  const levelIds = levels.map(({ content }) => content.id);
  return (
    <div className={styles.levels}>
      <span>{text.playIn}</span>
      <ul className={styles.links}>
        {ids.map((id) => {
          const level = levels.find(({ content }) => content.id === id);
          const name = text.level(id, level?.content.title);
          return (
            <li key={id}>
              {isUnlocked(levelIds, save, id) ? (
                <Link to={`/level/${id}`}>{name}</Link>
              ) : (
                <span className={styles.locked}>
                  <Icon icon={Lock} size={16} />
                  {name} {text.locked}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
