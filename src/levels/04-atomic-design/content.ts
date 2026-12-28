import type { Choice, Item } from "@/game/interactions/types";
import type { LevelContent } from "@/game/types";

export const content: LevelContent = {
  id: 4,
  slug: "atomic-design",
  chapter: 2,
  title: "Atomic Design",
  minutes: 4,
  brief: {
    from: "isha",
    text: "We rebuilt the search box on five pages, and each one is different.",
  },
  struggleOutro:
    "That was the slow way: the same button, fixed again on every page. Here is the tool you were missing.",
  concept: {
    name: "Atomic Design",
    text: "Small parts build bigger parts: atoms, molecules, organisms, templates, pages.",
  },
  withoutThis: "The same fix is repeated on every page.",
  takeaway: "Compose big things from small ones. Don't argue about the names.",
  hints: [
    "Start with pieces that can't be split usefully.",
    "One job: molecule. A whole section: organism.",
  ],
  recall: {
    question: "You change the Button atom. What happens?",
    correct: "Everything built with it updates",
    wrong: ["Only one page updates", "Nothing changes"],
    why: "The search field, the header and every page use that one Button, so the change travels upward.",
  },
  code: [
    {
      label: "Small parts build bigger parts",
      language: "tsx",
      source: `// Molecule: three atoms with one job
function SearchField() {
  return (
    <form role="search">
      <Label htmlFor="search">Search projects</Label>
      <Input id="search" type="search" />
      <Button type="submit">Search</Button>
    </form>
  );
}

// Organism: a whole section of the page
function Header() {
  return (
    <header>
      <Logo />
      <SearchField />
      <UserMenu />
    </header>
  );
}`,
    },
    {
      label: "Change the atom once",
      language: "css",
      source: `.button {
  background: var(--color-primary);
  border-radius: var(--radius-md);
}`,
    },
  ],
  meters: { consistency: 8, accessibility: 0, speed: 8 },
  handbook: ["atomic-design", "component", "button"],
};

/* Struggle */

export const EDITS = ["label", "color", "corners"] as const;
export type Edit = (typeof EDITS)[number];

export const pages = [
  { name: "Projects", messyLabel: "Go" },
  { name: "Tasks", messyLabel: "FIND" },
  { name: "People", messyLabel: "Search..." },
  { name: "Files", messyLabel: "OK" },
  { name: "Messages", messyLabel: "Lookup" },
];

export const struggleText = {
  instructions:
    "Make the search button the same on all five pages. Each page has its own copy, so fix them one at a time.",
  edits: {
    label: "Change the label to Search",
    color: "Change the color to blue",
    corners: "Round the corners",
  } satisfies Record<Edit, string>,
  page: (index: number) =>
    `Page ${index + 1} of ${pages.length}: ${pages[index]?.name}`,
  editsSoFar: (count: number) => `Edits so far: ${count}`,
  next: "Next page",
  finish: "Finish",
  skipRest: "Skip the rest",
};

export const pagesText = {
  label: "Simulation: the search box on five Plank pages",
  searchLabel: "Search",
  current: "Editing",
  describe: (fixed: number) =>
    fixed === pages.length
      ? "All five pages have the same search button."
      : `${fixed} of five pages have the agreed search button. The others differ in label, color and shape.`,
};

/* The parts, as Plank shows them */

export const partText = {
  label: "Search projects",
  typed: "Website",
  button: "Search",
  oldButton: "Go",
  logo: "Plank",
  menu: "Yuki",
  menuInitial: "Y",
  empty: "Page content goes here",
  projectsTitle: "Projects",
};

/* Concept */

export type ConceptPart = "button" | "search" | "header" | "layout" | "page";
export const conceptText = {
  label: "Atomic Design: one example per level, from small to big",
  levels: [
    { part: "button", name: "Atom", example: "Button" },
    {
      part: "search",
      name: "Molecule",
      example: "Search field: label, input and button",
    },
    {
      part: "header",
      name: "Organism",
      example: "Header: logo, search field and user menu",
    },
    {
      part: "layout",
      name: "Template",
      example: "List layout: header and an empty content area",
    },
    {
      part: "page",
      name: "Page",
      example: "Projects: the layout with real projects",
    },
  ] satisfies { part: ConceptPart; name: string; example: string }[],
};

/* Fix, part A: assemble */

export type PieceId =
  | "label"
  | "input"
  | "button"
  | "logo"
  | "search"
  | "searchCopy"
  | "menu"
  | "header"
  | "secondHeader"
  | "empty"
  | "layout"
  | "projects";

