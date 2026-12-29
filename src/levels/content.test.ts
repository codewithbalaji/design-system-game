import { describe, expect, it } from "vitest";
import { plankHealth } from "@/game/engine/health";
import { HANDBOOK_IDS } from "@/handbook/ids";
import { levels } from "./registry";

const contents = levels.map(({ content }) => content);
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Consistency, accessibility, speed: SPEC section 8. */
const METERS: Record<number, [number, number, number]> = {
  1: [8, 2, 6],
  2: [6, 0, 12],
  3: [6, 4, 4],
  4: [8, 0, 8],
  5: [4, 8, 2],
  6: [5, 0, 5],
  7: [5, 0, 8],
  8: [10, 2, 6],
  9: [5, 6, 2],
  10: [7, 14, 8],
  11: [10, 3, 5],
  12: [6, 14, 2],
  13: [6, 14, 4],
  14: [4, 4, 12],
  15: [10, 4, 10],
};

describe("level content", () => {
  it("has exactly 15 levels in order, with unique slugs", () => {
    expect(contents.map(({ id }) => id)).toEqual(
      Array.from({ length: 15 }, (_, index) => index + 1),
    );
    expect(new Set(contents.map(({ slug }) => slug)).size).toBe(15);
  });

  it("brings every health meter from 20 to 100", () => {
    const all = contents.map(({ id }) => id);
    const full = { consistency: 100, accessibility: 100, speed: 100 };
    expect(plankHealth(contents, all)).toEqual(full);
    expect(plankHealth(contents, [])).toEqual({
      consistency: 20,
      accessibility: 20,
      speed: 20,
    });
  });

  it.each(contents)("level $id follows the limits in section 4", (content) => {
    const { id, meters } = content;
    expect(content.chapter).toBe(Math.ceil(id / 3));
    expect(words(content.brief.text)).toBeLessThanOrEqual(40);
    expect(words(content.concept.text)).toBeLessThanOrEqual(60);
    expect(words(content.takeaway)).toBeLessThanOrEqual(20);
    expect(content.recall.wrong).toHaveLength(2);
    expect(content.recall.wrong).not.toContain(content.recall.correct);
    expect(content.code.length).toBeGreaterThan(0);
    expect([meters.consistency, meters.accessibility, meters.speed]).toEqual(
      METERS[id],
    );
  });

  it.each(contents)("level $id links to real handbook entries", (content) => {
    expect(content.handbook.length).toBeGreaterThan(0);
    for (const id of content.handbook) expect(HANDBOOK_IDS).toContain(id);
  });
});
