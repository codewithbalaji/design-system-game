import { describe, expect, it } from "vitest";
import {
  logoAnswers,
  logoPlaces,
  logos,
  principles,
  rewrites,
  words,
} from "./content";
import { checkLogo, checkPrinciple, checkRewrite, checkWord } from "./logic";

describe("level 9 logic", () => {
  it.each(rewrites)("has one best message for $id", (rewrite) => {
    for (const value of Object.keys(rewrite.options)) {
      const feedback = checkRewrite(rewrite, value);
      expect(feedback.correct).toBe(value === rewrite.correct);
      expect(feedback.text).not.toBe("");
    }
    expect(() => checkRewrite(rewrite, "nope")).toThrow();
  });

  it("never lets an uncertain payment promise that there was no charge", () => {
    const [payment, , , unknown] = rewrites;
    expect(payment && checkRewrite(payment, "clear").correct).toBe(true);
    expect(unknown && checkRewrite(unknown, "promise").correct).toBe(false);
    expect(unknown?.options.promise?.text).toBe(payment?.options.clear?.text);
  });

  it("accepts any word first, then only the same one", () => {
    for (const { value } of words) {
      expect(checkWord(value, null).correct).toBe(true);
      expect(checkWord(value, value).correct).toBe(true);
    }
    const mixed = checkWord("Trash", "Delete");
    expect(mixed.correct).toBe(false);
    expect(mixed.text).toContain("Two words look like two actions");
  });

  it("accepts only the principle that chooses", () => {
    for (const { value } of principles) {
      const feedback = checkPrinciple(value);
      expect(feedback.correct).toBe(value === "clarity");
      expect(feedback.text).not.toBe("");
    }
  });

  it("matches each place with one logo", () => {
    for (const { id } of logoPlaces) {
      for (const { value } of logos) {
        const feedback = checkLogo(id, value);
        expect(feedback.correct).toBe(value === logoAnswers[id]);
        expect(feedback.text).not.toBe("");
      }
    }
  });
});
