import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 5,
  slug: "stakeholders",
  chapter: 2,
  title: "Stakeholders",
  minutes: 4,
  brief: {
    from: "mira",
    text: "We need a delete confirmation. Who should be involved?",
  },
  struggleOutro:
    "Two roles could never catch everything, whichever two you picked. That was the point. Here is the tool you were missing.",
  concept: {
    name: "Every role's question",
    text: "You don't need seven people. You need every role's question answered.",
  },
  withoutThis: "It works in the demo and fails for real people.",
  takeaway: "One person can cover several roles, but no role can be skipped.",
  hints: [
    "People can cover more than one role.",
    "Look at each defect. Whose question would have caught it?",
  ],
  recall: {
    question:
      "A developer team built 40 components alone and nobody uses them. What was the likely mistake?",
    correct: "They didn't involve the people who would use them",
    wrong: ["They built too few", "They used the wrong framework"],
    why: "Without the people who use the components, nobody checked whether they answer a real need.",
  },
  code: [
    {
      label: "A confirmation with every question answered",
      language: "tsx",
      source: `<Modal
  title="Delete Website refresh?"         // Content writer
  description="This can't be undone."
  initialFocus={keepButton}               // Accessibility specialist
  onClose={close}
>
  <Button ref={keepButton} onClick={close}>
    Keep project
  </Button>
  <Button variant="danger" onClick={remove}>
    Delete project
  </Button>
</Modal>`,
    },
  ],
  meters: { consistency: 4, accessibility: 8, speed: 2 },
  handbook: ["stakeholders", "modal"],
};

export type RoleId =
  | "designer"
  | "frontend"
  | "accessibility"
  | "writer"
  | "product"
  | "brand"
  | "leadership";

export interface Role {
  id: RoleId;
  name: string;
  question: string;
  /** What Plank shows when nobody covers this role. */
  defect: string;
}

export const roles: Role[] = [
  {
    id: "designer",
    name: "Designer",
    question: "Is the layout even and clear?",
    defect: "Uneven spacing, and it is unclear which button comes first.",
  },
  {
    id: "frontend",
    name: "Frontend developer",
    question: "Does it really work?",
    defect: "It is only a picture of a modal. It doesn't work.",
  },
  {
    id: "accessibility",
    name: "Accessibility specialist",
    question: "Can I use this with only a keyboard?",
    defect: "Keyboard focus stays behind the modal.",
  },
  {
    id: "writer",
    name: "Content writer",
    question: "Will people understand this text?",
    defect: "It says “Are you sure?” with a vague “OK”.",
  },
  {
    id: "product",
    name: "Product manager",
    question: "Do teams need this now?",
    defect: "Nobody asked for it, and an urgent need is missed.",
  },
  {
    id: "brand",
    name: "Brand",
    question: "Does it look like Plank?",
    defect: "The color is off-brand.",
  },
  {
    id: "leadership",
    name: "Leadership",
    question: "Is there time and budget to maintain it?",
    defect: "No time was set aside, so it is never finished.",
  },
];

/* The delete confirmation in Plank */

export const modalText = {
  label: "Simulation: a delete confirmation in Plank",
  complete:
    "The delete confirmation asks “Delete Website refresh?”, says it can't be undone, and offers Keep project and Delete project. Nothing is missing.",
  describe: (defects: string[]) =>
    `The delete confirmation has ${defects.length} ${defects.length === 1 ? "problem" : "problems"}. ${defects.join(" ")}`,
  app: "Plank",
  project: "Website refresh",
  open: "Open project",
  other: "Mobile app",
  title: { clear: "Delete Website refresh?", vague: "Are you sure?" },
  body: "Its 3 tasks are deleted too. This can't be undone.",
  keep: { clear: "Keep project", vague: "Cancel" },
  remove: { clear: "Delete project", vague: "OK" },
  file: "modal-final-3.png",
  focus: "Keyboard focus",
  request: "Nobody asked for this modal.",
  urgent: "Urgent and still open: people can't sign in",
  unfinished: "Unfinished: no time set aside",
};

/* Struggle */

