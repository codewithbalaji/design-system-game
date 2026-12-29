import type { Choice, Item } from "@/game/interactions";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 9,
  slug: "design-language",
  chapter: 3,
  title: "Design language",
  minutes: 4,
  brief: {
    from: "sam",
    text: 'It said "Error 5021". Did I pay or not?',
  },
  struggleOutro:
    "You had to guess, and so does everyone who uses Plank. The words were the problem, not you.",
  concept: {
    name: "Design language",
    text: "A design language is how a product looks, sounds and behaves. A good error says what happened, what it means for me, and what to do next.",
  },
  withoutThis: "Users don't know what happened or whom to trust.",
  takeaway: "Say what happened, what it means, and what to do next.",
  hints: [
    "What is Sam most worried about?",
    "Look for the option with a clear next step.",
  ],
  recall: {
    question: "Which principle helps a team decide?",
    correct: "Clarity over decoration",
    wrong: ["Make it nice", "Be modern"],
    why: "It says what wins when two good things compete. Nobody argues for ugly or old, so the others settle nothing.",
  },
  code: [
    {
      label: "Messages live in one file",
      language: "tsx",
      source: `export const messages = {
  paymentFailed:
    "Payment failed. You haven't been charged. " +
    "Try again or use another card.",
  paymentUnknown:
    "We couldn't confirm your payment. " +
    "Check your bank before trying again.",
};`,
    },
    {
      label: "One word for one action",
      language: "tsx",
      source: `export const words = { delete: "Delete" };

<Button variant="danger">{words.delete}</Button>`,
    },
  ],
  meters: { consistency: 5, accessibility: 6, speed: 2 },
  handbook: [
    "design-language",
    "vision",
    "design-principles",
    "tone-of-voice",
    "terminology",
    "writing-guidelines",
    "microcopy",
    "logo",
  ],
};

/* Sam */
export type Mood = "reading" | "confused" | "worried" | "annoyed" | "relieved";

export const moodText: Record<Mood, string> = {
  reading: "Reading",
  confused: "Confused",
  worried: "Worried",
  annoyed: "Annoyed",
  relieved: "Relieved",
};

export const samText = { name: "Sam", mood: "Sam's mood" };

export interface Reaction {
  mood: Mood;
  /** What Sam thinks after reading the message. */
  thought: string;
}

/* Plank screens with a message */
export type MessageKind = "payment" | "email" | "empty";

export const screenText = {
  label: "Simulation: a message in Plank",
  payment: {
    title: "Upgrade your plan",
    field: "Card number",
    value: "0000 0000 0000 0000",
    action: "Pay 9 credits",
  },
  email: {
    title: "Invite someone",
    field: "Email",
    value: "sam@example",
    action: "Send invite",
  },
  empty: { title: "Projects", action: "New project" },
};

/* Struggle */
export const struggleText = {
  instructions:
    "You are Sam. Read what Plank says and choose what you think it means.",
  progress: (current: number, total: number) =>
    `Message ${current} of ${total}`,
  legend: "What does it mean?",
  guess: "That's my guess",
  next: "Next message",
  done: "Continue",
  truthTitle: "The message doesn't say",
};

export const badMessages: {
  kind: MessageKind;
  text: string;
  options: Choice[];
  truth: string;
}[] = [
  {
    kind: "payment",
    text: "Transaction failed. Error code 5021.",
    options: [
      { value: "a", label: "I didn't pay. I should try again." },
      { value: "b", label: "I paid, but something else broke." },
      { value: "c", label: "My card is blocked." },
    ],
    truth:
      "All three fit. The truth: there was no charge. Plank knew that and didn't tell you.",
  },
  {
    kind: "email",
    text: "Invalid input",
    options: [
      { value: "a", label: "This person can't be invited." },
      { value: "b", label: "There is a typing mistake somewhere." },
      { value: "c", label: "My invites are used up." },
    ],
    truth:
      "All three fit. The truth: the email address had no ending, like .com.",
  },
  {
    kind: "empty",
    text: "No data",
    options: [
      { value: "a", label: "My projects are gone." },
      { value: "b", label: "It is still loading." },
      { value: "c", label: "I haven't made a project yet." },
    ],
    truth: "All three fit. The truth: this is a new account without projects.",
  },
];

/* Rewrites */
export interface Rewrite {
  id: string;
  kind: MessageKind;
  title: string;
  /** What the system knows. The new message may not say more than this. */
  fact: string;
  bad: string;
  start: Reaction;
  correct: string;
  options: Record<string, { text: string; why: string; sam: Reaction }>;
}

export const rewriteText = {
  legend: "Which message is best?",
  factFrom: "Dev says:",
  reading: "Let me see...",
};