export const pieceNames: Record<PieceId, string> = {
  label: "Label",
  input: "Input",
  button: "Button",
  logo: "Logo",
  search: "Search field",
  searchCopy: "New search box, made by hand",
  menu: "User menu",
  header: "Header",
  secondHeader: "Another header",
  empty: "Empty content area",
  layout: "List layout",
  projects: "Real projects",
};

export interface Build {
  id: "search" | "header" | "layout" | "page";
  title: string;
  slots: { id: string; label: string; answer: PieceId }[];
  tray: PieceId[];
  /** What goes wrong in Plank with a piece that doesn't belong here. */
  wrongPiece: Partial<Record<PieceId, string>>;
  /** The right pieces in the wrong slots. */
  mixedUp: string;
  done: string;
}

export const builds: Build[] = [
  {
    id: "search",
    title: "Build 1 of 4: a search field",
    slots: [
      { id: "name", label: "Names the field", answer: "label" },
      { id: "type", label: "Takes the typing", answer: "input" },
      { id: "start", label: "Starts the search", answer: "button" },
    ],
    tray: ["logo", "button", "label", "input"],
    wrongPiece: {
      logo: "The logo now sits in the search field, and a part of the search is missing. It says whose app this is, but it can't help anyone search.",
    },
    mixedUp:
      "These are the right parts in the wrong places, so nobody can tell what to type or what to press.",
    done: "You built a molecule: the Search field. Three atoms, one job.",
  },
  {
    id: "header",
    title: "Build 2 of 4: a header",
    slots: [
      { id: "start", label: "Start: shows which app this is", answer: "logo" },
      { id: "middle", label: "Middle: finds things", answer: "search" },
      { id: "end", label: "End: opens your account", answer: "menu" },
    ],
    tray: ["menu", "searchCopy", "logo", "search"],
    wrongPiece: {
      searchCopy:
        "That is search box number six. When the Button changes, this copy stays old. Reuse the Search field you just built.",
    },
    mixedUp:
      "These are the right parts in the wrong places. People look for the app name first and their account last, and now they can't find them.",
    done: "You built an organism: the Header. It is a whole section made of smaller parts.",
  },
  {
    id: "layout",
    title: "Build 3 of 4: a list layout",
    slots: [
      { id: "top", label: "Top: the same on every page", answer: "header" },
      { id: "main", label: "Below: different on every page", answer: "empty" },
    ],
    tray: ["projects", "header", "empty"],
    wrongPiece: {
      projects:
        "Now this layout only works for these four projects. Leave the space empty, so Tasks and People can use the same layout.",
    },
    mixedUp:
      "The header is now under the content, so people must scroll to search. Swap the two.",
    done: "You built a template: the List layout. It has places, but no real content yet.",
  },
  {
    id: "page",
    title: "Build 4 of 4: the Projects page",
    slots: [
      { id: "layout", label: "The layout", answer: "layout" },
      { id: "content", label: "What fills it", answer: "projects" },
    ],
    tray: ["secondHeader", "projects", "layout"],
    wrongPiece: {
      secondHeader:
        "Something is doubled or missing. The List layout already has a header, so a page only needs the layout and its real content.",
    },
    mixedUp:
      "The projects are where the layout should be. The layout holds the content, not the other way round.",
    done: "You built a page: Projects. Real content, in a layout, made of shared parts.",
  },
];

export const assembleText = {
  instructions:
    "Select a piece, then select the slot where it belongs. One piece in each list doesn't fit.",
  pieces: "1. Select a piece",
  slots: "2. Place it in a slot",
  empty: "empty",
  slot: (index: number, label: string, piece: string) =>
    `${index}. ${label}: ${piece}`,
  placed: "placed",
  selectFirst: "Select a piece first. Then select a slot for it.",
  selected: (piece: string) => `${piece} selected. Now select a slot.`,
  placedIn: (piece: string, slot: string) => `${piece} placed. ${slot}.`,
  removed: (piece: string) => `${piece} is back in the list.`,
  sceneLabel: "Simulation: what you are building in Plank",
  describe: (parts: string[]) => `So far: ${parts.join("; ")}.`,
};

/* Fix, part B: edit the atom */

export type ButtonStyle = "rounded" | "pill" | "square";
export const styleOptions: { value: ButtonStyle; label: string }[] = [
  { value: "rounded", label: "Blue with rounded corners" },
  { value: "pill", label: "Blue with round ends" },
  { value: "square", label: "Dark with square corners" },
];

