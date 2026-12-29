import type { Feedback, FirstTries } from "@/game/interactions/types";
import type { Stars } from "@/game/types";
import {
  breakingText,
  checklistText,
  releaseText,
  toolsText,
  type ChangeId,
  type JobId,
  type ReleaseId,
  type TeamId,
  type ToolId,
} from "./content";

export function nextVersion(version: string, release: ReleaseId): string {
  const [major = 0, minor = 0, patch = 0] = version.split(".").map(Number);
  if (release === "major") return `${major + 1}.0.0`;
  if (release === "minor") return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

export function checkRelease(itemId: string, target: string): Feedback {
  const change = itemId as ChangeId;
  const release = target as ReleaseId;
  return {
    correct: releaseText.answers[change] === release,
    text: releaseText.feedback[change][release],
  };
}

export type TeamStatus = keyof typeof releaseText.status;

const SIZE: Record<ReleaseId, number> = { patch: 0, minor: 1, major: 2 };

/** A number that is too small surprises teams. One that is too big makes them wait. */
export function teamStatus(change: ChangeId, release: ReleaseId): TeamStatus {
  const answer = releaseText.answers[change];
  if (release === answer) return answer === "major" ? "guided" : "updated";
  if (SIZE[release] > SIZE[answer]) return "waiting";
  // Something new is no surprise on screen. It just goes unnoticed.
  return answer === "minor" ? "unaware" : "surprised";
}

/** What is different on a team's screen after the release. */
export type ScreenEffect =
  | "none"
  | "outline"
  | "icon"
  | "unstyled"
  | "secondary"
  | "tooltip"
  | "missing";

export function screenEffect(
  team: TeamId,
  change: ChangeId,
  release: ReleaseId,
): ScreenEffect {
  const status = teamStatus(change, release);
  if (status === "waiting" || status === "guided") return "none";
  switch (change) {
    case "outline":
      return "outline";
    // Only Billing uses the new parts, and only when the number announces them.
    case "icon":
    case "tooltip":
      return team === "billing" && release === "minor" ? change : "none";
    case "rename":
      return "unstyled";
    case "default":
      return "secondary";
    case "banner":
      return "missing";
  }
}

/** Level 14's own star rule. The shell still limits an attempt with a hint to 2. */
export function starsFor({ firstTry, total }: FirstTries): Stars {
  if (firstTry === total) return 3;
  return firstTry >= total - 1 ? 2 : 1;
}

export function checkTool(itemId: string, target: string): Feedback {
  const tool = itemId as ToolId;
  const answer: JobId = toolsText.answers[tool];
  if (answer === target)
    return { correct: true, text: toolsText.correct[tool] };
  return {
    correct: false,
    text: `${toolsText.does[tool]} It can't do this job. Meanwhile: ${lowerFirst(toolsText.missed[target as JobId])}`,
  };
}

const lowerFirst = (text: string) =>
  text.charAt(0).toLowerCase() + text.slice(1);

export function checkChecklist(values: string[]): Feedback {
  // The two bad rules first: they feel right, so they need the explanation most.
  const problem =
    checklistText.extra.find(({ id }) => values.includes(id)) ??
    checklistText.missing.find(({ id }) => !values.includes(id));
  if (problem) return { correct: false, text: problem.text };
  return { correct: true, text: checklistText.correct };
}

/** How many steps are right, counted from the first one. */
export function correctFromStart(ids: string[]): number {
  const wrong = breakingText.answer.findIndex((id, index) => ids[index] !== id);
  return wrong === -1 ? breakingText.answer.length : wrong;
}

export function checkBreaking(ids: string[]): Feedback {
  const problem = breakingText.wrong[correctFromStart(ids)];
  return problem === undefined
    ? { correct: true, text: breakingText.correct }
    : { correct: false, text: problem };
}
