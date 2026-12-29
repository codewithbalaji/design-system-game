import { Star } from "lucide-react";
import { Icon } from "@/design-system/components";
import { appText } from "./text";
import styles from "@/pages/pages.module.css";

interface StarTotalProps {
  earned: number;
  total: number;
  size?: "sm" | "lg";
}

/** Stars over several levels, in words. For one level, use Stars. */
export function StarTotal({ earned, total, size = "sm" }: StarTotalProps) {
  return (
    <span className={styles.starTotal} data-size={size}>
      <Icon icon={Star} size={size === "lg" ? 24 : 16} />
      {appText.levels.stars(earned, total)}
    </span>
  );
}
