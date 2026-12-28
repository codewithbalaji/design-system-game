import type { Feedback } from "@/game/interactions/types";
import {
  reasons,
  type MessagePart,
  type Need,
  type Situation,
} from "./content";

const PART_FOR: Record<Need, MessagePart> = {
  confirm: "toast",
  keep: "banner",
  decide: "modal",
};

export const correctPart = (situation: Situation) => PART_FOR[situation.need];

export function checkPart(situation: Situation, part: string): Feedback {
  return {
    correct: part === correctPart(situation),
    text: reasons[situation.need][part as MessagePart],
  };
}
