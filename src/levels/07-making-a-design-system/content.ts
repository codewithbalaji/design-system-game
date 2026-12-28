import type { Choice, Item } from "@/game/interactions";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 7,
  slug: "making-a-design-system",
  chapter: 3,
  title: "Making a design system",
  minutes: 3,
  brief: {
    from: "mira",
    text: "Let's rebuild everything at once this weekend!",
  },
  struggleOutro:
    "That was the risky way: everything at once, with nothing to learn from first. Here is a calmer plan.",
  concept: {
    name: "Discover, pilot, then grow",
    text: "New product: decide the standards first. Existing product: discover what's there, then improve it gradually, starting with a small pilot.",
  },
  withoutThis: "A big rewrite blocks work and breaks live screens.",
  takeaway: "From scratch, decide. From existing, discover first.",
  hints: [
    "Learn what you have before building.",
    "A good pilot is real but not critical.",
  ],
  recall: {
    question: "The first step for an existing product is:",
    correct: "An audit",
    wrong: ["A new Button", "A rewrite"],
    why: "An audit shows what already exists, so you know what to keep, merge and build.",
  },
  code: [
    {
      label: "The pilot screen gets the tokens first",
      language: "css",
      source: `/* Only the Settings page uses the new values. */
.settings-page {
  --color-primary: #2563eb;
  --space-4: 1rem;
  --radius: 0.5rem;
}`,
    },
    {
      label: "Old screens move when someone edits them",
      language: "tsx",
      source: `- <button className="btn-blue-2">OK</button>
+ <Button variant="primary">Save changes</Button>`,
    },
  ],
  meters: { consistency: 5, accessibility: 0, speed: 8 },
  handbook: [
    "from-scratch",
    "from-existing-design",
    "pilot",
    "design-system-examples",
  ],
};

/** What happens to one Plank screen. Shown with an icon and these words. */
export type ScreenState =
  "old" | "paused" | "broken" | "guessed" | "system" | "later" | "unused";

export const stateText: Record<ScreenState, string> = {
  old: "Works, own style",
  paused: "Work paused",
  broken: "Broken",
  guessed: "Uses parts that don't fit",
  system: "Uses the system",
  later: "Moves when edited",
  unused: "No visitors",
};

export const screenNames = {
  projects: "Projects list",
  detail: "Project detail",
  create: "Create project",
  settings: "Settings page",
  checkout: "Checkout",
  report: "Old report page",
  calendar: "New: Calendar",
} as const;

export type ScreenId = keyof typeof screenNames;

export interface Board {
  screens: Partial<Record<ScreenId, ScreenState>>;
  /** One sentence under the screens. */
  note: string;
}

const allOld = {
  projects: "old",
  detail: "old",
  create: "old",
  settings: "old",
  checkout: "old",
} as const;

export const boards = {
  today: {
    screens: allOld,
    note: "Every screen works, but each one has its own style.",
  },
  allPaused: {
    screens: {
      projects: "paused",
      detail: "paused",
      create: "paused",
      settings: "paused",
      checkout: "paused",
    },
    note: "Nobody can add or fix anything.",
  },
  threeBroken: {
    screens: {
      projects: "broken",
      detail: "paused",
      create: "broken",
      settings: "paused",
      checkout: "broken",
    },
    note: "Three screens that worked last week don't work now.",
  },
  wrongParts: {
    screens: {
      projects: "guessed",
      detail: "guessed",
      create: "old",
      settings: "guessed",
      checkout: "old",
    },
    note: "The new parts don't match what the screens need.",
  },
  allAtOnce: {
    screens: {
      projects: "broken",
      detail: "broken",
      create: "system",
      settings: "system",
      checkout: "broken",
    },
    note: "The same fault reached several screens at the same time.",
  },
  planned: {
    screens: { ...allOld, settings: "system" },
    note: "One pilot screen uses the system. The others keep working.",
  },
  pilotChoice: {
    screens: { ...allOld, report: "unused" },
    note: "Which screen should try the system first?",
  },
  pilotCheckout: {
    screens: { ...allOld, report: "unused", checkout: "broken" },
    note: "A small fault in the pilot stops people from paying.",
  },
  pilotReport: {
    screens: { ...allOld, report: "system" },
    note: "The page looks great. Nobody opened it, so nobody found a problem.",
  },
  pilotSettings: {
    screens: { ...allOld, report: "unused", settings: "system" },
    note: "Real people use it, and a fault here is easy to undo.",
  },
  rolloutChoice: {
    screens: { ...allOld, settings: "system" },
    note: "The pilot worked. What happens to the other screens?",
  },
  rolloutStop: {
    screens: {
      projects: "paused",
      detail: "paused",
      create: "paused",
      settings: "system",
      checkout: "paused",
    },
    note: "All other work waits for the last screen.",
  },
  rolloutOptional: {
    screens: { ...allOld, settings: "system", calendar: "old" },
    note: "The new Calendar screen brought one more button style.",
  },
  rolloutGradual: {
    screens: {
      projects: "later",
      detail: "later",
      create: "later",
      settings: "system",
      checkout: "later",
      calendar: "system",
    },
    note: "Every change moves Plank closer, and nothing has to stop.",
  },
} satisfies Record<string, Board>;

export type BoardId = keyof typeof boards;

export const boardText = {
  label: "Simulation: Plank's screens",
};

export const struggleText = {
  instructions:
    "Mira wants the whole of Plank rebuilt by Monday. Press the button and watch the timeline.",
  timeline: "Simulated timeline",
  empty: "Nothing has happened yet.",
  start: "Rebuild everything",
  next: "See what happens next",
  done: "Continue",
  disclaimer:
    "This is one possible outcome, not a certainty. Some big rebuilds work. They just put everything at risk at the same time.",
};

