import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 14,
  slug: "tooling-releases",
  chapter: 5,
  title: "Tooling and releases",
  minutes: 4,
  brief: {
    from: "dev",
    text: "I changed one default in Button, and two other teams' screens broke.",
  },
  struggleOutro:
    "Nobody knew what had changed or whether it was safe. That was the slow way. A version number answers both questions before anyone updates.",
  concept: {
    name: "Versions, a catalog and tests",
    text: "Version numbers are a promise. Patch: a fix. Minor: something new, nothing breaks. Major: something existing changes and may break. With a catalog and tests, a team can see it, protect it and change it safely.",
  },
  withoutThis: "Updates scare people, so they stop updating.",
  takeaway: "Breaking means changed behavior or appearance, not only errors.",
  hints: [
    "Will someone's screen change even if they do nothing?",
    "Fix: patch. Add: minor. Change or remove: major.",
  ],
  recall: {
    question: "You add an optional prop and nothing else changes. Release:",
    correct: "Minor",
    wrong: ["Patch", "Major"],
    why: "The prop is a new setting that teams can leave out. Nothing existing changed, so everyone can update safely.",
  },
  code: [
    {
      label: "Keep an old name working, with a warning",
      language: "tsx",
      source: `/** @deprecated Use \`kind\`. Removed in 3.0.0. */
variant?: ButtonKind;

function Button({ kind, variant, ...rest }: ButtonProps) {
  if (variant) {
    console.warn("Button: use kind instead of variant.");
  }
  return <Base kind={kind ?? variant} {...rest} />;
}`,
    },
    {
      label: "A story and a test for the same state",
      language: "tsx",
      source: `export const Loading: Story = { args: { loading: true } };

it("ignores presses while loading", async () => {
  const pay = vi.fn();
  render(<Button loading onClick={pay}>Pay</Button>);
  await userEvent.click(screen.getByRole("button"));
  expect(pay).not.toHaveBeenCalled();
});`,
    },
  ],
  starRules:
    "2 stars: at least 5 of the 6 releases right the first time. 3 stars: all 6, with no hint.",
  meters: { consistency: 4, accessibility: 4, speed: 12 },
  handbook: [
    "semantic-versioning",
    "release-strategy",
    "component-catalog",
    "documentation",
    "unit-testing",
    "accessibility-testing",
    "code-style",
    "version-control",
    "contribution-guidelines",
    "commit-guidelines",
    "pr-templates",
    "design-editor",
    "design-plugins",
  ],
};

export type TeamId = "billing" | "mobile";
export const TEAMS = ["billing", "mobile"] as const;

export const teamText = {
  names: { billing: "Billing", mobile: "Mobile" } satisfies Record<
    TeamId,
    string
  >,
  titles: { billing: "Invoice 104", mobile: "New task" } satisfies Record<
    TeamId,
    string
  >,
  buttons: { billing: "Send invoice", mobile: "Add task" } satisfies Record<
    TeamId,
    string
  >,
  sceneLabel: "Simulation: the Billing and Mobile teams' screens",
  field: { billing: "Send to: Asha", mobile: "Task: Call the movers" },
  banner: { billing: "Payment received", mobile: "Task saved" },
  tooltip: "Sends an email",
  bannerMissing: "Banner not found",
};

/* Struggle */
export type AnswerId = "fine" | "undo";
export const struggleText = {
  instructions:
    "Dev's change is ready: Button now looks secondary unless a team says otherwise. Publish it, then help the teams that use it.",
  noteLabel: "Release note",
  note: "Changes",
  publish: "Publish the change",
  before: "Both teams use Button. Their main buttons are blue.",
  published:
    "Published. Both teams updated, and both main buttons lost their color.",
  reports: {
    billing: "Did we break our invoice screen? The note only says “Changes”.",
    mobile: "Is this a bug or on purpose? Should we wait or update?",
  } satisfies Record<TeamId, string>,
  prompt: "Try to help both teams.",
  answers: {
    fine: "Tell Billing it's on purpose",
    undo: "Undo it for Mobile",
  } satisfies Record<AnswerId, string>,
  results: {
    fine: "Billing: “Then how do we stay on the old one? It has no number, so we can't ask for it.”",
    undo: "Mobile: “We had just changed our screens to fit. Now they look wrong again.”",
  } satisfies Record<AnswerId, string>,
  bothTried: "Two teams, two surprises, and no easy way back.",
  continue: "Continue",
};

