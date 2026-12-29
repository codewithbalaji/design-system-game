import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { LiveRegion, useAnnounce } from "./LiveRegion";

function Speaker() {
  const announce = useAnnounce();
  return <button onClick={() => announce("Two missed.")}>Speak</button>;
}

it("changes its text even when a message repeats", async () => {
  const user = userEvent.setup();
  render(
    <LiveRegion>
      <Speaker />
    </LiveRegion>,
  );
  const region = screen.getByRole("status");
  expect(region).toBeEmptyDOMElement();
  await user.click(screen.getByRole("button"));
  const first = region.textContent;
  expect(first).toBe("Two missed.");
  await user.click(screen.getByRole("button"));
  expect(region.textContent).not.toBe(first);
  expect(region).toHaveTextContent("Two missed.");
});
