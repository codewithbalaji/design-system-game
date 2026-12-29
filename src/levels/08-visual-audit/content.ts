import type { Choice, Item } from "@/game/interactions";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 8,
  slug: "visual-audit",
  chapter: 3,
  title: "Visual audit",
  minutes: 4,
  brief: {
    from: "isha",
    text: "I found 11 button styles in Plank. Can we just delete ten?",
  },
  struggleOutro:
    "Merging everything was quick, and it removed things that were there for a reason. Here is how to tell which ones.",
  concept: {
    name: "The visual audit",
    text: "An audit lists what exists. For each difference ask: deliberate or accidental? Keep the deliberate ones, merge the accidental ones, and ask when you don't know.",
  },
  withoutThis: "You delete something that was there for a reason.",
  takeaway: "Ask why it's different before making it the same.",
  hints: [
    "Open Inspect to see where a button is used.",
    "Red and small have a reason. Green is unknown.",
  ],
  recall: {
    question: "You find two badge shapes. What first?",
    correct: "Find out if the difference has a meaning",
    wrong: ["Keep the most common", "Redesign both"],
    why: "The two shapes may tell users two different things. If they don't, merge them.",
  },
  code: [
    {
      label: "Three variants and one extra size",
      language: "tsx",
      source: `type ButtonProps = {
  variant: "primary" | "secondary" | "danger";
  size?: "md" | "sm"; // sm is for table rows
};`,
    },
    {
      label: "One shared date function",
      language: "tsx",
      source: `const formatDate = (date: Date, region: string) =>
  new Intl.DateTimeFormat(region, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);

formatDate(due, "en-GB"); // 28/12/2026
formatDate(due, "en-US"); // 12/28/2026`,
    },
  ],
  meters: { consistency: 10, accessibility: 2, speed: 6 },
  handbook: [
    "visual-audit",
    "existing-design-process",
    "design-elements",
    "identify-components",
    "experiments",
    "regional-requirements",
    "documenting-the-audit",
  ],
};

export type GroupId = "primary" | "secondary" | "danger" | "small" | "ask";
export type ButtonKind = "blue" | "grey" | "red" | "small" | "green";

export type ButtonId =
  | "create"
  | "invite"
  | "save"
  | "send"
  | "upgrade"
  | "cancel"
  | "back"
  | "export"
  | "delete"
  | "open"
  | "pay";

export interface AuditButton extends Item {
  id: ButtonId;
  kind: ButtonKind;
  /** The Inspect note. */
  detail: string;
}

/** The 11 button styles of Plank. Their looks are in buttons.messy.module.css. */
export const buttons: AuditButton[] = [
  {
    id: "create",
    kind: "blue",
    label: "Create project",
    detail: "Blue. The main action on the projects list.",
  },
  {
    id: "invite",
    kind: "blue",
    label: "Invite",
    detail: "Slightly darker blue, round ends. The main action on Team.",
  },
  {
    id: "save",
    kind: "blue",
    label: "Save changes",
    detail: "Bright blue, square corners. The main action in Settings.",
  },
  {
    id: "send",
    kind: "blue",
    label: "Send",
    detail: "Blue with a shadow. The main action under a comment.",
  },
  {
    id: "upgrade",
    kind: "blue",
    label: "Upgrade",
    detail: "Blue with capital letters. The main action on Plans.",
  },
  {
    id: "cancel",
    kind: "grey",
    label: "Cancel",
    detail: "Grey. The second action in the create form.",
  },
  {
    id: "back",
    kind: "grey",
    label: "Back",
    detail: "Thin grey outline. The second action in Checkout.",
  },
  {
    id: "export",
    kind: "grey",
    label: "Export",
    detail: "Thick dark outline. The second action on a project page.",
  },
  {
    id: "delete",
    kind: "red",
    label: "Delete",
    detail: "Red. Deletes a project and everything in it, for good.",
  },
  {
    id: "open",
    kind: "small",
    label: "Open",
    detail: "Half the height. In every row of the projects table.",
  },
  {
    id: "pay",
    kind: "green",
    label: "Pay",
    detail:
      'Green, only in Checkout. The code says "test-b". Nobody here knows who runs test-b, or if it is still running.',
  },
];

export const groups: (Choice & { value: GroupId })[] = [
  { value: "primary", label: "Merge into primary" },
  { value: "secondary", label: "Merge into secondary" },
  { value: "danger", label: "Keep as danger" },
  { value: "small", label: "Keep as a small size" },
  { value: "ask", label: "Ask first" },
];

export const answers: Record<ButtonKind, GroupId> = {
  blue: "primary",
  grey: "secondary",
  red: "danger",
  small: "small",
  green: "ask",
};

