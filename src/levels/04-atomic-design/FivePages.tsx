import { cx } from "@/design-system/components/cx";
import { pages, pagesText } from "./content";
import { SearchRow, type ButtonLook } from "./pieces";
import styles from "./FivePages.module.css";

interface FivePagesProps {
  looks: ButtonLook[];
  /** The page the player works on. */
  current?: number;
}

/** Five tiny Plank pages, each with a search box. Goes inside a Simulation. */
export function FivePages({ looks, current }: FivePagesProps) {
  return (
    <div className={styles.grid}>
      {pages.map((page, index) => (
        <div
          key={page.name}
          className={cx(styles.page, index === current && styles.current)}
        >
          <span className={styles.name}>
            {page.name}
            {index === current && (
              <span className={styles.flag}>{pagesText.current}</span>
            )}
          </span>
          <SearchRow look={looks[index]} />
          <span className={styles.line} />
          <span className={cx(styles.line, styles.short)} />
        </div>
      ))}
    </div>
  );
}
