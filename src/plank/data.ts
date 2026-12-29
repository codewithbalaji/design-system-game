/** Sample data and UI copy of the simulated app. Every name and number is fictional. */
import type { LookFlag, PlankLook } from "./look";

/** The same text before and after Plank is fixed. */
export interface Copy {
  messy: string;
  fixed: string;
}

export const say = (isFixed: boolean, copy: Copy) =>
  isFixed ? copy.fixed : copy.messy;

const copy = (messy: string, fixed: string): Copy => ({ messy, fixed });

export type PlankScreen =
  "projects" | "detail" | "create" | "settings" | "checkout";

export const SCREEN_NAMES: Record<PlankScreen, string> = {
  projects: "Projects list",
  detail: "Project detail",
  create: "Create project form",
  settings: "Settings",
  checkout: "Checkout",
};

export type Status = "onTrack" | "late" | "notStarted" | "done";

export const PEOPLE = ["Asha", "Leo", "Tomas", "Yuki"] as const;
export type Person = (typeof PEOPLE)[number];

export interface Project {
  name: string;
  status: Status;
  statusText: Copy;
  due: Copy;
  progress: number;
  people: Person[];
  openLabel: Copy;
  deleteLabel: Copy;
}

export const PROJECTS: Project[] = [
  {
    name: "Website refresh",
    status: "onTrack",
    statusText: copy("In progress", "On track"),
    due: copy("28/12/2026", "28 Dec 2026"),
    progress: 60,
    people: ["Asha", "Leo"],
    openLabel: copy("Open", "Open project"),
    deleteLabel: copy("Remove", "Delete"),
  },
  {
    name: "Mobile app",
    status: "late",
    statusText: copy("Overdue", "Late"),
    due: copy("12/18/2026", "18 Dec 2026"),
    progress: 35,
    people: ["Tomas", "Yuki"],
    openLabel: copy("VIEW", "Open project"),
    deleteLabel: copy("Trash", "Delete"),
  },
  {
    name: "Hiring plan",
    status: "onTrack",
    statusText: copy("WIP", "On track"),
    due: copy("Jan 15", "15 Jan 2027"),
    progress: 80,
    people: ["Yuki"],
    openLabel: copy("Go", "Open project"),
    deleteLabel: copy("Delete", "Delete"),
  },
  {
    name: "Office move",
    status: "notStarted",
    statusText: copy("Pending", "Not started"),
    due: copy("2027-02-01", "1 Feb 2027"),
    progress: 0,
    people: ["Leo", "Asha"],
    openLabel: copy("Details", "Open project"),
    deleteLabel: copy("Remove", "Delete"),
  },
];

export interface Task {
  name: string;
  status: Status;
  statusText: Copy;
  due: Copy;
  person: Person;
}

export const TASKS: Task[] = [
  {
    name: "Write the new home page",
    status: "done",
    statusText: copy("Complete", "Done"),
    due: copy("12/14/2026", "14 Dec 2026"),
    person: "Asha",
  },
  {
    name: "Publish the test site",
    status: "late",
    statusText: copy("Failed", "Late"),
    due: copy("18/12/2026", "18 Dec 2026"),
    person: "Leo",
  },
  {
    name: "Check every page on a phone",
    status: "onTrack",
    statusText: copy("Ongoing", "On track"),
    due: copy("Dec 22", "22 Dec 2026"),
    person: "Tomas",
  },
];

export const PLANS = [
  { name: "Solo", price: "4 credits a month" },
  { name: "Team", price: "9 credits a month" },
  { name: "Studio", price: "19 credits a month" },
] as const;
export const SELECTED_PLAN = "Team";

export const EMAIL_TOPICS = [
  { name: copy("Notifs: tasks", "Task updates"), on: true },
  { name: copy("Weekly digest mail", "Weekly summary"), on: true },
  { name: copy("Mktg", "Product news"), on: false },
];

