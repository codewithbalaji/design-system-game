import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 15,
  slug: "running-the-system",
  chapter: 5,
  title: "Running the system",
  minutes: 4,
  brief: {
    from: "mira",
    text: "The system is ready. Now get people to use it. You have six months.",
  },
  struggleOutro:
    "Announcing it was the easy part. People use a system when it helps them and someone listens. That is the part you were missing.",
  concept: {
    name: "A design system is a product",
    text: "Measure what's used, ask why, and make it easy to get help. Plan openly, answer quickly and fix what blocks people.",
  },
  withoutThis: "A good system that nobody uses.",
  takeaway: "Success is adoption, not the number of components.",
  hints: [
    "Trust grows when you listen and respond quickly.",
    "Look for options that help teams instead of forcing them.",
  ],
  recall: {
    question: "Teams still build their own buttons. What first?",
    correct: "Ask them why",
    wrong: ["Force them to switch", "Build more components"],
    why: "The reason tells you what to fix. Maybe a size is missing, or they never found the button.",
  },
  code: [
    {
      label: "Count how often each component is used",
      language: "tsx",
      source: `const shared = /import \\{([^}]+)\\} from "@plank\\/ui"/g;

function countUsage(files: string[]) {
  const usage = new Map<string, number>();
  for (const file of files)
    for (const [, names = ""] of file.matchAll(shared))
      for (const name of names.split(",").map((n) => n.trim()))
        usage.set(name, (usage.get(name) ?? 0) + 1);
  return usage; // Button: 48, DatePicker: 1
}`,
    },
  ],
  starRules:
    "2 stars: Adoption 45 and Trust 60 or more. 3 stars: Adoption 55 and Trust 80 or more, with no hint.",
  meters: { consistency: 10, accessibility: 4, speed: 10 },
  handbook: [
    "roadmap",
    "milestones",
    "ticketing",
    "task-management",
    "component-analytics",
    "tooling-analytics",
    "service-metrics",
    "logging",
    "community-meetings",
    "communication-channel",
    "open-hours",
    "faqs",
  ],
};

export const METERS = { adoption: "Adoption", trust: "Trust" } as const;

/** Fictional teams. Each stands for a tenth of the company. */
export const TEAM_NAMES = [
  "Billing",
  "Mobile",
  "Website",
  "Support",
  "Search",
  "Sign-up",
  "Reports",
  "Calendar",
  "Sharing",
  "Admin",
];

export const boardText = {
  label: "Simulation: which Plank teams use the design system",
  shared: "Shared",
  own: "Own",
  caption: (count: number) =>
    count === 1
      ? "1 of 10 teams uses the shared button."
      : `${count} of 10 teams use the shared button.`,
};

export const struggleText = {
  instructions: "The design system is finished. Tell everyone at Plank.",
  mail: "To: everyone. The Plank design system is here! Please use it.",
  announce: "Announce it",
  later: "One month later",
  result: "Adoption is 12%.",
  quote: "Dev: “Nice, but it doesn't have what I need.”",
  continue: "Continue",
};

export const visualText = {
  label: "How a system keeps improving",
  steps: [
    { title: "Measure", text: "What is used, and what isn't?" },
    { title: "Ask why", text: "What do people need?" },
    { title: "Fix and tell", text: "Remove what blocks them, then say so." },
  ],
  again: "Then start again",
};

export type OptionId = string;
export interface MonthOption {
  id: OptionId;
  label: string;
  adoption: number;
  trust: number;
  reason: string;
}
export interface Month {
  situation: string;
  options: [MonthOption, MonthOption, MonthOption];
}

export const START = { adoption: 10, trust: 40 };

