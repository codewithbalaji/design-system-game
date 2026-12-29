import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 12,
  slug: "typography-icons",
  chapter: 4,
  title: "Typography and iconography",
  minutes: 5,
  brief: {
    from: "sam",
    text: "I can't read this page, and I clicked the star thinking it would save my work.",
  },
  struggleOutro:
    "Same words, but one version made you work for them. That was the slow way. Here is the tool you were missing.",
  concept: {
    name: "Text styles and icons",
    text: "Use a small set of text styles named by role. Give each icon one meaning, and a name for people who can't see it.",
  },
  withoutThis: "People guess, and some can't use it at all.",
  takeaway: "Few sizes, one icon style, one meaning per icon.",
  hints: [
    "What would someone hear if they couldn't see the icon?",
    "Name the action, not the picture: Delete project, not Trash.",
  ],
  recall: {
    question: "What does an icon-only button always need?",
    correct: "An accessible name",
    wrong: ["A bigger icon", "A red color"],
    why: "Without a name, a screen reader only says “button”. The size and color don't help someone who can't see it.",
  },
  code: [
    {
      label: "Text styles named by role",
      language: "css",
      source: `:root {
  --text-title: 1.875rem; /* 30 */
  --text-heading: 1.25rem; /* 20 */
  --text-body: 1rem; /* 16 */
  --text-caption: 0.875rem; /* 14 */
}

.article {
  max-width: 60ch;
  font-size: var(--text-body);
  line-height: 1.5;
}`,
    },
    {
      label: "An icon button with a name",
      language: "tsx",
      source: `<button aria-label="Delete project">
  <TrashIcon aria-hidden="true" />
</button>`,
    },
  ],
  meters: { consistency: 6, accessibility: 14, speed: 2 },
  handbook: [
    "typography",
    "responsive-type",
    "font-performance",
    "iconography",
    "icon-naming",
    "reserved-icons",
    "trash-icon",
    "accessibility-guidelines",
  ],
};

export interface ReadingSettings {
  /** px */
  size: number;
  lineHeight: number;
  /** Characters per line. */
  lineLength: number;
  headingLineHeight: number;
}

export const BAD_READING: ReadingSettings = {
  size: 12,
  lineHeight: 1,
  lineLength: 120,
  headingLineHeight: 2,
};
export const GOOD_READING: ReadingSettings = {
  size: 16,
  lineHeight: 1.5,
  lineLength: 60,
  headingLineHeight: 1.2,
};

/** SPEC section 8, level 12, Fix part A. */
export const READING_CONTROLS: {
  id: keyof ReadingSettings;
  label: string;
  unit?: string;
  scale: number[];
}[] = [
  { id: "size", label: "Text size", unit: "px", scale: [12, 14, 16, 18] },
  { id: "lineHeight", label: "Line height", scale: [1, 1.2, 1.5, 2] },
  {
    id: "lineLength",
    label: "Line length",
    unit: "characters",
    scale: [30, 60, 90, 120],
  },
  {
    id: "headingLineHeight",
    label: "Heading line height",
    scale: [1, 1.2, 1.5, 2],
  },
];

export const readingFeedback = {
  size: "The text is so small that people have to zoom in.",
  lineTight: "The lines almost touch, so the eye jumps to the wrong one.",
  lineLoose: "The lines are so far apart that they stop looking like one text.",
  long: "The lines are so long that people lose their place on the way back.",
  short: "The lines are so short that the eye keeps jumping back.",
  headingTight: "The lines of the heading touch each other.",
  headingLoose: "The heading falls apart into separate lines.",
  correct:
    "People can read this without effort. Text this size also grows well when someone zooms in.",
};

export const reading = {
  scene: "Simulation: a page in Plank",
  heading: "What happens to your desk and your things during the office move",
  text: "The move starts on Monday, when Asha packs the meeting rooms and Leo puts a label on every box. Desks leave on Tuesday, but the screens stay one day longer, because Yuki needs them for a demo on Wednesday morning. They leave right after the demo, together with the printers. Chairs and plants follow on Thursday, and Tomas brings the keys back on Friday. If your box has no label by Monday evening, it stays here.",
};

export const widePage = {
  /** px. Wide enough to tell every line length apart. */
  width: 800,
  summary: (size: number, lineLength: number) =>
    `Wide screen: ${size}px text, up to ${lineLength} characters per line`,
  note: "The page is shown smaller here when it doesn't fit.",
};

