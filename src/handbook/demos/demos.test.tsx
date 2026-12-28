import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { COMPONENT_IDS } from "../ids";
import { demos } from ".";

function show(id: (typeof COMPONENT_IDS)[number]) {
  const Demo = demos[id];
  if (!Demo) throw new Error(`No demo for ${id}`);
  return render(<Demo />);
}

afterEach(() => {
  vi.useRealTimers();
});

describe("component demos", () => {
  it.each(COMPONENT_IDS)("%s renders without axe violations", async (id) => {
    const { container } = show(id);
    expect(container).not.toBeEmptyDOMElement();
    await expectNoAxeViolations(container);
  });

  it("moves the carousel in both directions and around the ends", async () => {
    show("carousel");
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(screen.getByText("The kitchen")).toBeInTheDocument();
    expect(screen.getByText("3 of 3")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByText("The front door")).toBeInTheDocument();
  });

  it("opens the menu, chooses with the keyboard and returns focus", async () => {
    show("dropdown");
    const user = userEvent.setup();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("menuitem", { name: "Rename" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(screen.getByRole("status")).toHaveTextContent("You chose “Copy”.");
    expect(screen.getByRole("button")).toHaveFocus();
  });

  it("closes the modal with Escape", async () => {
    show("modal");
    const user = userEvent.setup();
    const open = screen.getByRole("button", { name: "Delete project" });
    await user.click(open);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows an error when the text input is left empty", async () => {
    show("input-text");
    const user = userEvent.setup();
    const field = screen.getByRole("textbox");
    await user.clear(field);
    expect(field).not.toHaveAttribute("aria-invalid");
    await user.tab();
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(/Enter a name/);
  });

  it("finishes loading by itself", () => {
    vi.useFakeTimers();
    show("loading-indicator");
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Loading")).toBeInTheDocument();
    act(() => {
      vi.runAllTimers();
    });
    expect(screen.getByText(/^Paid/)).toBeInTheDocument();
  });

  it("shows a toast", async () => {
    show("toast");
    await userEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(screen.getAllByText("Link copied").length).toBeGreaterThan(0);
  });
});
