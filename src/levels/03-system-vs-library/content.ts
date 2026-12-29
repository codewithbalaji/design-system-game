import type { Choice } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 3,
  slug: "system-vs-library",
  chapter: 1,
  title: "Design system vs component library",
  minutes: 4,
  brief: {
    from: "dev",
    text: "I installed a component library. We have toasts, banners and modals now. So we're done, right?",
  },
  struggleOutro:
    "Every choice worked, but not for Sam. The library gave you the parts and nothing said when to use each one. Here is the tool you were missing.",
  concept: {
    name: "A library plus rules",
    text: "A component library answers “what can I use?” A design system also answers “what should I use, when and why?”",
  },
  withoutThis: "Right parts, wrong use.",
  takeaway: "You can install a library. You have to adopt a system.",
  hints: [
    "Does the user need to decide something?",
    "Decide now: modal. Keep visible: banner. Just confirming: toast.",
  ],
  recall: {
    question: "What does a design system add to a component library?",
    correct: "Rules for what to use, when and why",
    wrong: ["More colors", "Faster code"],
    why: "The library has the parts. The system helps everyone pick the right one.",
  },
  code: [
    {
      label: "The library lets you do both",
      language: "tsx",
      source: `showToast("Link copied");

showModal("Link copied"); // works, but annoys people`,
    },
    {
      label: "The system adds the rule",
      language: "tsx",
      source: `/**
 * When to use: a brief confirmation, like "Link copied".
 * To keep a message visible, use Banner.
 * If the user must decide first, use Modal.
 */
export function Toast({ children }) { /* ... */ }`,
    },
  ],
  meters: { consistency: 6, accessibility: 4, speed: 4 },
  handbook: [
    "component-library",
    "design-system-vs-component-library",
    "toast",
    "banner",
    "modal",
  ],
};

export type MessagePart = "toast" | "banner" | "modal";

export const messageParts: (Choice & { value: MessagePart })[] = [
  {
    value: "toast",
    label: "Toast",
    description: "A small note that goes away by itself",
  },
  {
    value: "banner",
    label: "Banner",
    description: "A strip that stays on the page",
  },
  {
    value: "modal",
    label: "Modal",
    description: "A window that blocks the page until you answer",
  },
];

/** What the user needs from the message. It decides the right part. */
export type Need = "confirm" | "keep" | "decide";

export interface Situation {
  id: string;
  message: string;
  /** The Plank page behind the message. */
  page: string;
  need: Need;
  /** Buttons in the banner or modal. A toast has none. */
  actions: string[];
  /** The last action destroys something, so it looks dangerous. */
  destructive?: boolean;
  /** What Sam says for each part. */
  reactions: Record<MessagePart, string>;
}

export const situations: Situation[] = [
  {
    id: "copied",
    message: "Link copied",
    page: "Website refresh",
    need: "confirm",
    actions: ["OK"],
    reactions: {
      toast: "Good, it copied. Back to work.",
      banner: "I copied that link an hour ago. Why is this still here?",
      modal: "Why do I have to close this every time?",
    },
  },
  {
    id: "trial",
    message: "Your trial ends in 3 days",
    page: "Projects",
    need: "keep",
    actions: ["Choose a plan"],
    reactions: {
      toast: "Something about my trial? It was gone before I could read it.",
      banner: "Three days left. I'll pick a plan after this task.",
      modal:
        "I was in the middle of something. I closed it, and now I forgot when it ends.",
    },
  },
  {
    id: "delete",
    message: "Delete this project? This can't be undone.",
    page: "Office move",
    need: "decide",
    actions: ["Keep project", "Delete project"],
    destructive: true,
    reactions: {
      toast: "Wait, delete what? It vanished before I could answer.",
      banner: "I never noticed that question. Is my project deleted or not?",
      modal: "Oh, wrong project! Good thing it asked me first.",
    },
  },
  {
    id: "profile",
    message: "Profile saved",
    page: "Settings",
    need: "confirm",
    actions: ["OK"],
    reactions: {
      toast: "Saved. Nice and quick.",
      banner: "It still says saved, but I've changed my name again since then.",
      modal: "Yes, I know. I pressed Save. Now I have to press OK too?",
    },
  },
  {
    id: "outage",
    message: "Payments are down. We're working on it.",
    page: "Checkout",
    need: "keep",
    actions: ["See updates"],
    reactions: {
      toast: "I looked away for a moment. Why does paying keep failing?",
      banner: "Okay, it's not my card. I'll try again later.",
      modal: "I can't fix your payments. Why must I close this to see my cart?",
    },
  },
  {
    id: "leave",
    message: "Leave this page? Your unsaved changes will be lost.",
    page: "Create project",
    need: "decide",
    actions: ["Stay on page", "Leave page"],
    destructive: true,
    reactions: {
      toast: "I saw a flash of text, and then my work was gone.",
      banner: "I didn't see the strip and kept clicking. My changes are lost.",
      modal: "Phew. I'll stay and save first.",
    },
  },
];

/** The struggle uses these, in this order. */
export const struggleSituations = situations.slice(0, 3);

/** Why each part does or doesn't fit what the user needs. */
export const reasons: Record<Need, Record<MessagePart, string>> = {
  confirm: {
    toast:
      "The user only needs to know it worked. A toast says so and gets out of the way.",
    banner:
      "The task is over, but a banner stays and takes up space. Old news hides new messages.",
    modal:
      "A modal interrupts the user and asks for a click, but there is nothing to decide.",
  },
  keep: {
    toast:
      "This matters for a while, but a toast disappears before it is read.",
    banner:
      "The message stays in view, and the user can keep working and act later.",
    modal:
      "A modal blocks work for something the user can't settle right now. Once closed, the message is gone.",
  },
  decide: {
    toast:
      "The user must answer, but a toast disappears before they can. It also has no buttons.",
    banner:
      "The user can ignore a banner and continue, so the question is never answered.",
    modal:
      "Work can be lost here, so it is right to stop and wait for an answer.",
  },
};

export const sceneText = {
  scene: (page: string) => `Simulation: ${page} in Plank`,
  empty: "No message on the page yet.",
  shown: (part: string, message: string) =>
    `The page shows “${message}” as a ${part}.`,
  gone: "Gone after 4 seconds",
  sam: "Sam",
  waiting: "Hasn't seen it yet",
  after: {
    toast: "4 seconds later",
    banner: "A while later",
    modal: "Right away",
  } satisfies Record<MessagePart, string>,
};

export const struggleText = {
  instructions:
    "Dev's library has three ways to show a message. Pick one for each message, then see how Sam reacts.",
  title: (page: string) => `A message on ${page}`,
  legend: (message: string) =>
    `How should Plank show this message? “${message}”`,
  show: "Show it to Sam",
  next: "Next message",
  finish: "Continue",
  announce: (reaction: string) => `Sam says: ${reaction}`,
};

export const fixText = {
  instructions:
    "Same library, but now you have rules. Pick the part that fits each message.",
  title: (page: string) => `A message on ${page}`,
  legend: (message: string) => `Which part fits this message? “${message}”`,
};

export const rules: { part: MessagePart; name: string; rule: string }[] = [
  { part: "toast", name: "Toast", rule: "Brief confirmation" },
  { part: "banner", name: "Banner", rule: "Stays visible" },
  { part: "modal", name: "Modal", rule: "Must decide first" },
];
