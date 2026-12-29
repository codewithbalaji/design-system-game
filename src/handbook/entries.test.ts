import { describe, expect, it } from "vitest";
import { entries, getEntry } from "./entries";
import { groups } from "./groups";
import { COMPONENT_IDS, HANDBOOK_IDS, type HandbookId } from "./ids";

const MAX_DEFINITION = 30;
const wordCount = (text: string) => text.trim().split(/\s+/).length;
const allText = (id: HandbookId) => {
  const { term, definition, why, example, keywords, points } = getEntry(id);
  return [term, definition, why, example, ...keywords, ...(points ?? [])]
    .join(" ")
    .toLowerCase();
};

/** Appendix A of SPEC.md: every topic, the entries for it, and what they must mention. */
const APPENDIX_A: [topic: string, ids: HandbookId[], mentions?: string[]][] = [
  ["What is a design system", ["design-system"]],
  ["Need for a design system", ["why-design-systems"]],
  ["System vs library", ["design-system-vs-component-library"]],
  ["Atomic Design", ["atomic-design"], ["brad frost"]],
  ["Stakeholders", ["stakeholders"]],
  [
    "Terms",
    [
      "component",
      "component-library",
      "design-language",
      "governance",
      "guidelines",
      "pattern",
      "pilot",
      "token",
      "ui-kit",
    ],
  ],
  [
    "Design system examples",
    ["design-system-examples"],
    ["material", "carbon", "polaris", "atlassian"],
  ],
  ["Starting", ["from-scratch", "from-existing-design"]],
  ["Existing design process", ["existing-design-process"]],
  [
    "Visual audit",
    ["visual-audit", "design-elements"],
    ["icons", "sizing", "visual forms", "color", "spaces", "typography"],
  ],
  [
    "Identify components",
    ["identify-components"],
    ["avatar", "banner", "badge", "card", "button", "dropdown", "form"],
  ],
  ["Experiments", ["experiments"], ["a/b"]],
  ["Regional requirements", ["regional-requirements"]],
  ["Documenting the audit", ["documenting-the-audit"]],
  ["Vision and principles", ["vision", "design-principles"]],
  [
    "Words",
    ["tone-of-voice", "terminology", "writing-guidelines", "microcopy"],
  ],
  [
    "Logo",
    ["logo"],
    ["monochrome", "small use", "placement", "usage", "file formats"],
  ],
  ["Accessibility guidelines", ["accessibility-guidelines"]],
  ["User onboarding guidelines", ["onboarding-guidelines"]],
  [
    "Color",
    ["color", "functional-colors", "dark-mode", "contrast"],
    ["guidelines", "accessibility"],
  ],
  ["Layout", ["layout-units", "grid", "breakpoints", "spacing"]],
  [
    "Typography",
    ["typography", "responsive-type", "font-performance"],
    ["grid", "readability", "guidelines", "performance"],
  ],
  [
    "Iconography",
    ["iconography", "icon-naming", "reserved-icons", "trash-icon"],
    ["accessibility", "style", "grid", "sizes", "keywords", "guidelines"],
  ],
  ["Core components", ["component-states", ...COMPONENT_IDS]],
  [
    "Design tooling",
    [
      "design-editor",
      "design-plugins",
      "version-control",
      "contribution-guidelines",
    ],
  ],
  [
    "Catalog, documentation, code style",
    ["component-catalog", "documentation", "code-style"],
  ],
  ["Testing", ["unit-testing", "accessibility-testing"]],
  ["Versioning", ["semantic-versioning", "release-strategy"]],
  ["Commits and pull requests", ["commit-guidelines", "pr-templates"]],
  ["Planning", ["task-management", "ticketing", "milestones", "roadmap"]],
  [
    "Analytics and logging",
    ["component-analytics", "tooling-analytics", "service-metrics", "logging"],
    ["health"],
  ],
  [
    "Community",
    ["community-meetings", "communication-channel", "open-hours", "faqs"],
  ],
];

describe("Handbook entries", () => {
  it("defines every id exactly once", () => {
    const ids = entries.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.sort()).toEqual([...HANDBOOK_IDS].sort());
  });

  it("uses every term once", () => {
    const terms = entries.map(({ term }) => term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
  });

  it("puts every entry in exactly one group", () => {
    const grouped = groups.flatMap((group) => group.entries);
    expect([...grouped].sort()).toEqual([...HANDBOOK_IDS].sort());
  });

  it.each(entries)("$id is complete and short", (entry) => {
    expect(wordCount(entry.definition)).toBeLessThanOrEqual(MAX_DEFINITION);
    for (const text of [
      entry.term,
      entry.definition,
      entry.why,
      entry.example,
    ]) {
      expect(text.trim()).not.toBe("");
    }
    expect(entry.keywords.length).toBeGreaterThan(0);
    expect(entry.related.length).toBeGreaterThan(0);
    expect(entry.related).not.toContain(entry.id);
    expect(new Set(entry.related).size).toBe(entry.related.length);
    for (const level of entry.levels) {
      expect(level).toBeGreaterThanOrEqual(1);
      expect(level).toBeLessThanOrEqual(15);
    }
    for (const { url } of entry.links ?? []) {
      expect(new URL(url).protocol).toBe("https:");
    }
  });

  it("covers all 20 components with advice", () => {
    expect(COMPONENT_IDS).toHaveLength(20);
    for (const id of COMPONENT_IDS) {
      expect(getEntry(id).useWhen, id).toBeTruthy();
      expect(getEntry(id).avoidWhen, id).toBeTruthy();
    }
  });
});

describe("Appendix A", () => {
  it.each(APPENDIX_A)("covers %s", (_topic, ids, mentions = []) => {
    const text = ids.map(allText).join(" ");
    for (const word of mentions) expect(text).toContain(word);
  });

  it("accounts for every entry", () => {
    const covered = new Set(APPENDIX_A.flatMap(([, ids]) => ids));
    expect([...covered].sort()).toEqual([...HANDBOOK_IDS].sort());
  });
});
