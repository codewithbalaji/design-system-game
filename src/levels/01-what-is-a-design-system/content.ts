import type { Choice } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 1,
  slug: "what-is-a-design-system",
  chapter: 1,
  title: "What is a design system?",
  minutes: 3,
  brief: {
    from: "mira",
    text: "Users say Plank feels like three different apps. Look at our Save buttons. Can you make them match?",
  },
  struggleOutro:
    "That was the slow way. Every new page brings another button to match by hand. Here is the tool you were missing.",
  concept: {
    name: "Design system",
    text: "A design system is a shared set of decisions, reusable parts and rules. Decide once, and everyone reuses it.",
  },
  withoutThis: "Every developer re-decides the same button.",
  takeaway: "Tokens are values, components are parts, guidelines are rules.",
  hints: [
    "Matching each button by hand will never end. What could they all share?",
    "Pick the label rule that tells users exactly what will happen.",
  ],
  recall: {
    question:
      "A team has shared buttons but disagrees on when to use the red one. What is missing?",
    correct: "Guidelines",
    wrong: ["Tokens", "More components"],
    why: "They already share the part. A guideline is the rule that says when to use it.",
  },
  code: [
    {
      label: "The token: one blue, stored once",
      language: "css",
      source: `:root {
  --color-primary: #2563eb;
}

.button {
  background: var(--color-primary);
  padding: 8px 16px;
  border-radius: 8px;
}`,
    },
    {
      label: "The component: one button, used on every page",
      language: "tsx",
      source: `function Button({ children }) {
  return <button className="button">{children}</button>;
}

<Button>Save changes</Button>
<Button>Save profile</Button>`,
    },
  ],
  meters: { consistency: 8, accessibility: 2, speed: 6 },
  handbook: ["design-system", "button"],
};

export type Blue = "medium" | "deep" | "vivid";
export type Padding = "small" | "medium" | "large";
export type Corners = "square" | "soft" | "round";
export type Label = "save" | "submit" | "ok";

/** One Save button, as decided by hand. */
export interface ButtonStyle {
  blue: Blue;
  padding: Padding;
  corners: Corners;
  label: Label;
}

export interface Option<Value extends string> {
  value: Value;
  label: string;
}

export const options: {
  [Key in keyof ButtonStyle]: {
    name: string;
    options: Option<ButtonStyle[Key]>[];
  };
} = {
  blue: {
    name: "Blue",
    options: [
      { value: "medium", label: "Medium" },
      { value: "deep", label: "Deep" },
      { value: "vivid", label: "Vivid" },
    ],
  },
  padding: {
    name: "Padding",
    options: [
      { value: "small", label: "Small" },
      { value: "medium", label: "Medium" },
      { value: "large", label: "Large" },
    ],
  },
  corners: {
    name: "Corners",
    options: [
      { value: "square", label: "Square" },
      { value: "soft", label: "Soft" },
      { value: "round", label: "Round" },
    ],
  },
  label: {
    name: "Label",
    options: [
      { value: "save", label: "Save" },
      { value: "submit", label: "Submit" },
      { value: "ok", label: "OK" },
    ],
  },
};

export interface SavePage {
  id: string;
  name: string;
  start: ButtonStyle;
  /** The label when every button names its action. */
  specificLabel: string;
  /** The label when each team picks its own. */
  teamLabel: string;
}

export const pages: SavePage[] = [
  {
    id: "project",
    name: "Project",
    start: {
      blue: "medium",
      padding: "medium",
      corners: "soft",
      label: "save",
    },
    specificLabel: "Save changes",
    teamLabel: "Save",
  },
  {
    id: "settings",
    name: "Settings",
    start: {
      blue: "deep",
      padding: "small",
      corners: "square",
      label: "submit",
    },
    specificLabel: "Save profile",
    teamLabel: "Submit",
  },
  {
    id: "checkout",
    name: "Checkout",
    start: { blue: "vivid", padding: "large", corners: "round", label: "ok" },
    specificLabel: "Save card",
    teamLabel: "OK",
  },
];

/** Shipped while the player is still matching the first three. */
export const newPage: SavePage = {
  id: "reports",
  name: "Reports",
  start: { blue: "deep", padding: "large", corners: "square", label: "ok" },
  specificLabel: "Save report",
  teamLabel: "Done",
};

