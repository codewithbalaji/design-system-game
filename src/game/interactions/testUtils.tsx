import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { expect } from "vitest";
import { LiveRegion } from "@/game/components/LiveRegion";

/** For tests: renders in a live region and offers keyboard-only helpers. */
export function play(ui: ReactNode) {
  const user = userEvent.setup();
  const { container } = render(<LiveRegion>{ui}</LiveRegion>);

  /** Tabs until the element has focus. Fails when the keyboard can't reach it. */
  async function tabTo(target: HTMLElement) {
    for (let press = 0; press < 40; press++) {
      if (document.activeElement === target) return;
      await user.tab();
    }
    expect(target).toHaveFocus();
  }

  return {
    user,
    container,
    tabTo,
    async press(role: "button" | "checkbox", name: string | RegExp) {
      await tabTo(screen.getByRole(role, { name }));
      await user.keyboard(role === "button" ? "{Enter}" : " ");
      expect(document.body).not.toHaveFocus();
    },
    /** Tabs to the group, then uses the arrow keys. */
    async pick(name: string) {
      const target = screen.getByRole("radio", { name });
      const radios = screen.getAllByRole("radio");
      await tabTo(radios.find((r) => r.tabIndex === 0) ?? radios[0] ?? target);
      await user.keyboard(" ");
      for (let press = 0; press < radios.length; press++) {
        if (document.activeElement === target) break;
        await user.keyboard("{ArrowDown}");
      }
      expect(target).toBeChecked();
    },
    announced: (text: string) =>
      expect(screen.getByTestId("live-region")).toHaveTextContent(text),
  };
}
