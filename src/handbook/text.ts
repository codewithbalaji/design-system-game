/** Text of the Handbook page itself. The entries are in topics.ts and componentGuide.ts. */
export const handbookText = {
  title: "Handbook",
  description:
    "Every design system topic in plain words, with examples and a component guide you can try.",
  lead: "Every topic from the game, plus some you won't play. Look something up whenever you like.",
  search: "Search the Handbook",
  searchHint: "Try “delete”, “dark mode” or “tooltip”.",
  clear: "Clear search",
  count: (total: number) => `${total} entries`,
  results: (count: number, query: string) =>
    `${count} ${count === 1 ? "entry" : "entries"} for “${query}”`,
  resultsTitle: "Best matches",
  emptyTitle: (query: string) => `Nothing found for “${query}”`,
  emptyBody:
    "Check the spelling, or try one shorter word. You can also start with one of these:",
  topicsNav: "Topics",
  played: "Played",
  more: "Why it matters and an example",
  why: "Why it matters",
  example: "Example",
  points: "Good to know",
  related: "See also",
  useWhen: "Use when",
  avoidWhen: "Avoid when",
  tryIt: (term: string) => `Example: ${term}`,
  playIn: "Play it in",
  level: (id: number, title?: string) =>
    title ? `Level ${id}: ${title}` : `Level ${id}`,
  locked: "(locked)",
};