export const rewrites: Rewrite[] = [
  {
    id: "payment",
    kind: "payment",
    title: "The failed payment",
    fact: "The payment system confirms that Sam was not charged.",
    bad: "Transaction failed. Error code 5021.",
    start: { mood: "worried", thought: "Did I pay or not?" },
    correct: "clear",
    options: {
      clear: {
        text: "Payment failed. You haven't been charged. Try again or use another card.",
        why: "It says what happened, what it means for Sam's money, and what to do next.",
        sam: { mood: "relieved", thought: "Good, no charge. I'll try again." },
      },
      vague: {
        text: "Something went wrong. Please try again later.",
        why: "Sam still doesn't know about the money. Something went wrong, but what, and how much later?",
        sam: { mood: "worried", thought: "So did I pay? When is later?" },
      },
      technical: {
        text: "Payment failed. Quote error code 5021 when you contact your bank.",
        why: "Sam called the bank about a charge that never happened. The message has to say that there was none.",
        sam: { mood: "annoyed", thought: "The bank can't find any problem." },
      },
    },
  },
  {
    id: "email",
    kind: "email",
    title: "The email field",
    fact: "The address has no ending, like .com.",
    bad: "Invalid input",
    start: { mood: "confused", thought: "What is wrong with it?" },
    correct: "example",
    options: {
      example: {
        text: "Enter a valid email, like name@example.com",
        why: "It names the field and shows an example, so Sam can compare and fix it.",
        sam: { mood: "relieved", thought: "Oh, I forgot the .com." },
      },
      blame: {
        text: "You typed the email wrong!",
        why: "It blames Sam and doesn't show how to fix it.",
        sam: { mood: "annoyed", thought: "Fine. But what is wrong with it?" },
      },
      polite: {
        text: "Oops! Please check this field and try again.",
        why: "It sounds friendly, but Sam already checked and sees no mistake. An example would show it.",
        sam: { mood: "confused", thought: "I checked. It looks right to me." },
      },
    },
  },
  {
    id: "empty",
    kind: "empty",
    title: "The empty list",
    fact: "Sam's account is new and has no projects.",
    bad: "No data",
    start: { mood: "worried", thought: "Did I lose something?" },
    correct: "next",
    options: {
      next: {
        text: "No projects yet. Create your first one.",
        why: '"Yet" says that nothing is lost, and the second sentence says what to do.',
        sam: { mood: "relieved", thought: "Right, I'm new here. Let's start." },
      },
      nothing: {
        text: "Nothing to see here.",
        why: "It doesn't say what is missing or what to do. Sam closed the page.",
        sam: { mood: "confused", thought: "Am I on the wrong page?" },
      },
      zero: {
        text: "0 results found.",
        why: "It sounds like a search that failed. Sam looked for a filter to turn off, and there is none.",
        sam: { mood: "confused", thought: "I didn't search for anything." },
      },
    },
  },
  {
    id: "unknown",
    kind: "payment",
    title: "The unknown payment",
    fact: "This time the payment system didn't answer. We can't tell if Sam was charged.",
    bad: "Transaction failed. Error code 5022.",
    start: { mood: "worried", thought: "Did I pay this time?" },
    correct: "honest",
    options: {
      honest: {
        text: "We couldn't confirm your payment. Check your bank before trying again.",
        why: "It is honest about what Plank doesn't know, and the next step protects Sam from paying twice.",
        sam: { mood: "relieved", thought: "Good to know. I'll check first." },
      },
      promise: {
        text: "Payment failed. You haven't been charged. Try again or use another card.",
        why: "Sam tried again and paid twice. Never promise something the system doesn't know.",
        sam: { mood: "annoyed", thought: "It said no charge. I paid twice!" },
      },
      hopeful: {
        text: "Your payment is probably fine. No need to do anything.",
        why: "It wasn't fine, and Sam's plan ran out. Never promise something the system doesn't know.",
        sam: { mood: "annoyed", thought: "Probably? My plan just ended." },
      },
    },
  },
];

/* One word */
export const wordText = {
  title: "One word for one action",
  instructions:
    "Remove, Delete and Trash all do the same thing in Plank. Pick one word and use it everywhere. Any of the three is fine.",
  legend: "Which word goes on this button?",
  scene: "Simulation: the same action on three screens",
  first: (word: string) =>
    `"${word}" is now the word for this action. Use it on the other screens too.`,
  same: (word: string) =>
    `"${word}" again. People learn it once and know it everywhere.`,
  different: (word: string, chosen: string) =>
    `One screen says "${chosen}" and this one says "${word}". Sam asks if "${word}" can be undone. Two words look like two actions.`,
};