export const MONTHS: Month[] = [
  {
    situation: "How do you launch?",
    options: [
      {
        id: "email",
        label: "Send one announcement email",
        adoption: 5,
        trust: 0,
        reason:
          "A few people try it. Most read the email, nod and carry on as before.",
      },
      {
        id: "pilot",
        label: "Pilot with one real team first",
        adoption: 10,
        trust: 10,
        reason:
          "Billing builds a real screen with it, finds the gaps early and tells other teams it works.",
      },
      {
        id: "force",
        label: "Force every team to switch now",
        adoption: 5,
        trust: -20,
        reason:
          "Teams switch what they must and miss their own deadlines. They remember who caused it.",
      },
    ],
  },
  {
    situation: "A team needs a small button",
    options: [
      {
        id: "refuse",
        label: "Refuse, it isn't in the plan",
        adoption: 0,
        trust: -10,
        reason:
          "The team still needs the button. Now it also knows that asking doesn't help.",
      },
      {
        id: "review",
        label: "Review the need and add a small size",
        adoption: 10,
        trust: 10,
        reason:
          "It turns out three teams need it for lists. All three use the new size.",
      },
      {
        id: "own",
        label: "Tell them to build their own",
        adoption: -5,
        trust: -5,
        reason:
          "They do. Other teams copy theirs, and Plank has two buttons again.",
      },
    ],
  },
  {
    situation: "The same question arrives five times",
    options: [
      {
        id: "private",
        label: "Answer each person privately",
        adoption: 0,
        trust: 0,
        reason:
          "Five people are helped. The sixth has the same question, and so do you, next week.",
      },
      {
        id: "docs",
        label: "Add it to the docs and hold open hours",
        adoption: 10,
        trust: 10,
        reason:
          "People find the answer by themselves, and there is a set time to ask the harder things.",
      },
      {
        id: "ignore",
        label: "Ignore it",
        adoption: -5,
        trust: -15,
        reason:
          "Five people waited for nothing. They stop asking, and some stop using the system.",
      },
    ],
  },
  {
    situation: "The modal has a focus bug",
    options: [
      {
        id: "quarterly",
        label: "Fix it in the next quarterly release",
        adoption: 0,
        trust: -10,
        reason:
          "Keyboard users stay stuck for weeks, and every team gets the complaints.",
      },
      {
        id: "patch",
        label: "Release a patch now and tell people",
        adoption: 5,
        trust: 15,
        reason:
          "Every modal is fixed in a day. Teams see that using the system saves them work.",
      },
      {
        id: "workaround",
        label: "Ask teams to work around it",
        adoption: -5,
        trust: -10,
        reason:
          "Every team repairs the same bug in its own way. Some build their own modal instead.",
      },
    ],
  },
  {
    situation: "A default needs to change",
    options: [
      {
        id: "quiet",
        label: "Ship it quietly as a minor release",
        adoption: -10,
        trust: -20,
        reason:
          "Screens change overnight with no warning. Teams go back to the old version and stay there.",
      },
      {
        id: "major",
        label: "Major release with a migration guide",
        adoption: 10,
        trust: 10,
        reason:
          "Teams know what changes, when, and how to prepare. Updating feels safe.",
      },
      {
        id: "never",
        label: "Never change it",
        adoption: 0,
        trust: -5,
        reason:
          "Nothing breaks, but everyone keeps working around a default that doesn't fit.",
      },
    ],
  },
  {
    situation: "Only one team uses the date picker",
    options: [
      {
        id: "delete",
        label: "Delete it",
        adoption: -5,
        trust: -10,
        reason:
          "The one team that relied on it is stuck. Others wonder what goes next.",
      },
      {
        id: "ask",
        label: "Ask why before deciding",
        adoption: 5,
        trust: 5,
        reason:
          "Other teams needed it but couldn't find it in the docs. A better name fixes that.",
      },
      {
        id: "more",
        label: "Ignore it and build ten more components",
        adoption: 0,
        trust: -5,
        reason:
          "Ten more parts to maintain, and you still don't know why people skip this one.",
      },
    ],
  },
];

const signed = (value: number) =>
  value === 0 ? "no change" : value > 0 ? `+${value}` : `−${Math.abs(value)}`;

export const fixText = {
  instructions:
    "Make one decision a month. Any choice is allowed. See what it does to adoption (how many teams use the system) and trust (how much they rely on you).",
  goal: "2 stars: Adoption 45 and Trust 60. 3 stars: Adoption 55, Trust 80 and no hint.",
  month: (number: number) => `Month ${number} of 6`,
  decide: "Decide",
  happened: (number: number) => `What happened in month ${number}`,
  changes: (adoption: number, trust: number) =>
    `Adoption: ${signed(adoption)}. Trust: ${signed(trust)}.`,
  totals: (adoption: number, trust: number) =>
    `Adoption is now ${adoption}, Trust ${trust}.`,
  next: "Next month",
  toReview: "See the six months",
  simulated: "Simulated numbers, not real measurements.",
};

export const reviewText = {
  heading: "Your six months",
  result: (adoption: number, trust: number) =>
    `You end with Adoption ${adoption} and Trust ${trust}.`,
  stars: {
    1: "That is worth 1 star.",
    2: "That is worth 2 stars.",
    3: "That is worth 3 stars, or 2 if you used a hint.",
  },
  suggestTitle: "One decision to change",
  suggest: (month: number, chosen: string, better: string) =>
    `Month ${month} cost you the most: “${chosen}”. Try “${better}” instead.`,
  again: "Play the six months again",
  below:
    "Below, look back at each decision and see how teams keep a system running.",
  finish: "Finish",
  chart: {
    title: "Adoption and trust by month (simulated)",
    summary: (adoption: string, trust: string) =>
      `Line chart. Adoption goes from ${adoption}. Trust goes from ${trust}. The table below has every value.`,
    range: (from: number, to: number) => `${from} to ${to}`,
    start: "Start",
    month: "Month",
    readout: (label: string, adoption: number, trust: number) =>
      `${label}: Adoption ${adoption}, Trust ${trust}`,
    monthLabel: (number: number) => `Month ${number}`,
  },
  decisions: "Your decisions",
  best: "The strongest choice this month",
  better: (label: string) => `Stronger choice: ${label}`,
  cardsHeading: "How teams keep a system running",
  cards: [
    {
      title: "Plan openly",
      text: "A roadmap shows what comes next, milestones split it into steps, and tickets collect requests. A good request describes the problem, not just the solution.",
      example:
        "“Add a small button” is a solution. “The Edit button doesn't fit in our list” is a problem.",
    },
    {
      title: "Measure what matters",
      text: "Component analytics count which parts are used. Tooling analytics show how people use the catalog and design files. Service and health metrics show how fast you answer and how many bugs are open.",
      example: "One team uses the date picker. The number says what, not why.",
    },
    {
      title: "Stay close to people",
      text: "Hold community meetings to share plans, keep one communication channel for questions, and offer open hours for harder ones. Answer repeated questions in the FAQs.",
      example: "Asked five times? It belongs in the FAQs.",
    },
  ],
};
