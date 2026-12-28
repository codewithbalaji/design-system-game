import { describe, expect, it } from "vitest";
import {
  modalText,
  people,
  questions,
  roles,
  struggleText,
  type PersonId,
  type RoleId,
} from "./content";
import {
  assign,
  checkMatch,
  describeModal,
  isCovered,
  missingRoles,
  rolesOf,
  toggleSeat,
  tryModal,
  type Assignment,
} from "./logic";

const all = roles.map((role) => role.id);

describe("the modal", () => {
  it("shows the defect of every missing role", () => {
    for (const role of roles) {
      expect(describeModal([role.id])).toContain(role.defect);
      const covered = all.filter((id) => id !== role.id);
      expect(missingRoles(covered)).toEqual([role]);
    }
    expect(describeModal([])).toBe(modalText.complete);
  });

  it("reacts to pressing the button and Tab", () => {
    const { outcomes } = struggleText;
    expect(tryModal("button", ["frontend", "writer"])).toBe(outcomes.picture);
    expect(tryModal("button", ["writer"])).toBe(outcomes.vague);
    expect(tryModal("button", [])).toBe(outcomes.works);
    expect(tryModal("tab", ["accessibility"])).toBe(outcomes.focusBehind);
    expect(tryModal("tab", ["frontend"])).toBe(outcomes.noFocus);
    expect(tryModal("tab", ["writer"])).toBe(
      "Focus moves to Cancel, inside the modal. This part works.",
    );
    expect(tryModal("tab", [])).toBe(outcomes.focusInside("Keep project"));
  });
});

it("has two seats", () => {
  expect(toggleSeat([], "brand")).toEqual(["brand"]);
  expect(toggleSeat(["brand", "writer"], "designer")).toBeNull();
  expect(toggleSeat(["brand", "writer"], "brand")).toEqual(["writer"]);
});

describe("assigning", () => {
  function give(pairs: [RoleId, PersonId][]) {
    let assignment: Assignment = {};
    for (const [role, person] of pairs) {
      const result = assign(assignment, role, person);
      if ("blocked" in result) throw new Error(result.blocked);
      assignment = result.assignment;
    }
    return assignment;
  }

  it("accepts any split that covers all seven", () => {
    for (const shift of [0, 1, 2]) {
      const pairs = all.map((role, index): [RoleId, PersonId] => [
        role,
        people[(index + shift) % 3]?.id ?? "mira",
      ]);
      expect(isCovered(give(pairs.slice(1)))).toBe(false);
      expect(isCovered(give(pairs))).toBe(true);
    }
  });

  it("blocks a fourth role and a repeated one", () => {
    const full = give([
      ["designer", "dev"],
      ["frontend", "dev"],
      ["brand", "dev"],
    ]);
    expect(assign(full, "writer", "dev")).toEqual({ blocked: "full" });
    expect(assign(full, "brand", "dev")).toEqual({ blocked: "alreadyHas" });
  });

  it("moves a role from one person to another", () => {
    const moved = assign({ brand: "dev" }, "brand", "isha");
    expect(moved).toEqual({ assignment: { brand: "isha" } });
    expect(rolesOf({ brand: "isha" }, "dev")).toEqual([]);
  });
});

it.each(questions)("$label goes to one role", ({ id, answer, right }) => {
  expect(checkMatch(id, answer)).toEqual({ correct: true, text: right });
  for (const role of all.filter((other) => other !== answer)) {
    const result = checkMatch(id, role);
    expect(result.correct).toBe(false);
    expect(result.text).toBeTruthy();
  }
});
