import { useEffect, useRef, useState } from "react";
import { Icon } from "@/design-system/components";
import { SceneLayout } from "@/game/components/SceneLayout";
import {
  ChooseOne,
  MatchPairs,
  Parts,
  ScaleSlider,
  SortIntoGroups,
} from "@/game/interactions";
import { Answer } from "@/game/interactions/Answer";
import { useAnswer } from "@/game/interactions/useAnswer";
import type { SceneProps } from "@/game/types";
import {
  BAD_READING,
  fix as text,
  FOUND_SIZES,
  ICON_BUTTONS,
  ICON_QUESTIONS,
  NAME_OPTIONS,
  READING_CONTROLS,
  ROLES,
  type IconAnswer,
  type RoleId,
} from "./content";
import { BUTTON_ICONS, IconScene, ReaderScene } from "./IconScenes";
import { checkIcon, checkName, checkReading, checkSize } from "./logic";
import styles from "./Fix.module.css";
import { SizesScene, WideReadingScene, type Assigned } from "./TextScenes";

interface PartProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "reading",
          title: text.parts.reading,
          render: (next) => (
            <ReadingPart onMistake={onMistake} onSolved={next} />
          ),
        },
        {
          id: "sizes",
          title: text.parts.sizes,
          render: (next) => <SizesPart onMistake={onMistake} onSolved={next} />,
        },
        {
          id: "icons",
          title: text.parts.icons,
          render: (next) => <IconsPart onMistake={onMistake} onSolved={next} />,
        },
        {
          id: "names",
          title: text.parts.names,
          render: (next) => <NamesPart onMistake={onMistake} onSolved={next} />,
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}

function ReadingPart({ onMistake, onSolved }: PartProps) {
  const [settings, setSettings] = useState(BAD_READING);
  const { feedback, submit, clear } = useAnswer(onMistake);
  return (
    <SceneLayout
      instructions={<p>{text.reading.intro}</p>}
      scene={<WideReadingScene settings={settings} />}
      controls={
        <>
          {READING_CONTROLS.map(({ id, ...control }) => (
            <ScaleSlider
              key={id}
              {...control}
              value={settings[id]}
              onValueChange={(value) => {
                setSettings({ ...settings, [id]: value });
                clear();
              }}
            />
          ))}
          <Answer
            feedback={feedback}
            ready
            onCheck={() => submit(checkReading(settings))}
            onContinue={onSolved}
          />
        </>
      }
    />
  );
}

function SizesPart({ onMistake, onSolved }: PartProps) {
  const [assigned, setAssigned] = useState<Assigned>({});
  return (
    <SceneLayout
      instructions={<p>{text.sizes.intro}</p>}
      scene={<SizesScene assigned={assigned} />}
      controls={
        <SortIntoGroups
          legend={text.sizes.legend}
          items={FOUND_SIZES}
          groups={ROLES}
          shuffle={false}
          check={(id, role) => {
            // A wrong role shows in the scene too, until the next try.
            setAssigned((last) => ({ ...last, [id]: role as RoleId }));
            return checkSize(id, role);
          }}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}

function IconsPart({ onMistake, onSolved }: PartProps) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<IconAnswer | null>(null);
  const progress = useRef<HTMLParagraphElement>(null);
  const question = ICON_QUESTIONS[index];

  // The new question replaces the button that had focus.
  useEffect(() => {
    if (index > 0) progress.current?.focus();
  }, [index]);

  if (!question) return null;

  return (
    <SceneLayout
      instructions={
        <>
          <p ref={progress} tabIndex={-1} className={styles.progress}>
            {text.icons.progress(index + 1, ICON_QUESTIONS.length)}
          </p>
          <p>{question.intro}</p>
        </>
      }
      scene={<IconScene question={question.id} answer={answer} />}
      controls={
        <ChooseOne
          key={question.id}
          legend={question.legend}
          options={question.options.map(({ value, label }) => ({
            value,
            label,
          }))}
          check={checkIcon}
          onSelect={(value) => setAnswer(value as IconAnswer)}
          onMistake={onMistake}
          onSolved={() => {
            if (index + 1 === ICON_QUESTIONS.length) return onSolved();
            setAnswer(null);
            setIndex(index + 1);
          }}
        />
      }
    />
  );
}

function NamesPart({ onMistake, onSolved }: PartProps) {
  const [names, setNames] = useState<Partial<Record<string, string>>>({});
  return (
    <SceneLayout
      instructions={<p>{text.names.intro}</p>}
      scene={<ReaderScene names={names} />}
      controls={
        <MatchPairs
          legend={text.names.legend}
          items={ICON_BUTTONS}
          targets={NAME_OPTIONS}
          check={(id, name) => {
            // The reader says the wrong name too, so the player sees the result.
            setNames((last) => ({ ...last, [id]: name }));
            return checkName(id, name);
          }}
          renderItem={({ id, label, detail }) => {
            const button = ICON_BUTTONS.find((b) => b.id === id);
            return (
              <>
                <p className={styles.item}>
                  {button && <Icon icon={BUTTON_ICONS[button.id]} size={24} />}
                  {label}
                </p>
                <p>{detail}</p>
              </>
            );
          }}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}
