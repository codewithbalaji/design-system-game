import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 6,
  slug: "terminology",
  chapter: 2,
  title: "Terminology",
  minutes: 4,
  brief: {
    from: "dev",
    text: "Isha asked for a pattern, I built a component, and Mira expected a guideline. We all used different words.",
  },
  struggleOutro:
    "Nobody was careless. They used the same words for different things. Here is the tool you were missing.",
  concept: {
    name: "A shared vocabulary",
    text: "Ten words that teams often mix up. When everyone means the same thing by them, people ask for, build and expect the same thing.",
  },
  withoutThis: "People agree in the meeting and build different things.",
  takeaway:
    "Guidelines say how to use the system. Governance says how to change it.",
  hints: [
    "Is it a value, a part, a combination or a rule?",
    "A rule about using: guideline. A rule about changing: governance.",
  ],
  recall: {
    question: "“Two maintainers approve each new component.” This is:",
    correct: "Governance",
    wrong: ["A guideline", "A pattern"],
    why: "It says who decides on changes to the system. It doesn't say how to use a component.",
  },
  code: [
    {
      label: "Token",
      language: "css",
      source: `:root {
  --space-4: 16px;
}`,
    },
    {
      label: "Pattern: three components, one task",
      language: "tsx",
      source: `function DeleteProject() {
  const [asking, setAsking] = useState(false);

  return (
    <>
      <Button variant="danger" onClick={() => setAsking(true)}>
        Delete project
      </Button>
      <ConfirmModal
        open={asking}
        onConfirm={() => toast("Project deleted")}
      />
    </>
  );
}`,
    },
  ],
  meters: { consistency: 4, accessibility: 0, speed: 6 },
  handbook: [
    "component",
    "component-library",
    "design-language",
    "governance",
    "guidelines",
    "pattern",
    "pilot",
    "token",
    "ui-kit",
    "design-system",
  ],
};

export type TermId =
  | "component"
  | "library"
  | "language"
  | "governance"
  | "guideline"
  | "pattern"
  | "pilot"
  | "token"
  | "kit"
  | "system";

interface Term {
  /** The name when it labels one thing. */
  name: string;
  /** A full sentence, for feedback. */
  meaning: string;
  /** For the concept card. */
  card: string;
  /** What people find when something is this, in the middle of a sentence. */
  find: string;
}

export const terms: Record<TermId, Term> = {
  component: {
    name: "Component",
    meaning: "A component is one reusable part.",
    card: "One reusable part, such as a Button.",
    find: "one reusable part",
  },
  library: {
    name: "Component library",
    meaning: "A component library is a package of coded parts.",
    card: "A package of coded parts that developers install.",
    find: "a coded package",
  },
  language: {
    name: "Design language",
    meaning: "A design language is the look and feel to aim for.",
    card: "The look and feel to aim for, in words like “calm”.",
    find: "a look and feel to aim for",
  },
  governance: {
    name: "Governance",
    meaning: "Governance says who decides on changes to the system, and how.",
    card: "Who decides on changes to the system, and how.",
    find: "a rule for changing the system",
  },
  guideline: {
    name: "Guideline",
    meaning: "A guideline says how to use the system.",
    card: "A rule for using the system well.",
    find: "a rule for using the system",
  },
  pattern: {
    name: "Pattern",
    meaning: "A pattern combines parts for a task that keeps coming back.",
    card: "Parts combined for a task that keeps coming back.",
    find: "several parts working together",
  },
  pilot: {
    name: "Pilot",
    meaning: "A pilot is a small first test of the system.",
    card: "A small first test, before everyone uses it.",
    find: "a small first test",
  },
  token: {
    name: "Token",
    meaning: "A token is one named value.",
    card: "One named value, such as a color or a gap.",
    find: "one named value",
  },
  kit: {
    name: "UI kit",
    meaning: "A UI kit is a design file with ready-made parts.",
    card: "A design file with ready-made parts for designers.",
    find: "a design file",
  },
  system: {
    name: "Design system",
    meaning: "A design system is all of this together.",
    card: "All of this together, and the people who maintain it.",
    find: "the whole system",
  },
};

