import { Check, ChevronDown, Search } from "lucide-react";
import { controlsText, type ControlId, type NeedId } from "./content";
import styles from "./controls.module.css";

/** Draws any control for any need, so a wrong choice shows how badly it fits. */
export function MiniControl({
  control,
  need,
}: {
  control: ControlId;
  need: NeedId;
}) {
  const samples = controlsText.samples[need];
  const more = need === "country" && (
    <span className={styles.more}>{controlsText.more}</span>
  );

  switch (control) {
    case "radio":
      return (
        <span className={styles.list}>
          {samples.map((sample, index) => (
            <span key={sample} className={styles.option}>
              <span className={styles.radio} data-on={index === 0} />
              {sample}
            </span>
          ))}
          {more}
        </span>
      );
    case "checkbox":
      return (
        <span className={styles.list}>
          {samples.map((sample, index) => (
            <span key={sample} className={styles.option}>
              <span className={styles.box} data-on={index < 2}>
                {index < 2 && <Check size={12} strokeWidth={3} />}
              </span>
              {sample}
            </span>
          ))}
          {more}
          <span className={styles.save}>{controlsText.save}</span>
        </span>
      );
    case "switch":
      return (
        <span className={styles.list}>
          {samples.map((sample, index) => (
            <span key={sample} className={styles.option}>
              <span className={styles.switch} data-on={index === 0} />
              {sample}
            </span>
          ))}
          {more}
        </span>
      );
    case "select":
      return (
        <span className={styles.list}>
          <span className={styles.field}>
            <Search size={16} />
            {controlsText.search(samples.join().slice(0, 2))}
            <ChevronDown size={16} className={styles.end} />
          </span>
          <span className={styles.menu}>
            {samples.map((sample) => (
              <span key={sample}>{sample}</span>
            ))}
            {more}
          </span>
        </span>
      );
    case "textarea":
      return (
        <span className={styles.textarea}>
          {need === "comment" ? controlsText.textareaValue : controlsText.empty}
        </span>
      );
    case "tabs":
      return (
        <span className={styles.tabs}>
          {samples.map((sample, index) => (
            <span key={sample} className={styles.tab} data-on={index === 0}>
              {sample}
            </span>
          ))}
          {more}
        </span>
      );
  }
}
