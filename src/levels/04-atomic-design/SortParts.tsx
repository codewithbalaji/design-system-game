import { useState } from "react";
import { cx } from "@/design-system/components/cx";
import { SceneLayout } from "@/game/components/SceneLayout";
import { SortIntoGroups } from "@/game/interactions";
import { Simulation } from "./Simulation";
import {
  sortGroups,
  sortItems,
  sortText as text,
  type SortId,
} from "./content";
import { checkSort } from "./logic";
import { MiniButton } from "./pieces";
import pieces from "./pieces.module.css";
import styles from "./SortParts.module.css";

interface SortPartsProps {
  onMistake: () => void;
  onSolved: () => void;
}

const levelName = (value: string) =>
  sortGroups.find((group) => group.value === value)?.label ?? "";

export function SortParts({ onMistake, onSolved }: SortPartsProps) {
  const [tags, setTags] = useState<Partial<Record<string, string>>>({});
  const [tried, setTried] = useState<{ id: string; level: string } | null>(
    null,
  );
  const wrongLevel = (id: string) => tried?.id === id && tried.level;
  const tagOf = (id: string) => {
    const wrong = wrongLevel(id);
    return wrong ? text.wrongTag(wrong) : (tags[id] ?? text.notSorted);
  };

  // The level the player tried stays on the part until the next try.
  function check(id: string, group: string) {
    const feedback = checkSort(id, group);
    setTried(feedback.correct ? null : { id, level: levelName(group) });
    return feedback;
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Simulation
          label={text.sceneLabel}
          description={text.describe(
            sortItems.map((item) => `${item.label}: ${tagOf(item.id)}`),
          )}
        >
          <div className={styles.grid}>
            {sortItems.map((item) => (
              <div key={item.id} className={styles.card}>
                <div className={styles.caption}>
                  <span>{item.label}</span>
                  <span
                    className={cx(
                      styles.tag,
                      tags[item.id] && styles.on,
                      wrongLevel(item.id) && styles.wrong,
                    )}
                  >
                    {tagOf(item.id)}
                  </span>
                </div>
                <Picture id={item.id} />
              </div>
            ))}
          </div>
        </Simulation>
      }
      controls={
        <SortIntoGroups
          legend={text.legend}
          items={sortItems}
          groups={sortGroups}
          check={check}
          onMistake={onMistake}
          onPlaced={(id, group) =>
            setTags((all) => ({ ...all, [id]: levelName(group) }))
          }
          onSolved={onSolved}
        />
      }
    />
  );
}

const Person = ({ name }: { name: string }) => (
  <span className={pieces.avatar}>{name[0]}</span>
);

const CommentBox = () => (
  <div className={styles.comment}>
    <Person name={text.commentAuthor} />
    <span className={styles.textarea}>{text.write}</span>
    <MiniButton look={{ label: text.send, className: pieces.rounded }} />
  </div>
);

function Picture({ id }: { id: SortId }) {
  switch (id) {
    case "avatar":
      return <Person name={text.commentAuthor} />;
    case "commentBox":
      return <CommentBox />;
    case "comments":
      return (
        <div className={styles.section}>
          <span className={pieces.muted}>{text.newest}</span>
          <div className={styles.comment}>
            <Person name={text.commentAuthor} />
            <span>{text.comment}</span>
          </div>
          <div className={styles.comment}>
            <Person name={text.replyAuthor} />
            <span>{text.reply}</span>
          </div>
          <CommentBox />
        </div>
      );
    case "login":
      return (
        <div className={styles.login}>
          <span className={pieces.pageTitle}>{text.loginTitle}</span>
          <span className={pieces.input}>{text.loginText}</span>
          <span className={pieces.input}>{text.loginText}</span>
          <MiniButton
            look={{ label: text.loginButton, className: pieces.gray }}
          />
        </div>
      );
  }
}