export const SEATS = 2;
export const struggleText = {
  pick: "You have two seats in the team. Pick two roles, then see what they build.",
  legend: "Who joins the team?",
  seats: (count: number) => `${count} of ${SEATS} seats taken`,
  emptySeat: "Empty seat",
  full: "Both seats are taken. Take someone out first.",
  build: "Build the modal",
  look: "This is what your team built. Try it, then see whose question nobody asked.",
  tryHeading: "Try the modal",
  pressButton: "Press the delete button",
  pressTab: "Press Tab",
  missed: "What nobody caught",
  defect: (role: string, defect: string) => `${role}: ${defect}`,
  continue: "Continue",
  outcomes: {
    picture: "Nothing happens. It is a picture of a button.",
    vague:
      "You pressed OK. Is the project deleted now, or did you only close the message? It doesn't say.",
    works: "The project is deleted. This part works.",
    focusBehind:
      "Focus moves to “Open project”, behind the modal. With only a keyboard, you can't reach the question.",
    noFocus: "Nothing gets focus. A picture has no buttons to reach.",
    focusInside: (button: string) =>
      `Focus moves to ${button}, inside the modal. This part works.`,
  },
};

/* Concept */

export const conceptText = {
  label: "Seven roles and the question each one asks",
};

/* Fix, part A: assign */

export const MAX_ROLES = 3;
export type PersonId = "mira" | "dev" | "isha";
export const people: { id: PersonId; name: string }[] = [
  { id: "mira", name: "Mira" },
  { id: "dev", name: "Dev" },
  { id: "isha", name: "Isha" },
];

export const assignText = {
  instructions:
    "Three people have time. Give them all seven roles, at most three each. Any split works, as long as no role is left out.",
  roles: "1. Select a role",
  people: "2. Give it to a person",
  covered: (count: number) => `${count} of ${roles.length} roles covered`,
  load: (count: number) => `${count} of ${MAX_ROLES} roles`,
  none: "No roles yet",
  give: "Give role",
  giveTo: (name: string) => `to ${name}`,
  selected: (role: string) => `${role} selected. Now choose a person.`,
  given: (role: string, name: string, left: number) =>
    `${role} given to ${name}. ${left} left to give.`,
  selectFirst: "Select a role first. Then choose a person for it.",
  alreadyHas: (role: string, name: string) =>
    `${name} already has this role: ${role}. Choose someone else, or select another role.`,
  full: (name: string) =>
    `${name} already has three roles. With a fourth, a question would be forgotten. Choose someone else, or move one of ${name}'s roles first.`,
  done: "All seven questions now have someone who asks them, with only three people. The modal has no problems left.",
};

/* Fix, part B: match */

export type QuestionId = "keyboard" | "text" | "need" | "budget";

export const questions: (Item & {
  id: QuestionId;
  answer: RoleId;
  right: string;
  /** What stays broken in Plank with the wrong role. */
  still: string;
})[] = [
  {
    id: "keyboard",
    label: "“Can I use this with only a keyboard?”",
    answer: "accessibility",
    right:
      "The accessibility specialist checks this. Focus now moves into the modal.",
    still:
      "Focus stays behind the modal, so people without a mouse can't answer it.",
  },
  {
    id: "text",
    label: "“Will people understand this text?”",
    answer: "writer",
    right: "The content writer checks this. The buttons now say what they do.",
    still: "The modal still says “OK”, and people delete projects by accident.",
  },
  {
    id: "need",
    label: "“Do teams need this now?”",
    answer: "product",
    right:
      "The product manager checks this. The sign-in problem is now first in line.",
    still: "The sign-in problem stays open while the team polishes a modal.",
  },
  {
    id: "budget",
    label: "“Is there time and budget to maintain it?”",
    answer: "leadership",
    right:
      "Leadership checks this. There is now time to finish and maintain it.",
    still: "No time is set aside, so the modal stays unfinished.",
  },
];

export const matchText = {
  instructions:
    "Four problems are back, because four questions went to nobody. Send each question to the role that asks it.",
  legend: "Which role asks this?",
  wrong: (role: Role, still: string) =>
    `The question for this role is: “${role.question}” So nobody catches the real problem. ${still}`,
};

export const roleChoices: Choice[] = roles.map(({ id, name }) => ({
  value: id,
  label: name,
}));

export const parts = {
  assign: "Cover all seven roles",
  match: "Match the question to the role",
};
