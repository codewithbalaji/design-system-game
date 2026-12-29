import type { Choice } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 11,
  slug: "layout-tokens",
  chapter: 4,
  title: "Layout tokens",
  minutes: 5,
  brief: {
    from: "isha",
    text: "Something looks off on this page, but nobody can say what.",
  },
  struggleOutro:
    "Any pixel value is allowed, so every gap becomes a guess. That was the slow way. Here is the tool you were missing.",
  concept: {
    name: "Layout tokens",
    text: "Choose from a short scale: 4, 8, 16, 24, 32. Small gaps join things, large gaps separate them.",
  },
  withoutThis: "Pages look “off” and every gap becomes a debate.",
  takeaway:
    "Spacing sets rhythm, the grid aligns, breakpoints change the layout.",
  hints: [
    "Things that belong together sit closer together.",
    "Smallest gap for the label, biggest for the sections.",
  ],
  recall: {
    question: "The design says 22px and the scale has 16, 24 and 32. You:",
    correct: "Use 24 and tell the designer",
    wrong: ["Hardcode 22", "Add 22 to the scale"],
    why: "24 is the closest step. The designer can then fix the design too, and the scale stays short.",
  },
  code: [
    {
      label: "A form that only uses the scale",
      language: "css",
      source: `:root {
  --space-1: 0.25rem; /* 4 */
  --space-2: 0.5rem; /* 8 */
  --space-4: 1rem; /* 16 */
  --space-6: 1.5rem; /* 24 */
  --space-8: 2rem; /* 32 */
}

.field { gap: var(--space-1); }
.section { gap: var(--space-4); }
.form { gap: var(--space-8); }`,
    },
    {
      label: "A grid with two breakpoints",
      language: "css",
      source: `.projects {
  display: grid;
  gap: var(--space-4);
}

@container (min-width: 600px) {
  .projects { grid-template-columns: repeat(2, 1fr); }
}

@container (min-width: 1000px) {
  .projects { grid-template-columns: repeat(3, 1fr); }
}`,
    },
  ],
  meters: { consistency: 10, accessibility: 3, speed: 5 },
  handbook: ["layout-units", "grid", "breakpoints", "spacing"],
};

/** SPEC section 8, level 11. */
export const SCALE = [4, 8, 16, 24, 32];

export const px = (value: number) => `${value}px`;

export type GapId = "label" | "field" | "section" | "padding";
export type Gaps = Record<GapId, number>;

export const GAPS: { id: GapId; label: string; correct: number[] }[] = [
  { id: "label", label: "Label to its input", correct: [4, 8] },
  { id: "field", label: "Field to field", correct: [16, 24] },
  { id: "section", label: "Section to section", correct: [32] },
  { id: "padding", label: "Card padding", correct: [16, 24] },
];

export const START_GAPS: Gaps = {
  label: 24,
  field: 8,
  section: 16,
  padding: 4,
};

export const gapFeedback = {
  labelNotSmaller:
    "A label sits closer to the wrong field than to its own input, or just as close, so people may type in the wrong box.",
  fieldNotSmaller:
    "The sections run together, because the space between them is not bigger than the space between fields.",
  label: "The labels float away from their inputs.",
  fieldSmall: "The fields are squeezed, and the form looks like one block.",
  fieldBig: "The fields drift apart, like separate sections.",
  section: "The new section needs the biggest gap to stand out.",
  paddingSmall: "The text almost touches the edge of the card.",
  paddingBig: "The padding takes space that the inputs need on a phone.",
  correct:
    "Labels stay with their inputs, and sections stand apart. Nobody has to measure anything.",
};

export const form = {
  scene: "Simulation: the create project form in Plank",
  before: "Simulation: the form with seven different gaps",
  after: "Simulation: the form with gaps from the scale",
  details: "Project details",
  name: "Project name",
  nameValue: "Office move",
  due: "Due date",
  dueValue: "1 Feb 2027",
  team: "Team",
  people: "Leo and Asha can edit.",
};

export const struggle = {
  intro:
    "Move the sliders until the form looks right to you. Any pixel value is allowed.",
  sliders: {
    label: "Name label to its input",
    field: "Field to field",
    section: "Section to section",
  },
  done: "This looks right",
  finish: "Finish",
  result: (gaps: number, sizes: number) =>
    `This small form has ${gaps} gaps in ${sizes} different sizes. Nobody planned that, and you could not reach all of them.`,
};

export const STRUGGLE_SLIDERS = ["label", "field", "section"] as const;
export type StruggleGap = (typeof STRUGGLE_SLIDERS)[number];
export const STRUGGLE_START: Record<StruggleGap, number> = {
  label: 3,
  field: 22,
  section: 17,
};
/** Set by other people, a while ago. */
export const LEFTOVER_GAPS = {
  padding: 19,
  heading: 13,
  label2: 9,
  heading2: 7,
};

