import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 10,
  slug: "color-tokens",
  chapter: 4,
  title: "Color tokens and dark mode",
  minutes: 4,
  brief: {
    from: "sam",
    text: "I turned on dark mode and the titles disappeared!",
  },
  struggleOutro:
    "Fixing colors one by one repaired dark mode and broke light mode. That was the slow way. Here is the tool you were missing.",
  concept: {
    name: "Color tokens",
    text: "Primitive tokens hold raw values, like gray-900. Semantic tokens describe a job, like color-text. Components use the job, and the theme changes the value.",
  },
  withoutThis: "Every theme needs every component fixed again.",
  takeaway: "Name tokens by purpose, not appearance.",
  hints: [
    "Ask what the color is for, not what it looks like.",
    "Titles are text. Which token says text?",
  ],
  recall: {
    question: "What is the best token for error text?",
    correct: "color-danger",
    wrong: ["red-600", "color-red"],
    why: "color-danger says what the color is for. Its value can change for each theme, and the name stays true.",
  },
  code: [
    {
      label: "Tokens: the theme changes the value",
      language: "css",
      source: `:root {
  --color-surface: #f3f4f6;
  --color-text: #111827;
}

[data-theme="dark"] {
  --color-surface: #1f2937;
  --color-text: #f3f4f6;
}`,
    },
    {
      label: "Component: it only knows the job",
      language: "css",
      source: `.card {
  background: var(--color-surface);
}

.card-title {
  color: var(--color-text);
}`,
    },
  ],
  meters: { consistency: 7, accessibility: 14, speed: 8 },
  handbook: [
    "color",
    "functional-colors",
    "dark-mode",
    "contrast",
    "accessibility-guidelines",
  ],
};

export type ElementId = "title" | "helper" | "error" | "border" | "button";

/** SPEC section 8, level 10, Fix part A. */
export const ELEMENTS: (Item & {
  id: ElementId;
  broken: string;
  token: string;
})[] = [
  {
    id: "title",
    label: "Card title",
    detail: "Now uses gray-900",
    broken: "gray-900",
    token: "color-text",
  },
  {
    id: "helper",
    label: "Helper text",
    detail: "Now uses gray-600",
    broken: "gray-600",
    token: "color-text-muted",
  },
  {
    id: "error",
    label: "Error message",
    detail: "Now uses red-700",
    broken: "red-700",
    token: "color-danger",
  },
  {
    id: "border",
    label: "Input border",
    detail: "Now uses gray-700",
    broken: "gray-700",
    token: "color-border",
  },
  {
    id: "button",
    label: "Primary button",
    detail: "Now uses blue-600 with white text",
    broken: "blue-600",
    token: "color-primary",
  },
];

export const TOKENS: Choice[] = [
  { value: "color-text", label: "color-text" },
  { value: "color-text-muted", label: "color-text-muted" },
  { value: "color-danger", label: "color-danger" },
  { value: "color-border", label: "color-border" },
  {
    value: "color-primary",
    label: "color-primary with color-on-primary",
  },
];

/** What an element looks like with each token. */
export const TOKEN_EFFECT: Record<string, string> = {
  "color-text": "It is now as strong as the main text.",
  "color-text-muted": "It turned a quiet gray, like a side note.",
  "color-danger": "It turned red, so people think something is wrong.",
  "color-border":
    "It took the gray of an outline. When a theme changes its outlines, this changes too.",
  "color-primary": "It turned blue, like something you can press.",
};

export const ELEMENT_JOB: Record<ElementId, string> = {
  title: "But the title is the main text of the card.",
  helper: "But helper text is extra text, so it should be quieter.",
  error: "But this message warns about a problem.",
  border: "But this line is only the edge of an input.",
  button:
    "But this is the main action, and it needs a label color that fits it.",
};

export const ELEMENT_FIXED: Record<ElementId, string> = {
  title: "The title is back, and it is readable in both modes.",
  helper: "Helper text stays quiet, and it is readable in both modes.",
  error:
    "Red text in light mode, a softer red in dark mode. The job is the same.",
  border: "The edge of the input is clear in both modes.",
  button: "The button stands out in both modes, and its label changes with it.",
};

export const preview = {
  form: "Simulation: a project card in Plank",
  tasks: "Simulation: a task list in Plank",
  concept: "Simulation: the same card in both modes",
  before: "Simulation: a project card in dark mode, before the fix",
  after: "Simulation: a project card in dark mode, after the fix",
  title: "Website refresh",
  label: "Project name",
  value: "Website",
  helper: "Everyone on your team can see this name.",
  error: "This name is already used.",
  button: "Save project",
};

export const themeText = { dark: "Dark mode in Plank" };

