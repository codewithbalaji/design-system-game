import { ArrowDown } from "lucide-react";
import { cx } from "@/design-system/components/cx";
import { Plank } from "@/plank/Plank";
import { brandClass } from "./BrandScreens";
import { visualText } from "./content";
import brand from "./BrandScreens.module.css";
import styles from "./ConceptVisual.module.css";

/** One token on top, and every place that reads it below. */
export function ConceptVisual() {
  return (
    <Plank className={cx(styles.root, brandClass(true))}>
      <p className={brand.token}>
        <span className={cx(brand.swatch, brand.paint)} />
        <code>{visualText.token}</code>
        <span>{visualText.value}</span>
      </p>
      <ul className={styles.uses}>
        {visualText.uses.map((use) => (
          <li key={use} className={styles.use}>
            <ArrowDown size={24} aria-hidden="true" />
            <span className={cx(styles.place, brand.paint)}>{use}</span>
          </li>
        ))}
      </ul>
      <p className={styles.description}>{visualText.description}</p>
    </Plank>
  );
}
