import {
  Angry,
  Annoyed,
  BookOpen,
  Frown,
  Inbox,
  Smile,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useId } from "react";
import { Avatar, Icon } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import {
  moodText,
  samText,
  screenText,
  type MessageKind,
  type Mood,
  type Reaction,
} from "./content";
import styles from "./level.module.css";

const moodIcons: Record<Mood, LucideIcon> = {
  reading: BookOpen,
  confused: Annoyed,
  worried: Frown,
  annoyed: Angry,
  relieved: Smile,
};

interface MessageSceneProps {
  kind: MessageKind;
  message: string;
  /** Leave out when the player is Sam. */
  sam?: Reaction;
}

/** A Plank screen with one message, and Sam's reaction to it. */
export function MessageScene({ kind, message, sam }: MessageSceneProps) {
  return (
    <div className={styles.stack}>
      <figure aria-label={screenText.label}>
        <Plank className={styles.window} data-simulation="">
          <Screen kind={kind} message={message} />
        </Plank>
      </figure>
      {sam && <SamCard {...sam} />}
    </div>
  );
}

function Screen({ kind, message }: { kind: MessageKind; message: string }) {
  if (kind === "empty")
    return (
      <>
        <h4>{screenText.empty.title}</h4>
        <div className={styles.empty}>
          <Inbox size={24} aria-hidden="true" />
          <p className={styles.message}>{message}</p>
        </div>
      </>
    );
  const text = screenText[kind];
  return (
    <>
      <h4>{text.title}</h4>
      <div className={styles.field}>
        <span className={styles.caption}>{text.field}</span>
        <span className={styles.input} data-error={kind === "email"}>
          {text.value}
        </span>
        <p className={styles.error}>
          <TriangleAlert size={16} aria-hidden="true" />
          <span className={styles.message}>{message}</span>
        </p>
      </div>
      <span className={styles.button}>{text.action}</span>
    </>
  );
}

function SamCard({ mood, thought }: Reaction) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      className={styles.sam}
      data-mood={mood}
    >
      <Avatar name={samText.name} />
      <div>
        <p className={styles.mood}>
          <span id={id} className={styles.moodLabel}>
            {samText.mood}:
          </span>
          <Icon icon={moodIcons[mood]} size={24} />
          <strong>{moodText[mood]}</strong>
        </p>
        <p>&ldquo;{thought}&rdquo;</p>
      </div>
    </div>
  );
}
