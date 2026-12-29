import { Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { Assemble } from "./Assemble";
import { EditAtom } from "./EditAtom";
import { SortParts } from "./SortParts";
import { parts } from "./content";

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "assemble",
          title: parts.assemble,
          render: (next) => <Assemble onMistake={onMistake} onSolved={next} />,
        },
        {
          id: "edit",
          title: parts.edit,
          render: (next) => <EditAtom onSolved={next} />,
        },
        {
          id: "sort",
          title: parts.sort,
          render: (next) => <SortParts onMistake={onMistake} onSolved={next} />,
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}
