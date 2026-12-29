import { Progress } from "@/design-system/components";
import { PHASES, type Phase } from "@/game/types";
import { shellText } from "./shellText";

const steps = PHASES.map((id) => ({ id, label: shellText.phases[id] }));

/** When to use: at the top of a level, to show which of the 5 phases is open. */
export function PhaseProgress({ phase }: { phase: Phase }) {
  return (
    <Progress steps={steps} current={phase} aria-label={shellText.progress} />
  );
}