export const visualText = {
  label: "Three promises in a version number",
  version: "2.3.1",
  parts: [
    {
      number: "2",
      name: "Major",
      meaning: "Something existing changes and may break",
    },
    { number: "3", name: "Minor", meaning: "Something new, nothing breaks" },
    { number: "1", name: "Patch", meaning: "A fix" },
  ],
  tools: [
    { name: "Catalog", job: "See it" },
    { name: "Tests", job: "Protect it" },
    { name: "Versions", job: "Change it safely" },
  ],
};

export const partTitles = {
  releases: "Choose the release",
  tools: "Match the tool to the job",
  checklist: "Write the pull request checklist",
  breaking: "Make a breaking change kindly",
};

/* Part A */
export type ReleaseId = "patch" | "minor" | "major";
export type ChangeId =
  "outline" | "icon" | "rename" | "default" | "tooltip" | "banner";

export const releaseText = {
  instructions:
    "Six changes are ready. Choose the release for each one. Billing and Mobile decide whether to update by the number you pick.",
  starRule:
    "Your first try on each change decides your stars: 6 of 6 gives 3, 5 gives 2.",
  legend: "Which release is this?",
  current: "2.3.0",
  waiting: "Pick a release to see what happens to both teams.",
  types: [
    { value: "patch", label: "Patch", description: "A fix" },
    {
      value: "minor",
      label: "Minor",
      description: "Something new, nothing breaks",
    },
    {
      value: "major",
      label: "Major",
      description: "Something existing changes and may break",
    },
  ] satisfies (Choice & { value: ReleaseId })[],
  changes: [
    { id: "outline", label: "Fix a missing focus outline" },
    {
      id: "icon",
      label: "Add an optional icon prop",
      detail:
        "A prop is a setting of a component. Optional means teams can leave it out.",
    },
    {
      id: "rename",
      label: "Rename variant to kind",
      detail:
        "variant is the setting that picks a button's look, such as primary or secondary. Every team uses that name.",
    },
    {
      id: "default",
      label: "Change the default from primary to secondary",
      detail:
        "The default is the look a button gets when a team doesn't set variant.",
    },
    { id: "tooltip", label: "Add a new Tooltip component" },
    { id: "banner", label: "Remove the old Banner" },
  ] satisfies (Item & { id: ChangeId })[],
  answers: {
    outline: "patch",
    icon: "minor",
    rename: "major",
    default: "major",
    tooltip: "minor",
    banner: "major",
  } satisfies Record<ChangeId, ReleaseId>,
  /** What each team says after a wrong or right release. */
  feedback: {
    outline: {
      patch:
        "Both teams update the same day, and keyboard users see where they are.",
      minor:
        "Billing looks for something new to use and finds nothing. Mobile waits for a quiet week, so its keyboard users wait too. It only repairs what was already promised.",
      major:
        "Billing and Mobile expect broken screens and put the update off for months. Their keyboard users stay lost. Nothing they rely on changed: it is only a fix.",
    },
    icon: {
      minor:
        "Billing adds an icon. Mobile does nothing, and its screen stays the same.",
      patch:
        "Billing would love icons but never hears about them, because a patch only promises a fix. Mobile wonders why a fix has a new setting. Something was added.",
      major:
        "Mobile plans a week to repair screens, and nothing is broken. Billing waits too. The prop is optional, so no existing screen changes.",
    },
    rename: {
      major:
        "Both teams read the guide, change variant to kind, and then update.",
      minor:
        "Billing updates without checking, because a minor promises that nothing breaks. Its buttons no longer understand variant and lose their look. Mobile's too.",
      patch:
        "Mobile gets the update automatically overnight. Its buttons no longer understand variant and lose their look. Billing finds out from a customer.",
    },
    default: {
      major:
        "Both teams know to look at their buttons first, and set primary where they need it.",
      minor:
        "No error appears, but every Billing and Mobile button without a variant now looks different. Their main actions fade into the page. A changed look breaks screens too.",
      patch:
        "No error appears, but overnight every Billing and Mobile button without a variant looks different. Nobody knows why. A changed look breaks screens too.",
    },
    tooltip: {
      minor: "Billing starts using it. Mobile ignores it, and nothing changes.",
      patch:
        "Billing builds its own tooltip, because a patch doesn't say that something new arrived. Mobile does the same. Now there are three.",
      major:
        "Billing and Mobile brace for broken screens and postpone. But a new component can't break a screen that doesn't use it.",
    },
    banner: {
      major:
        "Both teams replace the old Banner first. Then they update, and nothing is missing.",
      minor:
        "Billing trusts that nothing breaks and updates. Its payment message is gone, with an error in its place. Mobile's build stops as well.",
      patch:
        "Billing gets it automatically, and its payment message is gone. Mobile's build stops. Removing something people use always breaks someone.",
    },
  } satisfies Record<ChangeId, Record<ReleaseId, string>>,
  status: {
    updated: "Updated, all fine",
    guided: "Prepared, then updated",
    waiting: "Not updating yet",
    surprised: "Surprised by the update",
    unaware: "Updated, but nobody saw what's new",
  },
  after: {
    version: "Version 3.0.0",
    note: "The default button is now secondary. Guide included.",
  },
  result: (change: string, version: string) => `${change}: version ${version}`,
  caption: (status: string) => `Billing and Mobile: ${status.toLowerCase()}.`,
};

