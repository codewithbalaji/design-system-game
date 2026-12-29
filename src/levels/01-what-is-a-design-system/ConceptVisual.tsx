import { Plank } from "@/plank/Plank";
import { visualText } from "./content";
import { SaveButton } from "./SavePages";
import blues from "./blues.messy.module.css";
import styles from "./ConceptVisual.module.css";

/** Token, component and guideline side by side, with upkeep under all three. */
export function ConceptVisual() {
  const examples = [
    <span key="token" className={styles.token}>
      <span className={`${styles.swatch} ${blues.medium}`} />
      {visualText.pieces[0]?.example}
    </span>,
    <SaveButton
      key="component"
      look={{
        blue: "medium",
        padding: "medium",
        corners: "soft",
        label: visualText.pieces[1]?.example ?? "",
      }}
    />,
    <span key="guideline">{visualText.pieces[2]?.example}</span>,
  ];

  return (
    <Plank className={styles.root}>
      <ul className={styles.pieces}>
        {visualText.pieces.map((piece, index) => (
          <li key={piece.name} className={styles.piece}>
            <span>
              <strong>{piece.name}</strong>: {piece.meaning}
            </span>
            <span className={styles.example}>{examples[index]}</span>
          </li>
        ))}
      </ul>
      <p className={styles.upkeep}>
        <strong>{visualText.upkeep}</strong>: {visualText.upkeepMeaning}
      </p>
    </Plank>
  );
}
