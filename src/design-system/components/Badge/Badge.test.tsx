import { render, screen } from "@testing-library/react";
import { Check } from "lucide-react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Badge } from "./Badge";

it("says its status in words, with a decorative icon", async () => {
  const { container } = render(
    <Badge tone="success" icon={Check}>
      Done
    </Badge>,
  );
  expect(screen.getByText("Done")).toBeInTheDocument();
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  await expectNoAxeViolations(container);
});
