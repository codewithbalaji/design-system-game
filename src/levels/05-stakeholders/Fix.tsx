import { Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { AssignRoles } from "./AssignRoles";
import { MatchQuestions } from "./MatchQuestions";
import { parts } from "./content";

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "assign",
          title: parts.assign,
          render: (next) => <AssignRoles onSolved={next} />,
        },
        {
          id: "match",
          title: parts.match,
          render: (next) => (
            <MatchQuestions onMistake={onMistake} onSolved={next} />
          ),
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}
