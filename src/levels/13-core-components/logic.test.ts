import { describe, expect, it } from "vitest";
import { apiText, controlsText, modalText, struggleText } from "./content";
import {
  brokenCheckoutStart,
  checkApi,
  checkControl,
  checkModal,
  checkStates,
  finishPayment,
  hiddenStop,
  noPayment,
  pressEnter,
  pressPay,
  pressTab,
  type BrokenCheckout,
} from "./logic";

const tab = (state: BrokenCheckout, times: number) =>
  Array.from({ length: times }).reduce<BrokenCheckout>(pressTab, state);

describe("broken checkout", () => {
  it("loses focus once, then can be finished", () => {
    const lost = tab(brokenCheckoutStart, 4);
    expect(hiddenStop(lost)).toBe("lost");
    expect(pressEnter(lost).message).toBe(struggleText.pressedLost);
    const pay = tab(lost, 4);
    expect(hiddenStop(pay)).toBe("pay");
    expect(pressEnter(pay).message).toBe(struggleText.paidOnce);
    const twice = pressEnter(pressEnter(pay));
    expect(twice.payments).toBe(2);
    expect(twice.message).toBe(struggleText.paidTwice);
  });

  it("always answers, whatever is pressed", () => {
    let state = brokenCheckoutStart;
    for (let i = 0; i < 12; i++) {
      expect(pressEnter(state).message).not.toBe("");
      state = pressTab(state);
    }
    const cancel = tab(brokenCheckoutStart, 7);
    expect(pressEnter(cancel).position).toBe(-1);
  });
});

describe("fixed Pay button", () => {
  it("makes one payment from two quick presses", () => {
    const twice = pressPay(pressPay(noPayment));
    expect(twice).toEqual({ status: "paying", presses: 2, payments: 1 });
    expect(finishPayment(twice).payments).toBe(1);
  });

  it("ignores presses after paying", () => {
    const paid = finishPayment(pressPay(noPayment));
    expect(pressPay(paid)).toEqual(paid);
    expect(finishPayment(noPayment)).toEqual(noPayment);
  });
});

describe("part A: states", () => {
  it("accepts only the three needed states", () => {
    expect(checkStates(["disabled", "focus", "loading"]).correct).toBe(true);
  });

  it.each([
    [["loading", "disabled"]],
    [["focus", "disabled"]],
    [["focus", "loading"]],
    [["focus", "loading", "disabled", "bounce"]],
    [["focus", "loading", "disabled", "gradient"]],
    [["bounce", "gradient"]],
  ])("explains %j", (values) => {
    const result = checkStates(values);
    expect(result.correct).toBe(false);
    expect(result.text).not.toBe("");
  });
});

describe("part B: controls", () => {
  it("has the answers of the spec", () => {
    expect(controlsText.answers).toEqual({
      plan: "radio",
      country: "select",
      topics: "checkbox",
      dark: "switch",
      comment: "textarea",
      views: "tabs",
    });
  });

  it.each(controlsText.needs)("$label has one right control", ({ id }) => {
    const results = controlsText.controls.map(({ value }) =>
      checkControl(id, value),
    );
    expect(results.filter((r) => r.correct)).toHaveLength(1);
    for (const { text } of results) {
      expect(text).not.toBe("");
      expect(text).not.toContain("undefined");
    }
  });
});

describe("part C: modal", () => {
  it("accepts the right order", () => {
    expect(checkModal(["in", "inside", "esc", "return"]).correct).toBe(true);
  });

  it("does not start solved", () => {
    expect(checkModal(modalText.steps.map((s) => s.id)).correct).toBe(false);
  });

  it.each([
    [["esc", "in", "inside", "return"]],
    [["in", "esc", "inside", "return"]],
    [["in", "inside", "return", "esc"]],
  ])("explains %j", (ids) => {
    const result = checkModal(ids);
    expect(result.correct).toBe(false);
    expect(result.text.length).toBeGreaterThan(20);
  });
});

describe("part D: settings", () => {
  it("prefers one choice", () => {
    expect(checkApi("one").correct).toBe(true);
    expect(checkApi("two")).toEqual({
      correct: false,
      text: apiText.feedback.two,
    });
  });
});
