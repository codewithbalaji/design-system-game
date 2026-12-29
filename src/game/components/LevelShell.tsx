import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, ButtonLink, Icon } from "@/design-system/components";
import { plankHealth } from "@/game/engine/health";
import { useGame } from "@/game/state/useGame";
import type { Attempt, LevelEntry, LevelScenes } from "@/game/types";
import { PlankPreview } from "@/plank/PlankPreview";
import { BeforeAfter } from "./BeforeAfter";
import { BriefPhase } from "./BriefPhase";
import { CodePanel } from "./CodePanel";
import { ConceptPhase } from "./ConceptPhase";
import { HintPanel } from "./HintPanel";
import { LevelErrorBoundary } from "./LevelErrorBoundary";
import { LiveRegion, useAnnounce } from "./LiveRegion";
import { PhaseProgress } from "./PhaseProgress";
import { ResultPhase } from "./ResultPhase";
import { SceneGate } from "./SceneGate";
import { SceneExtras } from "./SceneLayout";
import { characters } from "./characters";
import { describeHealthChanges } from "./healthChanges";
import { shellText } from "./shellText";
import { starReason } from "./starReason";
import { useScenes } from "./useScenes";
import styles from "./LevelShell.module.css";

/**
 * When to use: once per level page, for a level that is unlocked. It runs the
 * five phases, so a level only supplies its content and its scenes.
 */
export function LevelShell({ entry }: { entry: LevelEntry }) {
  const { startLevel } = useGame();
  return (
    <LevelErrorBoundary onRestart={() => startLevel(entry.content.id)}>
      <LiveRegion>
        <Level key={entry.content.id} entry={entry} />
      </LiveRegion>
    </LevelErrorBoundary>
  );
}

