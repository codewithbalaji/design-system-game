import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Card } from "./Card";

it("renders the chosen element and passes props and ref on", async () => {
  const ref = createRef<HTMLElement>();
  const { container } = render(
    <Card as="section" aria-labelledby="title" ref={ref}>
      <h2 id="title">Takeaway</h2>
    </Card>,
  );
  expect(screen.getByRole("region", { name: "Takeaway" })).toBe(ref.current);
  await expectNoAxeViolations(container);
});

it("can be a list item", async () => {
  const { container } = render(
    <ul>
      <Card as="li">Tokens</Card>
    </ul>,
  );
  expect(screen.getByRole("listitem")).toHaveTextContent("Tokens");
  await expectNoAxeViolations(container);
});