/* Part B */
export type ToolId = "catalog" | "unit" | "a11y" | "linter" | "history";
export type JobId =
  "browse" | "behavior" | "access" | "hardcoded" | "whoChanged";

export const toolsText = {
  instructions:
    "Five tools watch over Button. Match each one to its job, and it starts working on Plank.",
  legend: "What is its job?",
  sceneLabel: "Simulation: what each tool finds in Plank",
  tools: [
    { id: "catalog", label: "Component catalog" },
    { id: "unit", label: "Unit test" },
    { id: "a11y", label: "Accessibility test" },
    { id: "linter", label: "Linter" },
    { id: "history", label: "Design file version history" },
  ] satisfies (Item & { id: ToolId })[],
  jobs: [
    { value: "browse", label: "Browse every state" },
    { value: "behavior", label: "Check behavior" },
    { value: "access", label: "Catch common access problems" },
    { value: "hardcoded", label: "Stop hardcoded colors" },
    { value: "whoChanged", label: "See who changed a design" },
  ] satisfies (Choice & { value: JobId })[],
  answers: {
    catalog: "browse",
    unit: "behavior",
    a11y: "access",
    linter: "hardcoded",
    history: "whoChanged",
  } satisfies Record<ToolId, JobId>,
  /** What goes unseen when nobody does this job. */
  missed: {
    browse:
      "Nobody can look through Button's states, so a team builds a loading button that already exists.",
    behavior: "Pressing Pay twice pays twice again, and nothing warns Dev.",
    access: "An icon button without a name reaches Plank.",
    hardcoded: "A new blue is typed straight into Checkout.",
    whoChanged: "The corners changed on Monday, and nobody knows who to ask.",
  } satisfies Record<JobId, string>,
  does: {
    catalog: "A component catalog is a page that shows each part on its own.",
    unit: "A unit test uses a part and checks what it does.",
    a11y: "An accessibility test looks for things like missing names and low contrast. People still have to test the rest.",
    linter:
      "A linter reads the code as it is written and points at rule breaks.",
    history:
      "A design file's version history keeps every earlier design, with names and dates.",
  } satisfies Record<ToolId, string>,
  correct: {
    catalog: "Everyone can see every state in one place before building.",
    unit: "If two presses ever pay twice again, the test fails first.",
    a11y: "Common problems are caught before anyone meets them. Testing by hand still matters.",
    linter: "A hardcoded blue is stopped before it reaches Plank.",
    history: "You can see who changed what, ask why, and go back.",
  } satisfies Record<ToolId, string>,
  idle: "Not working yet",
  states: ["Default", "Loading", "Disabled"],
  output: {
    unit: "Two presses, one payment: passed",
    a11y: "Delete icon has no name: found",
    linter: "#2563eb in Checkout: use a token",
    history: "14 Dec, Asha: rounder corners",
  } satisfies Record<Exclude<ToolId, "catalog">, string>,
};

