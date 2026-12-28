import { COMPONENT_IDS, type HandbookId } from "./ids";

export interface HandbookGroup {
  /** Also the anchor: `/handbook#group-basics`. */
  id: `group-${string}`;
  title: string;
  intro: string;
  entries: readonly HandbookId[];
}

/** The order of the page. Every entry belongs to exactly one group. */
export const groups: HandbookGroup[] = [
  {
    id: "group-basics",
    title: "The basics",
    intro: "What a design system is, and when it is worth having.",
    entries: [
      "design-system",
      "why-design-systems",
      "component-library",
      "design-system-vs-component-library",
      "atomic-design",
      "stakeholders",
      "design-system-examples",
    ],
  },
  {
    id: "group-words",
    title: "Shared words",
    intro: "Terms that teams mix up most often.",
    entries: [
      "token",
      "component",
      "pattern",
      "guidelines",
      "governance",
      "ui-kit",
      "pilot",
      "design-language",
    ],
  },
  {
    id: "group-audit",
    title: "Starting and auditing",
    intro: "How to begin, and how to find out what you already have.",
    entries: [
      "from-scratch",
      "from-existing-design",
      "existing-design-process",
      "visual-audit",
      "design-elements",
      "identify-components",
      "experiments",
      "regional-requirements",
      "documenting-the-audit",
    ],
  },
  {
    id: "group-voice",
    title: "Brand and words",
    intro: "How the product decides, looks and sounds.",
    entries: [
      "vision",
      "design-principles",
      "tone-of-voice",
      "terminology",
      "writing-guidelines",
      "microcopy",
      "onboarding-guidelines",
      "logo",
    ],
  },
  {
    id: "group-color",
    title: "Accessibility and color",
    intro: "Making sure everyone can see and use it, in every theme.",
    entries: [
      "accessibility-guidelines",
      "color",
      "functional-colors",
      "contrast",
      "dark-mode",
    ],
  },
  {
    id: "group-layout",
    title: "Layout",
    intro: "Where things go, and how much space they get.",
    entries: ["layout-units", "spacing", "grid", "breakpoints"],
  },
  {
    id: "group-type",
    title: "Type and icons",
    intro: "Readable text, and icons with one clear meaning.",
    entries: [
      "typography",
      "responsive-type",
      "font-performance",
      "iconography",
      "icon-naming",
      "reserved-icons",
      "trash-icon",
    ],
  },
  {
    id: "group-building",
    title: "Building and releasing",
    intro: "Tools and habits that make change safe.",
    entries: [
      "component-states",
      "design-editor",
      "design-plugins",
      "component-catalog",
      "documentation",
      "code-style",
      "unit-testing",
      "accessibility-testing",
      "version-control",
      "commit-guidelines",
      "pr-templates",
      "contribution-guidelines",
      "semantic-versioning",
      "release-strategy",
    ],
  },
  {
    id: "group-running",
    title: "Running the system",
    intro: "Planning, measuring and helping people after launch.",
    entries: [
      "roadmap",
      "milestones",
      "task-management",
      "ticketing",
      "component-analytics",
      "tooling-analytics",
      "service-metrics",
      "logging",
      "community-meetings",
      "communication-channel",
      "open-hours",
      "faqs",
    ],
  },
  {
    id: "group-components",
    title: "Component guide",
    intro: "Try each part, and see when to use it and when not to.",
    entries: COMPONENT_IDS,
  },
];
