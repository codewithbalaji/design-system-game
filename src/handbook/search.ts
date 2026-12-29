import type { HandbookEntry } from "./types";

type Searchable = Pick<HandbookEntry, "term" | "keywords">;

/** Words that carry no meaning in a search such as "what is a token". */
const FILLER = new Set(
  "a an and are do for how i in is of on or the to vs what when why".split(" "),
);

/** Lower case, without accents, split at everything that isn't a letter or number. */
export function toWords(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/** "icons" should find "icon". The other way round works by prefix. */
const singular = (word: string) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;

const TERM_EXACT = 8;
const TERM_START = 4;
const KEYWORD_EXACT = 3;
const KEYWORD_START = 1;

function wordScore(query: string, term: string[], keywords: string[]): number {
  const starts = (word: string) => word.startsWith(query);
  const equals = (word: string) => singular(word) === query;
  if (term.some(equals)) return TERM_EXACT;
  if (term.some(starts)) return TERM_START;
  // The most typical keywords come first in an entry.
  const position = keywords.findIndex(equals);
  if (position !== -1) return KEYWORD_EXACT + 1 / (position + 1);
  if (keywords.some(starts)) return KEYWORD_START;
  return 0;
}

/**
 * Entries whose name or keywords match every word of the query, best match
 * first. A query without words returns all entries in their own order.
 */
export function searchEntries<Entry extends Searchable>(
  entries: readonly Entry[],
  query: string,
): Entry[] {
  const all = toWords(query);
  const meaningful = all.filter((word) => !FILLER.has(word));
  const words = (meaningful.length > 0 ? meaningful : all).map(singular);
  if (words.length === 0) return [...entries];

  return entries
    .map((entry) => {
      const term = toWords(entry.term);
      const keywords = toWords(entry.keywords.join(" "));
      const scores = words.map((word) => wordScore(word, term, keywords));
      const total = scores.reduce((sum, score) => sum + score, 0);
      // Among equals, the shorter name is the more direct answer.
      const score = scores.includes(0) ? 0 : total + 1 / (term.length + 1);
      return { entry, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
}