/** What each decision does to Plank, and why. */
export const sortFeedback: Record<ButtonKind, Record<GroupId, string>> = {
  blue: {
    primary:
      "It does the same job as the other blue buttons. The small differences were accidents, so one primary button replaces them.",
    secondary:
      "The main action on its screen turned grey, and people can't find it. Inspect says it is a main action.",
    danger:
      "It turned red, and people were afraid to press it. Nothing is deleted here.",
    small:
      "The main action on its screen shrank and got lost. It isn't in a crowded table row.",
    ask: "Inspect already answers this one: it is a main action, like the other blue buttons. Asking would only cost time.",
  },
  grey: {
    primary:
      "Now two loud buttons sit side by side, and people press the wrong one. Inspect says it is a second action.",
    secondary:
      "Grey, thin outline or thick outline: they all mean the second action. One secondary button can do that.",
    danger:
      "It turned red, and people think that they will lose something. It is a harmless second action.",
    small:
      "It is now smaller than the button next to it, for no reason. Its place has plenty of room.",
    ask: "Inspect already answers this one: it is a second action, like the other quiet buttons. Asking would only cost time.",
  },
  red: {
    primary:
      "Delete is blue now, just like Save. Someone deleted a whole project by accident.",
    secondary:
      "Delete looks as harmless as Cancel. Someone deleted a whole project by accident.",
    danger:
      "Red warns people before they lose something. That difference is deliberate, so it stays as the danger variant.",
    small:
      "A smaller Delete is harder to press, and the warning is gone. Color is the difference that matters here.",
    ask: "Inspect already gives the reason: it deletes a project for good. The red is a warning.",
  },
  small: {
    primary:
      "Every table row has a big blue button now. The names don't fit, and 40 buttons shout at the same time.",
    secondary:
      "Every table row is twice as high now, and half of the projects are off the screen. The small size was deliberate.",
    danger:
      "Every row has a red button now, and opening a project looks dangerous.",
    small:
      "Rows are crowded, so a smaller button is right there. It stays as an extra size, not as a new variant.",
    ask: "Inspect already gives the reason: it repeats in every table row, where space is short.",
  },
  green: {
    primary:
      'Pay is blue now. If "test-b" is still running, its results are ruined. Find out who runs it first.',
    secondary:
      'Pay is grey now. Fewer people find it, and if "test-b" is still running, its results are ruined.',
    danger:
      "Pay is red now, and people stop before they pay. And nobody knows yet if test-b is still running.",
    small:
      "Pay is tiny now, on the screen where people need it most. And nobody knows yet if test-b is still running.",
    ask: '"test-b" is an experiment, and it may still be running. Find out who runs it before you change the button.',
  },
};

export const buttonsText = {
  title: "Sort the 11 buttons",
  instructions:
    "Inspect a button to see where it is used. Then decide: is its difference deliberate or accidental?",
  legend: "What happens to each button?",
  scene: "Simulation: the 11 button styles in Plank",
  inspect: "Inspect",
  pick: "Select a button to inspect it.",
  trying: "Your last try",
  outcome: "Simulation: the button system after the audit",
  outcomeTitle: "11 styles became 3 variants and 1 extra size",
  outcomeNote:
    "The green button stays until you know if test-b is still running.",
};

export const outcome: { group: GroupId; name: string; sample: string }[] = [
  { group: "primary", name: "Primary variant", sample: "Save changes" },
  { group: "secondary", name: "Secondary variant", sample: "Cancel" },
  { group: "danger", name: "Danger variant", sample: "Delete" },
  { group: "small", name: "Small size", sample: "Open" },
  { group: "ask", name: "Waiting for an answer", sample: "Pay" },
];

export const madeFrom = (count: number) =>
  count === 1 ? "From 1 style" : `From ${count} styles`;

/* Struggle */
export const struggleText = {
  instructions:
    "Here are all 11 button styles. One button for everything sounds tidy. Merge them and see.",
  merge: "Merge all",
  done: "Put them back",
  scene: "Simulation: all button styles in Plank",
  before:
    "Four parts of Plank. Eleven buttons in different blues, greys, outlines and sizes, a red Delete and a green Pay.",
  after:
    "All buttons are now the same large blue button. In the table they push the project names away, and Delete and Pay look like every other button.",
  consequencesTitle: "Everything matches. But look closer:",
  consequences: [
    "The table button is too big now, so the project names don't fit.",
    "Delete no longer looks dangerous. It looks just like Save.",
    'Pay was green for an experiment called "test-b". Its results are ruined.',
  ],
};

export const parts = {
  projects: "Projects",
  rows: ["Website refresh", "Office move"],
  project: "Project",
  settings: "Settings and team",
  checkout: "Checkout",
};

/* Dates */
export type DateChoice = "ask" | "one" | "leave";

export const dateText = {
  title: "Two date formats",
  instructions: "The audit also found two ways to write the same date.",
  legend: "What do you do about the dates?",
  scene: "Simulation: dates in Plank",
};

export const dateOptions: (Choice & { value: DateChoice })[] = [
  {
    value: "ask",
    label: "Check whether users are in different regions.",
  },
  { value: "one", label: "Use 28/12/2026 everywhere." },
  { value: "leave", label: "Let each screen keep its own format." },
];

