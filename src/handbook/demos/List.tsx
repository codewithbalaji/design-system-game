import styles from "./demos.module.css";
import { demoText } from "./text";

/** When to use: only as the Handbook example of a simple list. */
export function List() {
  const text = demoText.list;
  return (
    // Safari drops list semantics without markers, so the role is explicit.
    <ul role="list" aria-label={text.label} className={styles.list}>
      {text.items.map(({ name, due }) => (
        <li key={name}>
          <span>{name}</span>
          <span className={styles.muted}>{due}</span>
        </li>
      ))}
    </ul>
  );
}
