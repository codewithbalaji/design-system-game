import { useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ScaleSlider } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import {
  LEFTOVER_GAPS,
  STRUGGLE_SLIDERS,
  STRUGGLE_START,
  struggle as text,
} from "./content";
import { FormScene, type FormGaps } from "./FormScene";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [chosen, setChosen] = useState(STRUGGLE_START);
  const [measured, setMeasured] = useState(false);

  const gaps: FormGaps = { ...LEFTOVER_GAPS, ...chosen };
  const values = Object.values(gaps);
  const result = text.result(values.length, new Set(values).size);

  return (
    <SceneLayout
      instructions={<p>{text.intro}</p>}
      scene={<FormScene gaps={gaps} overlay={measured} />}
      controls={
        <>
          {!measured &&
            STRUGGLE_SLIDERS.map((id) => (
              <ScaleSlider
                key={id}
                label={text.sliders[id]}
                value={chosen[id]}
                onValueChange={(value) => setChosen({ ...chosen, [id]: value })}
                unit="px"
                max={48}
              />
            ))}
          {measured && <Banner tone="info">{result}</Banner>}
          {/* The same button in both steps, so focus stays where it is. */}
          <Button
            variant="primary"
            onClick={() => {
              if (measured) return onComplete();
              setMeasured(true);
              announce(result);
            }}
          >
            {measured ? text.finish : text.done}
          </Button>
        </>
      }
    />
  );
}
