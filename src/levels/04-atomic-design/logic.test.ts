import { describe, expect, it } from "vitest";
import {
  builds,
  sortGroups,
  sortItems,
  sortRules,
  type Build,
} from "./content";
import {
  checkBuild,
  checkSort,
  isFull,
  isPageFixed,
  place,
  remove,
  type Placed,
} from "./logic";

const solve = (build: Build) =>
  build.slots.reduce((placed, slot) => place(placed, slot.id, slot.answer), {});

describe("assembling", () => {
  it.each(builds)("$id: the right pieces pass", (build) => {
    expect(isFull(build, {})).toBe(false);
    expect(isFull(build, solve(build))).toBe(true);
    expect(checkBuild(build, solve(build))).toEqual({
      correct: true,
      text: build.done,
    });
  });

  it.each(builds)(
    "$id: every piece that doesn't belong explains itself",
    (build) => {
      const answers = build.slots.map((slot) => slot.answer);
      const strangers = build.tray.filter((piece) => !answers.includes(piece));
      expect(strangers).not.toHaveLength(0);
      for (const stranger of strangers)
        for (const slot of build.slots) {
          const result = checkBuild(
            build,
            place(solve(build), slot.id, stranger),
          );
          expect(result.correct).toBe(false);
          expect(result.text).toBe(build.wrongPiece[stranger]);
          expect(result.text).toBeTruthy();
        }
    },
  );

  it.each(builds)("$id: swapped pieces fail", (build) => {
    const [first, second] = build.slots.map((slot) => slot.id);
    const solved: Placed = solve(build);
    const placed: Placed = {
      ...solved,
      [String(first)]: solved[String(second)],
      [String(second)]: solved[String(first)],
    };
    expect(checkBuild(build, placed)).toEqual({
      correct: false,
      text: build.mixedUp,
    });
  });

  it.each(builds)("$id: the tray holds every answer", (build) => {
    for (const slot of build.slots) expect(build.tray).toContain(slot.answer);
  });

  it("keeps a piece in one slot at a time", () => {
    const placed = place(place({}, "a", "label"), "b", "label");
    expect(placed).toEqual({ b: "label" });
    expect(remove(placed, "b")).toEqual({});
  });
});

describe("sorting", () => {
  it.each(sortItems)(
    "$label: its answer passes, others explain why",
    ({ id }) => {
      const rule = sortRules[id];
      for (const { value } of sortGroups) {
        const result = checkSort(id, value);
        expect(result.text).toBeTruthy();
        expect(result.correct).toBe(
          value === rule.answer || value === rule.alsoFine?.level,
        );
      }
    },
  );

  it("accepts the comment box as an organism, with a note", () => {
    expect(checkSort("commentBox", "organism")).toEqual({
      correct: true,
      text: "Fair choice. Teams disagree here. We call it a molecule because it does one job.",
    });
  });
});

it("a page is fixed after all three edits", () => {
  expect(isPageFixed(["label", "color"])).toBe(false);
  expect(isPageFixed(["corners", "label", "color"])).toBe(true);
});
