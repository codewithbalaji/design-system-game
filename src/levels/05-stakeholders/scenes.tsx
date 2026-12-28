import { Card } from "@/design-system/components";
import type { LevelScenes } from "@/game/types";
import { Fix } from "./Fix";
import { ModalMock } from "./ModalMock";
import { Struggle } from "./Struggle";
import { conceptText, roles } from "./content";
import styles from "./controls.module.css";

const everyRole = roles.map((role) => role.id);

const ConceptVisual = () => (
  <ul role="list" aria-label={conceptText.label} className={styles.roleCards}>
    {roles.map((role) => (
      <Card as="li" key={role.id}>
        <p className={styles.legend}>{role.name}</p>
        <p>{role.question}</p>
      </Card>
    ))}
  </ul>
);

const Before = () => <ModalMock missing={everyRole} />;
const After = () => <ModalMock missing={[]} />;

export const scenes: LevelScenes = {
  Struggle,
  Fix,
  ConceptVisual,
  Before,
  After,
};