export const dateFeedback: Record<DateChoice, string> = {
  ask: "They are. Some users write the day first, others the month. So the difference has a reason, but it should follow the user, not the screen.",
  one: "A user in the United States read 05/12/2026 as May 12. The deadline was 5 December. One format can't be right for everyone.",
  leave:
    "The same person sees 28/12 on one screen and 12/28 on the next, and has to guess which number is the month.",
};

interface DateRow {
  who: string;
  date: string;
  note: string;
}

export const dateScenes: Record<
  DateChoice | "start",
  { title: string; rows: DateRow[] }
> = {
  start: {
    title: "The same deadline on two screens",
    rows: [
      { who: "Projects list", date: "28/12/2026", note: "Day first" },
      { who: "Project detail", date: "12/28/2026", note: "Month first" },
    ],
  },
  ask: {
    title: "Plank's users",
    rows: [
      { who: "Leo, United Kingdom", date: "28/12/2026", note: "Day first" },
      { who: "Yuki, United States", date: "12/28/2026", note: "Month first" },
    ],
  },
  one: {
    title: "Another deadline, one format for all",
    rows: [
      {
        who: "Leo, United Kingdom",
        date: "05/12/2026",
        note: "Reads 5 December",
      },
      { who: "Yuki, United States", date: "05/12/2026", note: "Reads May 12" },
    ],
  },
  leave: {
    title: "Yuki opens the next deadline on two screens",
    rows: [
      { who: "Projects list", date: "05/12/2026", note: "May or December?" },
      { who: "Project detail", date: "12/05/2026", note: "May or December?" },
    ],
  },
};

export const regionText = {
  title: "One date function",
  instructions:
    "This is the solution: one shared function writes every date in Plank, in the format of the user's region. Try a few regions.",
  legend: "The user's region",
  scene: "Simulation: projects list with dates for one region",
  heading: "Projects",
  due: "Due",
  call: (region: string) => `formatDate(due, "${region}")`,
  next: "Continue",
};

export const regions: Choice[] = [
  { value: "en-GB", label: "United Kingdom" },
  { value: "en-US", label: "United States" },
  { value: "de-DE", label: "Germany" },
  { value: "ja-JP", label: "Japan" },
];

/** Months count from 1 here. */
export const deadlines = [
  { name: "Website refresh", year: 2026, month: 12, day: 28 },
  { name: "Mobile app", year: 2026, month: 12, day: 5 },
  { name: "Hiring plan", year: 2027, month: 1, day: 15 },
];

/* German label */
export type LabelChoice = "grow" | "shrink" | "cut";

export const labelText = {
  title: "The long German label",
  instructions:
    "Every button has the same fixed width. The English label fits, but the German one doesn't.",
  legend: "What do you change?",
  scene: "Simulation: a save button in two languages",
  english: { language: "English", lang: "en", label: "Save changes" },
  german: { language: "German", lang: "de", label: "Änderungen speichern" },
  descriptions: {
    start: "The German label runs out of the button on both sides.",
    grow: "Both buttons are as wide as their text.",
    shrink: "The German label fits, but its text is tiny.",
    cut: "The German label is cut off after a few letters.",
  },
};

export const labelOptions: (Choice & { value: LabelChoice })[] = [
  { value: "grow", label: "Let the button grow with its text." },
  { value: "shrink", label: "Make the text smaller until it fits." },
  { value: "cut", label: "Cut the label off with three dots." },
];

export const labelFeedback: Record<LabelChoice, string> = {
  grow: "Padding sets the space around the text, and the text sets the width. It works for every language, and for people who use larger text.",
  shrink:
    "It fits, but hardly anyone can read it. The next language may need even more room.",
  cut: 'German users see "Änderunge..." and have to guess what the button does.',
};

/* Checklist */
export const checklistText = {
  title: "Your audit checklist",
  instructions:
    "You looked at buttons, dates and labels. A full audit covers these ten topics. Buttons were only the start.",
  list: "Audit checklist",
  done: "Finish the audit",
};

export const checklist: { topic: string; ask: string }[] = [
  { topic: "Design process", ask: "Who decides, and how?" },
  { topic: "Colors", ask: "How many blues are there?" },
  { topic: "Type", ask: "Which fonts and text sizes?" },
  { topic: "Spacing", ask: "Which gaps repeat?" },
  { topic: "Sizing", ask: "Which heights and widths?" },
  { topic: "Icons", ask: "One style, or several?" },
  { topic: "Components", ask: "What was built twice?" },
  { topic: "Experiments", ask: "What is being tested now?" },
  { topic: "Regional needs", ask: "Which languages and formats?" },
  { topic: "Documentation", ask: "What is written down?" },
];

export const visual = {
  label: "One question for every difference",
  question: "Why is it different?",
  answers: [
    { id: "keep", when: "Deliberate", then: "Keep it" },
    { id: "merge", when: "Accidental", then: "Merge it" },
    { id: "ask", when: "You don't know", then: "Ask first" },
  ],
} as const;