export const struggle = {
  intro: "Read the page and find the answer. Take the time you need.",
  legend: "When do the screens leave?",
  options: [
    { value: "monday", label: "Monday" },
    { value: "tuesday", label: "Tuesday" },
    { value: "wednesday", label: "Wednesday" },
    { value: "thursday", label: "Thursday" },
  ] satisfies Choice[] as Choice[],
  answer: "wednesday",
  correct:
    "They leave after the demo on Wednesday. It took some work to find that.",
  wrong:
    "That is the day for something else. With text this small and tight, it is easy to land on the wrong line.",
  after:
    "Here is the same text with bigger letters, more space between the lines and no very long lines. Find the screens again.",
  finish: "Finish",
};

export const fix = {
  parts: {
    reading: "Make it readable",
    sizes: "From nine sizes to four",
    icons: "One meaning per icon",
    names: "Name the icon buttons",
  },
  reading: {
    intro:
      "Choose settings for the text and its heading. You see the page as on a wide screen, where long lines are a problem.",
  },
  sizes: {
    intro:
      "Nine text sizes appear in Plank. Give each one a role, so four remain.",
    legend: "Which role does each size belong to?",
  },
  icons: {
    progress: (current: number, total: number) => `Icon ${current} of ${total}`,
  },
  names: {
    intro:
      "Below the row you can read what a screen reader says for each button. Now every button sounds the same.",
    legend: "What should a screen reader say?",
  },
};

export const px = (value: number) => `${value}px`;

export type RoleId = "title" | "heading" | "body" | "caption";

export const ROLES: (Choice & { value: RoleId; size: number })[] = [
  { value: "title", label: "Page title", description: "30px", size: 30 },
  { value: "heading", label: "Card title", description: "20px", size: 20 },
  { value: "body", label: "Body", description: "16px", size: 16 },
  { value: "caption", label: "Caption", description: "14px", size: 14 },
];

/** SPEC section 8, level 12, Fix part B. */
export const FOUND_SIZES: (Item & {
  size: number;
  role: RoleId;
  sample: string;
})[] = [
  { id: "31", label: "31px", size: 31, role: "title", sample: "Projects" },
  { id: "30", label: "30px", size: 30, role: "title", sample: "Settings" },
  { id: "28", label: "28px", size: 28, role: "title", sample: "New project" },
  { id: "21", label: "21px", size: 21, role: "heading", sample: "Mobile app" },
  { id: "20", label: "20px", size: 20, role: "heading", sample: "Hiring plan" },
  {
    id: "17",
    label: "17px",
    size: 17,
    role: "body",
    sample: "Leo will share the plan on Friday.",
  },
  {
    id: "16",
    label: "16px",
    size: 16,
    role: "body",
    sample: "Yuki is looking for a designer.",
  },
  { id: "14", label: "14px", size: 14, role: "caption", sample: "Due 18 Dec" },
  { id: "13", label: "13px", size: 13, role: "caption", sample: "4 projects" },
];

export const sizeFeedback = {
  correct: (found: number, role: number, label: string) =>
    found === role
      ? `${label} keeps this size: ${role}px.`
      : `${found}px becomes ${role}px, like every other ${label.toLowerCase()}.`,
  wrong: (found: number, role: number, effect: string, right: number) =>
    `This text would go from ${found}px to ${role}px ${effect} ${found} is closest to ${right}.`,
  grows: {
    title: "and shout over the whole page.",
    heading: "and look like a title, but it is only text.",
    body: "and look as important as the main text.",
    caption: "and look more important than it is.",
  } satisfies Record<RoleId, string>,
  shrinks: {
    title: "and lose its place as a title.",
    heading: "and disappear between the cards.",
    body: "and stop looking like a title.",
    caption: "and become easy to miss.",
  } satisfies Record<RoleId, string>,
};

export const sizes = {
  scene: "Simulation: text from different Plank screens",
  count: (count: number) => `Text sizes in use: ${count}`,
};

export type IconAnswer =
  | "label-save"
  | "star-tooltip"
  | "star-bigger"
  | "close"
  | "trash-gray"
  | "trash-confirm"
  | "one-style"
  | "any-size"
  | "same-size";
export type IconQuestionId = "star" | "trash" | "styles";

