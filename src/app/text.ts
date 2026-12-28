const count = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`;

/** Text of the app frame and pages. Level text lives with each level. */
export const appText = {
  skipLink: "Skip to content",
  nav: {
    label: "Main",
    levels: "Levels",
    handbook: "Handbook",
    settings: "Settings",
  },
  loading: "Loading the page",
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
  pageCrash: {
    title: "This page didn't open",
    body: "Your progress is safe. Check your connection, then reload the page.",
  },
  home: {
    allLevels: "See all levels",
    finish: "See what you built",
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
    chapterProgress: (done: number, total: number) =>
      `${done} of ${total} done`,
    stars: (earned: number, total: number) => `${earned} of ${total} stars`,
    finished: "You finished every level.",
    start: (id: number) => `Start level ${id}`,
    continue: (id: number) => `Continue with level ${id}`,
  },
  locked: {
    title: (id: number) => `Level ${id} is locked`,
    body: "Levels build on each other. Finish this one first:",
  },
  finish: {
    title: "You fixed Plank",
    description: "Plank before and after, your stars, and where to go next.",
    lead: "It started as one app that felt like three. Now it runs on shared decisions, reusable parts and clear rules, and you put them there.",
    comparison: "What you changed",
    stars: {
      title: "Your stars",
      note: "Your best result in each level counts.",
    },
    replay: {
      title: "Worth another look",
      body: "You can still earn 3 stars here. Playing again never lowers your stars.",
      none: "You have 3 stars in every level. There is nothing left to improve.",
    },
    next: {
      title: "Where to go next",
      handbook:
        "Everything from the game, plus topics you didn't play, is in the Handbook.",
      handbookLink: "Open the Handbook",
      systems:
        "These design systems are public. See how real teams write down tokens, components and guidelines:",
    },
    unfinished: {
      title: "You're not there yet",
      description: "What is left before Plank is fixed.",
      left: (count: number) =>
        count === 1
          ? "1 level left. Finish it to see what Plank has become."
          : `${count} levels left. Finish them all to see what Plank has become.`,
      chapters: "What's left",
    },
  },
  notFound: {
    title: "Page not found",
    body: "Nothing lives at this address.",
    home: "Back to Home",
  },
  settings: {
    title: "Settings",
    description: "Change the look, how you play, and your saved progress.",
    display: "Display",
    theme: "Theme",
    themes: { system: "Match my device", light: "Light", dark: "Dark" },
    motion: "Motion",
    motions: { system: "Match my device", on: "Reduce motion" },
    motionHint: "Changes show their end state right away.",
    play: "Play",
    hideTimer: "Hide the timer",
    hideTimerHint:
      "Level 2 counts the time you spend. It never ends the level.",
    unlockAll: "Unlock all levels",
    unlockAllHint:
      "Open any level in any order. This gives you no stars: you still earn those by playing.",
    progress: "Your progress",
    progressBody:
      "Your progress is saved only in this browser. Export it to keep a copy or move it to another device.",
    summary: (levels: number, stars: number) =>
      `${count(levels, "finished level", "finished levels")} and ${count(stars, "star", "stars")}`,
    export: "Export progress",
    exported: "Exported. The file is in your downloads.",
    import: "Import progress",
    importErrorTitle: "We couldn't import that file",
    importErrors: {
      "not-json":
        "It isn't a progress file. Choose the .json file you got from Export progress.",
      invalid:
        "It isn't a progress file from this game, or it was changed. Export it again and try the new file.",
      "newer-version":
        "It comes from a newer version of the game. Reload this page and try again.",
      unreadable: "Your browser couldn't read it. Try choosing it again.",
    },
    importUnchanged: "Your current progress hasn't changed.",
    importConfirm: {
      title: "Replace your progress?",
      file: (summary: string) => `The file has ${summary}.`,
      now: (summary: string) => `You have ${summary} right now.`,
      body: "Importing replaces your progress and settings. You can't undo it.",
      confirm: "Replace progress",
    },
    imported: (summary: string) => `Imported ${summary}.`,
    reset: "Reset progress",
    resetConfirm: {
      title: "Reset your progress?",
      body: (summary: string) =>
        `You will lose ${summary}, and any level in progress. Your settings stay. You can't undo it.`,
      confirm: "Reset progress",
    },
    resetDone: "Your progress is reset. You're back at level 1.",
    cancel: "Cancel",
  },
};
