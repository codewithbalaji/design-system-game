import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { RadioGroup } from "./RadioGroup";

const meta = {
  title: "Inputs/RadioGroup",
  component: RadioGroup,
  args: {
    legend: "What is a design token?",
    value: null,
    onValueChange: () => {},
    options: [
      { value: "a", label: "A named design decision" },
      { value: "b", label: "A finished button" },
      { value: "c", label: "A page layout" },
    ],
  },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return <RadioGroup {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {};

export const Chosen: Story = { args: { value: "a" } };

export const WithDescriptions: Story = {
  args: {
    legend: "Theme",
    value: "system",
    options: [
      {
        value: "system",
        label: "System",
        description: "Follows your device setting",
      },
      { value: "light", label: "Light", description: "Always light" },
      { value: "dark", label: "Dark", description: "Always dark" },
    ],
  },
};

export const HiddenLegend: Story = { args: { hideLegend: true } };

export const Disabled: Story = { args: { value: "a", disabled: true } };