export const editText = {
  instructions:
    "Someone changed the Button atom to gray, and all five pages followed. Choose a better look. Any choice works.",
  legend: "How should the Button look?",
  save: "Save the Button atom",
  atom: "The Button atom",
  sceneLabel: "Simulation: the Button atom and the five pages that use it",
  before:
    "The Button atom is plain gray. All five pages use it, so their search buttons are gray too.",
  after: (style: string) =>
    `The Button atom is now ${style.toLowerCase()}. All five pages show the new button.`,
  done: (byHand: number) =>
    `1 edit, 5 pages updated. By hand it takes ${byHand} edits. The change traveled from the atom up to every page.`,
};

/* Fix, part C: sort */

export type SortId = "avatar" | "commentBox" | "comments" | "login";
export type Level = "atom" | "molecule" | "organism" | "template" | "page";

export const sortItems: (Item & { id: SortId })[] = [
  {
    id: "commentBox",
    label: "Comment box",
    detail: "Avatar, textarea, button",
  },
  { id: "login", label: "Login layout", detail: "With placeholder text" },
  { id: "avatar", label: "Avatar", detail: "A circle with initials" },
  {
    id: "comments",
    label: "Comments section",
    detail: "Comment box, list, sorting",
  },
];

export const sortGroups: (Choice & { value: Level })[] = [
  { value: "atom", label: "Atom", description: "Can't be split usefully" },
  { value: "molecule", label: "Molecule", description: "A few atoms, one job" },
  { value: "organism", label: "Organism", description: "A whole section" },
  {
    value: "template",
    label: "Template",
    description: "A page layout without real content",
  },
  { value: "page", label: "Page", description: "A layout with real content" },
];

export interface SortRule {
  answer: Level;
  right: string;
  /** A second answer that is also fine. */
  alsoFine?: { level: Level; note: string };
  wrong: Partial<Record<Level, string>>;
}

const avatarTooBig =
  "An avatar can't be split into smaller useful parts. Someone who needs a small part won't look here, and builds a second avatar.";
const sectionTooSmall =
  "This is a whole section: a comment box, a list and sorting. Treated as one small part, it brings the full list to every place that only needs the box.";
const layoutTooSmall =
  "This arranges a whole page. Treated as a part, it ends up squeezed inside another page.";

export const sortRules: Record<SortId, SortRule> = {
  avatar: {
    answer: "atom",
    right: "Split an avatar, and nothing useful is left.",
    wrong: {
      molecule: avatarTooBig,
      organism: avatarTooBig,
      template: avatarTooBig,
      page: avatarTooBig,
    },
  },
  commentBox: {
    answer: "molecule",
    right: "Three atoms work together on one job: writing a comment.",
    alsoFine: {
      level: "organism",
      note: "Fair choice. Teams disagree here. We call it a molecule because it does one job.",
    },
    wrong: {
      atom: "It has an avatar, a textarea and a button inside. Treated as one atom, its button is a copy that misses the next Button update.",
      template:
        "A template arranges a whole page. This box is one part of a page, and other pages would have to copy it.",
      page: "A page is a full screen with real content. This box is one part, and other pages would have to copy it.",
    },
  },
  comments: {
    answer: "organism",
    right: "It is a whole section, built from smaller parts.",
    wrong: {
      atom: sectionTooSmall,
      molecule: sectionTooSmall,
      template:
        "A template arranges a whole page. This section sits inside a page, next to other sections.",
      page: "A page is a full screen. This section sits inside a page, next to other sections.",
    },
  },
  login: {
    answer: "template",
    right:
      "It shows where things go. The placeholder text says it isn't a finished page yet.",
    wrong: {
      atom: layoutTooSmall,
      molecule: layoutTooSmall,
      organism:
        "An organism is one section. This arranges the whole screen, so used as a section it would squeeze a full page into another one.",
      page: "The text is still placeholder text. Released as a page, users would read filler words instead of help.",
    },
  },
};

export const sortText = {
  instructions:
    "Sort the four parts. Think about how much each one does, not about the perfect name.",
  legend: "Where does each part belong?",
  sceneLabel: "Simulation: four parts of Plank",
  notSorted: "Not sorted yet",
  wrongTag: (level: string) => `${level}?`,
  describe: (tags: string[]) => `Four parts of Plank. ${tags.join(". ")}.`,
  comment: "Can we move the date?",
  commentAuthor: "Asha",
  reply: "Yes, Friday works.",
  replyAuthor: "Leo",
  newest: "Newest first",
  send: "Send",
  write: "Write a comment",
  loginTitle: "Title goes here",
  loginText: "Placeholder text",
  loginButton: "Button",
};

export const parts = {
  assemble: "Build a page from small parts",
  edit: "Change one atom",
  sort: "Sort the parts",
};
