import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 13,
  slug: "core-components",
  chapter: 5,
  title: "Core components",
  minutes: 4,
  brief: {
    from: "sam",
    text: "My mouse broke and I couldn't pay. Then I tried again and paid twice!",
  },
  struggleOutro:
    "The checkout looked finished, but it hid where you were and what it was doing. That was the slow way. Here is what was missing.",
  concept: {
    name: "Component states",
    text: "Looking right isn't finished. A component also needs states: hover, focus, active, disabled, loading and error.",
  },
  withoutThis: "It looks finished but blocks real users.",
  takeaway: "A component is done when its states and rules are done.",
  hints: [
    "How can you tell where you are without a mouse?",
    "What stops a second click while the first is working?",
  ],
  recall: {
    question: "Users choose any number of topics, then press Save. Use:",
    correct: "Checkboxes",
    wrong: ["Radio buttons", "Switches"],
    why: "Checkboxes allow any number of choices, and nothing changes until Save. Radio buttons allow only one, and switches act at once.",
  },
  code: [
    {
      label: "A button that can't be pressed twice",
      language: "tsx",
      source: `<Button
  variant="primary"
  loading={isPaying}
  onClick={pay}
>
  Pay 9 credits
</Button>

// Inside Button: while loading, presses do nothing.
<button
  aria-disabled={loading}
  onClick={loading ? undefined : onClick}
/>`,
    },
    {
      label: "A focus outline for keyboard users",
      language: "css",
      source: `.button:focus-visible {
  outline: 2px solid var(--plank-color-primary);
  outline-offset: 2px;
}`,
    },
  ],
  meters: { consistency: 6, accessibility: 14, speed: 4 },
  handbook: [
    "component-states",
    "button",
    "radio",
    "checkbox",
    "switch",
    "select",
    "textarea",
    "tabs",
    "modal",
    "loading-indicator",
  ],
};

export const PLAN_NAMES = ["Solo", "Team", "Studio"] as const;

export const checkoutText = {
  title: "Upgrade your plan",
  plans: "Choose a plan",
  card: "Card number",
  cardValue: "0000 0000 0000 0000",
  cancel: "Cancel",
  pay: "Pay 9 credits",
  paying: "Paying...",
  paid: "Paid",
};

/** What the broken checkout says after each key. It never says where focus is: that is the fault. */
export const struggleText = {
  instructions:
    "Your mouse is broken, like Sam's. Buy the Team plan using only the two keys under the checkout.",
  note: "These keys control a simulation. Your own keyboard and focus keep working.",
  region: "Simulation: broken checkout",
  description:
    "Plank's checkout with three plans, a card number, a Cancel button and a Pay button. Nothing shows which one has focus.",
  next: "Tab: move on",
  press: "Enter: press",
  start: "Press a key to begin.",
  moved: "You moved. Nothing on the screen shows where.",
  lost: "You moved. Did you? The page behind the checkout scrolled a little.",
  pressedPlan: "Something was pressed. Nothing on the screen changed.",
  pressedCard: "Nothing happened.",
  pressedLost: "Nothing happened. You were not in the checkout anymore.",
  pressedCancel:
    "The checkout closed and opened again. You start from the top.",
  pressedNothing: "Nothing happened. You haven't moved to anything yet.",
  paidOnce: "Nothing seems to happen. Did it work? Maybe press it again.",
  paidTwice:
    "Two receipts arrive: 9 credits, and 9 credits again. Plank was working the whole time, but it didn't say so.",
  receipt: "Receipt: 9 credits",
  giveUp: "Give up",
  giveUpNote: "You can give up at any time. Sam did too.",
  continue: "Continue",
};

export const visualText = {
  label: "Simulation: one button in seven states",
  description:
    "The same Pay button drawn seven times: default, hover, focus with an outline, active and pressed in, disabled and grey, loading with a spinner, and error with a message.",
  states: {
    default: "Default",
    hover: "Hover",
    focus: "Focus",
    active: "Active",
    disabled: "Disabled",
    loading: "Loading",
    error: "Error",
  },
  error: "Payment failed. Try again.",
};

export const partTitles = {
  states: "Finish the Pay button",
  controls: "Choose the right control",
  modal: "Teach the modal to behave",
  api: "Pick the better settings",
};

/* Part A */
export type StateId = "focus" | "loading" | "disabled" | "bounce" | "gradient";

