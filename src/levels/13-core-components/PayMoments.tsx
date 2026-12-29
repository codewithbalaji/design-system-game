import { checkoutText, statesText } from "./content";
import { Simulation } from "./Simulation";
import styles from "./level.module.css";
import messy from "./checkout.messy.module.css";

/** Three moments of paying, with the parts of the Pay button that are on. */
export function PayMoments({
  label,
  parts,
}: {
  label: string;
  parts: readonly string[];
}) {
  const has = (id: string) => parts.includes(id);
  const { moments, results } = statesText;
  const look = [
    styles.payButton,
    has("gradient") && messy.gradient,
    has("bounce") && messy.bounce,
  ]
    .filter(Boolean)
    .join(" ");
  const rows = [
    {
      id: "focus",
      moment: moments.focus,
      result: has("focus") ? results.focusOn : results.focusOff,
      status: "idle",
      label: checkoutText.pay,
    },
    {
      id: "loading",
      moment: moments.loading,
      result: has("loading") ? results.loadingOn : results.loadingOff,
      status: has("loading") ? "paying" : "idle",
      label: has("loading") ? checkoutText.paying : checkoutText.pay,
    },
    {
      id: "again",
      moment: moments.again,
      result: has("disabled") ? results.againOn : results.againOff,
      status: has("disabled") ? "paying" : "idle",
      label: has("loading") ? checkoutText.paying : checkoutText.pay,
    },
  ];

  return (
    <Simulation
      label={label}
      hideCaption
      caption={rows
        .map((row) => `${row.moment}: ${row.result.toLowerCase()}.`)
        .join(" ")}
    >
      <div className={styles.screen}>
        {rows.map((row) => (
          <div key={row.id} className={styles.moment}>
            <span className={styles.strong}>{row.moment}</span>
            <span
              className={look}
              data-status={row.status}
              data-focus={has("focus")}
            >
              {row.label}
            </span>
            <span className={styles.muted}>{row.result}</span>
          </div>
        ))}
      </div>
    </Simulation>
  );
}
