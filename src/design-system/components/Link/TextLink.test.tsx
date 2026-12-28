import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { TextLink } from "./TextLink";

it("links to pages in the game through the router", async () => {
  const { container } = render(
    <MemoryRouter basename="/game" initialEntries={["/game"]}>
      <TextLink to="/levels">Levels</TextLink>
    </MemoryRouter>,
  );
  // The basename shows the router resolved it.
  expect(screen.getByRole("link", { name: "Levels" })).toHaveAttribute(
    "href",
    "/game/levels",
  );
  await expectNoAxeViolations(container);
});

it("links to other sites without sending a referrer", () => {
  render(<TextLink href="https://example.com/">Example</TextLink>);
  const link = screen.getByRole("link", { name: "Example" });
  expect(link).toHaveAttribute("href", "https://example.com/");
  expect(link).toHaveAttribute("rel", "noreferrer");
});
