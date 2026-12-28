import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Skeleton } from "./Skeleton";

it("takes a size, is hidden from screen readers and takes no focus", async () => {
  const { container } = render(
    <Skeleton shape="block" width="50%" height="2rem" />,
  );
  const skeleton = container.firstElementChild;
  expect(skeleton).toHaveAttribute("aria-hidden", "true");
  expect(skeleton).toHaveStyle({ width: "50%", height: "32px" });
  expect(skeleton).not.toHaveAttribute("tabindex");
  await expectNoAxeViolations(container);
});
