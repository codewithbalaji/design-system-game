import type { Choice } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 2,
  slug: "why-you-need-one",
  chapter: 1,
  title: "Why do you need one?",
  minutes: 3,
  brief: {
    from: "mira",
    text: "New brand color! Please update all 12 screens.",
  },
  struggleOutro:
    "That was the slow way. The color was stored in many places, so you had to find every one. Here is the tool you were missing.",
  concept: {
    name: "One source for each value",
    text: "When a value lives in one place, one change updates everything. That saves time, and nothing gets forgotten.",
  },
  withoutThis: "Small changes get slow, and some places are always missed.",
  takeaway: "Build a system when reuse saves more than upkeep costs.",
  hints: [
    "What do all 12 screens have in common?",
    "The more teams and years, the more a full system pays off.",
  ],
  recall: {
    question: "Why did the manual rebrand go wrong?",
    correct: "The same value was stored in many places",
    wrong: ["The color was wrong", "There were too few screens"],
    why: "Each copy had to be found and changed by hand, so some were missed.",
  },
  code: [
    {
      label: "Before: the same color in many files",
      language: "css",
      source: `.checkout-button { background: #c2410c; }
.settings-button { background: #c2410c; }
.button:hover    { background: #c2410c; }`,
    },
    {
      label: "After: one token, used everywhere",
      language: "css",
      source: `:root {
  --color-primary: #2563eb; /* the only edit */
}

.button       { background: var(--color-primary); }
.email-button { background: var(--color-primary); }`,
    },
  ],
  meters: { consistency: 6, accessibility: 0, speed: 12 },
  handbook: ["why-design-systems"],
};

export type ScreenLayout = "list" | "form" | "cards";

export interface BrandScreen {
  name: string;
  layout: ScreenLayout;
}

export const screens: BrandScreen[] = [
  { name: "Projects", layout: "list" },
  { name: "Tasks", layout: "list" },
  { name: "Calendar", layout: "cards" },
  { name: "Create", layout: "form" },
  { name: "Team", layout: "cards" },
  { name: "Files", layout: "list" },
  { name: "Reports", layout: "cards" },
  { name: "Search", layout: "list" },
  { name: "Settings", layout: "form" },
  { name: "Checkout", layout: "form" },
  { name: "Sign in", layout: "form" },
  { name: "Help", layout: "cards" },
];

/** The places nobody thinks of until a customer writes in. */
export const missedPlaces = {
  hover: {
    name: "Button hover",
    note: "The color when you point at a button",
    button: "Save changes",
  },
  email: {
    name: "Welcome email",
    note: "Sent to every new customer",
    subject: "Welcome to Plank",
    button: "Get started",
  },
};
export const MISSED_PLACES = Object.keys(missedPlaces).length;

/** "Skip the rest" appears after this many screens. */
export const SKIP_AFTER = 5;

