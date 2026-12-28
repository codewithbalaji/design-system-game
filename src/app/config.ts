/** Working title. Rename the game here and in index.html. */
export const GAME_TITLE = "Design System Game";
export const GAME_PITCH =
  "Fix a messy product, one problem at a time, and learn what design systems are for.";

export const CHAPTERS = [
  {
    id: 1,
    title: "The mess",
    theme: "What a design system is and why it matters",
  },
  { id: 2, title: "The parts", theme: "Building blocks, people, words" },
  { id: 3, title: "The plan", theme: "Rollout, audit, design language" },
  { id: 4, title: "The foundations", theme: "Color, layout, type and icons" },
  {
    id: 5,
    title: "The product",
    theme: "Components, releases, running the system",
  },
] as const;
