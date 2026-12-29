import { Send } from "lucide-react";
import type { ReactNode } from "react";
import { TEAMS, teamText, type TeamId } from "./content";
import type { ScreenEffect } from "./logic";
import { Simulation } from "./Simulation";
import styles from "./level.module.css";
import messy from "./teams.messy.module.css";

interface TeamScreensProps {
  caption: string;
  effect: (team: TeamId) => ScreenEffect;
  /** A line above both screens, such as the new version. */
  top?: ReactNode;
  /** A line under each screen. */
  note?: (team: TeamId) => ReactNode;
}

/** Two teams that use the same parts. What changes in the parts shows up here. */
export function TeamScreens({ caption, effect, top, note }: TeamScreensProps) {
  return (
    <Simulation label={teamText.sceneLabel} caption={caption}>
      <div className={styles.root}>
        {top && <div className={styles.top}>{top}</div>}
        <div className={styles.teams}>
          {TEAMS.map((team) => (
            <div key={team} className={styles.team}>
              <span className={styles.teamName}>{teamText.names[team]}</span>
              <div className={styles.teamScreen}>
                <span className={styles.strong}>{teamText.titles[team]}</span>
                {effect(team) === "missing" ? (
                  <span className={messy.missing}>
                    {teamText.bannerMissing}
                  </span>
                ) : (
                  <span className={styles.banner}>{teamText.banner[team]}</span>
                )}
                <span className={styles.field}>{teamText.field[team]}</span>
                <TeamButton team={team} effect={effect(team)} />
              </div>
              {note && <span className={styles.teamNote}>{note(team)}</span>}
            </div>
          ))}
        </div>
      </div>
    </Simulation>
  );
}

function TeamButton({ team, effect }: { team: TeamId; effect: ScreenEffect }) {
  const look = {
    none: styles.primary,
    outline: `${styles.primary} ${styles.outlined}`,
    icon: styles.primary,
    tooltip: styles.primary,
    missing: styles.primary,
    secondary: styles.secondary,
    unstyled: messy.unstyled,
  }[effect];
  return (
    <span className={styles.buttonSlot}>
      <span className={look}>
        {effect === "icon" && <Send size={16} />}
        {teamText.buttons[team]}
      </span>
      {effect === "tooltip" && (
        <span className={styles.tooltip}>{teamText.tooltip}</span>
      )}
    </span>
  );
}
