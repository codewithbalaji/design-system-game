import { describe, expect, it } from "vitest";
import {
  DEVICES,
  OFF_SCALE_OPTIONS,
  SCALE,
  START_GAPS,
  UNIT_OPTIONS,
  type Gaps,
} from "./content";
import {
  checkColumns,
  checkGaps,
  checkOffScale,
  checkUnit,
  deviceAt,
} from "./logic";

const everyForm: Gaps[] = SCALE.flatMap((label) =>
  SCALE.flatMap((field) =>
    SCALE.flatMap((section) =>
      SCALE.map((padding) => ({ label, field, section, padding })),
    ),
  ),
);

describe("the four gaps", () => {
  it("accepts exactly the values from the spec", () => {
    const accepted = everyForm.filter((gaps) => checkGaps(gaps).correct);
    // 2 labels x 2 fields x 1 section x 2 paddings
    expect(accepted).toHaveLength(8);
    for (const { label, field, section, padding } of accepted) {
      expect([4, 8]).toContain(label);
      expect([16, 24]).toContain(field);
      expect(section).toBe(32);
      expect([16, 24]).toContain(padding);
      expect(label < field && field < section).toBe(true);
    }
  });

  it("explains every other combination", () => {
    for (const gaps of everyForm) expect(checkGaps(gaps).text).not.toBe("");
  });

  it("starts wrong", () => {
    expect(checkGaps(START_GAPS).correct).toBe(false);
  });

  it("names the broken order first", () => {
    const good = { label: 8, field: 16, section: 32, padding: 16 };
    expect(checkGaps({ ...good, label: 16 }).text).toMatch(/wrong box/);
    expect(checkGaps({ ...good, section: 16 }).text).toMatch(/run together/);
    expect(checkGaps({ ...good, section: 24 }).text).toMatch(/biggest gap/);
    expect(checkGaps({ ...good, padding: 4 }).text).toMatch(/edge/);
  });
});

describe("single choices", () => {
  it.each([
    ["15px", checkOffScale, OFF_SCALE_OPTIONS, "use-16"],
    ["unit", checkUnit, UNIT_OPTIONS, "rem"],
  ] as const)("%s has one right answer", (_, check, options, answer) => {
    for (const { value } of options) {
      expect(check(value).correct).toBe(value === answer);
      expect(check(value).text).not.toBe("");
    }
  });

  it.each([
    ["phone", "1"],
    ["tablet", "2"],
    ["desktop", "3"],
  ] as const)("%s works with %s", (device, answer) => {
    for (const value of ["1", "2", "3"]) {
      expect(checkColumns(device, value).correct).toBe(value === answer);
      expect(checkColumns(device, value).text).not.toBe("");
    }
  });
});

it("finds the device for a width", () => {
  for (const { id, width, from } of DEVICES) {
    expect(deviceAt(width)).toBe(id);
    expect(deviceAt(from)).toBe(id);
  }
  expect(deviceAt(599)).toBe("phone");
  expect(deviceAt(999)).toBe("tablet");
});
