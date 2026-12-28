import { TrendingUp } from "lucide-react";
import { useId } from "react";
import { Card, Icon, Meter } from "@/design-system/components";
import type { Meters } from "@/game/types";
import { METERS } from "./healthChanges";
import { shellText } from "./shellText";
import styles from "./HealthPanel.module.css";

export interface HealthPanelProps {
  health: Meters;
  /** The scores without the level that was just played. Adds the change. */
  previous?: Meters;
}

/** When to use: to show how healthy Plank is, and what a level did for it. */
export function HealthPanel({ health, previous }: HealthPanelProps) {
  const titleId = useId();
  const text = shellText.health;
  return (
    <Card as="section" aria-labelledby={titleId} className={styles.root}>
      <div>
        <h3 id={titleId} className={styles.title}>
          {text.heading}
        </h3>
        <p className={styles.note}>
          <strong>{text.label}.</strong> {text.note}
        </p>
      </div>
      {METERS.map((meter) => (
        <div key={meter}>
          <Meter label={text.meters[meter]} value={health[meter]} />
          {previous && <Change from={previous[meter]} to={health[meter]} />}
        </div>
      ))}
    </Card>
  );
}

function Change({ from, to }: { from: number; to: number }) {
  if (to <= from)
    return <p className={styles.change}>{shellText.health.same}</p>;
  return (
    <p className={styles.change}>
      <Icon icon={TrendingUp} size={16} />
      {shellText.health.up(from, to - from)}
    </p>
  );
}
