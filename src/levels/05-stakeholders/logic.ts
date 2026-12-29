import type { Feedback } from "@/game/interactions/types";
import {
  MAX_ROLES,
  matchText,
  modalText,
  questions,
  roles,
  SEATS,
  struggleText,
  type PersonId,
  type RoleId,
} from "./content";

/** The roles nobody covers, in a fixed order. */
export const missingRoles = (covered: readonly string[]) =>
  roles.filter((role) => !covered.includes(role.id));

export function describeModal(missing: readonly RoleId[]) {
  const defects = roles
    .filter((role) => missing.includes(role.id))
    .map((role) => role.defect);
  return defects.length ? modalText.describe(defects) : modalText.complete;
}

/* Struggle */

/** `null` when both seats are taken. */
export function toggleSeat(picked: RoleId[], role: RoleId): RoleId[] | null {
  if (picked.includes(role)) return picked.filter((other) => other !== role);
  return picked.length < SEATS ? [...picked, role] : null;
}

export function tryModal(action: "button" | "tab", missing: readonly RoleId[]) {
  const { outcomes } = struggleText;
  const isPicture = missing.includes("frontend");
  if (action === "button") {
    if (isPicture) return outcomes.picture;
    return missing.includes("writer") ? outcomes.vague : outcomes.works;
  }
  if (missing.includes("accessibility")) return outcomes.focusBehind;
  if (isPicture) return outcomes.noFocus;
  // The safe choice gets the focus. Its label depends on the content writer.
  const { keep } = modalText;
  return outcomes.focusInside(
    missing.includes("writer") ? keep.vague : keep.clear,
  );
}

/* Fix */

export type Assignment = Partial<Record<RoleId, PersonId>>;

export const rolesOf = (assignment: Assignment, person: PersonId) =>
  roles.filter((role) => assignment[role.id] === person);

export const isCovered = (assignment: Assignment) =>
  roles.every((role) => assignment[role.id] !== undefined);

/** Gives a role to a person, or says why that is not possible. Never a mistake. */
export function assign(
  assignment: Assignment,
  role: RoleId,
  person: PersonId,
): { assignment: Assignment } | { blocked: "alreadyHas" | "full" } {
  if (assignment[role] === person) return { blocked: "alreadyHas" };
  if (rolesOf(assignment, person).length >= MAX_ROLES)
    return { blocked: "full" };
  return { assignment: { ...assignment, [role]: person } };
}

export function checkMatch(questionId: string, roleId: string): Feedback {
  const question = questions.find(({ id }) => id === questionId);
  const role = roles.find(({ id }) => id === roleId);
  if (!question || !role) throw new Error(`No pair: ${questionId}, ${roleId}`);
  return role.id === question.answer
    ? { correct: true, text: question.right }
    : { correct: false, text: matchText.wrong(role, question.still) };
}
