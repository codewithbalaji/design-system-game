import { useState } from "react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { BAD_READING, GOOD_READING, struggle as text } from "./content";
import { checkStruggle } from "./logic";
import { ReadingScene } from "./TextScenes";

export function Struggle({ onMistake, onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [answered, setAnswered] = useState(false);
  return (
    <SceneLayout
      instructions={<p>{text.intro}</p>}
      scene={<ReadingScene settings={answered ? GOOD_READING : BAD_READING} />}
      controls={
        answered ? (
          <>
            <Banner tone="info">{text.after}</Banner>
            <Button variant="primary" autoFocus onClick={() => onComplete()}>
              {text.finish}
            </Button>
          </>
        ) : (
          <ChooseOne
            legend={text.legend}
            options={text.options}
            shuffle={false}
            check={checkStruggle}
            onMistake={onMistake}
            onSolved={() => {
              setAnswered(true);
              announce(text.after);
            }}
          />
        )
      }
    />
  );
}
