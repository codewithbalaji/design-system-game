import { expect, it } from "vitest";
import { shuffle } from "./shuffle";

it("orders by the random values and leaves the input alone", () => {
  const input = ["a", "b", "c"];
  const values = [0.9, 0.1, 0.5];
  expect(shuffle(input, () => values.shift() ?? 0)).toEqual(["b", "c", "a"]);
  expect(input).toEqual(["a", "b", "c"]);
});

it("keeps every item", () => {
  expect(shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4]);
});