export const styleWords = {
  /** Everything but the label, which is visible text. */
  describe: (style: { blue: Blue; padding: Padding; corners: Corners }) =>
    `${style.blue} blue, ${style.padding} padding, ${style.corners} corners`,
};

export const struggleText = {
  instructions:
    "Pick a page, then change its button. Make all the Save buttons look the same.",
  scene: "Simulation: the Save buttons in Plank",
  edit: "Edit",
  editing: "Editing",
  isNew: "New",
  controls: (page: string) => `Save button on the ${page} page`,
  progress: (matching: number, total: number) =>
    matching < 2
      ? "No two buttons match yet."
      : matching === total
        ? `All ${total} buttons match.`
        : `${matching} of ${total} buttons match.`,
  arrivedTitle: "A new page just shipped",
  arrived:
    "Another team built Reports. It has its own Save button, and it matches nothing. Match it too, or stop here.",
  allMatchTitle: "All four match, for today",
  allMatch: "The next new page will bring a fifth one.",
  stop: "Stop matching by hand",
  finish: "I'm finished",
};

export const fixText = {
  instructions: "Decide each thing once. All four buttons follow.",
  scene: "Simulation: four Save buttons in Plank",
  system: "Plank design system",
  undecided: "Not decided yet",
  pieces: { token: "Token", component: "Component", guideline: "Guideline" },
  tokenValue: (blue: string) => `Primary blue: ${blue}`,
  componentValue: (padding: string, corners: string) =>
    `Button: ${padding} padding, ${corners} corners`,
  guidelineValue: "Name the action",
  parts: {
    token: "Set the token",
    component: "Build the component",
    guideline: "Write the rule",
  },
  continue: "Continue",
};

export const blueQuestion = {
  legend: "A token is a value with a name. Which blue is Plank's primary blue?",
  options: [
    { value: "medium", label: "Medium blue", description: "#2563eb" },
    { value: "deep", label: "Deep blue", description: "#1d4ed8" },
    { value: "vivid", label: "Vivid blue", description: "#0000ff" },
  ] satisfies Choice[],
  decided:
    "Decided. All four buttons take their blue from one token. Any of these blues works, because everyone now uses the same one.",
  missing: "Pick a blue first, so the buttons have one to share.",
};

export const shapeQuestion = {
  text: "A component is a part everyone reuses. Choose the shape of the Plank button once.",
  apply: "Build the button",
  decided:
    "Built. There is one button now, and every page uses it. A new page gets the right shape for free.",
};

export const ruleQuestion = {
  /** What every button says under the "OK" rule. */
  okLabel: "OK",
  legend: "A guideline is a rule for using the part. What should buttons say?",
  options: [
    {
      value: "specific",
      label: "Label buttons with the specific action, like Save changes.",
    },
    { value: "ok", label: "Every button should say OK." },
    { value: "team", label: "Each team picks its own label." },
  ] satisfies Choice[],
  feedback: {
    specific:
      "Now every button says what will happen. The words fit each page, and the rule is the same everywhere.",
    ok: "The buttons match, but Sam pressed OK on Checkout and couldn't tell if the card was saved. OK doesn't say what will happen.",
    team: "The labels drift apart again: Save, Submit, OK and Done. Users wonder if they all do the same thing.",
  },
};

export const comparisonText = {
  before: {
    scene: "Simulation: Save buttons before the design system",
    description:
      "Four pages, four different Save buttons. Blue, padding, corners and label all differ.",
  },
  after: {
    scene: "Simulation: Save buttons with the design system",
    description:
      "Four pages share one button. The labels name the action: Save changes, Save profile, Save card and Save report.",
  },
};

/** The shared button in the comparison. */
export const sharedShape = {
  blue: "medium",
  padding: "medium",
  corners: "soft",
} as const;

export const visualText = {
  pieces: [
    {
      name: "Token",
      meaning: "a value with a name",
      example: "Primary blue",
    },
    { name: "Component", meaning: "a part to reuse", example: "Save changes" },
    {
      name: "Guideline",
      meaning: "a rule for using it",
      example: "“Name the action”",
    },
  ],
  upkeep: "Upkeep",
  upkeepMeaning: "People look after all three, so they stay useful.",
};
