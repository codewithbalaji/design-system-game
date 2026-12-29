import { CircleCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/design-system/components";
import { ChooseOne, MatchPairs, Parts } from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import {
  logoPlaces,
  logos,
  logoText,
  principleResults,
  principles,
  principleText,
  rewrites,
  rewriteText,
  versions,
  wordPlaces,
  words,
  wordText,
  type LogoId,
  type LogoPlace,
  type PrincipleId,
  type Rewrite,
} from "./content";
import { Logo } from "./Logo";
import { checkLogo, checkPrinciple, checkRewrite, checkWord } from "./logic";
import { MessageScene } from "./MessageScene";
import messy from "./level.messy.module.css";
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
        ...rewrites.map((rewrite) => ({
          id: rewrite.id,
          title: rewrite.title,
          render: (next: () => void) => (
            <RewritePart rewrite={rewrite} onMistake={onMistake} next={next} />
          ),
        })),
        {
          id: "words",
          title: wordText.title,
          render: (next) => <WordPart onMistake={onMistake} next={next} />,
        },
        {
          id: "principle",
          title: principleText.title,
          render: (next) => <PrinciplePart onMistake={onMistake} next={next} />,
        },
        {
          id: "logo",
          title: logoText.title,
          render: (next) => <LogoPart onMistake={onMistake} next={next} />,
        },
      ]}
    />
  );
}

/** Plank shows the selected message at once. Sam reacts when it is checked. */
function RewritePart({
  rewrite,
  onMistake,
  next,
}: PartProps & { rewrite: Rewrite }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const option = selected === null ? undefined : rewrite.options[selected];
  const sam = !option
    ? rewrite.start
    : checked
      ? option.sam
      : { mood: "reading" as const, thought: rewriteText.reading };

  return (
    <SceneLayout
      instructions={
        <p>
          <strong>{rewriteText.factFrom}</strong> {rewrite.fact}
        </p>
      }
      scene={
        <MessageScene
          kind={rewrite.kind}
          message={option?.text ?? rewrite.bad}
          sam={sam}
        />
      }
      controls={
        <ChooseOne
          legend={rewriteText.legend}
          options={Object.entries(rewrite.options).map(([value, { text }]) => ({
            value,
            label: text,
          }))}
          onSelect={(value) => {
            setSelected(value);
            setChecked(false);
          }}
          check={(value) => {
            setChecked(true);
            return checkRewrite(rewrite, value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function WordPart({ onMistake, next }: PartProps) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [labels, setLabels] = useState<Record<string, string>>({});
  return (
    <SceneLayout
      instructions={<p>{wordText.instructions}</p>}
      scene={
        <figure aria-label={wordText.scene}>
          <Plank className={styles.window} data-simulation="">
            <ul className={styles.places}>
              {wordPlaces.map((place) => (
                <li key={place.id} className={styles.place}>
                  <span className={styles.caption}>{place.label}</span>
                  <span className={styles.placeRow}>
                    <span>{place.thing}</span>
                    <span className={styles.dangerButton}>
                      <Trash2 size={16} aria-hidden="true" />
                      {labels[place.id] ?? place.old}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Plank>
        </figure>
      }
      controls={
        <MatchPairs
          legend={wordText.legend}
          items={wordPlaces}
          targets={words}
          shuffle={false}
          check={(place, word) => {
            setLabels({ ...labels, [place]: word });
            return checkWord(word, chosen);
          }}
          onMatched={(_, word) => setChosen(word)}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function PrinciplePart({ onMistake, next }: PartProps) {
  const [checked, setChecked] = useState<PrincipleId | "start">("start");
  const { verdict, settled } = principleResults[checked];
  return (
    <SceneLayout
      instructions={<p>{principleText.instructions}</p>}
      scene={
        <figure aria-label={principleText.scene}>
          <Plank className={styles.window} data-simulation="">
            <ul className={styles.places}>
              {versions.map(({ id, fan, argument, label }) => (
                <li key={id} className={styles.place}>
                  <span className={styles.caption}>
                    {fan}: &ldquo;{argument}&rdquo;
                  </span>
                  <span className={styles.placeRow}>
                    <span
                      className={
                        id === "clear" ? styles.button : messy.decorated
                      }
                    >
                      {label}
                    </span>
                    {settled && id === "clear" && (
                      <Badge tone="success" icon={CircleCheck}>
                        {principleText.chosen}
                      </Badge>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.verdict}>{verdict}</p>
          </Plank>
        </figure>
      }
      controls={
        <ChooseOne
          legend={principleText.legend}
          options={principles}
          check={(value) => {
            setChecked(value as PrincipleId);
            return checkPrinciple(value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function LogoPart({ onMistake, next }: PartProps) {
  const [placed, setPlaced] = useState<Partial<Record<LogoPlace, LogoId>>>({});
  return (
    <SceneLayout
      instructions={<p>{logoText.instructions}</p>}
      scene={<LogoScene placed={placed} />}
      controls={
        <MatchPairs
          legend={logoText.legend}
          items={logoPlaces}
          targets={logos}
          check={(place, logo) => {
            setPlaced({ ...placed, [place]: logo });
            return checkLogo(place, logo);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function LogoScene({ placed }: { placed: Partial<Record<LogoPlace, LogoId>> }) {
  const slot = (place: LogoPlace) => {
    const logo = placed[place];
    return (
      <span className={styles.slot} data-place={place} data-logo={logo}>
        {logo && <Logo version={logo} />}
      </span>
    );
  };
  const caption = (place: LogoPlace) => (
    <span className={styles.caption}>
      {logoPlaces.find(({ id }) => id === place)?.label}
      {": "}
      {logos.find(({ value }) => value === placed[place])?.label ??
        logoText.empty}
    </span>
  );

  return (
    <div className={styles.stack}>
      <figure aria-label={logoText.scene}>
        <Plank className={styles.window} data-simulation="">
          <div className={styles.place}>
            {caption("tab")}
            <span className={styles.tab}>
              {slot("tab")}
              {logoText.tabTitle}
            </span>
          </div>
          <div className={styles.place}>
            {caption("print")}
            <span className={styles.receipt}>
              {slot("print")}
              {logoText.receipt}
            </span>
          </div>
          <div className={styles.place}>
            {caption("header")}
            <span className={styles.header}>
              {slot("header")}
              {logoText.nav}
            </span>
          </div>
        </Plank>
      </figure>
      <figure aria-label={logoText.versions}>
        <Plank className={styles.window}>
          <ul className={styles.versions}>
            {logos.map(({ value, label }) => (
              <li key={value} className={styles.version}>
                <span className={styles.showcase} data-logo={value}>
                  <Logo version={value} />
                </span>
                <span className={styles.caption}>{label}</span>
              </li>
            ))}
          </ul>
        </Plank>
      </figure>
    </div>
  );
}
