import { CircleCheck } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import {
  blueQuestion,
  fixText as text,
  newPage,
  options,
  pages as firstPages,
  ruleQuestion,
  shapeQuestion,
  type Blue,
  type Corners,
  type Padding,
} from "./content";
import { checkBlue, checkRule } from "./logic";
import { PageBody, type ButtonLook } from "./SavePages";
import { Segments } from "./Segments";
import page from "./SavePages.module.css";
import styles from "./level.module.css";

const pages = [...firstPages, newPage];

export function Fix({ onMistake, onComplete }: SceneProps) {
  const [blue, setBlue] = useState<Blue | null>(null);
  const [padding, setPadding] = useState<Padding | null>(null);
  const [corners, setCorners] = useState<Corners | null>(null);
  const [rule, setRule] = useState<string | null>(null);

  const looks = pages.map(({ id, name, start, ...labels }) => {
    const look: ButtonLook = {
      blue: blue ?? start.blue,
      padding: padding ?? start.padding,
      corners: corners ?? start.corners,
      label:
        rule === "specific"
          ? labels.specificLabel
          : rule === "ok"
            ? ruleQuestion.okLabel
            : labels.teamLabel,
    };
    return { id, name, look };
  });

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Plank
          role="group"
          aria-label={text.scene}
          data-simulation=""
          className={page.plank}
        >
          <div className={page.pages}>
            {looks.map(({ id, name, look }) => (
              <div key={id} className={page.page}>
                <PageBody name={name} look={look} />
              </div>
            ))}
          </div>
          <div className={page.system}>
            <p className={page.systemName}>{text.system}</p>
            <dl className={page.decisions}>
              <Decision name={text.pieces.token}>
                {blue && text.tokenValue(blue)}
              </Decision>
              <Decision name={text.pieces.component}>
                {padding && corners && text.componentValue(padding, corners)}
              </Decision>
              <Decision name={text.pieces.guideline}>
                {rule === "specific" && text.guidelineValue}
              </Decision>
            </dl>
          </div>
        </Plank>
      }
      controls={
        <Parts
          onComplete={() => onComplete()}
          parts={[
            {
              id: "token",
              title: text.parts.token,
              render: (next) => (
                <ChooseOne
                  legend={blueQuestion.legend}
                  options={blueQuestion.options}
                  check={checkBlue}
                  onSelect={(value) => setBlue(value as Blue)}
                  onMistake={onMistake}
                  onSolved={next}
                  shuffle={false}
                />
              ),
            },
            {
              id: "component",
              title: text.parts.component,
              render: (next) => (
                <ShapePart
                  padding={padding}
                  corners={corners}
                  onPaddingChange={setPadding}
                  onCornersChange={setCorners}
                  onDone={next}
                />
              ),
            },
            {
              id: "guideline",
              title: text.parts.guideline,
              render: (next) => (
                <ChooseOne
                  legend={ruleQuestion.legend}
                  options={ruleQuestion.options}
                  check={checkRule}
                  onSelect={setRule}
                  onMistake={onMistake}
                  onSolved={next}
                />
              ),
            },
          ]}
        />
      }
    />
  );
}

function Decision({ name, children }: { name: string; children: ReactNode }) {
  return (
    <>
      <dt className={page.piece}>{name}</dt>
      {children ? (
        <dd className={page.decision}>
          <CircleCheck size={16} aria-hidden="true" />
          {children}
        </dd>
      ) : (
        <dd className={page.undecided}>{text.undecided}</dd>
      )}
    </>
  );
}

interface ShapePartProps {
  padding: Padding | null;
  corners: Corners | null;
  onPaddingChange: (value: Padding) => void;
  onCornersChange: (value: Corners) => void;
  onDone: () => void;
}

/** Two free choices with one button. Any padding and any corners are right. */
function ShapePart({
  padding,
  corners,
  onPaddingChange,
  onCornersChange,
  onDone,
}: ShapePartProps) {
  const announce = useAnnounce();
  const [built, setBuilt] = useState(false);

  function build() {
    setBuilt(true);
    announce(shapeQuestion.decided);
  }

  return (
    <div className={styles.part}>
      <p>{shapeQuestion.text}</p>
      <Segments
        {...options.padding}
        value={padding}
        onValueChange={onPaddingChange}
      />
      <Segments
        {...options.corners}
        value={corners}
        onValueChange={onCornersChange}
      />
      {built ? (
        <>
          <Banner tone="success">{shapeQuestion.decided}</Banner>
          <Button variant="primary" autoFocus onClick={onDone}>
            {text.continue}
          </Button>
        </>
      ) : (
        <Button
          variant="primary"
          disabled={!padding || !corners}
          onClick={build}
        >
          {shapeQuestion.apply}
        </Button>
      )}
    </div>
  );
}
