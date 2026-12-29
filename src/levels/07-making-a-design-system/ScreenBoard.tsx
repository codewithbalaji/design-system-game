import {
  CircleCheck,
  CircleDashed,
  CirclePause,
  Clock,
  EyeOff,
  OctagonAlert,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { Icon } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import {
  boards,
  boardText,
  screenNames,
  stateText,
  type Board,
  type BoardId,
  type ScreenId,
  type ScreenState,
} from "./content";
import messy from "./ScreenBoard.messy.module.css";
import styles from "./ScreenBoard.module.css";

const icons: Record<ScreenState, LucideIcon> = {
  old: CircleDashed,
  paused: CirclePause,
  broken: OctagonAlert,
  guessed: TriangleAlert,
  system: CircleCheck,
  later: Clock,
  unused: EyeOff,
};

/** Each old screen has its own accidental style. */
const oldStyles: Record<ScreenId, string | undefined> = {
  projects: messy.style1,
  detail: messy.style2,
  create: messy.style3,
  settings: messy.style4,
  checkout: messy.style5,
  report: messy.style6,
  calendar: messy.style6,
};

/** All Plank screens as small pictures, each with its state in words. */
export function ScreenBoard({ board: id }: { board: BoardId }) {
  const board: Board = boards[id];
  const screens = Object.entries(board.screens) as [ScreenId, ScreenState][];
  return (
    <figure aria-label={boardText.label}>
      <Plank className={styles.root} data-simulation="">
        <ul className={styles.grid}>
          {screens.map(([screen, state]) => (
            <li key={screen} className={styles.screen} data-state={state}>
              <Picture screen={screen} state={state} />
              <span className={styles.name}>{screenNames[screen]}</span>
              <span className={styles.state} data-state={state}>
                <Icon icon={icons[state]} size={16} />
                {stateText[state]}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{board.note}</p>
      </Plank>
    </figure>
  );
}

function Picture({ screen, state }: { screen: ScreenId; state: ScreenState }) {
  const look = state === "system" ? styles.system : oldStyles[screen];
  return (
    <span
      aria-hidden="true"
      className={`${styles.picture} ${look} ${state === "broken" ? messy.broken : ""} ${state === "guessed" ? messy.guessed : ""}`}
    >
      <span className={styles.bar} />
      <span className={styles.line} />
      <span className={styles.shortLine} />
      <span className={styles.button} />
    </span>
  );
}