export const UI = {
  app: {
    name: "Plank",
    projects: "Projects",
    settings: "Settings",
    dismiss: "OK",
  },
  projects: {
    title: copy("Project List", "Projects"),
    intro: copy("4 items", "4 projects, 1 late"),
    search: copy("Search...", "Search projects"),
    searchButton: copy("Go", "Search"),
    create: copy("+ ADD NEW", "New project"),
    due: copy("Deadline:", "Due"),
    trial: "Your trial ends in 3 days",
    trialAction: copy("Upgrade!", "Choose a plan"),
    copied: "Link copied",
  },
  detail: {
    intro: copy("Assigned: Asha, Leo", "Owned by Asha and Leo"),
    tasks: copy("To-dos", "Tasks"),
    edit: copy("Modify", "Edit project"),
    remove: copy("Trash", "Delete project"),
    syncProblem: copy(
      "Sync failed. Error code 5021.",
      "We couldn't save your last change. Check your connection, then try again.",
    ),
    copied: "Link copied",
  },
  create: {
    title: copy("Add item", "Create project"),
    name: copy("Title", "Project name"),
    nameValue: "Office move",
    due: copy("Deadline", "Due date"),
    dueValue: copy("02/01/27", "1 Feb 2027"),
    invite: copy("E-mail", "Invite someone by email"),
    inviteValue: "tomas@",
    inviteError: copy(
      "Invalid input",
      "Enter a valid email, like name@example.com",
    ),
    submit: copy("Submit", "Create project"),
    cancel: copy("ABORT", "Cancel"),
    saved: "Draft saved",
  },
  settings: {
    title: copy("Prefs", "Settings"),
    profile: copy("User info", "Profile"),
    name: copy("Display Name", "Name"),
    nameValue: "Yuki",
    email: copy("E-mail addr.", "Email"),
    emailValue: "yuki@example.com",
    display: copy("Theme", "Display"),
    darkMode: copy("Night theme", "Dark mode"),
    on: "On",
    off: "Off",
    topics: copy("Mail", "Email topics"),
    save: copy("OK", "Save changes"),
    saved: "Profile saved",
  },
  checkout: {
    title: copy("Payment", "Upgrade your plan"),
    plans: copy("Select tier", "Choose a plan"),
    card: copy("CC no.", "Card number"),
    cardValue: "0000 0000 0000 0000",
    error: copy(
      "Transaction failed. Error code 5021.",
      "Payment failed. You haven't been charged. Try again or use another card.",
    ),
    pay: copy("Submit", "Pay 9 credits"),
    paying: "Paying...",
    cancel: copy("Go back", "Cancel"),
    outage: "Payments are slow today. We're working on it.",
  },
} as const;

const LOOK_PHRASES: Record<LookFlag, string> = {
  buttons: "matching buttons",
  brandColor: "one brand color",
  messages: "messages that fit their purpose",
  search: "one shared search box",
  audit: "one date format and a clear Delete button",
  copy: "clear wording",
  color: "readable colors, with status shown in words",
  spacing: "even spacing",
  type: "four text sizes and one icon style",
  componentStates: "visible selected, focus and loading states",
};

/** Text version of the preview for people who can't see it. */
export function describePlank(screen: PlankScreen, look: PlankLook): string {
  const list = (isFixed: boolean) =>
    (Object.keys(LOOK_PHRASES) as LookFlag[])
      .filter((flag) => look[flag] === isFixed)
      .map((flag) => LOOK_PHRASES[flag])
      .join("; ");
  const fixed = list(true);
  const missing = list(false);
  const start = `Preview of the ${SCREEN_NAMES[screen]} screen in Plank.`;

  if (!fixed)
    return `${start} Nothing matches yet: buttons, blues, dates, wording, spacing, text sizes and icons all differ.`;
  if (!missing)
    return `${start} It looks consistent, readable and calm. It has ${fixed}.`;
  return `${start} Plank now has ${fixed}. Still missing: ${missing}.`;
}
