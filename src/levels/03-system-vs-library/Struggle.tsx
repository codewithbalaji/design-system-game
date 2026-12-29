import { Button, RadioGroup } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import {
  messageParts,
  struggleSituations,
  struggleText as text,
} from "./content";
import { MessageScene } from "./MessageScene";
import { useMessages } from "./useMessages";
import styles from "./level.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const messages = useMessages(struggleSituations);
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
          parts={struggleSituations.map(
            ({ id, page, message, reactions }, index) => ({
              id,
              title: text.title(page),
              render: (next: () => void) => (
                <div className={styles.message}>
                  <RadioGroup
                    legend={text.legend(message)}
                    options={messageParts}
                    value={part}
                    onValueChange={messages.choose}
                  />
                  {reacted ? (
                    <Button
                      variant="primary"
                      autoFocus
                      onClick={() => {
                        messages.advance();
                        next();
                      }}
                    >
                      {index + 1 < struggleSituations.length
                        ? text.next
                        : text.finish}
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      disabled={!part}
                      onClick={() => {
                        messages.react();
                        if (part) announce(text.announce(reactions[part]));
                      }}
                    >
                      {text.show}
                    </Button>
                  )}
                </div>
              ),
            }),
          )}
        />
      }
    />
  );
}