/* Struggle */

export type Speaker = "Dev" | "Isha";

export interface Chat {
  id: string;
  lines: { from: Speaker; text: string }[];
  answer: string;
  options: Choice[];
  right: string;
  wrong: string;
  meant: Record<Speaker, string>;
}

export const chats: Chat[] = [
  {
    id: "pattern",
    lines: [
      { from: "Isha", text: "We need a pattern for deleting a project." },
      { from: "Dev", text: "Done. I made a red button." },
      { from: "Isha", text: "And where does it ask people if they are sure?" },
      { from: "Dev", text: "You wanted that too?" },
    ],
    options: [
      { value: "pattern", label: "pattern" },
      { value: "project", label: "project" },
      { value: "red", label: "red" },
    ],
    answer: "pattern",
    right: "For Isha it was the whole flow. For Dev it was one part.",
    wrong:
      "They agree on that word. Look for the word in Isha's request that Dev turned into something smaller.",
    meant: {
      Isha: "a button, a question and a message, working together",
      Dev: "one part to reuse",
    },
  },
  {
    id: "library",
    lines: [
      { from: "Dev", text: "The new library is ready. Install it today!" },
      { from: "Isha", text: "Great, I'll open it in my design tool." },
      { from: "Dev", text: "It is code. You can't open it there." },
      { from: "Isha", text: "Then what do I draw my buttons with?" },
    ],
    options: [
      { value: "library", label: "library" },
      { value: "buttons", label: "buttons" },
      { value: "today", label: "today" },
    ],
    answer: "library",
    right: "Dev meant code to install. Isha expected a file to design with.",
    wrong:
      "They agree on that word. Look for the thing Dev has ready and Isha can't open.",
    meant: {
      Isha: "a design file with ready-made parts",
      Dev: "a package of code",
    },
  },
  {
    id: "rules",
    lines: [
      { from: "Isha", text: "I wrote down the rules for buttons." },
      { from: "Dev", text: "Good. So who approves my new button?" },
      { from: "Isha", text: "It says to use one main button per section." },
      { from: "Dev", text: "That doesn't answer my question." },
    ],
    options: [
      { value: "rules", label: "rules" },
      { value: "section", label: "section" },
      { value: "new", label: "new" },
    ],
    answer: "rules",
    right: "Isha wrote how to use buttons. Dev asked how to change them.",
    wrong:
      "They agree on that word. Look for what Isha wrote down and Dev expected to find.",
    meant: {
      Isha: "how to use a button",
      Dev: "who decides on a new button",
    },
  },
];

export const struggleText = {
  instructions:
    "Dev and Isha talk past each other. Find the word they use in two different ways.",
  legend: "Which word caused the mix-up?",
  progress: (current: number) => `Chat ${current} of ${chats.length}`,
  sceneLabel: "Simulation: team chat in Plank",
  meant: (who: Speaker, word: string, meaning: string) =>
    `By “${word}”, ${who} meant ${meaning}.`,
};

/* Concept */

export const conceptText = {
  label: "Ten terms",
  order: [
    "token",
    "component",
    "pattern",
    "guideline",
    "governance",
    "language",
    "kit",
    "library",
    "pilot",
    "system",
  ] satisfies TermId[],
  /** The plural is the name of the topic. */
  guidelines: "Guidelines",
};

/* Fix, part A: tag things in Plank */

export const tagItems = [
  { id: "token", label: "--space-4: 16px" },
  { id: "component", label: "One reusable Button" },
  {
    id: "pattern",
    label: "Delete button → confirm modal → toast, used in every feature",
  },
  { id: "guideline", label: "“Use one primary button per section”" },
  {
    id: "governance",
    label: "“New variants need approval from two maintainers”",
  },
  { id: "kit", label: "A design file with ready-made buttons for designers" },
  { id: "pilot", label: "Trying the system on only the settings page first" },
  { id: "language", label: "“Calm, minimal, friendly”" },
] satisfies (Item & { id: TermId })[];

