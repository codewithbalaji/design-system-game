import type { HandbookId } from "./ids";

export interface ExternalLink {
  label: string;
  url: string;
}

/** What entries.ts writes for each id. */
export interface EntryText {
  term: string;
  /** Plain words, at most 30 of them. */
  definition: string;
  why: string;
  example: string;
  /** Extra words people may search for. */
  keywords: string[];
  /** Short facts for topics with several parts. */
  points?: string[];
  /** Levels where this topic is played. Empty for Handbook-only topics. */
  levels: number[];
  related: HandbookId[];
  links?: ExternalLink[];
}

export interface ComponentText extends EntryText {
  useWhen: string;
  avoidWhen: string;
}

export interface HandbookEntry extends EntryText {
  id: HandbookId;
  useWhen?: string;
  avoidWhen?: string;
}
