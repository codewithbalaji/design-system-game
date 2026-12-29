import { BadgeCheck, CircleDashed, CircleSlash } from "lucide-react";
import { useState } from "react";
import { MatchPairs, OrderSteps, Parts, PickMany } from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps, Stars } from "@/game/types";
import { Plank } from "@/plank/Plank";
import {
  breakingText,
  checklistText,
  partTitles,
  releaseText,
  TEAMS,
  teamText,
  toolsText,
  type ChangeId,
  type JobId,
  type ReleaseId,
  type ToolId,
} from "./content";
import {
  checkBreaking,
  checkChecklist,
  checkRelease,
  checkTool,
  correctFromStart,
  nextVersion,
  screenEffect,
  starsFor,
  teamStatus,
} from "./logic";
import { Simulation } from "./Simulation";
import { TeamScreens } from "./TeamScreens";
import styles from "./level.module.css";
import messy from "./teams.messy.module.css";

interface PartProps {
  onMistake: () => void;
  next: () => void;
}

export function Fix({ onMistake, onComplete }: SceneProps) {
  const [stars, setStars] = useState<Stars>(1);
  return (
    <Parts
      parts={[
        {
          id: "releases",
          title: partTitles.releases,
          render: (next) => (
            <ReleasesPart
              onMistake={onMistake}
              onStars={(earned) => {
                setStars(earned);
                next();
              }}
            />
          ),
        },
        {
          id: "tools",
          title: partTitles.tools,
          render: (next) => <ToolsPart onMistake={onMistake} next={next} />,
        },
        {
          id: "checklist",
          title: partTitles.checklist,
          render: (next) => <ChecklistPart onMistake={onMistake} next={next} />,
        },
        {
          id: "breaking",
          title: partTitles.breaking,
          render: (next) => <BreakingPart onMistake={onMistake} next={next} />,
        },
      ]}
      onComplete={() => onComplete({ stars })}
    />
  );
}

function ReleasesPart({
  onMistake,
  onStars,
}: {
  onMistake: () => void;
  onStars: (stars: Stars) => void;
}) {
  const [last, setLast] = useState<{
    change: ChangeId;
    release: ReleaseId;
  } | null>(null);
  const status =
    last && releaseText.status[teamStatus(last.change, last.release)];
  const label =
    last && releaseText.changes.find(({ id }) => id === last.change)?.label;

  return (
    <SceneLayout
      instructions={
        <>
          <p>{releaseText.instructions}</p>
          <p className={styles.note}>{releaseText.starRule}</p>
        </>
      }
      scene={
        <TeamScreens
          caption={status ? releaseText.caption(status) : releaseText.waiting}
          effect={(team) =>
            last ? screenEffect(team, last.change, last.release) : "none"
          }
          top={
            <span className={styles.strong}>
              {last && label
                ? releaseText.result(
                    label,
                    nextVersion(releaseText.current, last.release),
                  )
                : releaseText.current}
            </span>
          }
          note={() => status}
        />
      }
      controls={
        <MatchPairs
          legend={releaseText.legend}
          items={releaseText.changes}
          targets={releaseText.types}
          // Patch, minor, major is a scale, and the order helps to learn it.
          shuffleTargets={false}
          check={(itemId, target) => {
            setLast({
              change: itemId as ChangeId,
              release: target as ReleaseId,
            });
            return checkRelease(itemId, target);
          }}
          onMistake={onMistake}
          onSolved={(result) => onStars(starsFor(result))}
        />
      }
    />
  );
}