/* Part C */
export type CheckId =
  "story" | "tests" | "keyboard" | "dark" | "myScreen" | "skip";

export const checklistText = {
  instructions:
    "Every change to Button arrives as a pull request: a proposal that someone reviews. Pick the checks each one must pass.",
  legend: "What goes on the checklist?",
  options: [
    { value: "story", label: "Story added to the catalog" },
    { value: "tests", label: "Tests added" },
    { value: "keyboard", label: "Keyboard checked" },
    { value: "dark", label: "Dark mode checked" },
    { value: "myScreen", label: "Looks fine on my screen" },
    { value: "skip", label: "Skip review if it's small" },
  ] satisfies (Choice & { value: CheckId })[],
  missing: [
    {
      id: "story",
      text: "The new small Button ships, but it isn't in the catalog. Mobile doesn't find it and builds another one.",
    },
    {
      id: "tests",
      text: "The next change breaks the small Button, and nobody notices until Billing's customers do.",
    },
    {
      id: "keyboard",
      text: "The small Button ships without a focus outline. Sam is lost again.",
    },
    {
      id: "dark",
      text: "In dark mode the small Button has dark text on a dark background. Nobody looked.",
    },
  ] satisfies { id: CheckId; text: string }[],
  extra: [
    {
      id: "myScreen",
      text: "It looked fine to Dev, on one large screen in light mode. On Yuki's phone the label is cut off. A check must be something others can repeat.",
    },
    {
      id: "skip",
      text: "Changing one default was a small change too, and it broke two teams. Small changes still need a second look.",
    },
  ] satisfies { id: CheckId; text: string }[],
  correct:
    "Four checks anyone can repeat. Reviewers know what was tested, and so do you.",
  sceneLabel: "Simulation: a pull request for a small Button",
  title: "Pull request: add a small Button",
  button: "Edit",
  proofs: {
    story: "In the catalog",
    tests: "3 tests pass",
    keyboard: "Focus is visible",
    dark: "Readable in dark mode",
  } satisfies Record<"story" | "tests" | "keyboard" | "dark", string>,
  unproven: "Nobody checked",
  proofNames: {
    story: "Catalog",
    tests: "Tests",
    keyboard: "Keyboard",
    dark: "Dark mode",
  } satisfies Record<"story" | "tests" | "keyboard" | "dark", string>,
  caption: (checked: string[]) =>
    checked.length === 0
      ? "The small Button has no checks yet."
      : `Checked so far: ${checked.join(", ").toLowerCase()}.`,
};

/* Part D */
export type StepId = "announce" | "together" | "guide" | "remove";
export const breakingText = {
  instructions:
    "Button's variant setting, which picks its look, must be renamed to kind. That breaks every team, so plan it. Put the steps in order.",
  legend: "What happens first, next and last?",
  steps: [
    { id: "guide", label: "Publish a migration guide" },
    { id: "remove", label: "Remove the old one in a major release" },
    { id: "announce", label: "Announce the change" },
    {
      id: "together",
      label: "Support old and new together, with a warning",
    },
  ] satisfies (Item & { id: StepId })[],
  answer: ["announce", "together", "guide", "remove"] as StepId[],
  /** By the number of steps that are right from the start. */
  wrong: [
    "Billing learns about the change from its own broken screens. Tell people first, so they can prepare and object.",
    "Mobile knows a change is coming but has nothing to move to yet. Let the old and the new work side by side before anything else.",
    "The old name is gone, and Billing is still using it. Nobody showed them how to move. Publish the guide before you remove anything.",
  ],
  correct:
    "Both teams heard about it, had time, had a guide, and moved before the old name went away.",
  sceneLabel: "Simulation: how the change reaches Billing and Mobile",
  captions: {
    start: "Both teams still use variant.",
    0: "Broken: both teams were surprised.",
    1: "Stuck: both teams know, but can't move yet.",
    2: "Broken: both teams still used the old name.",
    solved: "Both teams moved to kind before variant was removed.",
  },
  oldName: "variant: primary",
  newName: "kind: primary",
};
