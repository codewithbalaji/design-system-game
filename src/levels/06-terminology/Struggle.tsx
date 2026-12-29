import { useEffect, useRef, useState } from "react";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { chats, struggleText as text, type Chat } from "./content";
import { checkWord } from "./logic";
import styles from "./scene.module.css";
import controls from "./controls.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const progress = useRef<HTMLParagraphElement>(null);
  const chat = chats[index];

  useEffect(() => {
    if (index > 0) progress.current?.focus();
  }, [index]);

  if (!chat) return null;

  function next() {
    if (index + 1 === chats.length) return onComplete();
    setSolved(false);
    setIndex(index + 1);
  }

  return (
    <SceneLayout
      instructions={
        <>
          <p ref={progress} tabIndex={-1} className={controls.progress}>
            {text.progress(index + 1)}
          </p>
          <p>{text.instructions}</p>
        </>
      }
      scene={<ChatScene chat={chat} solved={solved} />}
      controls={
        <ChooseOne
          key={chat.id}
          legend={text.legend}
          options={chat.options}
          check={(word) => {
            const feedback = checkWord(chat, word);
            setSolved(feedback.correct);
            return feedback;
          }}
          // Nothing is scored here.
          onMistake={() => {}}
          onSolved={next}
        />
      }
    />
  );
}

/** Readable text, not a picture: the player needs every line. */
function ChatScene({ chat, solved }: { chat: Chat; solved: boolean }) {
  return (
    <section aria-label={text.sceneLabel}>
      <Plank className={`${styles.canvas} ${styles.chat}`}>
        <ol role="list" className={styles.chatList}>
          {chat.lines.map((line) => (
            <li key={line.text} className={styles.line} data-from={line.from}>
              <span className={styles.who}>{line.from}</span>
              {line.text}
            </li>
          ))}
        </ol>
        {solved && (
          <div className={styles.meanings}>
            <p>{text.meant("Isha", chat.answer, chat.meant.Isha)}</p>
            <p>{text.meant("Dev", chat.answer, chat.meant.Dev)}</p>
          </div>
        )}
      </Plank>
    </section>
  );
}
