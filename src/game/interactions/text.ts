/** Text of the interactions. Questions, options and answers come from each level. */
export const interactionText = {
  check: "Check answer",
  next: "Continue",
  right: "That's right",
  wrong: "Not quite",
  progress: (current: number, total: number) => `${current} of ${total}`,
  part: (current: number, total: number) => `Part ${current} of ${total}`,
  sort: {
    items: "Select an item",
    groups: "Then place it",
    remaining: (count: number) =>
      count === 1 ? "1 item left" : `${count} items left`,
    place: "Place here",
    placeIn: (group: string) => `Place here: ${group}`,
    empty: "Nothing here yet",
    pickFirst: "Select an item first, then place it.",
  },
  order: {
    up: (step: string) => `Move up: ${step}`,
    down: (step: string) => `Move down: ${step}`,
    moved: (step: string, position: number, total: number) =>
      `${step} is now number ${position} of ${total}.`,
  },
};