export const fix = {
  parts: {
    gaps: "Set the gaps",
    offScale: "A size that is not on the scale",
    columns: "Choose the columns",
    units: "Bigger text",
  },
  gaps: {
    intro:
      "Set four gaps. The sliders only stop on the scale: 4, 8, 16, 24 and 32. Each gap should show what belongs together.",
    check: "Check answer",
    next: "Continue",
  },
  offScale: {
    intro:
      "A new design shows 15px inside the first card. The other cards use 16.",
    legend: "What do you do with 15px?",
  },
  columns: {
    intro:
      "Resize Plank with the slider. The project cards sit in a grid, and the number of columns can change at a breakpoint.",
    progress: (current: number, total: number) =>
      `Screen ${current} of ${total}`,
    slider: "Width of Plank",
    done: "Now move the slider again and watch the grid change at 600px and 1000px.",
    next: "Continue",
  },
  units: {
    intro:
      "Some people make the default text of their browser bigger. Move the slider to do the same, and compare the two cards.",
    slider: "Default text size in the browser",
    legend: "Which unit should text and spacing use?",
  },
};

export type OffScaleAnswer = "use-16" | "hardcode" | "add-token";

export const OFF_SCALE_OPTIONS: (Choice & {
  value: OffScaleAnswer;
  correct: boolean;
  feedback: string;
})[] = [
  {
    value: "use-16",
    label: "Use 16 and tell the designer",
    correct: true,
    feedback:
      "The cards line up. The designer can fix the design file, so 15 does not come back next week.",
  },
  {
    value: "hardcode",
    label: "Hardcode 15px",
    correct: false,
    feedback:
      "The first title sits one pixel higher than the others. The page looks off again, and nobody can say what.",
  },
  {
    value: "add-token",
    label: "Add a 15px token",
    correct: false,
    feedback:
      "Now the scale has 15 and 16. People can't see the difference, so they pick one at random and the cards stop lining up.",
  },
];

export const offScale = {
  scene: "Simulation: three project cards in Plank",
  cards: ["Website refresh", "Mobile app", "Hiring plan"],
  scale: "Spacing scale",
};

export type DeviceId = "phone" | "tablet" | "desktop";
export type Columns = Record<DeviceId, number>;

export const DEVICES: {
  id: DeviceId;
  name: string;
  from: number;
  width: number;
  legend: string;
  columns: number;
  feedback: Record<number, string>;
}[] = [
  {
    id: "phone",
    name: "Phone",
    from: 0,
    width: 360,
    legend: "Phone, 360px wide: how many columns?",
    columns: 1,
    feedback: {
      1: "Each card gets the full width, so names and buttons fit.",
      2: "Each card is about 150px wide. Names break over lines, and the button sticks out of the card.",
      3: "Each card is about 100px wide. Names break apart, and the buttons cover the next card.",
    },
  },
  {
    id: "tablet",
    name: "Tablet",
    from: 600,
    width: 760,
    legend: "Tablet, 760px wide: how many columns?",
    columns: 2,
    feedback: {
      1: "Each card stretches across the screen and is mostly empty. People scroll past six long strips.",
      2: "Two cards fit side by side, with room for their text.",
      3: "Each card is about 220px wide, so the second button sticks out. Two columns give each card enough room.",
    },
  },
  {
    id: "desktop",
    name: "Desktop",
    from: 1000,
    width: 1200,
    legend: "Desktop, 1200px wide: how many columns?",
    columns: 3,
    feedback: {
      1: "Each card is more than 1100px wide and mostly empty, and only a few projects fit on the screen.",
      2: "Each card is almost 600px wide and half empty. With three, all six projects fit in two rows.",
      3: "Three cards fit side by side, and people can compare them without scrolling.",
    },
  },
];

export const COLUMN_OPTIONS: Choice[] = [
  { value: "1", label: "1 column" },
  { value: "2", label: "2 columns" },
  { value: "3", label: "3 columns" },
];

export const WIDTH = { min: 320, max: 1200, step: 20 };

export const resize = {
  scene: "Simulation: the projects list in Plank",
  title: "Projects",
  status: (device: string, columns: number) =>
    `${device}: ${columns === 1 ? "1 column" : `${columns} columns`}`,
  shrunk: "Wide screens are shown smaller here, so they fit.",
  cards: [
    { name: "Website refresh", due: "Due 28 Dec 2026" },
    { name: "Mobile app", due: "Due 18 Dec 2026" },
    { name: "Hiring plan", due: "Due 15 Jan 2027" },
    { name: "Office move", due: "Due 1 Feb 2027" },
    { name: "Team handbook", due: "Due 12 Feb 2027" },
    { name: "Spring event", due: "Due 3 Mar 2027" },
  ],
  open: "Open project",
  invite: "Add people",
};

export const UNIT_OPTIONS: (Choice & { correct: boolean; feedback: string })[] =
  [
    {
      value: "rem",
      label: "rem",
      correct: true,
      feedback:
        "1rem is the default text size of the browser. When someone makes it bigger, text and spacing grow together.",
    },
    {
      value: "px",
      label: "px",
      correct: false,
      feedback:
        "The px card did not change. The person asked for bigger text, and Plank ignored it.",
    },
  ];

export const FONT_SIZES = [16, 20, 24];

export const units = {
  scene: "Simulation: one card in px, one in rem",
  px: "Set in px",
  rem: "Set in rem",
  title: "Website refresh",
  text: "Leo will share the new home page on Friday.",
};

export const conceptText = {
  scene: "The spacing scale, from joining to separating",
  joins: "Joins",
  separates: "Separates",
  uses: [
    "Icon and its text",
    "Label and its input",
    "Field and field",
    "Space inside a card",
    "Section and section",
  ],
};

/** The form after Fix, for the comparison in Result. */
export const FIXED_GAPS: Gaps = {
  label: 8,
  field: 16,
  section: 32,
  padding: 16,
};
