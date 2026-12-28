import type { ComponentType } from "react";

export const PHASES = [
  "brief",
  "struggle",
  "concept",
  "fix",
  "result",
] as const;
export type Phase = (typeof PHASES)[number];
export type Stars = 0 | 1 | 2 | 3;
export type CharacterId = "mira" | "dev" | "isha" | "sam";
export type Chapter = 1 | 2 | 3 | 4 | 5;
export type MeterName = "consistency" | "accessibility" | "speed";
export type Meters = Record<MeterName, number>;

export interface CodeSample {
  label: string;
  language: "css" | "tsx";
  source: string;
}

export interface RecallContent {
  question: string;
  correct: string;
  wrong: string[];
  why: string;
}

/** All player-facing text and answers of a level. */
export interface LevelContent {
  id: number;
  slug: string;
  chapter: Chapter;
  title: string;
  minutes: number;
  brief: { from: CharacterId; text: string };
  struggleOutro: string;
  concept: { name: string; text: string };
  withoutThis: string;
  takeaway: string;
  hints: [string, string];
  recall: RecallContent;
  code: CodeSample[];
  /** Points this level adds to each Plank health meter. */
  meters: Meters;
  handbook: string[];
  /** Only for levels that define their own stars (14 and 15). Shown in Result. */
  starRules?: string;
}

export interface SceneProps {
  /** Call once per submitted wrong answer. Ignored in Struggle. */
  onMistake: () => void;
  /** `stars` is only for levels that define their own star rules (14 and 15). */
  onComplete: (result?: { stars?: Stars }) => void;
}

/** The lazily loaded part of a level. */
export interface LevelScenes {
  Struggle: ComponentType<SceneProps>;
  Fix: ComponentType<SceneProps>;
  /** The one visual shown in the Concept phase. */
  ConceptVisual: ComponentType;
  /** Result comparison. Defaults to the Plank preview before and after this level. */
  Before?: ComponentType;
  After?: ComponentType;
}

export interface LevelEntry {
  content: LevelContent;
  load: () => Promise<LevelScenes>;
}

export interface LevelRecord {
  stars: Stars;
  completedAt: string;
}

export interface Attempt {
  levelId: number;
  phase: Phase;
  mistakes: number;
  hintUsed: boolean;
  /** Set when Fix completes, so a refresh in Result shows the stars this attempt earned. */
  stars?: Stars;
}

export interface Settings {
  theme: "system" | "light" | "dark";
  reducedMotion: "system" | "on";
  hideTimer: boolean;
  unlockAll: boolean;
}

export interface SaveData {
  version: 1;
  levels: Record<number, LevelRecord>;
  current: Attempt | null;
  settings: Settings;
}
