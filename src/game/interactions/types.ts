import type { ReactNode } from "react";

/** What the player learns after an answer. Never only "Wrong": say what happened and why. */
export interface Feedback {
  correct: boolean;
  text: string;
}

export interface Choice {
  value: string;
  label: string;
  description?: string;
}

export interface Item {
  id: string;
  label: string;
  /** Extra text, for example an "Inspect" note. */
  detail?: string;
}

/** Shared by every interaction. */
export interface InteractionProps {
  /** The visible question or instruction. */
  legend: string;
  /** Called once per submitted wrong answer. */
  onMistake: () => void;
}

export interface ChooseOneProps extends InteractionProps {
  options: Choice[];
  /** Pure, from the level's logic.ts. */
  check: (value: string) => Feedback;
  /** Called when the player continues after a correct answer. */
  onSolved: (value: string) => void;
  /** Called on every selection, so the scene can preview it. */
  onSelect?: (value: string) => void;
  /** Defaults to true. */
  shuffle?: boolean;
}

export interface PickManyProps extends InteractionProps {
  options: Choice[];
  check: (values: string[]) => Feedback;
  onSolved: (values: string[]) => void;
  onSelect?: (values: string[]) => void;
  shuffle?: boolean;
}

export interface FirstTries {
  /** Items answered correctly on the first try. */
  firstTry: number;
  total: number;
}

/** One question per item, one at a time: which target fits? */
export interface MatchPairsProps extends InteractionProps {
  items: Item[];
  targets: Choice[];
  check: (itemId: string, target: string) => Feedback;
  onSolved: (result: FirstTries) => void;
  onMatched?: (itemId: string, target: string) => void;
  renderItem?: (item: Item) => ReactNode;
  /** Shuffles the items and the targets. Defaults to true. */
  shuffle?: boolean;
  /** Set to false when the targets have a natural order. Defaults to `shuffle`. */
  shuffleTargets?: boolean;
}

/** All items are visible. Select an item, then place it in a group. */
export interface SortIntoGroupsProps extends InteractionProps {
  items: Item[];
  groups: Choice[];
  check: (itemId: string, group: string) => Feedback;
  onSolved: (result: FirstTries) => void;
  onPlaced?: (itemId: string, group: string) => void;
  /** Shown inside a button, so return no buttons, links or blocks. */
  renderItem?: (item: Item) => ReactNode;
  /** Shuffles the items. Groups keep the given order. Defaults to true. */
  shuffle?: boolean;
}

/** "Move up" and "Move down" buttons, then a check. */
export interface OrderStepsProps extends InteractionProps {
  steps: Item[];
  /** Starting order. Must not be the answer. Defaults to the given order. */
  check: (ids: string[]) => Feedback;
  onSolved: () => void;
}

/** A labelled slider. With `scale` it only stops on those values. */
export interface ScaleSliderProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  unit?: string;
  scale?: number[];
  min?: number;
  max?: number;
  step?: number;
}

/** Runs the parts of a Fix one after another, with "Part 1 of 3" and focus on the new part. */
export interface PartsProps {
  parts: {
    id: string;
    title: string;
    render: (next: () => void) => ReactNode;
  }[];
  onComplete: () => void;
}