function Level({ entry }: { entry: LevelEntry }) {
  const { content } = entry;
  const { id } = content;
  const game = useGame();
  const { save, levels, completed, health, startLevel, goToPhase } = game;
  const announce = useAnnounce();
  const { state: scenes, retry } = useScenes(entry);

  // Finishing clears the attempt before the next page is there. Until then the
  // result stays on screen.
  const [left, setLeft] = useState<Attempt | null>(null);
  const saved = save.current?.levelId === id ? save.current : null;
  const attempt = saved ?? left;

  const [struggleDone, setStruggleDone] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  // Without an attempt, Brief only shows. Starting is what replaces an attempt
  // on another level, so looking at a level loses nothing.
  const phase = attempt?.phase ?? "brief";
  const stage = phase === "struggle" && struggleDone ? "outro" : phase;

  const previousHealth = plankHealth(
    levels.map((level) => level.content),
    completed.filter((other) => other !== id),
  );
  const stars = attempt?.stars ?? 1;
  const resultMessage = attempt
    ? [
        `${shellText.stars.earned(stars)}.`,
        starReason({ ...attempt, stars, starRules: content.starRules }),
        describeHealthChanges(previousHealth, health),
      ].join(" ")
    : "";

  const top = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastStage = useRef(stage);
  useEffect(() => {
    const last = lastStage.current;
    // On the first view, the page decides where focus goes.
    if (stage === last) return;
    lastStage.current = stage;
    headingRef.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView();
    if (stage === "result") announce(resultMessage);
  }, [stage, resultMessage, announce]);

  function replay(from: "brief" | "fix") {
    setLeft(null);
    setStruggleDone(false);
    setHintsShown(0);
    startLevel(id, from);
  }

  function leave() {
    if (attempt?.phase !== "result") return;
    setLeft(attempt);
    game.finishLevel();
  }

  const heading = (text: string) => (
    <h2 ref={headingRef} tabIndex={-1} className={styles.heading}>
      {text}
    </h2>
  );
  const gate = (children: (ready: LevelScenes) => ReactNode) => (
    <SceneGate state={scenes} onRetry={retry}>
      {children}
    </SceneGate>
  );
  const hints = attempt && (
    <HintPanel
      hints={content.hints}
      shown={hintsShown}
      hintUsed={attempt.hintUsed}
      onShowNext={() => {
        game.takeHint();
        setHintsShown(hintsShown + 1);
      }}
    />
  );
  const code = <CodePanel samples={content.code} />;

  function renderStage() {
    switch (stage) {
      case "brief":
        return (
          <BriefPhase
            brief={content.brief}
            heading={heading(
              shellText.brief.heading(characters[content.brief.from].name),
            )}
            onStart={() => {
              if (!attempt) startLevel(id);
              goToPhase("struggle");
            }}
            onSkipToFix={
              completed.includes(id) ? () => replay("fix") : undefined
            }
          />
        );
      case "struggle": {
        const end = () => setStruggleDone(true);
        const skip = (
          <Button variant="ghost" className={styles.skip} onClick={end}>
            {shellText.struggle.skip}
          </Button>
        );
        return (
          <>
            {heading(shellText.struggle.heading)}
            {/* Skipping works even when the scene can't load. */}
            {scenes.status === "failed" && skip}
            <SceneExtras
              value={
                <>
                  {hints}
                  {skip}
                </>
              }
            >
              {gate(({ Struggle }) => (
                <Struggle onMistake={() => {}} onComplete={end} />
              ))}
            </SceneExtras>
          </>
        );
      }
      case "outro":
        return (
          <div className={styles.outro}>
            {heading(shellText.outro.heading)}
            <p className={styles.outroText}>{content.struggleOutro}</p>
            <Button variant="primary" onClick={() => goToPhase("concept")}>
              {shellText.outro.next}
            </Button>
          </div>
        );
      case "concept":
        return (
          <>
            <ConceptPhase
              concept={content.concept}
              heading={heading(content.concept.name)}
              visual={gate(({ ConceptVisual }) => (
                <ConceptVisual />
              ))}
              onNext={() => goToPhase("fix")}
            />
            {code}
          </>
        );
      case "fix":
        return (
          <>
            {heading(shellText.fix.heading)}
            <SceneExtras value={hints}>
              {gate(({ Fix }) => (
                <Fix
                  onMistake={game.recordMistake}
                  onComplete={(result) => game.completeFix(result?.stars)}
                />
              ))}
            </SceneExtras>
            {code}
          </>
        );
      case "result": {
        if (!attempt) return null;
        const earlier = completed.filter((other) => other < id);
        return (
          <ResultPhase
            content={content}
            heading={heading(shellText.result.heading)}
            comparison={gate(({ Before, After }) => (
              <BeforeAfter
                before={
                  Before ? (
                    <Before />
                  ) : (
                    <PlankPreview completedLevels={earlier} />
                  )
                }
                after={
                  After ? (
                    <After />
                  ) : (
                    <PlankPreview completedLevels={[...earlier, id]} />
                  )
                }
              />
            ))}
            attempt={{ ...attempt, stars }}
            best={save.levels[id]?.stars ?? stars}
            health={health}
            previousHealth={previousHealth}
            next={levels[levels.findIndex((l) => l.content.id === id) + 1]}
            onLeave={leave}
            onReplay={replay}
          />
        );
      }
      default:
        return null;
    }
  }

  return (
    <div ref={top} className={styles.root}>
      <div className={styles.header}>
        <ButtonLink
          variant="ghost"
          size="sm"
          to="/levels"
          className={styles.exit}
          onClick={leave}
        >
          <Icon icon={ArrowLeft} />
          {shellText.backToLevels}
        </ButtonLink>
        <h1 tabIndex={-1} className={styles.title}>
          {shellText.levelTitle(id, content.title)}
        </h1>
      </div>
      <PhaseProgress phase={phase} />
      <div key={stage} className={styles.stage}>
        {renderStage()}
      </div>
    </div>
  );
}
