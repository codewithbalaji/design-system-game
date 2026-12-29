import type { ReactNode } from "react";
import { cx } from "@/design-system/components/cx";
import { Simulation } from "./Simulation";
import {
  assembleText as text,
  pieceNames,
  type Build,
  type PieceId,
} from "./content";
import type { Placed } from "./logic";
import { LayoutTop, Piece, ProjectsPage } from "./pieces";
import pieces from "./pieces.module.css";
import styles from "./AssemblyScene.module.css";

interface AssemblySceneProps {
  build: Build;
  placed: Placed;
  solved: boolean;
}

/** Shows every placement at once, right or wrong. */
export function AssemblyScene({ build, placed, solved }: AssemblySceneProps) {
  const pieceIn = (index: number) => placed[build.slots[index]?.id ?? ""];

  const slot = (index: number, piece?: PieceId): ReactNode => (
    <div key={index} className={cx(styles.slot, !piece && styles.empty)}>
      {piece ? <Piece id={piece} /> : index + 1}
    </div>
  );

  function picture() {
    if (build.id === "page") {
      if (solved) return <ProjectsPage />;
      // The layout holds the content, so the second slot is inside the first.
      if (pieceIn(0) === "layout")
        return (
          <div className={pieces.stack}>
            <LayoutTop />
            {slot(1, pieceIn(1))}
          </div>
        );
    }
    const all = build.slots.map((_, index) => slot(index, pieceIn(index)));
    return <div className={styles[build.id]}>{all}</div>;
  }

  return (
    <Simulation
      label={text.sceneLabel}
      description={text.describe(
        build.slots.map(({ id, label }) => {
          const piece = placed[id];
          return `${label}: ${piece ? pieceNames[piece] : text.empty}`;
        }),
      )}
      className={styles.canvas}
    >
      {picture()}
    </Simulation>
  );
}