export const contrastText = {
  caption: "Contrast now",
  element: "Element",
  themes: { light: "Light", dark: "Dark" },
  needs: (minimum: number) => `needs ${minimum}:1`,
  ratio: (value: string) => `${value}:1`,
  passes: "Passes",
  fails: "Too low",
  rows: {
    title: "Card title",
    helper: "Helper text",
    error: "Error message",
    border: "Input border",
    buttonLabel: "Button label",
    button: "Button on the card",
  },
};

interface StruggleStep {
  element: "title" | "helper" | "error";
  legend: string;
  options: Choice[];
}

export const struggle = {
  intro:
    "Dark mode is on, and some text is hard to read. Pick a new color for each part. Contrast compares two colors. 1:1 is invisible, and higher is easier to read.",
  steps: [
    {
      element: "title",
      legend: "1 of 3: card title",
      options: [
        { value: "gray-700", label: "gray-700", description: "Dark gray" },
        { value: "gray-400", label: "gray-400", description: "Light gray" },
        { value: "gray-100", label: "gray-100", description: "Almost white" },
      ],
    },
    {
      element: "helper",
      legend: "2 of 3: helper text",
      options: [
        { value: "gray-400", label: "gray-400", description: "Light gray" },
        { value: "gray-700", label: "gray-700", description: "Dark gray" },
        { value: "gray-100", label: "gray-100", description: "Almost white" },
      ],
    },
    {
      element: "error",
      legend: "3 of 3: error message",
      options: [
        { value: "red-700", label: "red-700", description: "Dark red" },
        { value: "red-300", label: "red-300", description: "Light red" },
      ],
    },
  ] satisfies StruggleStep[] as StruggleStep[],
  use: "Use this color",
  pickFirst: "Pick a color first.",
  tooLow: (ratio: string) =>
    `Still hard to read: the contrast is only ${ratio}:1. Try a lighter color.`,
  darkDone: "Dark mode is readable. Sam also uses light mode in the morning.",
  toLight: "Switch to light mode",
  lightBroken:
    "In light mode, all three are now hard to read. A color that works on a dark card fails on a light one.",
  finish: "Finish",
};

export const fix = {
  parts: {
    tokens: "Reconnect the colors",
    status: "Show a failed task",
    name: "Name the token",
  },
  tokens: {
    intro:
      "Give each part the token that names its job. Both modes must pass: normal text needs 4.5:1. Large text and important parts, like input borders, need 3:1.",
    legend: "Which token fits this part?",
  },
  status: {
    intro:
      "One task failed. The only sign is a red dot. Some people can't tell red from green.",
    legend: "How should Plank show the failed task?",
  },
  name: {
    intro:
      "The team needs a name for the color of errors. Switch the mode and look at the message.",
    legend: "Which name is better?",
  },
};

export type StatusAnswer = "icon-text" | "bigger" | "brighter";

export const STATUS_OPTIONS: (Choice & {
  value: StatusAnswer;
  correct: boolean;
  feedback: string;
})[] = [
  {
    value: "icon-text",
    label: "Add an icon and the word Failed",
    correct: true,
    feedback:
      "Now the word and the icon say it, and the color only supports them. It works for people who can't tell red from green.",
  },
  {
    value: "bigger",
    label: "Make the red dot bigger",
    correct: false,
    feedback:
      "Bigger, but for some people it still has the same color as the other dots. They see one large dot and don't know why.",
  },
  {
    value: "brighter",
    label: "Use a brighter red",
    correct: false,
    feedback:
      "Look at the second list. A brighter red still looks like the green, so the failed task stays hidden for some people.",
  },
];

export const tasks = {
  views: {
    full: "What many people see",
    simulated: "When red and green look alike (simplified)",
  },
  list: [
    { name: "Write the new home page", status: "done" },
    { name: "Publish the test site", status: "failed" },
    { name: "Check pages on a phone", status: "done" },
  ] as const,
  labels: { done: "Done", failed: "Failed" },
};

export const NAME_OPTIONS: (Choice & { correct: boolean; feedback: string })[] =
  [
    {
      value: "color-danger",
      label: "color-danger",
      correct: true,
      feedback:
        "The name says the job. The value can be dark red, light red or even orange, and the name stays true.",
    },
    {
      value: "color-red",
      label: "color-red",
      correct: false,
      feedback:
        "In dark mode color-red now holds a light pink. If errors turn orange next year, the name is wrong everywhere it is used.",
    },
  ];

export const nameScene = {
  property: "color",
  unknown: "?",
};

export const conceptText = {
  raw: "Primitive",
  semantic: "Semantic",
  component: "Component",
  light: { theme: "Light mode", raw: "gray-900" },
  dark: { theme: "Dark mode", raw: "gray-100" },
  token: "color-text",
};
