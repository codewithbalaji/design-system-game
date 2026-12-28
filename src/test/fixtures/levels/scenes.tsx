import { useState } from "react";
import { Banner, Button, RadioGroup } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { LevelScenes, SceneProps } from "@/game/types";
import { PlankPreview } from "@/plank/PlankPreview";
import { sceneText } from "./content";

function Struggle({ onComplete }: SceneProps) {
  return (
    <SceneLayout
      instructions={<p>{sceneText.struggle}</p>}
      scene={<PlankPreview completedLevels={[]} />}
      controls={
        <Button onClick={() => onComplete()}>{sceneText.struggleAction}</Button>
      }
    />
  );
}

function Fix({ onMistake, onComplete }: SceneProps) {
  const [choice, setChoice] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);

  function check() {
    if (choice === "shared") return onComplete();
    setWrong(true);
    onMistake();
  }

  return (
    <SceneLayout
      instructions={<p>{sceneText.fix}</p>}
      scene={<PlankPreview completedLevels={[]} />}
      controls={
        <>
          <RadioGroup
            legend={sceneText.fix}
            hideLegend
            value={choice}
            onValueChange={(value) => {
              setChoice(value);
              setWrong(false);
            }}
            options={sceneText.options}
          />
          <div role="status">
            {wrong && <Banner tone="danger">{sceneText.wrong}</Banner>}
          </div>
          <Button variant="primary" disabled={!choice} onClick={check}>
            {sceneText.check}
          </Button>
        </>
      }
    />
  );
}

function ConceptVisual() {
  return <p>{sceneText.visual}</p>;
}

export const scenes: LevelScenes = { Struggle, Fix, ConceptVisual };
