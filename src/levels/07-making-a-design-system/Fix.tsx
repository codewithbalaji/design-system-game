import { useState } from "react";
import { ChooseOne, OrderSteps, Parts } from "@/game/interactions";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import {
  orderText,
  pilotResults,
  pilots,
  pilotText,
  rolloutResults,
  rollouts,
  rolloutText,
  steps,
  type BoardId,
  type PilotId,
  type RolloutId,
} from "./content";
import { boardAfterOrder, checkOrder, checkPilot, checkRollout } from "./logic";
import { ScreenBoard } from "./ScreenBoard";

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
          id: "order",
          title: orderText.title,
          render: (next) => <OrderPart onMistake={onMistake} next={next} />,
        },
        {
          id: "pilot",
          title: pilotText.title,
          render: (next) => <PilotPart onMistake={onMistake} next={next} />,
        },
        {
          id: "rollout",
          title: rolloutText.title,
          render: (next) => <RolloutPart onMistake={onMistake} next={next} />,
        },
      ]}
    />
  );
}

/* In each part the board shows what the checked answer does to Plank. */

function OrderPart({ onMistake, next }: PartProps) {
  const [board, setBoard] = useState<BoardId>("today");
  return (
    <SceneLayout
      instructions={<p>{orderText.instructions}</p>}
      scene={<ScreenBoard board={board} />}
      controls={
        <OrderSteps
          legend={orderText.legend}
          steps={steps}
          check={(ids) => {
            setBoard(boardAfterOrder(ids));
            return checkOrder(ids);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function PilotPart({ onMistake, next }: PartProps) {
  const [board, setBoard] = useState<BoardId>("pilotChoice");
  return (
    <SceneLayout
      instructions={<p>{pilotText.instructions}</p>}
      scene={<ScreenBoard board={board} />}
      controls={
        <ChooseOne
          legend={pilotText.legend}
          options={pilots}
          check={(value) => {
            setBoard(pilotResults[value as PilotId].board);
            return checkPilot(value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}

function RolloutPart({ onMistake, next }: PartProps) {
  const [board, setBoard] = useState<BoardId>("rolloutChoice");
  return (
    <SceneLayout
      instructions={<p>{rolloutText.instructions}</p>}
      scene={<ScreenBoard board={board} />}
      controls={
        <ChooseOne
          legend={rolloutText.legend}
          options={rollouts}
          check={(value) => {
            setBoard(rolloutResults[value as RolloutId].board);
            return checkRollout(value);
          }}
          onMistake={onMistake}
          onSolved={next}
        />
      }
    />
  );
}
