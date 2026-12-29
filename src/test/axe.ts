import axe from "axe-core";
import { expect } from "vitest";

/** Fails with a readable list when axe finds a violation. Contrast is covered by unit and e2e tests. */
export async function expectNoAxeViolations(container: Element) {
  const { violations } = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  expect(
    violations.map(
      ({ id, nodes }) => `${id}: ${nodes.map((n) => n.html).join(" | ")}`,
    ),
  ).toEqual([]);
}