export const words: Choice[] = [
  { value: "Remove", label: "Remove" },
  { value: "Delete", label: "Delete" },
  { value: "Trash", label: "Trash" },
];

export const wordPlaces: (Item & { old: string; thing: string })[] = [
  {
    id: "list",
    label: "Projects list",
    old: "Remove",
    thing: "Website refresh",
  },
  { id: "detail", label: "Project detail", old: "Trash", thing: "Mobile app" },
  { id: "tasks", label: "Task list", old: "Delete", thing: "Book the movers" },
];

/* The principle */
export type PrincipleId = "clarity" | "beautiful" | "best";

export const principleText = {
  title: "Settle the argument",
  instructions:
    "Isha and Dev have argued about this button for an hour. A design principle should settle it.",
  legend: "Which principle can settle an argument?",
  scene: "Simulation: two versions of a button",
  chosen: "Chosen",
};

export const versions: {
  id: "decorated" | "clear";
  fan: string;
  argument: string;
  label: string;
}[] = [
  {
    id: "decorated",
    fan: "Isha",
    argument: "This one looks special.",
    label: "New project",
  },
  {
    id: "clear",
    fan: "Dev",
    argument: "This one is easier to read.",
    label: "New project",
  },
];

export const principles: (Choice & { value: PrincipleId })[] = [
  { value: "clarity", label: "Clarity over decoration." },
  { value: "beautiful", label: "Make it beautiful." },
  { value: "best", label: "Be the best." },
];

export const principleResults: Record<
  PrincipleId | "start",
  { why: string; verdict: string; settled: boolean }
> = {
  start: {
    why: "",
    verdict: "No decision yet.",
    settled: false,
  },
  clarity: {
    why: "It says which side wins when two good things compete. The argument was over in a minute.",
    verdict: "Decided: the clear button. Isha agrees too.",
    settled: true,
  },
  beautiful: {
    why: "Both of them say that their button is the beautiful one. The principle doesn't choose.",
    verdict: "Still arguing: what is beautiful?",
    settled: false,
  },
  best: {
    why: "Nobody wants to be second best, so everyone agrees with it and nothing is decided.",
    verdict: "Still arguing: which one is best?",
    settled: false,
  },
};

/* The logo */
export type LogoId = "small" | "mono" | "full";
export type LogoPlace = "tab" | "print" | "header";

export const logoText = {
  title: "The right logo version",
  instructions:
    "Plank's logo comes in three versions. Each one is made for a different place.",
  legend: "Which version fits here?",
  scene: "Simulation: the Plank logo in three places",
  alt: "Plank logo",
  empty: "No logo yet",
  tabTitle: "Projects",
  receipt: "Receipt: 9 credits",
  nav: "Projects",
  versions: "The three versions",
};

export const logos: (Choice & { value: LogoId })[] = [
  { value: "small", label: "Simplified small version" },
  { value: "mono", label: "Monochrome version" },
  { value: "full", label: "SVG full logo with clear space" },
];

export const logoPlaces: (Item & { id: LogoPlace })[] = [
  {
    id: "tab",
    label: "Tiny browser tab",
    detail: "A square of 16 by 16 pixels.",
  },
  {
    id: "print",
    label: "One-color print",
    detail: "Receipts are printed with black ink only.",
  },
  {
    id: "header",
    label: "Website header",
    detail: "Wide, in color, and sharp on every screen.",
  },
];

export const logoAnswers: Record<LogoPlace, LogoId> = {
  tab: "small",
  print: "mono",
  header: "full",
};

export const logoFeedback: Record<LogoPlace, Record<LogoId, string>> = {
  tab: {
    small:
      "Two thick planks and no name stay sharp in 16 pixels. Fine details would disappear.",
    mono: "The name shrinks to a grey smudge. One color doesn't help when there is no room.",
    full: "The whole logo in 16 pixels is an unreadable smudge. The tab needs fewer details.",
  },
  print: {
    small:
      "It prints as a pale shape without a name, and nobody knows whose receipt it is.",
    mono: "One solid color prints cleanly, and the name is still there.",
    full: "Without colored ink, the blues come out as pale greys, and part of the logo fades away.",
  },
  header: {
    small:
      "New visitors see two bars and no name. There is plenty of room for the whole logo here.",
    mono: "It works, but the brand color is missing in the place where people meet Plank first.",
    full: "There is room for the name and the colors. SVG stays sharp at any size, and clear space keeps other things away.",
  },
};

export const visual = {
  label: "The three parts of a good error message",
  parts: [
    { question: "What happened?", answer: "Payment failed." },
    {
      question: "What does it mean for me?",
      answer: "You haven't been charged.",
    },
    {
      question: "What do I do next?",
      answer: "Try again or use another card.",
    },
  ],
};
