import { logoText, type LogoId } from "./content";
import styles from "./level.module.css";

/** The invented Plank logo: stacked planks, like bars on a project plan. */
export function Logo({ version }: { version: LogoId }) {
  if (version === "small")
    return (
      <svg
        viewBox="0 0 16 16"
        role="img"
        aria-label={logoText.alt}
        className={styles.logo}
      >
        <rect x="1" y="2" width="10" height="5" rx="1" className={styles.ink} />
        <rect x="5" y="9" width="10" height="5" rx="1" className={styles.ink} />
      </svg>
    );
  const isMono = version === "mono";
  return (
    <svg
      viewBox="0 0 116 32"
      role="img"
      aria-label={logoText.alt}
      className={styles.logo}
      data-mono={isMono}
    >
      <rect x="2" y="3" width="20" height="7" rx="2" className={styles.ink} />
      <rect
        x="8"
        y="12.5"
        width="20"
        height="7"
        rx="2"
        className={isMono ? styles.ink : styles.inkSoft}
      />
      <rect x="4" y="22" width="14" height="7" rx="2" className={styles.ink} />
      {/* The name is drawn with shapes, so it looks the same without a font. */}
      <g className={styles.letters}>
        <path d="M38 27V9h5a5 5 0 0 1 0 10h-5" />
        <path d="M54 7v20" />
        <circle cx="65" cy="21" r="5.5" />
        <path d="M70.5 14.5V27" />
        <path d="M78 27V15v5a5 5 0 0 1 10 0v7" />
        <path d="M96 7v20M106 14.5l-10 7M100 19l7 8" />
      </g>
    </svg>
  );
}
