/** Shared parts of the Plank screens. Each part looks shared only once `look` says it is fixed. */
import {
  Circle,
  CircleCheck,
  CircleDashed,
  LoaderCircle,
  Search,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useId, type ReactNode } from "react";
import { say, UI, type Copy, type Status } from "../data";
import type { PlankLook } from "../look";
import clean from "./parts.module.css";
import messy from "./parts.messy.module.css";

export interface ScreenProps {
  look: PlankLook;
}

/** Which of the four accidental versions a messy part shows. */
export type Drift = 1 | 2 | 3 | 4;

interface PartProps extends ScreenProps {
  drift?: Drift;
}

export const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");

/** Index of a list item, turned into a drift. */
export const driftOf = (index: number) => ((index % 4) + 1) as Drift;

const messyIcons: Record<Drift, { size: number; strokeWidth: number }> = {
  1: { size: 14, strokeWidth: 3.25 },
  2: { size: 22, strokeWidth: 1 },
  3: { size: 17, strokeWidth: 2.5 },
  4: { size: 24, strokeWidth: 1.5 },
};

interface PlankIconProps extends PartProps {
  icon: LucideIcon;
  messyIcon?: LucideIcon;
}

export function PlankIcon({
  look,
  icon,
  messyIcon = icon,
  drift = 1,
}: PlankIconProps) {
  const Icon = look.type ? icon : messyIcon;
  const style = look.type ? { size: 16, strokeWidth: 2 } : messyIcons[drift];
  return <Icon {...style} className={clean.icon} aria-hidden="true" />;
}

type TextRole = "title" | "heading" | "body" | "caption";
type TextTone = "text" | "muted" | "danger" | "brand";

/** Type and color classes for one piece of text. */
export function textClass(
  look: PlankLook,
  role: TextRole,
  tone: TextTone = "text",
  drift: Drift = 1,
) {
  const isToneFixed = tone === "brand" ? look.brandColor : look.color;
  return cx(
    look.type ? clean[role] : messy[`${role}${drift}`],
    isToneFixed ? clean[`${tone}Tone`] : messy[`${tone}Tone${drift}`],
  );
}

