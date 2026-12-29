import { useState } from "react";
import { Banner, Button, RadioGroup } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { brokenPaints, contrastRows, formatRatio, type Paints } from "./colors";
import { ContrastTable, ProjectCard, ThemedScene } from "./ColorScene";
import { struggle as text } from "./content";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [paints, setPaints] = useState<Paints>(brokenPaints);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [warning, setWarning] = useState("");
  const [isLight, setIsLight] = useState(false);

  const current = text.steps[step];
  const theme = isLight ? "light" : "dark";

  function warn(message: string) {
    setWarning(message);
    announce(message);
  }

  function applyColor() {
    if (!current) return;
    if (!choice) return warn(text.pickFirst);
    const row = contrastRows(paints).find(({ id }) => id === current.element);
    if (row && row.dark < row.minimum) {
      warn(text.tooLow(formatRatio(row.dark)));
      return;
    }
    const next = text.steps[step + 1];
    announce(next ? next.legend : text.darkDone);
    setStep(step + 1);
    setChoice(null);
  }

  function switchToLight() {
    setIsLight(true);
    announce(text.lightBroken);
  }

  return (
    <SceneLayout
      instructions={<p>{text.intro}</p>}
      scene={
        <ThemedScene theme={theme}>
          <ProjectCard paints={paints} theme={theme} />
          <ContrastTable
            paints={paints}
            themes={[theme]}
            only={text.steps.map(({ element }) => element)}
          />
        </ThemedScene>
      }
      controls={
        <>
          {current && (
            <RadioGroup
              key={current.element}
              legend={current.legend}
              value={choice}
              onValueChange={(value) => {
                setChoice(value);
                setWarning("");
                setPaints({ ...paints, [current.element]: value });
              }}
              options={current.options}
            />
          )}
          {warning && <Banner tone="danger">{warning}</Banner>}
          {!current && (
            <Banner tone={isLight ? "danger" : "success"}>
              {isLight ? text.lightBroken : text.darkDone}
            </Banner>
          )}
          {/* One button for every step, so focus stays where it is. */}
          <Button
            variant="primary"
            onClick={
              current
                ? applyColor
                : isLight
                  ? () => onComplete()
                  : switchToLight
            }
          >
            {current ? text.use : isLight ? text.finish : text.toLight}
          </Button>
        </>
      }
    />
  );
}
