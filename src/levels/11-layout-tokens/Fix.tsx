import { useState } from "react";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, Parts, ScaleSlider } from "@/game/interactions";
import { Answer } from "@/game/interactions/Answer";
import { useAnswer } from "@/game/interactions/useAnswer";
import type { SceneProps } from "@/game/types";
import { CardsScene, UnitsScene } from "./CardScenes";
import { ColumnsPart } from "./ColumnsPart";
import {
  fix as text,
  FONT_SIZES,
  GAPS,
  OFF_SCALE_OPTIONS,
  SCALE,
  START_GAPS,
  UNIT_OPTIONS,
  type OffScaleAnswer,
} from "./content";
import { FormScene, fromFour } from "./FormScene";
import { checkGaps, checkOffScale, checkUnit } from "./logic";

interface PartProps {
  onMistake: () => void;
  onSolved: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      parts={[
        {
          id: "gaps",
          title: text.parts.gaps,
          render: (next) => <GapsPart onMistake={onMistake} onSolved={next} />,
        },
        {
          id: "off-scale",
          title: text.parts.offScale,
          render: (next) => (
            <OffScalePart onMistake={onMistake} onSolved={next} />
          ),
        },
        {
          id: "columns",
          title: text.parts.columns,
          render: (next) => (
            <ColumnsPart onMistake={onMistake} onSolved={next} />
          ),
        },
        {
          id: "units",
          title: text.parts.units,
          render: (next) => <UnitsPart onMistake={onMistake} onSolved={next} />,
        },
      ]}
      onComplete={() => onComplete()}
    />
  );
}

function GapsPart({ onMistake, onSolved }: PartProps) {
  const [gaps, setGaps] = useState(START_GAPS);
  const { feedback, submit, clear } = useAnswer(onMistake);

  return (
    <SceneLayout
      instructions={<p>{text.gaps.intro}</p>}
      scene={<FormScene overlay gaps={fromFour(gaps)} />}
      controls={
        <>
          {GAPS.map((gap) => (
            <ScaleSlider
              key={gap.id}
              label={gap.label}
              value={gaps[gap.id]}
              onValueChange={(value) => {
                setGaps({ ...gaps, [gap.id]: value });
                clear();
              }}
              unit="px"
              scale={SCALE}
            />
          ))}
          <Answer
            feedback={feedback}
            ready
            onCheck={() => submit(checkGaps(gaps))}
            onContinue={onSolved}
          />
        </>
      }
    />
  );
}

function OffScalePart({ onMistake, onSolved }: PartProps) {
  const [answer, setAnswer] = useState<OffScaleAnswer | null>(null);
  return (
    <SceneLayout
      instructions={<p>{text.offScale.intro}</p>}
      scene={<CardsScene answer={answer} />}
      controls={
        <ChooseOne
          legend={text.offScale.legend}
          options={OFF_SCALE_OPTIONS.map(({ value, label }) => ({
            value,
            label,
          }))}
          check={checkOffScale}
          onSelect={(value) => setAnswer(value as OffScaleAnswer)}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}

function UnitsPart({ onMistake, onSolved }: PartProps) {
  const [size, setSize] = useState(FONT_SIZES[0] ?? 16);
  return (
    <SceneLayout
      instructions={<p>{text.units.intro}</p>}
      scene={
        <UnitsScene size={size}>
          <ScaleSlider
            label={text.units.slider}
            value={size}
            onValueChange={setSize}
            unit="px"
            scale={FONT_SIZES}
          />
        </UnitsScene>
      }
      controls={
        <ChooseOne
          legend={text.units.legend}
          options={UNIT_OPTIONS.map(({ value, label }) => ({ value, label }))}
          check={(value) => {
            // The answer is only visible with a bigger default.
            if (size === FONT_SIZES[0]) setSize(FONT_SIZES.at(-1) ?? size);
            return checkUnit(value);
          }}
          onMistake={onMistake}
          onSolved={onSolved}
        />
      }
    />
  );
}