export const statesText = {
  instructions:
    "Sam couldn't see which button had focus, and then paid twice. Switch on only what the button needs to fix that.",
  legend: "What does the Pay button need?",
  options: [
    { value: "focus", label: "Focus outline" },
    { value: "loading", label: "Loading state" },
    { value: "disabled", label: "Disabled while loading" },
    { value: "bounce", label: "Bouncing animation" },
    { value: "gradient", label: "Gradient background" },
  ] satisfies (Choice & { value: StateId })[],
  missing: [
    {
      id: "focus",
      text: "Sam presses Tab and still can't see that Pay has focus. Without an outline, Sam is guessing.",
    },
    {
      id: "loading",
      text: "Sam presses Pay and nothing seems to happen. Without a loading state, it looks like it failed.",
    },
    {
      id: "disabled",
      text: "Sam presses Pay again while the first payment is working, and pays twice. The button must ignore presses until it is done.",
    },
  ] satisfies { id: StateId; text: string }[],
  extra: [
    {
      id: "bounce",
      text: "The button now jumps while Sam aims for it. Movement doesn't say which button has focus or that Plank is working.",
    },
    {
      id: "gradient",
      text: "The button looks fancier, but Sam still learns nothing from it. Decoration is not a state.",
    },
  ] satisfies { id: StateId; text: string }[],
  correct:
    "Sam sees that Pay has focus, sees that Plank is working, and can't pay again by accident.",
  sceneLabel: "Simulation: the Pay button with the parts you switched on",
  before: "Simulation: the Pay button before",
  after: "Simulation: the Pay button after",
  moments: {
    focus: "Sam tabs to Pay",
    loading: "Sam presses Pay",
    again: "Sam presses it again",
  },
  results: {
    focusOn: "The outline shows that Sam is here",
    focusOff: "Nothing shows that Sam is here",
    loadingOn: "The button says it is working",
    loadingOff: "Nothing seems to happen",
    againOn: "The second press is ignored",
    againOff: "Sam pays a second time",
  },
};

export const payText = {
  instructions: "Test your button. Press Pay twice, quickly.",
  region: "Simulation: fixed checkout",
  log: "What Plank did",
  idle: "Payments: 0",
  first: "Press 1: payment started.",
  ignored: (press: number) => `Press ${press}: ignored, still paying.`,
  done: "Payments: 1",
  onePress: "One press, one payment. Now try two quick presses.",
  success: "Two presses, one payment.",
  server: "The server must also block duplicates.",
  serverWhy:
    "A button can only stop presses on one screen. A second tab or a slow connection can still send the payment again.",
  reset: "Try again",
  double: "Press twice for me",
  continue: "Continue",
};

/* Part B */
export type ControlId =
  "radio" | "select" | "checkbox" | "switch" | "textarea" | "tabs";
export type NeedId =
  "plan" | "country" | "topics" | "dark" | "comment" | "views";

export const controlsText = {
  instructions:
    "Plank's screens need six controls. Pick the one that fits each need. Your choice appears in Plank.",
  legend: "Which control fits this need?",
  sceneLabel: "Simulation: Plank screens with the controls you chose",
  waiting: "Waiting for a control",
  using: (need: string, control: string) => `${need}: ${control}`,
  needs: [
    { id: "plan", label: "Pick one of 3 plans" },
    { id: "country", label: "Pick a country from about 200" },
    { id: "topics", label: "Pick any number of email topics, then Save" },
    { id: "dark", label: "Turn dark mode on instantly" },
    { id: "comment", label: "Write a long comment" },
    { id: "views", label: "Switch between Overview, Tasks and Files" },
  ] satisfies (Item & { id: NeedId })[],
  controls: [
    { value: "radio", label: "Radio" },
    { value: "select", label: "Searchable select" },
    { value: "checkbox", label: "Checkbox" },
    { value: "switch", label: "Switch" },
    { value: "textarea", label: "Textarea" },
    { value: "tabs", label: "Tabs" },
  ] satisfies (Choice & { value: ControlId })[],
  answers: {
    plan: "radio",
    country: "select",
    topics: "checkbox",
    dark: "switch",
    comment: "textarea",
    views: "tabs",
  } satisfies Record<NeedId, ControlId>,
  /** What the wrong control does. */
  effect: {
    radio: "Radio buttons show every option and allow exactly one.",
    select: "A searchable select hides its options until someone opens it.",
    checkbox:
      "Checkboxes allow any number of choices, and people expect to save them.",
    switch: "A switch only has on and off, and it acts at once.",
    textarea: "A textarea is an empty box, so people have to type.",
    tabs: "Tabs swap the view on the page. They don't answer a question.",
  } satisfies Record<ControlId, string>,
  /** Why it hurts here. */
  reason: {
    plan: "Here people compare 3 plans side by side and buy exactly one.",
    country:
      "Here people pick one name from a list of about 200, and typing should shorten that list.",
    topics: "Here people choose several topics first, then press Save.",
    dark: "Here one setting goes on or off, and the screen should change right away.",
    comment: "Here people write several lines in their own words.",
    views: "Here people move between three views of the same project.",
  } satisfies Record<NeedId, string>,
  correct: {
    plan: "All 3 plans are visible, and only one can be chosen.",
    country: "Two or three letters are enough to find the country.",
    topics: "Any number can be ticked, and nothing changes until Save.",
    dark: "One press, and Plank is dark. No Save button needed.",
    comment: "There is room for several lines.",
    views: "Three views, one place, and the current one is marked.",
  } satisfies Record<NeedId, string>,
  samples: {
    plan: ["Solo", "Team", "Studio"],
    country: ["Albania", "Algeria", "Andorra"],
    topics: ["Task updates", "Weekly summary", "Product news"],
    dark: ["Dark mode"],
    comment: ["Comment"],
    views: ["Overview", "Tasks", "Files"],
  } satisfies Record<NeedId, string[]>,
  more: "and about 197 more",
  save: "Save",
  textareaValue: "The new home page looks good. Two things to check first:",
  empty: "Type here",
  search: (label: string) => `Search: ${label}`,
};

