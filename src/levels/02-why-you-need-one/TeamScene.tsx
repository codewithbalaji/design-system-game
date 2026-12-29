import { Plank } from "@/plank/Plank";
import {
  fixText,
  sizes,
  type Outcome,
  type SystemSize,
  type Team,
} from "./content";
import styles from "./TeamScene.module.css";

const text = fixText.match;

interface TeamSceneProps {
  team: Team;
  size: SystemSize | null;
  /** Shown once the player has checked the answer. */
  outcome: Outcome | null;
}

/** One team, the system chosen for it, and whether that pays off. */
export function TeamScene({ team, size, outcome }: TeamSceneProps) {
  const pieces = sizes.find(({ value }) => value === size)?.pieces ?? [];
  return (
    <Plank
      role="group"
      aria-label={fixText.teamScene}
      data-simulation=""
      className={styles.root}
    >
      <p className={styles.name}>{team.name}</p>
      <ul className={styles.facts}>
        {team.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <div className={styles.chosen}>
        <p className={styles.label}>{text.chosen}</p>
        {pieces.length > 0 ? (
          <ul className={styles.pieces}>
            {pieces.map((piece) => (
              <li key={piece}>{piece}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.nothing}>{text.nothing}</p>
        )}
      </div>
      <div className={styles.outcome}>
        <Bar name={text.saved} amount={outcome?.saved ?? null} />
        <Bar name={text.upkeep} amount={outcome?.upkeep ?? null} striped />
        <p className={styles.note}>{text.note}</p>
      </div>
    </Plank>
  );
}

interface BarProps {
  name: string;
  amount: number | null;
  striped?: boolean;
}

function Bar({ name, amount, striped = false }: BarProps) {
  return (
    <div className={styles.bar}>
      <span className={styles.label}>{name}</span>
      <span>{amount === null ? "?" : text.amounts[amount]}</span>
      <span className={styles.track}>
        <span
          className={striped ? styles.striped : styles.fill}
          style={{ inlineSize: `${(amount ?? 0) * 20}%` }}
        />
      </span>
    </div>
  );
}