export const events: {
  when: string;
  title: string;
  text: string;
  board: BoardId;
}[] = [
  {
    when: "Saturday",
    title: "Features are paused",
    text: "Everyone works on the rebuild. The search fix has to wait.",
    board: "allPaused",
  },
  {
    when: "Monday",
    title: "Three screens are broken",
    text: "The projects list, the create form and Checkout all changed at once. Nobody knows which change did it.",
    board: "threeBroken",
  },
  {
    when: "Wednesday",
    title: "Users complain",
    text: "Sam writes: \"I can't find my projects, and I can't pay. What happened?\"",
    board: "threeBroken",
  },
];

export type StepId =
  "audit" | "group" | "choose" | "build" | "pilot" | "migrate";

export const stepOrder: StepId[] = [
  "audit",
  "group",
  "choose",
  "build",
  "pilot",
  "migrate",
];

/** The starting order. Never the answer. */
export const steps: (Item & { id: StepId })[] = [
  {
    id: "build",
    label: "Build tokens and components",
    detail: "Make the shared values and parts",
  },
  { id: "audit", label: "Audit", detail: "List what exists" },
  {
    id: "migrate",
    label: "Migrate gradually",
    detail: "Move screens over, one by one",
  },
  {
    id: "choose",
    label: "Choose a standard",
    detail: "Agree on one version to keep",
  },
  { id: "pilot", label: "Pilot on one screen", detail: "Try it in one place" },
  {
    id: "group",
    label: "Group duplicates",
    detail: "Put parts with the same job together",
  },
];

/** For each neighbouring pair in the right order: what goes wrong when it is swapped. */
export const orderMistakes: {
  before: StepId;
  after: StepId;
  board: BoardId;
  text: string;
}[] = [
  {
    before: "audit",
    after: "group",
    board: "wrongParts",
    text: "The team grouped the duplicates it remembered and missed the rest. You can only group what the audit has found.",
  },
  {
    before: "group",
    after: "choose",
    board: "wrongParts",
    text: "The team chose a standard button before seeing which ones do the same job, so it doesn't fit half of them. Group first, then choose.",
  },
  {
    before: "choose",
    after: "build",
    board: "wrongParts",
    text: "The team built parts before agreeing on a standard, so Plank got one more button style. Choose the standard, then build it.",
  },
  {
    before: "build",
    after: "pilot",
    board: "today",
    text: "The pilot started with nothing to try out, so no screen changed. Build the first tokens and components before the pilot.",
  },
  {
    before: "pilot",
    after: "migrate",
    board: "allAtOnce",
    text: "The screens moved before anyone tested the parts, and one fault broke three of them. A pilot finds that fault on one screen.",
  },
];

export const orderText = {
  title: "Plan the steps",
  instructions:
    "Plank already exists and people use it every day. Put the steps in a safe order.",
  legend: "What comes first, and what comes last?",
  correct:
    "That's a safe plan. You learn what Plank has, agree on a standard, and test it on one screen before the rest follows.",
};

export type PilotId = "settings" | "checkout" | "report";

export const pilotText = {
  title: "Pick the pilot",
  instructions:
    "A pilot tries the design system on one screen before the others follow.",
  legend: "Which screen goes first?",
};

export const pilots: (Choice & { value: PilotId })[] = [
  {
    value: "settings",
    label: "Settings page",
    description: "Used every week. Mistakes are easy to undo.",
  },
  {
    value: "checkout",
    label: "Checkout",
    description: "Where people pay. Used every hour.",
  },
  {
    value: "report",
    label: "Old report page",
    description: "Nobody has opened it for a year.",
  },
];

export const pilotResults: Record<PilotId, { text: string; board: BoardId }> = {
  settings: {
    text: "Good pilot. Real people use the Settings page, so you learn something, and a fault there does little harm.",
    board: "pilotSettings",
  },
  checkout: {
    text: "A spacing fault hid the Pay button and nobody could upgrade. Checkout is too risky for a first try.",
    board: "pilotCheckout",
  },
  report: {
    text: "The new page has no faults that anyone knows of, because nobody opened it. An unused page teaches you nothing.",
    board: "pilotReport",
  },
};

export type RolloutId = "gradual" | "stop" | "optional";

export const rolloutText = {
  title: "Choose the rollout rule",
  instructions:
    "The pilot went well. The team needs one rule for all the other screens.",
  legend: "Which rule do you write down?",
};

export const rollouts: (Choice & { value: RolloutId })[] = [
  {
    value: "gradual",
    label: "New screens use the system. Old screens move when we edit them.",
  },
  {
    value: "stop",
    label: "Everyone stops until all screens are migrated.",
  },
  { value: "optional", label: "Use it whenever you like." },
];

export const rolloutResults: Record<
  RolloutId,
  { text: string; board: BoardId }
> = {
  gradual: {
    text: "Plank gets better with every normal change. New work never adds to the mess, and nobody has to stop.",
    board: "rolloutGradual",
  },
  stop: {
    text: "Four screens are frozen and the search fix waits again. That's the big rebuild with a new name.",
    board: "rolloutStop",
  },
  optional: {
    text: "The new Calendar screen was built with its own buttons, because nothing said otherwise. A rule has to say when the system is used.",
    board: "rolloutOptional",
  },
};

export const visual = {
  label: "Two ways to start",
  paths: [
    {
      id: "new",
      title: "New product",
      steps: ["Decide the standards", "Build the parts", "Use them everywhere"],
    },
    {
      id: "existing",
      title: "Existing product",
      steps: [
        "Discover what's there",
        "Pilot on one screen",
        "Improve gradually",
      ],
    },
  ],
};
