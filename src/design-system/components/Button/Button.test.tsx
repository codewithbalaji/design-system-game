import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Button } from "./Button";
import { ButtonLink } from "./ButtonLink";

describe("Button", () => {
  it("is a plain button that works with mouse and keyboard", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(<Button onClick={onClick}>Check</Button>);
    const button = screen.getByRole("button", { name: "Check" });
    expect(button).toHaveAttribute("type", "button");

    await user.click(button);
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
    await expectNoAxeViolations(container);
  });

  it("does nothing and takes no focus when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Check
      </Button>,
    );
    await user.click(screen.getByRole("button"));
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("button")).not.toHaveFocus();
  });

  it("keeps focus and its name while loading, blocks presses and announces it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container, rerender } = render(
      <Button loading={false} onClick={onClick}>
        Save
      </Button>,
    );
    await user.tab();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();

    rerender(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Loading");

    await user.click(button);
    await user.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    await expectNoAxeViolations(container);
  });

  it("submits a form, but not while loading", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    const form = (loading: boolean) => (
      <form onSubmit={onSubmit}>
        <input aria-label="Name" />
        <Button type="submit" loading={loading}>
          Save
        </Button>
      </form>
    );
    const { rerender } = render(form(true));
    await user.click(screen.getByRole("button"));
    await user.type(screen.getByRole("textbox"), "Ada{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();

    rerender(form(false));
    await user.click(screen.getByRole("button"));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

describe("ButtonLink", () => {
  it("is a link that navigates with the keyboard", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ButtonLink to="/levels" variant="primary">
                All levels
              </ButtonLink>
            }
          />
          <Route path="/levels" element={<h1>Levels</h1>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "All levels" })).toHaveAttribute(
      "href",
      "/levels",
    );
    await expectNoAxeViolations(container);

    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("heading", { name: "Levels" })).toBeInTheDocument();
  });
});
