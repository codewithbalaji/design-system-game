import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Button } from "../Button/Button";
import { useToast } from "./ToastContext";
import { ToastProvider } from "./ToastProvider";

function Example() {
  const toast = useToast();
  return (
    <Button onClick={() => toast({ title: "Exported", tone: "success" })}>
      Export
    </Button>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

it("shows a message, keeps focus and can be dismissed with the keyboard", async () => {
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <Example />
    </ToastProvider>,
  );
  await user.tab();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("button", { name: "Export" })).toHaveFocus();
  expect(screen.getByText("Exported")).toBeVisible();
  expect(screen.getByRole("img", { name: "Success" })).toBeInTheDocument();
  await expectNoAxeViolations(document.body);

  await user.keyboard("{F8}");
  await user.tab();
  await user.tab();
  expect(screen.getByRole("button", { name: "Dismiss message" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.queryByText("Exported")).not.toBeInTheDocument();
  expect(document.body).not.toHaveFocus();
});

it("goes away by itself", () => {
  vi.useFakeTimers();
  render(
    <ToastProvider duration={3000}>
      <Example />
    </ToastProvider>,
  );
  act(() => screen.getByRole("button", { name: "Export" }).click());
  expect(screen.getByText("Exported")).toBeVisible();
  act(() => void vi.advanceTimersByTime(3100));
  expect(screen.queryByText("Exported")).not.toBeInTheDocument();
});

it("says so when the provider is missing", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<Example />)).toThrow("ToastProvider");
});
