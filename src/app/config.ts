/** Working title. Rename the game here and in index.html. */
export const GAME_TITLE = "Design System Game";
export const GAME_PITCH =
  "Fix a messy product, one problem at a time, and learn what design systems are for.";

/**
 * The public address, such as "https://play.example.com", without a slash at
 * the end. Null until the owner picks one. Link previews and the sitemap need
 * it. This is the only place to set it: see docs/deployment.md.
 */
export const SITE_URL: string | null = "https://design-system-game.bkads.in";

/** Public design systems to explore after the game. */
export const REAL_SYSTEMS = [
  { name: "Material Design", url: "https://m3.material.io/" },
  { name: "Carbon", url: "https://carbondesignsystem.com/" },
  { name: "Polaris", url: "https://polaris.shopify.com/" },
  { name: "Atlassian Design System", url: "https://atlassian.design/" },
] as const;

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
