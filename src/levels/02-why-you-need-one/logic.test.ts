import { afterEach, describe, expect, it, vi } from "vitest";
import { screens, sizes, teams } from "./content";
import { clearHandEdits, readHandEdits, saveHandEdits } from "./handEdits";
import {
  checkSize,
  finishState,
  formatTime,
  handResult,
  typicalResult,
} from "./logic";

it("has 12 screens with different names", () => {
  expect(new Set(screens.map(({ name }) => name)).size).toBe(12);
});

it("counts the hidden places and the screens left over as missed", () => {
  expect(typicalResult).toEqual({ edits: 12, missed: 2 });
  expect(handResult(5)).toEqual({ edits: 5, missed: 9 });
});

it("offers to skip after 5 screens and to finish after 12", () => {
  expect(finishState(4)).toBe("tooEarly");
  expect(finishState(5)).toBe("canSkip");
  expect(finishState(11)).toBe("canSkip");
  expect(finishState(12)).toBe("canFinish");
});

it("formats time", () => {
  expect(formatTime(0)).toBe("0:00");
  expect(formatTime(65)).toBe("1:05");
});

describe("checkSize", () => {
  it.each([
    ["event", "library"],
    ["solo", "tokens"],
    ["company", "full"],
  ])("%s fits %s and nothing else", (id, answer) => {
    const team = teams.find((other) => other.id === id);
    if (!team) throw new Error("No such team");
    for (const { value } of sizes) {
      const feedback = checkSize(team, value);
      expect(feedback.correct).toBe(value === answer);
      expect(feedback.text).not.toBe("");
      // The bars in the scene must tell the same story as the takeaway.
      const { saved, upkeep } = team.outcomes[value];
      expect(saved > upkeep).toBe(value === answer);
    }
  });
});

describe("hand edits", () => {
  afterEach(clearHandEdits);

  it("keeps the count, and forgets it when a new try starts", () => {
    expect(readHandEdits()).toBeNull();
    saveHandEdits(7);
    expect(readHandEdits()).toBe(7);
    clearHandEdits();
    expect(readHandEdits()).toBeNull();
  });

  it("reads the count after a refresh and ignores nonsense", async () => {
    saveHandEdits(9);
    vi.resetModules();
    const refreshed = await import("./handEdits");
    expect(refreshed.readHandEdits()).toBe(9);
    sessionStorage.setItem("design-system-game:level-2-edits", "many");
    expect(refreshed.readHandEdits()).toBeNull();
  });

  it("works without storage", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    saveHandEdits(6);
    expect(readHandEdits()).toBe(6);
  });
});
