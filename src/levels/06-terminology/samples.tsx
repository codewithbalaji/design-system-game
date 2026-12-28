/** Small pictures of the examples in this level. */
import { ArrowRight, CalendarDays, FileImage, FolderOpen } from "lucide-react";
import {
  pairText,
  tagItems,
  tagText,
  type PairId,
  type TermId,
} from "./content";
import styles from "./scene.module.css";

const { sample } = tagText;

const Primary = ({ children }: { children: string }) => (
  <span className={styles.primary}>{children}</span>
);

export const DeleteButton = () => (
  <span className={styles.danger}>{sample.remove}</span>
);

export const DeleteFlow = () => (
  <span className={styles.flow}>
    <DeleteButton />
    <ArrowRight size={16} />
    <span className={styles.modal}>{sample.confirm}</span>
    <ArrowRight size={16} />
    <span className={styles.toast}>{sample.toast}</span>
  </span>
);

export function TagSample({ id }: { id: TermId }) {
  switch (id) {
    case "token":
      return (
        <span className={styles.flow}>
          <span className={styles.block} />
          <span className={styles.gap}>{sample.space}</span>
          <span className={styles.block} />
        </span>
      );
    case "component":
      return <Primary>{sample.button}</Primary>;
    case "pattern":
      return <DeleteFlow />;
    case "kit":
      return (
        <span className={styles.file}>
          <span className={styles.flow}>
            <FileImage size={16} />
            {sample.file}
          </span>
          <span className={styles.flow}>
            <span className={styles.shapeSolid} />
            <span className={styles.shape} />
            <span className={styles.shapeRound} />
          </span>
        </span>
      );
    case "pilot":
      return (
        <span className={styles.pages}>
          {sample.pages.map((page, index) => (
            <span key={page} className={index ? styles.page : styles.pageOn}>
              {page}
              <small>{index ? sample.off : sample.on}</small>
            </span>
          ))}
        </span>
      );
    default:
      return (
        <span className={styles.quote}>
          {tagItems.find((item) => item.id === id)?.label}
        </span>
      );
  }
}

export function PairSample({ id }: { id: PairId }) {
  const { sample } = pairText;
  switch (id) {
    case "emptyList":
      return (
        <span className={styles.emptyList}>
          <FolderOpen size={32} />
          <strong>{sample.emptyTitle}</strong>
          <Primary>{sample.emptyAction}</Primary>
        </span>
      );
    case "requests":
      return (
        <span className={styles.note}>
          <CalendarDays size={24} />
          <span>
            <strong>{sample.day}</strong>
            <br />
            {sample.dayNote}
          </span>
        </span>
      );
    case "package":
      return (
        <code className={styles.terminal}>
          <span>$ {sample.install}</span>
          <span>{sample.installed}</span>
        </code>
      );
  }
}
