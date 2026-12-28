import { describe, expect, it } from "vitest";
import { breakingText, checklistText, releaseText, toolsText } from "./content";
import {
  checkBreaking,
  checkChecklist,
  checkRelease,
  checkTool,
  nextVersion,
  screenEffect,
  starsFor,
  teamStatus,
} from "./logic";

describe("part A: releases", () => {
  it("counts versions up", () => {
    expect(nextVersion("2.3.4", "patch")).toBe("2.3.5");
    expect(nextVersion("2.3.4", "minor")).toBe("2.4.0");
    expect(nextVersion("2.3.4", "major")).toBe("3.0.0");
  });

  it.each([
    ["outline", "patch"],
    ["icon", "minor"],
    ["rename", "major"],
    ["default", "major"],
    ["tooltip", "minor"],
    ["banner", "major"],
  ])("%s is %s, and the rest explains itself", (change, answer) => {
    for (const { value } of releaseText.types) {
      const result = checkRelease(change, value);
      expect(result.correct).toBe(value === answer);
      expect(result.text).toMatch(value === answer ? /./ : /Billing|Mobile/);
    }
  });

  it("explains that a changed default gives no error", () => {
    const { text } = checkRelease("default", "minor");
    expect(text).toContain("No error appears");
    expect(text).toContain("without a variant");
  });

  it("shows how the teams react", () => {
    expect(teamStatus("outline", "patch")).toBe("updated");
    expect(teamStatus("outline", "major")).toBe("waiting");
    expect(teamStatus("banner", "major")).toBe("guided");
    expect(teamStatus("banner", "patch")).toBe("surprised");
    expect(teamStatus("icon", "patch")).toBe("unaware");
  });

  it("changes the screens to match", () => {
    expect(screenEffect("mobile", "default", "minor")).toBe("secondary");
    expect(screenEffect("mobile", "default", "major")).toBe("none");
    expect(screenEffect("billing", "icon", "minor")).toBe("icon");
    expect(screenEffect("mobile", "icon", "minor")).toBe("none");
    expect(screenEffect("billing", "icon", "patch")).toBe("none");
    expect(screenEffect("billing", "banner", "patch")).toBe("missing");
    expect(screenEffect("billing", "rename", "patch")).toBe("unstyled");
    expect(screenEffect("billing", "tooltip", "minor")).toBe("tooltip");
    expect(screenEffect("billing", "outline", "patch")).toBe("outline");
  });

  it.each([
    [6, 3],
    [5, 2],
    [4, 1],
    [0, 1],
  ])("%i of 6 on the first try gives %i stars", (firstTry, stars) => {
    expect(starsFor({ firstTry, total: 6 })).toBe(stars);
  });
});

describe("part B: tools", () => {
  it.each(toolsText.tools)("$label has one job", ({ id }) => {
    const results = toolsText.jobs.map(({ value }) => checkTool(id, value));
    expect(results.filter((r) => r.correct)).toHaveLength(1);
    expect(checkTool(id, toolsText.answers[id]).correct).toBe(true);
    for (const { text } of results) expect(text).not.toContain("undefined");
  });
});

describe("part C: checklist", () => {
  it("accepts exactly the four good checks", () => {
    expect(checkChecklist(["story", "tests", "keyboard", "dark"]).correct).toBe(
      true,
    );
  });

  const good = ["story", "tests", "keyboard", "dark"];

  it.each(checklistText.missing)(
    "explains life without $id",
    ({ id, text }) => {
      expect(checkChecklist(good.filter((other) => other !== id))).toEqual({
        correct: false,
        text,
      });
    },
  );

  it.each(checklistText.extra)("explains why not $id", ({ id, text }) => {
    expect(checkChecklist([...good, id])).toEqual({ correct: false, text });
  });
});

describe("part D: breaking change", () => {
  it("accepts the right order", () => {
    expect(
      checkBreaking(["announce", "together", "guide", "remove"]).correct,
    ).toBe(true);
  });

  it("does not start solved", () => {
    expect(checkBreaking(breakingText.steps.map((s) => s.id)).correct).toBe(
      false,
    );
  });

  it.each([
    [["remove", "announce", "together", "guide"]],
    [["announce", "guide", "together", "remove"]],
    [["announce", "together", "remove", "guide"]],
  ])("explains %j", (ids) => {
    const result = checkBreaking(ids);
    expect(result.correct).toBe(false);
    expect(result.text.length).toBeGreaterThan(20);
  });
});
