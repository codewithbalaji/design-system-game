import { Badge } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import { conceptText, type ConceptPart } from "./content";
import { MiniButton, Piece, ProjectsPage } from "./pieces";
import pieces from "./pieces.module.css";
import styles from "./ConceptVisual.module.css";

const Example = ({ part }: { part: ConceptPart }) => {
  if (part === "button") return <MiniButton />;
  if (part === "page") return <ProjectsPage />;
  return <Piece id={part} />;
};

export function ConceptVisual() {
  return (
    <ol className={styles.list} aria-label={conceptText.label}>
      {conceptText.levels.map(({ part, name, example }) => (
        <li key={part} className={styles.level}>
          <span className={styles.text}>
            <Badge>{name}</Badge>
            <span>{example}</span>
          </span>
          <Plank
            className={pieces.canvas}
            data-simulation=""
            aria-hidden="true"
            inert
          >
            <Example part={part} />
          </Plank>
        </li>
      ))}
    </ol>
  );
}
