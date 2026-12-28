import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Slider } from "./Slider";

const meta = {
  title: "Inputs/Slider",
  component: Slider,
  args: {
    label: "Space between cards",
    value: 40,
    onValueChange: () => {},
  },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return (
      <Slider
        {...args}
        value={value}
        onValueChange={setValue}
        {...(args.valueText && { valueText: `${value}px` })}
      />
    );
  },
} satisfies Meta<typeof Slider>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithUnit: Story = {
  args: { min: 0, max: 64, step: 4, value: 16, valueText: "16px" },
};

export const AtTheEnd: Story = { args: { value: 100 } };

export const Disabled: Story = { args: { disabled: true } };
