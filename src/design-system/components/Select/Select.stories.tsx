import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Select } from "./Select";

const meta = {
  title: "Inputs/Select",
  component: Select,
  args: {
    label: "Task list",
    value: "home",
    onValueChange: () => {},
    options: [
      { value: "home", label: "Home" },
      { value: "work", label: "Work" },
      { value: "garden", label: "Garden" },
    ],
  },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return <Select {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof Select>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Chosen: Story = {};

export const NothingChosen: Story = {
  args: { value: "", placeholder: "Choose a list" },
};

export const WithError: Story = {
  args: {
    value: "",
    placeholder: "Choose a list",
    error: "Choose where to save the task",
  },
};

export const Disabled: Story = { args: { disabled: true } };
