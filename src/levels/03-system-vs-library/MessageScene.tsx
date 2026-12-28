import { CircleCheck, Info } from "lucide-react";
import { Avatar } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import {
  messageParts,
  sceneText as text,
  type MessagePart,
  type Situation,
} from "./content";
import styles from "./MessageScene.module.css";

interface MessageProps {
  part: MessagePart;
  message: string;
  actions: string[];
  destructive?: boolean | undefined;
  /** The toast has already disappeared. */
  gone?: boolean;
}

/** One message as a toast, a banner or a modal. */
export function Message({
  part,
  message,
  actions,
  destructive,
  gone,
}: MessageProps) {
  if (part === "toast")
    return gone ? (
      <p className={cx(styles.toast, styles.gone)}>{text.gone}</p>
    ) : (
      <p className={styles.toast}>
        <CircleCheck size={16} aria-hidden="true" />
        {message}
      </p>
    );

  const buttons = actions.map((action, index) => (
    <span
      key={action}
      className={cx(
        styles.action,
        index === actions.length - 1 &&
          (destructive ? styles.dangerAction : styles.mainAction),
      )}
    >
      {action}
    </span>
  ));

  if (part === "banner")
    return (
      <div className={styles.banner}>
        <p className={styles.bannerText}>
          <Info size={16} aria-hidden="true" />
          {message}
        </p>
        <div className={styles.actions}>{buttons}</div>
      </div>
    );

  return (
    <div className={styles.modal}>
      <p>{message}</p>
      <div className={styles.actions}>{buttons}</div>
    </div>
  );
}

interface MessageSceneProps {
  situation: Situation;
  part: MessagePart | null;
  /** Shows how Sam reacts, after the choice is final. */
  reacted: boolean;
}

/** A Plank page with the chosen message on it, and Sam who has to live with it. */
export function MessageScene({ situation, part, reacted }: MessageSceneProps) {
  const { page, message, actions } = situation;
  const partName = messageParts.find(({ value }) => value === part)?.label;
  const chosen = part && (
    <Message
      part={part}
      message={message}
      actions={actions}
      destructive={situation.destructive}
      gone={reacted}
    />
  );

  return (
    <div className={styles.root}>
      <figure aria-label={text.scene(page)} className={styles.figure}>
        <Plank
          className={styles.window}
          data-simulation=""
          aria-hidden="true"
          inert
        >
          <div className={styles.bar}>{page}</div>
          <div className={styles.page}>
            {part === "banner" && chosen}
            <div className={styles.content}>
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          {part === "modal" && <div className={styles.backdrop}>{chosen}</div>}
          {part === "toast" && chosen}
        </Plank>
        <figcaption className={styles.description}>
          {partName ? text.shown(partName.toLowerCase(), message) : text.empty}
        </figcaption>
      </figure>
      <div className={styles.sam}>
        <Avatar name={text.sam} />
        <div>
          <p className={styles.samName}>
            {text.sam}
            {part && reacted && (
              <span className={styles.when}>{text.after[part]}</span>
            )}
          </p>
          <p className={reacted ? undefined : styles.waiting}>
            {part && reacted ? `“${situation.reactions[part]}”` : text.waiting}
          </p>
        </div>
      </div>
    </div>
  );
}
