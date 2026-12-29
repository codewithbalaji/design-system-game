import { useEffect, useRef, useState } from "react";
import { Button } from "@/design-system/components";
import { cx } from "@/design-system/components/cx";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { ChooseOne, Parts } from "@/game/interactions";
import type { SceneProps } from "@/game/types";
import { Plank } from "@/plank/Plank";
import { brandClass, HiddenPlaces, MiniScreen } from "./BrandScreens";
import {
  fixText as text,
  sceneText,
  screens,
  sizes,
  teams,
  type SystemSize,
} from "./content";
import { readHandEdits } from "./handEdits";
import { checkSize, handResult, typicalResult } from "./logic";
import { TeamScene } from "./TeamScene";
import brand from "./BrandScreens.module.css";
import styles from "./level.module.css";

export function Fix({ onMistake, onComplete }: SceneProps) {
  const [changed, setChanged] = useState(false);
  /** -1 while the player is still on the token. */
  const [teamIndex, setTeamIndex] = useState(-1);
  const [size, setSize] = useState<SystemSize | null>(null);
  const [checked, setChecked] = useState(false);
  const team = teams[teamIndex];

  function goToTeam(index: number, next: () => void) {
    // After the last team its scene stays until the shell takes over.
    if (index < teams.length) {
      setTeamIndex(index);
      setSize(null);
      setChecked(false);
    }
    next();
  }

  return (
    <SceneLayout
      instructions={<p>{team ? text.match.instructions : text.token.text}</p>}
      scene={
        team ? (
          <TeamScene
            team={team}
            size={size}
            outcome={checked && size ? team.outcomes[size] : null}
          />
        ) : (
          <TokenScene changed={changed} />
        )
      }
      controls={
        <Parts
          onComplete={() => onComplete()}
          parts={[
            {
              id: "token",
              title: text.parts.token,
              render: (next) => (
                <TokenPart
                  changed={changed}
                  onChange={() => setChanged(true)}
                  onDone={() => goToTeam(0, next)}
                />
              ),
            },
            ...teams.map((current, index) => ({
              id: current.id,
              title: current.name,
              render: (next: () => void) => (
                <ChooseOne
                  legend={text.match.legend}
                  options={sizes}
                  check={(value) => {
                    setChecked(true);
                    return checkSize(current, value);
                  }}
                  onSelect={(value) => {
                    setSize(value as SystemSize);
                    setChecked(false);
                  }}
                  onMistake={onMistake}
                  onSolved={() => goToTeam(index + 1, next)}
                  // The same three options each time are easier to compare in place.
                  shuffle={false}
                />
              ),
            })),
          ]}
        />
      }
    />
  );
}

function TokenScene({ changed }: { changed: boolean }) {
  return (
    <Plank
      role="group"
      aria-label={text.scene}
      data-simulation=""
      className={brand.root}
    >
      <p className={cx(brand.token, brandClass(changed))}>
        <span className={cx(brand.swatch, brand.paint)} />
        <code>{text.token.name}</code>
        <span>{changed ? text.token.after : text.token.before}</span>
      </p>
      <div className={brand.grid}>
        {screens.map((screen, index) => (
          <MiniScreen
            key={screen.name}
            screen={screen}
            index={index}
            isNew={changed}
          />
        ))}
      </div>
      <HiddenPlaces isNew={changed} oldText={sceneText.waiting} />
    </Plank>
  );
}

interface TokenPartProps {
  changed: boolean;
  onChange: () => void;
  onDone: () => void;
}

function TokenPart({ changed, onChange, onDone }: TokenPartProps) {
  const announce = useAnnounce();
  const heading = useRef<HTMLHeadingElement>(null);
  const [own] = useState(readHandEdits);
  const byHand = own === null ? typicalResult : handResult(own);

  useEffect(() => {
    if (changed) heading.current?.focus();
  }, [changed]);

  if (!changed)
    return (
      <div className={styles.part}>
        <Button
          variant="primary"
          onClick={() => {
            onChange();
            announce(text.token.announce);
          }}
        >
          {text.token.apply}
        </Button>
      </div>
    );

  return (
    <div className={styles.part}>
      <h4 ref={heading} tabIndex={-1} className={styles.heading}>
        {text.token.done}
      </h4>
      <dl className={styles.comparison}>
        <div>
          <dt>
            {own === null ? text.token.byHandTypical : text.token.byHandYours}
          </dt>
          <dd>{text.token.result(byHand.edits, byHand.missed)}</dd>
        </div>
        <div className={styles.winner}>
          <dt>{text.token.withToken}</dt>
          <dd>{text.token.result(1, 0)}</dd>
        </div>
      </dl>
      <Button variant="primary" onClick={onDone}>
        {text.token.continue}
      </Button>
    </div>
  );
}