interface PlankScreenFrameProps extends ScreenProps {
  current: "projects" | "settings" | null;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** App header, page title and content area. */
export function ScreenFrame({
  look,
  current,
  title,
  intro,
  children,
}: PlankScreenFrameProps) {
  const navItem = (id: "projects" | "settings", drift: Drift) => (
    <li
      className={cx(
        clean.navItem,
        look.type ? clean.caption : messy[`nav${drift}`],
        look.componentStates && current === id && clean.navCurrent,
      )}
      aria-current={current === id ? "page" : undefined}
    >
      {UI.app[id]}
    </li>
  );

  return (
    <div className={clean.screen}>
      <div
        className={cx(
          clean.appBar,
          look.brandColor ? clean.appBarPaint : messy.appBarPaint,
          look.spacing ? clean.appBarSpace : messy.appBarSpace,
        )}
      >
        <span className={cx(clean.logo, look.type ? clean.body : messy.logo)}>
          <span
            className={cx(
              clean.logoMark,
              look.brandColor ? clean.brandFill : messy.logoMark,
            )}
          />
          {UI.app.name}
        </span>
        <ul className={cx(clean.nav, look.spacing ? clean.row : messy.navGap)}>
          {navItem("projects", 1)}
          {navItem("settings", 2)}
        </ul>
      </div>
      <div className={look.spacing ? clean.content : messy.content}>
        <div className={look.spacing ? clean.titleGroup : messy.titleGroup}>
          <h3 className={textClass(look, "title")}>{title}</h3>
          {intro && (
            <p className={textClass(look, "caption", "muted")}>{intro}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

interface PlankButtonProps extends PartProps {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  /** Small size for repeated buttons in lists. */
  small?: boolean;
  icon?: ReactNode;
  loading?: boolean;
}

export function PlankButton({
  look,
  label,
  variant = "primary",
  small = false,
  drift = 1,
  icon,
  loading = false,
}: PlankButtonProps) {
  const paint = () => {
    if (variant === "primary")
      return look.buttons || look.brandColor
        ? clean.primary
        : messy[`primary${drift}`];
    if (variant === "danger" && look.audit) return clean.danger;
    return look.buttons ? clean.secondary : messy[`secondary${drift}`];
  };

  return (
    <button
      type="button"
      className={cx(
        clean.button,
        look.buttons ? clean.buttonShape : messy[`button${drift}`],
        look.buttons && look.audit && small && clean.small,
        paint(),
        loading && clean.loading,
      )}
      disabled={loading}
    >
      {loading ? <LoaderCircle size={16} aria-hidden="true" /> : icon}
      {label}
    </button>
  );
}

export function ButtonRow({
  look,
  children,
}: ScreenProps & { children: ReactNode }) {
  return (
    <div className={cx(clean.wrap, look.spacing ? clean.row : messy.buttonRow)}>
      {children}
    </div>
  );
}

interface FieldProps extends PartProps {
  label: string;
  value: string;
  error?: string;
  /** Shows the field as the one being edited. */
  focused?: boolean;
}

export function Field({
  look,
  label,
  value,
  error,
  focused = false,
  drift = 1,
}: FieldProps) {
  const id = useId();
  return (
    <div className={cx(clean.field, look.spacing ? clean.fieldGap : undefined)}>
      <label
        htmlFor={id}
        className={cx(
          textClass(look, "caption", "text", drift),
          !look.spacing && messy[`label${drift}`],
        )}
      >
        {label}
      </label>
      <input
        id={id}
        readOnly
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(
          clean.input,
          look.type ? clean.body : messy[`caption${drift}`],
          look.color ? clean.inputPaint : messy[`input${drift}`],
          look.spacing ? clean.inputSpace : messy[`inputSpace${drift}`],
          look.color && error && clean.inputError,
          focused && look.componentStates && clean.focused,
        )}
      />
      {error && (
        <ErrorText look={look} id={`${id}-error`} drift={drift}>
          {error}
        </ErrorText>
      )}
    </div>
  );
}

interface ErrorTextProps extends PartProps {
  id?: string;
  children: ReactNode;
}

/** After the color fix, an error has an icon as well as a color. */
export function ErrorText({ look, id, drift = 1, children }: ErrorTextProps) {
  return (
    <p
      id={id}
      className={cx(
        clean.withIcon,
        textClass(look, "caption", "danger", drift),
      )}
    >
      {look.color && (
        <PlankIcon look={look} icon={TriangleAlert} drift={drift} />
      )}
      {children}
    </p>
  );
}

const STATUS_ICONS: Record<Status, LucideIcon> = {
  onTrack: Circle,
  late: TriangleAlert,
  notStarted: CircleDashed,
  done: CircleCheck,
};

interface StatusTagProps extends PartProps {
  status: Status;
  text: Copy;
}

/** Before the color fix, a red dot is the only sign that something is late. */
export function StatusTag({ look, status, text, drift = 1 }: StatusTagProps) {
  const isLate = status === "late";
  if (!look.color)
    return (
      <span
        className={cx(
          clean.status,
          textClass(look, "caption", "muted", drift),
          !isLate && messy[`tag${drift}`],
        )}
      >
        <span className={cx(messy.dot, messy[`${status}Dot`])} />
        {!isLate && say(look.copy, text)}
      </span>
    );
  return (
    <span
      className={cx(
        clean.status,
        textClass(look, "caption", isLate ? "danger" : "muted", drift),
      )}
    >
      <PlankIcon look={look} icon={STATUS_ICONS[status]} drift={drift} />
      {say(look.copy, text)}
    </span>
  );
}

export function SearchBox({ look }: ScreenProps) {
  const label = say(look.copy, UI.projects.search);
  return (
    <div
      className={cx(
        clean.search,
        look.search ? clean.searchShape : messy.searchShape,
        look.color ? clean.inputPaint : messy.searchPaint,
      )}
    >
      {look.search && <PlankIcon look={look} icon={Search} drift={3} />}
      <input
        type="search"
        readOnly
        aria-label={label}
        placeholder={label}
        className={cx(
          clean.searchInput,
          look.type ? clean.caption : messy.searchText,
        )}
      />
      {!look.search && (
        <span
          className={cx(
            messy.searchButton,
            look.brandColor ? clean.primary : messy.searchButtonPaint,
          )}
        >
          {say(look.copy, UI.projects.searchButton)}
        </span>
      )}
    </div>
  );
}

interface BannerProps extends ScreenProps {
  text: string;
  action?: string;
}

/** Something to keep in view. Before level 3 it floats by like a toast. */
export function Banner({ look, text, action }: BannerProps) {
  return (
    <div
      className={cx(
        look.messages ? clean.banner : messy.banner,
        look.type ? clean.caption : messy.caption4,
      )}
    >
      <span>{text}</span>
      {action && look.messages && (
        <span className={textClass(look, "caption", "brand", 3)}>{action}</span>
      )}
    </div>
  );
}

/** A brief confirmation. Before level 3 it is a dialog that has to be closed. */
export function Confirmation({ look, text }: ScreenProps & { text: string }) {
  if (look.messages)
    return (
      <div className={cx(clean.toast, look.type ? clean.caption : undefined)}>
        <CircleCheck size={16} aria-hidden="true" />
        {text}
      </div>
    );
  return (
    <>
      <div className={messy.backdrop} />
      <div className={messy.dialog}>
        <p>{text}</p>
        <PlankButton look={look} label={UI.app.dismiss} drift={3} />
      </div>
    </>
  );
}
