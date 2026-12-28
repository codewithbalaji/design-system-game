import { useState } from "react";
import { cx } from "@/design-system/components/cx";
import { METERS, reviewText, START } from "./content";
import type { Health } from "./logic";
import styles from "./chart.module.css";
import tokens from "./tokens/chart.module.css";

const text = reviewText.chart;

const WIDTH = 300;
const HEIGHT = 210;
const LEFT = 34;
const RIGHT = 260;
const TOP = 12;
const BOTTOM = 178;
const TICKS = [0, 25, 50, 75, 100];
const SERIES = ["adoption", "trust"] as const;

const y = (value: number) => BOTTOM - (value / 100) * (BOTTOM - TOP);

/** A line per value, one shared 0 to 100 axis, and a table with every number. */
export function Chart({ months }: { months: Health[] }) {
  const history: Health[] = [START, ...months];
  const last = history.length - 1;
  const end = months.at(-1) ?? START;
  const [shown, setShown] = useState(last);
  const step = (RIGHT - LEFT) / last;
  const x = (index: number) => LEFT + index * step;
  const label = (index: number) =>
    index === 0 ? text.start : text.monthLabel(index);
  const range = (key: keyof Health) => text.range(START[key], end[key]);
  const now = history[shown] ?? end;
  /** End labels need room. Without it, the readout and the table do the job. */
  const endsApart = Math.abs(end.adoption - end.trust) >= 10;

  return (
    <div className={cx(styles.root, tokens.colors)}>
      <h3 className={styles.title}>{text.title}</h3>
      <ul className={styles.legend}>
        {SERIES.map((key) => (
          <li key={key}>
            <svg width="36" height="14" aria-hidden="true">
              <line x1="1" x2="35" y1="7" y2="7" className={styles[key]} />
              <Marker series={key} cx={18} cy={7} />
            </svg>
            {METERS[key]}
          </li>
        ))}
      </ul>
      <p className={styles.readout}>
        {text.readout(label(shown), now.adoption, now.trust)}
      </p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={text.summary(range("adoption"), range("trust"))}
        className={styles.plot}
        onPointerLeave={() => setShown(last)}
      >
        {TICKS.map((tick) => (
          <g key={tick}>
            <line
              x1={LEFT}
              x2={RIGHT}
              y1={y(tick)}
              y2={y(tick)}
              className={styles.grid}
            />
            <text x={LEFT - 10} y={y(tick) + 4} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}
        {history.map((_, index) => (
          <text
            key={index}
            x={x(index)}
            y={BOTTOM + 20}
            textAnchor={index === 0 ? "start" : "middle"}
            {...(index === 0 && { dx: -14 })}
          >
            {index === 0 ? text.start : index}
          </text>
        ))}
        <line
          x1={x(shown)}
          x2={x(shown)}
          y1={TOP}
          y2={BOTTOM}
          className={styles.crosshair}
        />
        {SERIES.map((key) => (
          <g key={key}>
            <polyline
              points={history
                .map((health, index) => `${x(index)},${y(health[key])}`)
                .join(" ")}
              className={styles[key]}
            />
            {history.map((health, index) => (
              <Marker
                key={index}
                series={key}
                cx={x(index)}
                cy={y(health[key])}
              />
            ))}
            {endsApart && (
              <text x={RIGHT + 10} y={y(end[key]) + 4} className={styles.end}>
                {end[key]}
              </text>
            )}
          </g>
        ))}
        {/* Wide targets, so nobody has to aim at a thin line. */}
        {history.map((_, index) => (
          <rect
            key={index}
            x={x(index) - step / 2}
            y={0}
            width={step}
            height={HEIGHT}
            className={styles.target}
            onPointerEnter={() => setShown(index)}
            onPointerDown={() => setShown(index)}
          />
        ))}
      </svg>
      <p className={styles.axis} aria-hidden="true">
        {text.month}
      </p>
      <table className={styles.table}>
        <caption className={styles.hidden}>{text.title}</caption>
        <thead>
          <tr>
            <th scope="col">{text.month}</th>
            {SERIES.map((key) => (
              <th key={key} scope="col">
                {METERS[key]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {history.map((health, index) => (
            <tr key={index}>
              <th scope="row">{index === 0 ? text.start : index}</th>
              {SERIES.map((key) => (
                <td key={key}>{health[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Round for adoption, square for trust: the shape tells them apart without color. */
function Marker({
  series,
  cx: centerX,
  cy: centerY,
}: {
  series: keyof Health;
  cx: number;
  cy: number;
}) {
  return series === "adoption" ? (
    <circle cx={centerX} cy={centerY} r={4.5} className={styles.adoptionMark} />
  ) : (
    <rect
      x={centerX - 4.5}
      y={centerY - 4.5}
      width={9}
      height={9}
      className={styles.trustMark}
    />
  );
}
