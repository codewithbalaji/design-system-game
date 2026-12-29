import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { fixText as text, messageParts, situations } from "./content";
import { checkPart } from "./logic";
import { MessageScene } from "./MessageScene";
import { useMessages } from "./useMessages";

export function Fix({ onMistake, onComplete }: SceneProps) {
  const messages = useMessages(situations);
  const { situation, part, reacted } = messages;
  if (!situation) return null;

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <MessageScene situation={situation} part={part} reacted={reacted} />
      }
      controls={
        <Parts
          onComplete={() => onComplete()}
          parts={situations.map((current) => ({
            id: current.id,
            title: text.title(current.page),
            render: (next: () => void) => (
              <ChooseOne
                legend={text.legend(current.message)}
                options={messageParts}
                check={(value) => {
                  messages.react();
                  return checkPart(current, value);
                }}
                onSelect={messages.choose}
                onMistake={onMistake}
                onSolved={() => {
                  messages.advance();
                  next();
                }}
                // The same three options each time are easier to compare in place.
                shuffle={false}
              />
            ),
          }))}
        />
      }
    />
  );
}
