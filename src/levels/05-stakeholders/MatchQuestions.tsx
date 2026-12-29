import { useState } from "react";
import { SceneLayout } from "@/game/components/SceneLayout";
import { MatchPairs } from "@/game/interactions";
import { ModalMock } from "./ModalMock";
import { matchText, questions, roleChoices, type RoleId } from "./content";
import { checkMatch } from "./logic";

interface MatchQuestionsProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function MatchQuestions({ onMistake, onSolved }: MatchQuestionsProps) {
  const [missing, setMissing] = useState<RoleId[]>(() =>
    questions.map((question) => question.answer),
  );
  return (
    <SceneLayout
      instructions={<p>{matchText.instructions}</p>}
      scene={<ModalMock missing={missing} />}
      controls={
        <MatchPairs
          legend={matchText.legend}
          items={questions}
          targets={roleChoices}
          check={checkMatch}
          onMistake={onMistake}
          onMatched={(_, role) =>
            setMissing((ids) => ids.filter((id) => id !== role))
          }
          onSolved={onSolved}
        />
      }
    />
  );
}
