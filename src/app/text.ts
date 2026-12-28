/** Text of the app frame and pages. Level text lives with each level. */
export const appText = {
  skipLink: "Skip to content",
  nav: { label: "Main", levels: "Levels", settings: "Settings" },
  notices: {
    storageTitle: "Progress won't be kept",
    storage:
      "This browser is blocking storage. You can still play, but closing the page loses your progress.",
    corruptTitle: "We couldn't read your saved progress",
    corrupt:
      "You're starting fresh. A backup of the old save is still in this browser.",
  },
  crash: {
    title: "Something broke in the game",
    body: "Your saved progress is safe. Reload the page to continue.",
    action: "Reload the page",
  },
  home: {
    start: "Start",
    continue: "Continue",
    allLevels: "See all levels",
    plank: "Plank right now",
  },
  levels: {
    title: "Levels",
    description: "All chapters and levels, with your stars.",
    empty: "This build has no levels in it yet.",
    locked: "Locked",
    open: "Open",
    done: "Done",
    chapter: (id: number) => `Chapter ${id}`,
    level: (id: number, title: string) => `Level ${id}: ${title}`,
    minutes: (count: number) => `About ${count} min`,
    finishFirst: (id: number) => `Finish level ${id} first`,
  },
  locked: {
    title: (id: number) => `Level ${id} is locked`,
    body: "Levels build on each other. Finish this one first:",
  },
  notFound: {
    title: "Page not found",
    body: "Nothing lives at this address.",
    home: "Back to Home",
  },
  settings: {
    title: "Settings",
    description: "Change the theme and motion.",
    theme: "Theme",
    themes: { system: "Match my device", light: "Light", dark: "Dark" },
    motion: "Motion",
    motions: { system: "Match my device", on: "Reduce motion" },
    motionHint: "Changes show their end state right away.",
  },
};