export const ICON_QUESTIONS: {
  id: IconQuestionId;
  intro: string;
  legend: string;
  options: (Choice & {
    value: IconAnswer;
    correct: boolean;
    feedback: string;
  })[];
}[] = [
  {
    id: "star",
    intro:
      "Plank uses a star for two things: to save your work and to mark a favorite.",
    legend: "What should change?",
    options: [
      {
        value: "label-save",
        label: "Keep the star for favorite, and use a labelled Save button",
        correct: true,
        feedback:
          "The star has one meaning again, and nobody has to guess how to save.",
      },
      {
        value: "star-tooltip",
        label: "Keep both stars and add a tooltip to one",
        correct: false,
        feedback:
          "On a phone there is no mouse to show the tooltip. Sam still presses the wrong star and loses work.",
      },
      {
        value: "star-bigger",
        label: "Make the star for saving bigger",
        correct: false,
        feedback:
          "Now there is a big star and a small star. A size doesn't tell Sam which one saves.",
      },
    ],
  },
  {
    id: "trash",
    intro: "On the projects list, a trash icon clears the filter.",
    legend: "What should clear the filter?",
    options: [
      {
        value: "close",
        label: "A close icon or the text “Clear filter”",
        correct: true,
        feedback:
          "Trash is reserved for delete. Now people can clear a filter without fear of losing a project.",
      },
      {
        value: "trash-gray",
        label: "A gray trash icon",
        correct: false,
        feedback:
          "Gray or not, trash means delete. People leave the filter on, because they are afraid to delete their projects.",
      },
      {
        value: "trash-confirm",
        label: "The trash icon with an “Are you sure?” message",
        correct: false,
        feedback:
          "Now it looks even more like delete, and a harmless action takes two steps.",
      },
    ],
  },
  {
    id: "styles",
    intro: "Plank mixes three icon styles: thin, thick and filled.",
    legend: "Which rule fixes this?",
    options: [
      {
        value: "one-style",
        label: "One style and one set of sizes: 16, 20 and 24",
        correct: true,
        feedback:
          "The icons look like one family, and each size has its place next to the text.",
      },
      {
        value: "any-size",
        label: "One style, in any size that fits",
        correct: false,
        feedback:
          "The style matches, but every icon has its own size, so they never line up with the text.",
      },
      {
        value: "same-size",
        label: "Keep three styles, all at 20",
        correct: false,
        feedback:
          "The sizes match, but thin and filled icons side by side look like they come from different apps. A filled one looks switched on.",
      },
    ],
  },
];

export const icons = {
  scene: "Simulation: icons in Plank",
  project: "Hiring plan",
  save: "Save",
  saves: "Means: save",
  favorite: "Means: favorite",
  filter: "Filter: late projects",
  clear: "Clear filter",
  confirm: "Are you sure?",
  confirmAction: "OK",
  rows: {
    small: "In captions",
    medium: "In buttons",
    large: "In page titles",
  },
};

export type ButtonId = "edit" | "delete" | "favorite";

/** SPEC section 8, level 12, Fix part D. */
export const ICON_BUTTONS: (Item & {
  id: ButtonId;
  name: string;
  picture: string;
})[] = [
  {
    id: "edit",
    label: "Pencil icon",
    detail: "Opens the project, so you can change it.",
    name: "Edit project",
    picture: "Pencil",
  },
  {
    id: "delete",
    label: "Trash icon",
    detail: "Removes the project.",
    name: "Delete project",
    picture: "Trash",
  },
  {
    id: "favorite",
    label: "Star icon",
    detail: "Puts the project in your favorites.",
    name: "Add to favorites",
    picture: "Star",
  },
];

export const NAME_OPTIONS: Choice[] = ICON_BUTTONS.flatMap(
  ({ name, picture }) => [
    { value: name, label: name },
    { value: picture, label: picture },
  ],
);

export const nameFeedback = {
  correct: (name: string) =>
    `People hear “${name}, button” and know what will happen.`,
  picture: (picture: string) =>
    `People hear “${picture}, button”. That is a picture, and it doesn't say what happens when they press it.`,
  action: (name: string) =>
    `People hear “${name}, button”, but this button does something else. They would press it by mistake.`,
};

export const reader = {
  scene: "Simulation: a row of icon buttons in Plank",
  project: "Website refresh",
  title: "What a screen reader says",
  note: "Simulated. It is only text on this page.",
  button: "button",
  named: (name: string) => `${name}, button`,
};

export const conceptText = {
  scene: "Four text styles and one named icon",
  star: "Add to favorites",
  starNote: "One icon, one meaning, one name",
};
