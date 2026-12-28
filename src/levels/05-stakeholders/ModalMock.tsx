import { Image, Siren, Wrench } from "lucide-react";
import { VisuallyHidden } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import { modalText as text, type RoleId } from "./content";
import { describeModal } from "./logic";
import messy from "./ModalMock.messy.module.css";
import styles from "./ModalMock.module.css";

interface ModalMockProps {
  /** Roles nobody covers. Each one adds its own visible defect. */
  missing: readonly RoleId[];
}

/**
 * A picture of the delete confirmation. The keyboard focus in it is drawn, so
 * real focus is never trapped or lost.
 */
export function ModalMock({ missing }: ModalMockProps) {
  const lacks = (role: RoleId) => missing.includes(role);
  const isPicture = lacks("frontend");
  const words = lacks("writer") ? "vague" : "clear";
  const focusFlag = <span className={styles.focusFlag}>{text.focus}</span>;

  const keep = (
    <span
      key="keep"
      className={cx(
        styles.button,
        styles.keep,
        !lacks("accessibility") && !isPicture && styles.focused,
        lacks("designer") && messy.keep,
      )}
    >
      {text.keep[words]}
    </span>
  );
  const remove = (
    <span
      key="remove"
      className={cx(
        styles.button,
        styles.remove,
        lacks("designer") && messy.remove,
        lacks("brand") && messy.offBrand,
      )}
    >
      {text.remove[words]}
    </span>
  );

  return (
    <figure aria-label={text.label} className={styles.figure}>
      <Plank
        className={styles.window}
        data-simulation=""
        aria-hidden="true"
        inert
      >
        <div className={styles.page}>
          <strong>{text.app}</strong>
          <div className={styles.row}>
            <span>{text.project}</span>
            <span className={styles.link}>
              <span
                className={cx(
                  styles.button,
                  styles.keep,
                  lacks("accessibility") && styles.focused,
                )}
              >
                {text.open}
              </span>
              {lacks("accessibility") && focusFlag}
            </span>
          </div>
        </div>
        <div className={styles.overlay}>
          <div
            className={cx(
              styles.modal,
              isPicture && messy.picture,
              lacks("designer") && messy.uneven,
              lacks("brand") && messy.offBrandEdge,
              lacks("leadership") && messy.unfinished,
            )}
          >
            {isPicture && (
              <span className={styles.file}>
                <Image size={16} />
                {text.file}
              </span>
            )}
            {lacks("leadership") && (
              <span className={styles.note}>
                <Wrench size={16} />
                {text.unfinished}
              </span>
            )}
            <strong className={styles.title}>{text.title[words]}</strong>
            {words === "clear" && <span>{text.body}</span>}
            <div
              className={cx(styles.actions, lacks("designer") && messy.actions)}
            >
              {lacks("designer") ? [remove, keep] : [keep, remove]}
            </div>
          </div>
        </div>
        {lacks("product") && (
          <div className={styles.request}>
            <Siren size={20} />
            <span>
              {text.request} <strong>{text.urgent}</strong>
            </span>
          </div>
        )}
      </Plank>
      <figcaption>
        <VisuallyHidden>{describeModal(missing)}</VisuallyHidden>
      </figcaption>
    </figure>
  );
}
