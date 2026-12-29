import type { ComponentType } from "react";
import { describePlank, SCREEN_NAMES, type PlankScreen } from "./data";
import { getPlankLook } from "./look";
import { Plank, type PlankTheme } from "./Plank";
import styles from "./PlankPreview.module.css";
import { Checkout } from "./screens/Checkout";
import { CreateProject } from "./screens/CreateProject";
import type { ScreenProps } from "./screens/parts";
import { ProjectDetail } from "./screens/ProjectDetail";
import { ProjectsList } from "./screens/ProjectsList";
import { SettingsScreen } from "./screens/SettingsScreen";

const SCREENS: Record<PlankScreen, ComponentType<ScreenProps>> = {
  projects: ProjectsList,
  detail: ProjectDetail,
  create: CreateProject,
  settings: SettingsScreen,
  checkout: Checkout,
};

interface PlankPreviewProps {
  /** The look is derived from these ids. */
  completedLevels: readonly number[];
  screen?: PlankScreen;
  theme?: PlankTheme;
  /** Replaces the generated text description. */
  description?: string;
}

/**
 * A picture of Plank after the given levels.
 * When to use: to show progress or a before and after. It can't be operated:
 * for a scene the player works in, render a screen or your own UI inside Plank.
 */
export function PlankPreview({
  completedLevels,
  screen = "projects",
  theme = "light",
  description,
}: PlankPreviewProps) {
  const look = getPlankLook(completedLevels);
  const Screen = SCREENS[screen];

  return (
    <figure
      className={styles.figure}
      aria-label={`Simulation: Plank, ${SCREEN_NAMES[screen]}`}
    >
      <Plank
        theme={theme}
        className={styles.window}
        data-simulation=""
        aria-hidden="true"
        inert
      >
        <div className={styles.titleBar}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.viewport}>
          <Screen look={look} />
        </div>
      </Plank>
      <figcaption className={styles.description}>
        {description ?? describePlank(screen, look)}
      </figcaption>
    </figure>
  );
}
