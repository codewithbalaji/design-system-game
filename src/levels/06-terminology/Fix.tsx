import { Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { TagThings } from "./TagThings";
import { TrickyPairs } from "./TrickyPairs";
import { parts } from "./content";

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "tag",
          title: parts.tag,
          render: (next) => <TagThings onMistake={onMistake} onSolved={next} />,
        },
        {
          id: "pairs",
          title: parts.pairs,
          render: (next) => (
            <TrickyPairs onMistake={onMistake} onSolved={next} />
          ),
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}
