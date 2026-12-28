import { Check, CircleAlert, CircleCheck, MousePointer2 } from "lucide-react";
import type { CSSProperties } from "react";
import { VisuallyHidden } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { missedPlaces, sceneText as text, type BrandScreen } from "./content";
import messy from "./brand.messy.module.css";
import styles from "./BrandScreens.module.css";

export const brandClass = (isNew: boolean) =>
  isNew ? styles.newBrand : messy.oldBrand;

const order = (index: number) => ({ "--order": index }) as CSSProperties;

interface MiniScreenProps {
  screen: BrandScreen;
  index: number;
  isNew: boolean;
  /** Makes the screen a button that recolors it. */
  onRecolor?: (() => void) | undefined;
}

export function MiniScreen({
  screen,
  index,
  isNew,
  onRecolor,
}: MiniScreenProps) {
  const picture = (
    <>
      <span className={cx(styles.name, styles.paint)}>
        <span>
          {screen.name}
          <VisuallyHidden>
            , {isNew ? text.newColor : text.oldColor}
          </VisuallyHidden>
        </span>
        {isNew && <Check size={16} strokeWidth={3} aria-hidden="true" />}
      </span>
      <span className={styles.body}>
        <span className={cx(styles.lines, styles[screen.layout])}>
          <span />
          <span />
          {screen.layout !== "form" && <span />}
        </span>
        <span className={cx(styles.action, styles.paint)} />
      </span>
    </>
  );
  const className = cx(styles.screen, brandClass(isNew));

  return onRecolor ? (
    <button
      type="button"
      aria-disabled={isNew}
      onClick={isNew ? undefined : onRecolor}
      className={className}
    >
      {picture}
    </button>
  ) : (
    <div className={className} style={order(index)}>
      {picture}
    </div>
  );
}

/** The hover color and the email: easy to miss, because no screen shows them. */
export function HiddenPlaces({
  isNew,
  oldText = text.missed,
  compact = false,
}: {
  isNew: boolean;
  /** Says why a place still has the old color. */
  oldText?: string;
  /** Side by side without explanations, for small pictures. */
  compact?: boolean;
}) {
  const { hover, email } = missedPlaces;
  const flag = (
    <span className={cx(styles.flag, !isNew && styles.missed)}>
      {isNew ? (
        <CircleCheck size={16} aria-hidden="true" />
      ) : (
        <CircleAlert size={16} aria-hidden="true" />
      )}
      {isNew ? text.updated : oldText}
    </span>
  );

  return (
    <div className={cx(styles.places, compact && styles.compact)}>
      <div className={cx(styles.place, brandClass(isNew))} style={order(12)}>
        <div className={styles.placeHead}>
          <span className={styles.placeName}>{hover.name}</span>
          {flag}
        </div>
        {!compact && <p className={styles.note}>{hover.note}</p>}
        <div className={styles.example}>
          <span className={cx(styles.button, styles.paint)}>
            {hover.button}
            <MousePointer2
              size={20}
              className={styles.pointer}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
      <div className={cx(styles.place, brandClass(isNew))} style={order(13)}>
        <div className={styles.placeHead}>
          <span className={styles.placeName}>{email.name}</span>
          {flag}
        </div>
        {!compact && <p className={styles.note}>{email.note}</p>}
        <div className={styles.example}>
          {!compact && <span>{email.subject}</span>}
          <span className={cx(styles.button, styles.paint)}>
            {email.button}
          </span>
        </div>
      </div>
    </div>
  );
}
