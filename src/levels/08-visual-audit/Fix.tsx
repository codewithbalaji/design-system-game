import { ListChecks } from "lucide-react";
import { useState } from "react";
import {
  Button,
  Card,
  Icon,
  RadioGroup,
  VisuallyHidden,
} from "@/design-system/components";
import { ChooseOne, Parts } from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import { useAnnounce } from "@/game/components/LiveRegion";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { ButtonsPart } from "./ButtonsPart";
import {
  buttonsText,
  checklist,
  checklistText,
  dateOptions,
  dateScenes,
  dateText,
  deadlines,
  labelOptions,
  labelText,
  regions,
  regionText,
  type DateChoice,
  type LabelChoice,
} from "./content";
import { checkDates, checkLabel, formatDate, toDate } from "./logic";
import messy from "./buttons.messy.module.css";
import styles from "./level.module.css";

interface PartProps {
  onMistake: () => void;
  next: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  return (
    <Parts
      onComplete={() => onComplete()}
      parts={[
        {
          id: "buttons",
          title: buttonsText.title,
          render: (next) => <ButtonsPart onMistake={onMistake} next={next} />,
        },
        {
          id: "dates",
          title: dateText.title,
          render: (next) => <DatesPart onMistake={onMistake} next={next} />,
        },
        {
          id: "regions",
          title: regionText.title,
          render: (next) => <RegionsPart next={next} />,
        },
        {
          id: "label",
          title: labelText.title,
          render: (next) => <LabelPart onMistake={onMistake} next={next} />,
        },
        {
          id: "checklist",
          title: checklistText.title,
          render: (next) => <ChecklistPart next={next} />,
        },
      ]}
    />
  );
}

function DatesPart({ onMistake, next }: PartProps) {
  const [checked, setChecked] = useState<DateChoice | "start">("start");
  const scene = dateScenes[checked];
  return (
    <SceneLayout
      instructions={<p>{dateText.instructions}</p>}
      scene={
        <figure aria-label={dateText.scene}>
          <Plank className={styles.window} data-simulation="">
            <h4>{scene.title}</h4>
            <ul className={styles.cards}>
              {scene.rows.map(({ who, date, note }) => (
                <li key={who} className={styles.card}>
                  <span className={styles.caption}>{who}</span>
                  <span className={styles.date}>{date}</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Plank>
        </figure>
      }
      controls={
        <ChooseOne
          legend={dateText.legend}
          options={dateOptions}
          check={(value) => {
            setChecked(value as DateChoice);
            return checkDates(value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function RegionsPart({ next }: Pick<PartProps, "next">) {
  const announce = useAnnounce();
  const [region, setRegion] = useState("en-GB");
  const due = (deadline: (typeof deadlines)[number], where = region) =>
    `${regionText.due} ${formatDate(toDate(deadline), where)}`;

  function choose(next: string) {
    setRegion(next);
    announce(
      deadlines.map((item) => `${item.name}: ${due(item, next)}`).join(". "),
    );
  }

  return (
    <SceneLayout
      instructions={<p>{regionText.instructions}</p>}
      scene={
        <figure aria-label={regionText.scene}>
          <Plank className={styles.window} data-simulation="">
            <h4>{regionText.heading}</h4>
            <ul className={styles.list}>
              {deadlines.map((deadline) => (
                <li key={deadline.name} className={styles.listRow}>
                  <span className={styles.strong}>{deadline.name}</span>
                  <span>{due(deadline)}</span>
                </li>
              ))}
            </ul>
            <code className={styles.code}>{regionText.call(region)}</code>
          </Plank>
        </figure>
      }
      controls={
        <>
          <RadioGroup
            legend={regionText.legend}
            options={regions}
            value={region}
            onValueChange={choose}
          />
          <Button variant="primary" onClick={next}>
            {regionText.next}
          </Button>
        </>
      }
    />
  );
}

function LabelPart({ onMistake, next }: PartProps) {
  const [checked, setChecked] = useState<LabelChoice | "start">("start");
  return (
    <SceneLayout
      instructions={<p>{labelText.instructions}</p>}
      scene={<LabelScene fix={checked} />}
      controls={
        <ChooseOne
          legend={labelText.legend}
          options={labelOptions}
          check={(value) => {
            setChecked(value as LabelChoice);
            return checkLabel(value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function LabelScene({ fix }: { fix: LabelChoice | "start" }) {
  return (
    <figure aria-label={labelText.scene} className={styles.figure}>
      <Plank className={styles.window} data-simulation="" aria-hidden="true">
        <div className={styles.cards}>
          {[labelText.english, labelText.german].map(
            ({ language, lang, label }) => {
              // The bad fixes are only needed for the label that doesn't fit.
              const applied = lang === "en" && fix !== "grow" ? "start" : fix;
              return (
                <div key={lang} className={styles.card}>
                  <span className={styles.caption}>{language}</span>
                  <span
                    lang={lang}
                    data-fix={applied}
                    className={`${styles.sample} ${styles.primary} ${fix === "grow" ? "" : messy.fixedWidth}`}
                  >
                    {label}
                  </span>
                </div>
              );
            },
          )}
        </div>
      </Plank>
      <figcaption>
        <VisuallyHidden>{labelText.descriptions[fix]}</VisuallyHidden>
      </figcaption>
    </figure>
  );
}

function ChecklistPart({ next }: Pick<PartProps, "next">) {
  return (
    <SceneLayout
      instructions={<p>{checklistText.instructions}</p>}
      scene={
        <Card>
          <ul aria-label={checklistText.list} className={styles.checklist}>
            {checklist.map(({ topic, ask }) => (
              <li key={topic}>
                <Icon icon={ListChecks} />
                <span>
                  <strong>{topic}</strong>
                  <span className={styles.ask}>{ask}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      }
      controls={
        <Button variant="primary" onClick={next}>
          {checklistText.done}
        </Button>
      }
    />
  );
}
