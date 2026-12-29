import {
  Bell,
  Calendar,
  Heart,
  Pencil,
  Star,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import {
  ICON_BUTTONS,
  icons as text,
  reader,
  type ButtonId,
  type IconAnswer,
  type IconQuestionId,
} from "./content";
import styles from "./IconScenes.module.css";

interface GlyphProps {
  icon: LucideIcon;
  size?: number;
  strokeWidth?: number;
  filled?: boolean;
}

function Glyph({
  icon: Icon,
  size = 20,
  strokeWidth = 2,
  filled = false,
}: GlyphProps) {
  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      fill={filled ? "currentColor" : "none"}
      aria-hidden="true"
    />
  );
}

/** Looks like a button of Plank, but is only a picture. */
const FakeButton = ({
  className,
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) => <span className={cx(styles.button, className)}>{children}</span>;

export function IconScene({
  question,
  answer,
}: {
  question: IconQuestionId;
  answer: IconAnswer | null;
}) {
  const Scene = { star: StarRow, trash: FilterRow, styles: IconTable }[
    question
  ];
  return (
    <Plank
      role="figure"
      aria-label={text.scene}
      data-simulation=""
      className={styles.window}
    >
      <Scene answer={answer} />
    </Plank>
  );
}

interface AnswerProps {
  answer: IconAnswer | null;
}

function StarRow({ answer }: AnswerProps) {
  return (
    <div className={styles.row}>
      <p className={styles.title}>{text.project}</p>
      <div className={styles.group}>
        <figure className={styles.captioned}>
          {answer === "label-save" ? (
            <FakeButton className={styles.primary}>{text.save}</FakeButton>
          ) : (
            <FakeButton>
              <Glyph icon={Star} size={answer === "star-bigger" ? 32 : 20} />
            </FakeButton>
          )}
          <figcaption
            className={answer === "star-tooltip" ? styles.tip : undefined}
          >
            {answer === "star-tooltip" ? text.save : text.saves}
          </figcaption>
        </figure>
        <figure className={styles.captioned}>
          <FakeButton>
            <Glyph icon={Star} />
          </FakeButton>
          <figcaption>{text.favorite}</figcaption>
        </figure>
      </div>
    </div>
  );
}

function FilterRow({ answer }: AnswerProps) {
  return (
    <>
      <div className={styles.row}>
        <p>{text.filter}</p>
        <FakeButton
          className={answer === "trash-gray" ? styles.muted : undefined}
        >
          <Glyph icon={answer === "close" ? X : Trash2} />
          {answer === "close" && text.clear}
        </FakeButton>
      </div>
      {answer === "trash-confirm" && (
        <div className={cx(styles.row, styles.confirm)}>
          <p>{text.confirm}</p>
          <FakeButton className={styles.primary}>
            {text.confirmAction}
          </FakeButton>
        </div>
      )}
    </>
  );
}

const TABLE_ICONS = [Bell, Calendar, Heart, Pencil];
const TABLE_ROWS = [
  { id: "small", size: 16, odd: [13, 18, 15, 22], look: { strokeWidth: 1 } },
  { id: "medium", size: 20, odd: [22, 17, 26, 19], look: { strokeWidth: 3 } },
  { id: "large", size: 24, odd: [30, 23, 19, 27], look: { filled: true } },
] as const;

function IconTable({ answer }: AnswerProps) {
  const oneStyle = answer === "one-style" || answer === "any-size";
  return (
    <ul className={styles.table}>
      {TABLE_ROWS.map(({ id, size, odd, look }) => (
        <li key={id} className={styles.row}>
          <span>{text.rows[id]}</span>
          <span className={styles.icons}>
            {TABLE_ICONS.map((icon, index) => (
              <Glyph
                key={index}
                icon={icon}
                size={
                  answer === "one-style"
                    ? size
                    : answer === "same-size"
                      ? 20
                      : odd[index]
                }
                {...(oneStyle ? {} : look)}
              />
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

export const BUTTON_ICONS: Record<ButtonId, LucideIcon> = {
  edit: Pencil,
  delete: Trash2,
  favorite: Star,
};

/** Visible text only. It must never speak or be a live region (SPEC section 11). */
export function ReaderScene({
  names,
}: {
  names: Partial<Record<string, string>>;
}) {
  return (
    <Plank
      role="figure"
      aria-label={reader.scene}
      data-simulation=""
      className={styles.window}
    >
      <div className={styles.row}>
        <p className={styles.title}>{reader.project}</p>
        <div className={styles.group}>
          {ICON_BUTTONS.map(({ id }) => (
            <FakeButton key={id}>
              <Glyph icon={BUTTON_ICONS[id]} />
            </FakeButton>
          ))}
        </div>
      </div>
      <div className={styles.reader}>
        <p className={styles.readerTitle}>{reader.title}</p>
        <ol className={styles.lines}>
          {ICON_BUTTONS.map(({ id }) => {
            const name = names[id];
            return (
              <li key={id}>{name ? reader.named(name) : reader.button}</li>
            );
          })}
        </ol>
        <p className={styles.note}>{reader.note}</p>
      </div>
    </Plank>
  );
}
