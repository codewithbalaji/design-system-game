import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Banner } from "./Banner";

it.each([
  ["info", "Information"],
  ["success", "Success"],
  ["warning", "Warning"],
  ["danger", "Error"],
] as const)("names the %s tone, not only colors it", async (tone, label) => {
  const { container } = render(
    <Banner tone={tone} title="Title">
      Message
    </Banner>,
  );
  expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
  expect(screen.getByText("Title")).toBeInTheDocument();
  expect(screen.getByText("Message")).toBeInTheDocument();
  await expectNoAxeViolations(container);
});

it("leaves announcing to the caller", () => {
  render(<Banner tone="danger">Message</Banner>);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});

it("can be dismissed with the keyboard only when asked for", async () => {
  const user = userEvent.setup();
  const onDismiss = vi.fn();
  const { rerender } = render(<Banner tone="info">Message</Banner>);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();

  rerender(
    <Banner tone="info" onDismiss={onDismiss}>
      Message
    </Banner>,
  );
  await user.tab();
  expect(screen.getByRole("button", { name: "Dismiss message" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(onDismiss).toHaveBeenCalledOnce();
});