/* Part C */
export type ModalStepId = "in" | "inside" | "esc" | "return";
export const modalText = {
  instructions:
    "Sam opens Delete project with the keyboard. Put the modal's behavior in the right order.",
  legend: "What happens first, next and last?",
  steps: [
    { id: "esc", label: "Esc closes it" },
    { id: "in", label: "Focus moves in" },
    { id: "return", label: "Focus returns to the button that opened it" },
    { id: "inside", label: "Focus stays inside" },
  ] satisfies (Item & { id: ModalStepId })[],
  answer: ["in", "inside", "esc", "return"] as ModalStepId[],
  /** By the number of steps that are right from the start. */
  wrong: [
    "The modal opens, but focus is still on the page behind it. Sam presses Tab and moves through things that are covered. Focus has to move in first.",
    "Focus moved in, but the next Tab takes Sam to the page behind the modal. Before it can close, focus has to stay inside.",
    "Focus went back to the page while the modal is still open and covers it. It has to close before focus returns.",
  ],
  correct:
    "Sam goes in, stays in, leaves with Esc and continues right where it started.",
  sceneLabel: "Simulation: a modal in Plank",
  page: "Website refresh",
  open: "Delete project",
  pageLink: "Edit project",
  title: "Delete this project?",
  body: "Its 3 tasks will be deleted too.",
  confirm: "Delete",
  cancel: "Keep it",
  focusHere: "Focus is here",
  captions: {
    start: "The modal opens. Where should focus go?",
    0: "Focus is stuck behind the modal.",
    1: "Focus slipped out to the page behind the modal.",
    2: "Focus left, but the modal is still in the way.",
    solved: "The modal closed, and focus is back on the button that opened it.",
  },
};

/* Part D */
export type ApiId = "one" | "two";
export const apiText = {
  instructions:
    "Teams need a red Delete button. How should they ask for it? One choice, or two switches that can conflict?",
  legend: "Which is easier to use correctly?",
  options: [
    {
      value: "one",
      label: "One choice",
      description: 'variant="danger"',
    },
    {
      value: "two",
      label: "Two switches",
      description: "isPrimary isDanger",
    },
  ] satisfies (Choice & { value: ApiId })[],
  feedback: {
    one: "One setting has one answer. Nobody can ask for two looks at once.",
    two: "One team turned on both switches. Should the button be blue or red? The code allows it, so half the screens guess wrong. With one choice, that can't happen.",
  } satisfies Record<ApiId, string>,
  sceneLabel: "Simulation: the Delete button in Plank",
  button: "Delete project",
  captions: {
    none: "Pick an option to see it in Plank.",
    one: "One choice: danger. The button is red.",
    two: "Both switches are on. Blue and red both apply.",
  },
  choices: ["primary", "secondary", "danger"],
  chosen: "danger",
  switches: ["isPrimary", "isDanger"],
  on: "on",
};
