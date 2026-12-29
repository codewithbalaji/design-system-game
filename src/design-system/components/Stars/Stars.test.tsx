import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { expectNoAxeViolations } from "@/test/axe";
import { Stars } from "./Stars";
import styles from "./Stars.module.css";

it.each([0, 1, 2, 3] as const)(
  "shows %i filled stars and says so",
  async (value) => {
    const { container } = render(<Stars value={value} />);
    expect(
      screen.getByRole("img", { name: `${value} of 3 stars` }),
    ).toBeInTheDocument();
    expect(container.querySelectorAll("svg")).toHaveLength(3);
    expect(container.querySelectorAll(`.${styles.earned}`)).toHaveLength(value);
    await expectNoAxeViolations(container);
  },
);
