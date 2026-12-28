import { Plank } from "@/plank/Plank";
import { rules, situations } from "./content";
import { correctPart } from "./logic";
import { Message } from "./MessageScene";
import styles from "./ConceptVisual.module.css";

/** Each part with its rule and an example that follows it. */
export function ConceptVisual() {
  return (
    <Plank className={styles.root}>
      <ul className={styles.rules}>
        {rules.map(({ part, name, rule }) => {
          const example = situations.find(
            (situation) => correctPart(situation) === part,
          );
          return (
            <li key={part} className={styles.rule}>
              <p>
                <strong>{name}</strong>: {rule}
              </p>
              {example && (
                <Message
                  part={part}
                  message={example.message}
                  actions={example.actions}
                  destructive={example.destructive}
                />
              )}
            </li>
          );
        })}
      </ul>
    </Plank>
  );
}