function ToolsPart({ onMistake, next }: PartProps) {
  const [tried, setTried] = useState<Partial<Record<ToolId, JobId>>>({});
  const isRight = (id: ToolId) => tried[id] === toolsText.answers[id];
  const result = (id: ToolId) => {
    const job = tried[id];
    if (!job) return toolsText.idle;
    if (!isRight(id)) return toolsText.missed[job];
    return id === "catalog"
      ? toolsText.states.join(", ")
      : toolsText.output[id];
  };

  return (
    <SceneLayout
      instructions={<p>{toolsText.instructions}</p>}
      scene={
        <Simulation
          label={toolsText.sceneLabel}
          caption={toolsText.tools
            .map((tool) => `${tool.label}: ${result(tool.id)}`)
            .join(". ")
            .concat(".")
            .replaceAll("..", ".")}
          hideCaption
        >
          <div className={styles.root}>
            {toolsText.tools.map(({ id, label }) => (
              <div key={id} className={styles.tool}>
                <span className={styles.toolIcon}>
                  {!tried[id] ? (
                    <CircleDashed size={20} />
                  ) : isRight(id) ? (
                    <BadgeCheck size={20} />
                  ) : (
                    <CircleSlash size={20} />
                  )}
                </span>
                <span className={styles.toolText}>
                  <span className={styles.strong}>{label}</span>
                  {id === "catalog" && isRight(id) ? (
                    <span className={styles.states}>
                      {toolsText.states.map((state, index) => (
                        <span
                          key={state}
                          className={
                            index === 0 ? styles.primary : styles.quiet
                          }
                        >
                          {state}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className={tried[id] ? undefined : styles.muted}>
                      {result(id)}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </Simulation>
      }
      controls={
        <MatchPairs
          legend={toolsText.legend}
          items={toolsText.tools}
          targets={toolsText.jobs}
          check={(itemId, target) => {
            setTried((last) => ({ ...last, [itemId]: target }));
            return checkTool(itemId, target);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

const PROOFS = ["story", "tests", "keyboard", "dark"] as const;

function ChecklistPart({ onMistake, next }: PartProps) {
  const [chosen, setChosen] = useState<string[]>([]);
  const has = (id: string) => chosen.includes(id);
  const labels = checklistText.options
    .filter(({ value }) => has(value))
    .map(({ label }) => label);
  const { button } = checklistText;

  return (
    <SceneLayout
      instructions={<p>{checklistText.instructions}</p>}
      scene={
        <Simulation
          label={checklistText.sceneLabel}
          caption={checklistText.caption(labels)}
        >
          <div className={styles.root}>
            <span className={styles.strong}>{checklistText.title}</span>
            <div className={styles.proofs}>
              {PROOFS.map((id) => (
                <div key={id} className={styles.proof} data-on={has(id)}>
                  <span className={styles.strong}>
                    {checklistText.proofNames[id]}
                  </span>
                  <Plank
                    theme={id === "dark" ? "dark" : "light"}
                    className={styles.sample}
                  >
                    <span
                      className={[
                        styles.small,
                        id === "keyboard" && has(id) && styles.outlined,
                        id === "dark" && !has(id) && messy.unreadable,
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {button}
                    </span>
                  </Plank>
                  <span className={styles.muted}>
                    {has(id)
                      ? checklistText.proofs[id]
                      : checklistText.unproven}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Simulation>
      }
      controls={
        <PickMany
          legend={checklistText.legend}
          options={checklistText.options}
          check={checkChecklist}
          onMistake={onMistake}
          onSelect={setChosen}
          onSolved={next}
        />
      }
    />
  );
}

function BreakingPart({ onMistake, next }: PartProps) {
  const [right, setRight] = useState<number | null>(null);
  const isSolved = right === breakingText.answer.length;
  const isBroken = right === 0 || right === 2;
  const caption =
    right === null
      ? breakingText.captions.start
      : isSolved
        ? breakingText.captions.solved
        : breakingText.captions[right as 0 | 1 | 2];

  return (
    <SceneLayout
      instructions={<p>{breakingText.instructions}</p>}
      scene={
        <Simulation label={breakingText.sceneLabel} caption={caption}>
          <div className={styles.root}>
            <div className={styles.teams}>
              {TEAMS.map((team) => (
                <div key={team} className={styles.team}>
                  <span className={styles.teamName}>
                    {teamText.names[team]}
                  </span>
                  <div className={styles.teamScreen}>
                    <code className={styles.code}>
                      {isSolved ? breakingText.newName : breakingText.oldName}
                    </code>
                    <span
                      className={isBroken ? messy.unstyled : styles.primary}
                    >
                      {teamText.buttons[team]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Simulation>
      }
      controls={
        <OrderSteps
          legend={breakingText.legend}
          steps={breakingText.steps}
          check={(ids) => {
            setRight(correctFromStart(ids));
            return checkBreaking(ids);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}
