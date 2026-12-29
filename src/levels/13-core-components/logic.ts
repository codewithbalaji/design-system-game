import type { Feedback } from "@/game/interactions/types";
import {
  apiText,
  controlsText,
  modalText,
  statesText,
  struggleText,
  type ApiId,
  type ControlId,
  type NeedId,
} from "./content";

/* Struggle: a script plays the broken checkout, so real focus is never touched. */

const FIRST_ROUND = ["solo", "team", "card", "lost"] as const;
const SECOND_ROUND = ["solo", "team", "cancel", "pay"] as const;
type Stop = (typeof FIRST_ROUND)[number] | (typeof SECOND_ROUND)[number];

export interface BrokenCheckout {
  round: number;
  /** -1 before the first Tab. */
  position: number;
  payments: number;
  message: string;
}

export const brokenCheckoutStart: BrokenCheckout = {
  round: 1,
  position: -1,
  payments: 0,
  message: struggleText.start,
};

const stopsIn = (round: number): readonly Stop[] =>
  round === 1 ? FIRST_ROUND : SECOND_ROUND;

/** The hidden place in the checkout. The scene must not show it. */
export const hiddenStop = ({
  round,
  position,
}: BrokenCheckout): Stop | undefined => stopsIn(round)[position];

export function pressTab(state: BrokenCheckout): BrokenCheckout {
  const isLast = state.position === stopsIn(state.round).length - 1;
  const next = isLast
    ? { ...state, round: state.round + 1, position: 0 }
    : { ...state, position: state.position + 1 };
  return {
    ...next,
    message:
      hiddenStop(next) === "lost" ? struggleText.lost : struggleText.moved,
  };
}

export function pressEnter(state: BrokenCheckout): BrokenCheckout {
  switch (hiddenStop(state)) {
    case undefined:
      return { ...state, message: struggleText.pressedNothing };
    case "solo":
    case "team":
      return { ...state, message: struggleText.pressedPlan };
    case "card":
      return { ...state, message: struggleText.pressedCard };
    case "lost":
      return { ...state, message: struggleText.pressedLost };
    case "cancel":
      return { ...state, position: -1, message: struggleText.pressedCancel };
    case "pay": {
      const payments = Math.min(2, state.payments + 1);
      return {
        ...state,
        payments,
        message:
          payments === 1 ? struggleText.paidOnce : struggleText.paidTwice,
      };
    }
  }
}

/* The fixed Pay button */

export interface Payment {
  status: "idle" | "paying" | "paid";
  presses: number;
  payments: number;
}

export const noPayment: Payment = { status: "idle", presses: 0, payments: 0 };

/** Only the first press starts a payment. Presses while it works are ignored. */
export function pressPay(state: Payment): Payment {
  if (state.status === "paid") return state;
  const presses = state.presses + 1;
  return state.status === "paying"
    ? { ...state, presses }
    : { status: "paying", presses, payments: state.payments + 1 };
}

export const finishPayment = (state: Payment): Payment =>
  state.status === "paying" ? { ...state, status: "paid" } : state;

/* Fix answers */

export function checkStates(values: string[]): Feedback {
  // Missing parts first: they are what hurt Sam.
  const problem =
    statesText.missing.find(({ id }) => !values.includes(id)) ??
    statesText.extra.find(({ id }) => values.includes(id));
  if (problem) return { correct: false, text: problem.text };
  return { correct: true, text: statesText.correct };
}

export function checkControl(itemId: string, target: string): Feedback {
  const need = itemId as NeedId;
  if (controlsText.answers[need] === target)
    return { correct: true, text: controlsText.correct[need] };
  return {
    correct: false,
    text: `${controlsText.effect[target as ControlId]} ${controlsText.reason[need]}`,
  };
}

/** How many steps are right, counted from the first one. */
export function correctFromStart(ids: string[]): number {
  const wrong = modalText.answer.findIndex((id, index) => ids[index] !== id);
  return wrong === -1 ? modalText.answer.length : wrong;
}

export function checkModal(ids: string[]): Feedback {
  const problem = modalText.wrong[correctFromStart(ids)];
  return problem === undefined
    ? { correct: true, text: modalText.correct }
    : { correct: false, text: problem };
}

export const checkApi = (value: string): Feedback => ({
  correct: value === "one",
  text: apiText.feedback[value as ApiId],
});
