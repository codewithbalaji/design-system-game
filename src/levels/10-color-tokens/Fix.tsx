import { useState } from "react";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, MatchPairs, Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import type { PlankTheme } from "@/plank/Plank";
import { brokenPaints, type Paints } from "./colors";
import {
  ContrastTable,
  NamedError,
  ProjectCard,
  TaskLists,
  ThemedScene,
} from "./ColorScene";
import {
  ELEMENTS,
  fix as text,
  NAME_OPTIONS,
  STATUS_OPTIONS,
  TOKENS,
  type StatusAnswer,
} from "./content";
import { checkName, checkStatus, checkToken } from "./logic";

interface PartProps {
  theme: PlankTheme;
  onThemeChange: (theme: PlankTheme) => void;
  onMistake: () => void;
  onSolved: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  const [theme, setTheme] = useState<PlankTheme>("dark");
  const shared = { theme, onThemeChange: setTheme, onMistake };
  return (
    <Parts
      parts={[
        {
          id: "tokens",
          title: text.parts.tokens,
          render: (next) => <TokensPart {...shared} onSolved={next} />,
        },
        {
          id: "status",
          title: text.parts.status,
          render: (next) => <StatusPart {...shared} onSolved={next} />,
        },
        {
          id: "name",
          title: text.parts.name,
          render: (next) => <NamePart {...shared} onSolved={next} />,
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}

function TokensPart({ theme, onThemeChange, onMistake, onSolved }: PartProps) {
  const [paints, setPaints] = useState<Paints>(brokenPaints);
  return (
    <SceneLayout
      instructions={<p>{text.tokens.intro}</p>}
      scene={
        <ThemedScene theme={theme} onThemeChange={onThemeChange}>
          <ProjectCard paints={paints} theme={theme} />
          <ContrastTable paints={paints} />
        </ThemedScene>
      }
      controls={
        <MatchPairs
          legend={text.tokens.legend}
          items={ELEMENTS}
          targets={TOKENS}
          check={(id, token) => {
            // Wrong tokens show in the card too, so the player sees what happens.
            setPaints((last) => ({ ...last, [id]: token }));
            return checkToken(id, token);
          }}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}

function StatusPart({ theme, onThemeChange, onMistake, onSolved }: PartProps) {
  const [answer, setAnswer] = useState<StatusAnswer | null>(null);
  return (
    <SceneLayout
      instructions={<p>{text.status.intro}</p>}
      scene={
        <ThemedScene theme={theme} onThemeChange={onThemeChange}>
          <TaskLists answer={answer} theme={theme} />
        </ThemedScene>
      }
      controls={
        <ChooseOne
          legend={text.status.legend}
          options={STATUS_OPTIONS.map(({ value, label }) => ({ value, label }))}
          check={checkStatus}
          onSelect={(value) => setAnswer(value as StatusAnswer)}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}

function NamePart({ theme, onThemeChange, onMistake, onSolved }: PartProps) {
  const [name, setName] = useState<string | null>(null);
  return (
    <SceneLayout
      instructions={<p>{text.name.intro}</p>}
      scene={
        <ThemedScene theme={theme} onThemeChange={onThemeChange}>
          <NamedError name={name} theme={theme} />
        </ThemedScene>
      }
      controls={
        <ChooseOne
          legend={text.name.legend}
          options={NAME_OPTIONS.map(({ value, label }) => ({ value, label }))}
          check={checkName}
          onSelect={setName}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}