const count = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`;

export const sceneText = {
  scene: "Simulation: 12 Plank screens",
  oldColor: "old color",
  newColor: "new color",
  missed: "Missed",
  waiting: "Still orange",
  updated: "Updated",
};

export const struggleText = {
  instructions:
    "Orange is out and blue is in. Select each screen to recolor it, then say when you're finished.",
  progress: (done: number) => `${done} of ${screens.length} screens recolored`,
  recolored: (name: string, done: number) =>
    `${name} recolored. ${done} of ${screens.length}.`,
  time: "Time",
  finish: "I'm finished",
  skip: "Skip the rest",
  revealTitle: "Two places still use the old color",
  reveal:
    "The hover color and the welcome email were never on Mira's list. A customer just asked why they are still orange.",
  left: (screensLeft: number) =>
    `You also left ${count(screensLeft, "screen", "screens")} orange. By hand, there is always more to do.`,
  took: (time: string) => `This took you ${time}.`,
  continue: "Continue",
};

export const fixText = {
  scene: "Simulation: 12 Plank screens, a hover color and an email",
  teamScene: "Simulation: how much system fits this team",
  parts: { token: "Change one token" },
  token: {
    text: "Now every screen, the hover color and the email read one token called color-primary. Change it once.",
    name: "color-primary",
    before: "Orange",
    after: "Blue",
    apply: "Change color-primary to blue",
    done: "One edit, and everything followed",
    byHandYours: "Your way by hand",
    byHandTypical: "By hand, typically",
    withToken: "With a token",
    result: (edits: number, missed: number) =>
      `${count(edits, "edit", "edits")}, ${missed} missed`,
    announce: "All 12 screens, the hover color and the email are now blue.",
    continue: "Continue",
  },
  match: {
    instructions:
      "A system also costs time to look after. How much system does each team need?",
    legend: "What fits this team best?",
    chosen: "Chosen",
    nothing: "Nothing chosen yet",
    saved: "Time saved",
    upkeep: "Upkeep",
    amounts: ["None", "Very low", "Low", "Medium", "High", "Very high"],
    note: "Simplified numbers, to compare the two.",
  },
};

export const comparisonText = {
  before: {
    scene: "Simulation: Plank before the token",
    description:
      "All 12 screens, the button hover color and the welcome email are orange. Each one stores its own color.",
  },
  after: {
    scene: "Simulation: Plank with one token",
    description:
      "All 12 screens, the button hover color and the welcome email are blue. They all read one token.",
  },
};

const LIBRARY_MEANING = "Library: ready-made parts from someone else.";

export type SystemSize = "library" | "tokens" | "full";

export const sizes: (Choice & { value: SystemSize; pieces: string[] })[] = [
  {
    value: "library",
    label: "An existing library, or simple styles",
    description: LIBRARY_MEANING,
    pieces: ["Ready-made library"],
  },
  {
    value: "tokens",
    label: "A few tokens + an existing library",
    description: LIBRARY_MEANING,
    pieces: ["Tokens", "Ready-made library"],
  },
  {
    value: "full",
    label: "A full design system",
    pieces: ["Tokens", "Own components", "Guidelines", "A team for upkeep"],
  },
];

export interface Outcome {
  /** From 0 to 5. */
  saved: number;
  upkeep: number;
  text: string;
}

export interface Team {
  id: string;
  name: string;
  facts: string[];
  correct: SystemSize;
  outcomes: Record<SystemSize, Outcome>;
}

export const teams: Team[] = [
  {
    id: "event",
    name: "The event site",
    facts: ["One page", "Live for two weeks"],
    correct: "library",
    outcomes: {
      library: {
        saved: 2,
        upkeep: 1,
        text: "It is quick to build and quick to forget. For two weeks, upkeep of anything bigger would cost more than it saves.",
      },
      tokens: {
        saved: 1,
        upkeep: 2,
        text: "The site has one page, so there is nothing to share the tokens with. Naming them takes longer than writing the styles.",
      },
      full: {
        saved: 1,
        upkeep: 5,
        text: "The event is over before the system is ready. Its upkeep costs far more than one page can save.",
      },
    },
  },
  {
    id: "solo",
    name: "The first version",
    facts: ["One person", "Six screens"],
    correct: "tokens",
    outcomes: {
      library: {
        saved: 1,
        upkeep: 2,
        text: "It launches fast, but colors and gaps are typed again on each of the six screens. They soon drift apart.",
      },
      tokens: {
        saved: 3,
        upkeep: 1,
        text: "A few shared values keep six screens consistent, and the library keeps the launch quick.",
      },
      full: {
        saved: 2,
        upkeep: 5,
        text: "One person now looks after a whole system instead of launching. That is too much upkeep for six screens.",
      },
    },
  },
  {
    id: "company",
    name: "The growing company",
    facts: ["Four teams", "Three products", "Here for years"],
    correct: "full",
    outcomes: {
      library: {
        saved: 1,
        upkeep: 2,
        text: "Each team changes the library in its own way. Soon the three products look like three companies.",
      },
      tokens: {
        saved: 2,
        upkeep: 3,
        text: "The colors match, but four teams still build their own forms and menus. The same work is done four times.",
      },
      full: {
        saved: 5,
        upkeep: 3,
        text: "Four teams reuse every part for years. That saves much more than the upkeep costs.",
      },
    },
  },
];

export const visualText = {
  token: "color-primary",
  value: "Blue",
  uses: ["12 screens", "Button hover", "Welcome email"],
  description: "One token gives its color to every place that uses it.",
};
