import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Button } from "@/design-system/components";
import type { LevelContent } from "@/game/types";
import { shellText } from "./shellText";
import styles from "./phases.module.css";

interface ConceptPhaseProps {
  concept: LevelContent["concept"];
  heading: ReactNode;
  visual: ReactNode;
  onNext: () => void;
}

export function ConceptPhase({
  concept,
  heading,
  visual,
  onNext,
}: ConceptPhaseProps) {
  return (
    <div className={styles.concept}>
      <div className={styles.conceptText}>
        <Badge tone="accent" icon={Sparkles}>
          {shellText.concept.unlocked}
        </Badge>
        {heading}
        <p className={styles.large}>{concept.text}</p>
      </div>
      <div className={styles.visual}>{visual}</div>
      <div className={styles.actions}>
        <Button variant="primary" onClick={onNext}>
          {shellText.concept.next}
        </Button>
      </div>
    </div>
  );
}
