import { ArrowLeft, ArrowRight, Coffee, DoorOpen, Lamp } from "lucide-react";
import { useState } from "react";
import { Icon, IconButton } from "@/design-system/components";
import styles from "./demos.module.css";
import { demoText } from "./text";

const PICTURES = [DoorOpen, Lamp, Coffee];

/** When to use: only as the Handbook example. The game itself has no carousel. */
export function Carousel() {
  const text = demoText.carousel;
  const [index, setIndex] = useState(0);
  const total = text.slides.length;
  const move = (step: number) => setIndex((index + step + total) % total);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={text.label}
      className={styles.carousel}
    >
      <IconButton
        icon={ArrowLeft}
        label={text.previous}
        variant="secondary"
        onClick={() => move(-1)}
      />
      {/* Moves only when asked, so each new photo is read out. */}
      <div aria-live="polite" aria-atomic="true" className={styles.slide}>
        <Icon icon={PICTURES[index] ?? DoorOpen} size={24} />
        <span>{text.slides[index]}</span>
        <span className={styles.muted}>{text.position(index + 1, total)}</span>
      </div>
      <IconButton
        icon={ArrowRight}
        label={text.next}
        variant="secondary"
        onClick={() => move(1)}
      />
    </div>
  );
}
