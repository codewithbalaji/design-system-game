import {
  Check,
  CircleCheck,
  OctagonAlert,
  TriangleAlert,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { Icon, Switch } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { Plank, type PlankTheme } from "@/plank/Plank";
import {
  buttonLabel,
  contrastRows,
  cssVar,
  formatRatio,
  type Paint,
  type Paints,
  type RowId,
} from "./colors";
import styles from "./ColorScene.module.css";
import {
  contrastText,
  nameScene,
  preview,
  tasks,
  themeText,
  type StatusAnswer,
} from "./content";
import messy from "./status.messy.module.css";

const THEMES = ["light", "dark"] as const;

interface ThemedSceneProps {
  theme: PlankTheme;
  /** Leave it out while the player should stay in one mode. */
  onThemeChange?: (theme: PlankTheme) => void;
  children: ReactNode;
}

/** A piece of Plank with its light and dark switch. The switch belongs to the game. */
export function ThemedScene({
  theme,
  onThemeChange,
  children,
}: ThemedSceneProps) {
  return (
    <div className={styles.scene}>
      {onThemeChange && (
        <Switch
          label={themeText.dark}
          checked={theme === "dark"}
          onCheckedChange={(dark) => onThemeChange(dark ? "dark" : "light")}
        />
      )}
      {children}
    </div>
  );
}

interface ProjectCardProps {
  paints: Paints;
  theme: PlankTheme;
  label?: string;
}

/** Nothing in it can be operated, so its parts are plain text. */
export function ProjectCard({
  paints,
  theme,
  label = preview.form,
}: ProjectCardProps) {
  return (
    <Plank
      theme={theme}
      role="figure"
      aria-label={label}
      data-simulation=""
      className={styles.window}
    >
      <div className={styles.card}>
        <p className={styles.title} style={{ color: cssVar(paints.title) }}>
          {preview.title}
        </p>
        <div className={styles.field}>
          <span className={styles.label}>{preview.label}</span>
          <span
            className={styles.input}
            style={{ borderColor: cssVar(paints.border) }}
          >
            {preview.value}
          </span>
          <span
            className={styles.message}
            style={{ color: cssVar(paints.error) }}
          >
            <OctagonAlert size={16} aria-hidden="true" />
            {preview.error}
          </span>
        </div>
        <p className={styles.caption} style={{ color: cssVar(paints.helper) }}>
          {preview.helper}
        </p>
        <span
          className={styles.button}
          style={{
            background: cssVar(paints.button),
            color: cssVar(buttonLabel(paints.button)),
          }}
        >
          {preview.button}
        </span>
      </div>
    </Plank>
  );
}

interface ContrastTableProps {
  paints: Paints;
  themes?: readonly PlankTheme[];
  /** Leaves out the other rows. */
  only?: readonly RowId[];
}

/** The real ratios of the colors in the scene. */
export function ContrastTable({
  paints,
  themes = THEMES,
  only,
}: ContrastTableProps) {
  const rows = contrastRows(paints).filter(
    (row) => !only || only.includes(row.id),
  );
  return (
    <table className={styles.table}>
      <caption>{contrastText.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{contrastText.element}</th>
          {themes.map((theme) => (
            <th key={theme} scope="col">
              {contrastText.themes[theme]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <th scope="row">
              {contrastText.rows[row.id]}{" "}
              <span className={styles.minimum}>
                {contrastText.needs(row.minimum)}
              </span>
            </th>
            {themes.map((theme) => {
              const passes = row[theme] >= row.minimum;
              return (
                <td key={theme}>
                  <span
                    className={cx(
                      styles.ratio,
                      passes ? styles.passes : styles.fails,
                    )}
                  >
                    <Icon
                      icon={passes ? Check : X}
                      size={16}
                      label={passes ? contrastText.passes : contrastText.fails}
                    />
                    {contrastText.ratio(formatRatio(row[theme]))}
                  </span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface TaskListsProps {
  answer: StatusAnswer | null;
  theme: PlankTheme;
}

/** The same list twice, the second with red and green made alike. */
export function TaskLists({ answer, theme }: TaskListsProps) {
  return (
    <Plank
      theme={theme}
      role="figure"
      aria-label={preview.tasks}
      data-simulation=""
      className={styles.window}
    >
      <div className={styles.views}>
        {(["full", "simulated"] as const).map((view) => (
          <div key={view} className={cx(styles.view, messy[view])}>
            <p className={styles.viewLabel}>{tasks.views[view]}</p>
            <ul className={styles.tasks}>
              {tasks.list.map((task) => (
                <li key={task.name} className={styles.task}>
                  <Status status={task.status} answer={answer} />
                  {task.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Plank>
  );
}

function Status({
  status,
  answer,
}: {
  status: keyof typeof tasks.labels;
  answer: StatusAnswer | null;
}) {
  if (answer === "icon-text") {
    const Glyph = status === "failed" ? TriangleAlert : CircleCheck;
    return (
      <span className={cx(styles.status, messy[`${status}Text`])}>
        <Glyph size={16} aria-hidden="true" />
        {tasks.labels[status]}
      </span>
    );
  }
  const isFailed = status === "failed";
  return (
    <span className={styles.dotBox}>
      <span
        className={cx(
          messy.dot,
          messy[`${status}Dot`],
          isFailed && answer === "bigger" && messy.bigger,
          isFailed && answer === "brighter" && messy.brighter,
        )}
      />
    </span>
  );
}

/** An error message with the name of the token it uses. */
export function NamedError({
  name,
  theme,
}: {
  name: Paint | null;
  theme: PlankTheme;
}) {
  return (
    <Plank
      theme={theme}
      role="figure"
      aria-label={preview.form}
      data-simulation=""
      className={styles.window}
    >
      <div className={styles.card}>
        <p className={styles.title}>{preview.title}</p>
        <p className={cx(styles.message, styles.large, styles.danger)}>
          <OctagonAlert size={24} aria-hidden="true" />
          {preview.error}
        </p>
        <code className={styles.code}>
          {`${nameScene.property}: var(--${name ?? nameScene.unknown})`}
        </code>
      </div>
    </Plank>
  );
}
