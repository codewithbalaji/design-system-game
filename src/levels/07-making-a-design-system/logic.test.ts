import { describe, expect, it } from "vitest";
import {
  boards,
  orderMistakes,
  pilots,
  rollouts,
  stepOrder,
  steps,
} from "./content";
import { boardAfterOrder, checkOrder, checkPilot, checkRollout } from "./logic";

describe("level 7 logic", () => {
  it("accepts only the right order", () => {
    expect(checkOrder(stepOrder).correct).toBe(true);
    expect(boardAfterOrder(stepOrder)).toBe("planned");
    expect(checkOrder(steps.map(({ id }) => id)).correct).toBe(false);
  });

  it.each(stepOrder.slice(1).map((_, index) => index))(
    "explains a swap of steps %i and the next one",
    (index) => {
      const ids: string[] = [...stepOrder];
      ids.splice(index, 2, ...ids.slice(index, index + 2).reverse());
      const { correct, text } = checkOrder(ids);
      expect(correct).toBe(false);
      expect(orderMistakes.map((mistake) => mistake.text)).toContain(text);
      expect(boards).toHaveProperty(boardAfterOrder(ids));
    },
  );

  it.each([
    ["pilot", pilots, checkPilot, "settings"],
    ["rollout rule", rollouts, checkRollout, "gradual"],
  ] as const)(
    "has one right %s, and explains all",
    (_, options, check, right) => {
      for (const { value } of options) {
        const feedback = check(value);
        expect(feedback.correct).toBe(value === right);
        expect(feedback.text).not.toBe("");
      }
    },
  );
});
