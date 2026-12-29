import type { LevelContent } from "@/game/types";

/** Test levels for the engine and shell. They are never part of the game (docs/decisions.md, 3). */
function testLevel(id: number, title: string): LevelContent {
  return {
    id,
    slug: `test-level-${id}`,
    chapter: 1,
    title,
    minutes: 1,
    brief: {
      from: "mira",
      text: "This is a test level. It checks that every phase works.",
    },
    struggleOutro: "That was the slow way. Here is the tool you were missing.",
    concept: {
      name: "Test concept",
      text: "One shared value updates everything that uses it.",
    },
    withoutThis: "Every change is made many times.",
    takeaway: "Change it once, and it changes everywhere.",
    hints: ["Think about sharing.", "Pick the shared value."],
    recall: {
      question: "Where should a repeated value live?",
      correct: "In one place",
      wrong: ["In every file", "Nowhere"],
      why: "One place means one change.",
    },
    code: [
      {
        label: "Token",
        language: "css",
        source: ":root {\n  --color-primary: blue;\n}",
      },
    ],
    meters: { consistency: 8, accessibility: 2, speed: 6 },
    handbook: [],
  };
}

export const firstTestLevel = testLevel(1, "Test level one");
export const secondTestLevel = testLevel(2, "Test level two");

export const sceneText = {
  struggle: "Turn on every switch by hand.",
  struggleAction: "Turn on",
  fix: "Choose how to change every screen.",
  options: [
    { value: "shared", label: "Change the shared value" },
    { value: "each", label: "Change each screen" },
  ],
  check: "Check",
  wrong:
    "Two screens were missed, because each one keeps its own value. Try again.",
  scene: "Test scene",
  visual: "One value, many screens",
};
