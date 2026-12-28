import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { CodePanel } from "./CodePanel";

const samples = [
  { label: "Token", language: "css", source: ":root {}" },
  { label: "Button", language: "tsx", source: "<button />" },
] as const;

afterEach(() => vi.unstubAllGlobals());

it("is closed at first and toggles with the keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(<CodePanel samples={samples} />);
  const toggle = screen.getByRole("button", { name: "See the code" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByText(":root {}")).not.toBeInTheDocument();

  await user.tab();
  await user.keyboard("{Enter}");
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText(":root {}")).toBeVisible();
  expect(screen.getByText("Button")).toBeVisible();
  await expectNoAxeViolations(container);

  await user.keyboard("{Enter}");
  expect(screen.queryByText(":root {}")).not.toBeInTheDocument();
});

it("makes code that scrolls focusable", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      callback: () => void;
      constructor(callback: () => void) {
        this.callback = callback;
      }
      observe() {
        this.callback();
      }
      disconnect() {}
    },
  );
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(500);
  const user = userEvent.setup();
  render(<CodePanel samples={samples} />);
  await user.click(screen.getByRole("button"));
  await user.tab();
  expect(screen.getByRole("region", { name: "Token" })).toHaveFocus();
});

it("shows nothing without samples", () => {
  const { container } = render(<CodePanel samples={[]} />);
  expect(container).toBeEmptyDOMElement();
});
