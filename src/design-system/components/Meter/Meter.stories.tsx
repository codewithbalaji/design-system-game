import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Meter } from "./Meter";

const meta = {
  title: "Display/Meter",
  component: Meter,
  args: { label: "Consistency", value: 40 },
} satisfies Meta<typeof Meter>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Range: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--ds-space-4)" }}>
      <Meter label="Consistency" value={0} />
      <Meter label="Accessibility" value={55} />
      <Meter label="Speed" value={100} />
    </div>
  ),
};

export const Changing: Story = {
  render: function Changing(args) {
    const [value, setValue] = useState(args.value);
    return (
      <div style={{ display: "grid", gap: "var(--ds-space-4)" }}>
        <Meter {...args} value={value} />
        <div>
          <Button onClick={() => setValue((v) => (v + 20) % 120)}>
            Add 20
          </Button>
        </div>
      </div>
    );
  },
};
