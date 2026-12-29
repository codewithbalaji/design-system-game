import type { MeterName, Phase, Stars } from "@/game/types";

const count = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`;

/** Text of the level shell. The text of each level lives in its `content.ts`. */
export const shellText = {
  levelTitle: (id: number, title: string) => `Level ${id}: ${title}`,
  backToLevels: "Back to levels",
  progress: "Level progress",
  phases: {
    brief: "Brief",
    struggle: "Try it",
    concept: "Concept",
    fix: "Fix",
    result: "Result",
  } satisfies Record<Phase, string>,
  brief: {
    heading: (name: string) => `Message from ${name}`,
    start: "Take a look",
    skip: "Skip to the fix",
  },
  struggle: { heading: "Try it first", skip: "Skip this part" },
  outro: { heading: "Why that was hard", next: "Continue" },
  concept: { unlocked: "New concept", next: "Fix it" },
  fix: { heading: "Fix it" },
  scenes: {
    loading: "Loading this part",
    failedTitle: "This part didn't load",
    failed:
      "Your progress is safe. Check your connection and try again. If it still fails, reload the page.",
    retry: "Try again",
  },
  crash: {
    title: "This level stopped working",
    body: "Your stars are safe. Restart the level, or go back and pick another one.",
    restart: "Restart level",
  },
  hints: {
    heading: "Hints",
    cost: "Using a hint limits this attempt to 2 stars.",
    used: "You used a hint, so this attempt can earn up to 2 stars.",
    first: "Show a hint",
    second: "Show the second hint",
    label: (number: number) => `Hint ${number}`,
  },
  code: { toggle: "See the code" },
  beforeAfter: { before: "Before", after: "After" },
  result: {
    heading: "What changed",
    without: "Without this",
    takeaway: "Remember this",
    next: (title: string) => `Next level: ${title}`,
    last: "That was the last level.",
    finish: "See how Plank turned out",
    handbook: "Read more in the Handbook",
    playAgain: "Play again",
    playFixAgain: "Play the fix again",
  },
  recall: {
    heading: "Check yourself",
    note: "This doesn't change your stars.",
    check: "Check answer",
    right: "That's right",
    wrong: (answer: string) => `It's not “${answer}”`,
    retry: "Choose another answer.",
  },
  stars: {
    heading: "Your stars",
    earned: (stars: Stars) => `${stars} of 3 stars`,
    best: (stars: Stars) => `Your best is still ${stars} of 3 stars.`,
    perfect: "No mistakes and no hints. That's as good as it gets.",
    hint: "You used a hint, which limits an attempt to 2 stars.",
    mistakes: (mistakes: number) =>
      `You made ${count(mistakes, "mistake", "mistakes")}.`,
    threeStars: "Finish with no mistakes and no hints to earn 3.",
    twoStars: "Finish with 2 mistakes or fewer to earn 2.",
    ownRules: "This level has its own star rules.",
  },
  health: {
    heading: "Plank health",
    label: "Simulated scores",
    note: "They show how the game is going and are not real measurements.",
    meters: {
      consistency: "Consistency",
      accessibility: "Accessibility",
      speed: "Speed of change",
    } satisfies Record<MeterName, string>,
    up: (points: number) => `This level adds ${points}`,
    same: "No change",
    announce: (meter: string, points: number) =>
      `This level adds ${points} to ${meter}.`,
  },
};