export const tagRight: Partial<Record<TermId, string>> = {
  token: "One value with a name. Change it once, and every gap follows.",
  component: "One part that everyone reuses.",
  pattern: "Three components work together on one task: deleting safely.",
  guideline: "It tells people how to use the buttons that exist.",
  governance: "It tells people how the system itself may change.",
  kit: "Designers draw with it. Developers need the coded version.",
  pilot: "One page first, so problems stay small and are found early.",
  language: "These words guide every choice of color, shape and text.",
};

export const tagTargets: Choice[] = tagItems.map(({ id }) => ({
  value: id,
  label: terms[id].name,
}));

export const tagText = {
  instructions:
    "Label eight things in Plank, so everyone can find them under the same word.",
  legend: "What do we call this?",
  sceneLabel: "Simulation: eight things in Plank with their labels",
  describe: (tags: string[]) => `Labels so far: ${tags.join(", ") || "none"}.`,
  noTag: "No label",
  wrongTag: (term: string) => `${term}?`,
  wrong: (meaning: string, find: string) =>
    `${meaning} People who look for that here find ${find} instead.`,
  sample: {
    space: "16px",
    button: "Save changes",
    remove: "Delete",
    confirm: "Delete it?",
    toast: "Deleted",
    file: "Buttons, design file",
    pages: ["Settings", "Projects", "Tasks", "Checkout"],
    on: "New",
    off: "Later",
  },
};

/* Fix, part B: tricky pairs */

export type PairId = "emptyList" | "requests" | "package";

export interface Pair {
  id: PairId;
  example: string;
  options: [TermId, TermId];
  answer: TermId;
  right: string;
  wrong: string;
}

export const pairs: Pair[] = [
  {
    id: "emptyList",
    example:
      "Empty list icon + message + “Create your first project”, used on every list",
    options: ["component", "pattern"],
    answer: "pattern",
    right:
      "An icon, a message and a button work together on one task: helping people start.",
    wrong:
      "A component is one part. Dev would build only the icon or only the button, and empty lists would still leave people stuck.",
  },
  {
    id: "requests",
    example: "“The core team reviews change requests every Friday”",
    options: ["guideline", "governance"],
    answer: "governance",
    right: "It says who decides on changes to the system, and when.",
    wrong:
      "A guideline says how to use the system. Filed there, nobody who wants a change would know that Friday is the day to ask.",
  },
  {
    id: "package",
    example: "A coded package that developers install",
    options: ["kit", "library"],
    answer: "library",
    right:
      "Developers install code. A UI kit is the version designers draw with.",
    wrong:
      "A UI kit is a design file. Isha would try to open this in her design tool and find only code.",
  },
];

export const pairText = {
  instructions:
    "Three new examples, and two words that are easy to mix up for each.",
  legend: (example: string) => `What is this? ${example}`,
  progress: (current: number) => `Pair ${current} of ${pairs.length}`,
  sceneLabel: "Simulation: a new example from Plank",
  sample: {
    emptyTitle: "No projects yet",
    emptyAction: "Create your first project",
    day: "Friday",
    dayNote: "Core team: change requests",
    install: "install plank-ui",
    installed: "24 components added",
  },
};

export const parts = {
  tag: "Label things in Plank",
  pairs: "Three tricky pairs",
};

/* Result */

export const resultText = {
  label: "Simulation: what the team built for deleting a project",
  before: {
    description:
      "Isha asked for a pattern, Dev built one red button, and Mira expected a written guideline. There is no confirmation and no message.",
    said: [
      { who: "Isha", said: "I asked for a pattern." },
      { who: "Dev", said: "I built a component." },
      { who: "Mira", said: "I expected a guideline." },
    ],
  },
  after: {
    description:
      "Isha, Dev and Mira all call it the delete pattern. A delete button, a question and a message work together.",
    said: [
      { who: "Isha", said: "This is our delete pattern." },
      { who: "Dev", said: "It uses three components." },
      { who: "Mira", said: "Its guideline says when to use it." },
    ],
  },
  built: "What got built",
};
