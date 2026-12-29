import type { ReactNode } from "react";
import { Plank } from "@/plank/Plank";
import { boardText, TEAM_NAMES } from "./content";
import { teamsUsing } from "./logic";
import styles from "./level.module.css";
import messy from "./teams.messy.module.css";

/** Ten teams. The ones that use the system show the same button. */
export function TeamBoard({
  adoption,
  children,
}: {
  adoption: number;
  children?: ReactNode;
}) {
  const using = teamsUsing(adoption);
  return (
    <figure aria-label={boardText.label} className={styles.figure}>
      <Plank
        className={styles.window}
        data-simulation=""
        aria-hidden="true"
        inert
      >
        <div className={styles.board}>
          {TEAM_NAMES.map((name, index) => (
            <div key={name} className={styles.team}>
              <span className={styles.teamName}>{name}</span>
              {index < using ? (
                <span className={styles.shared}>{boardText.shared}</span>
              ) : (
                <span className={messy[`own${index % 4}`]}>
                  {boardText.own}
                </span>
              )}
            </div>
          ))}
        </div>
      </Plank>
      <figcaption className={styles.note}>
        {boardText.caption(using)}
      </figcaption>
      {children}
    </figure>
  );
}
