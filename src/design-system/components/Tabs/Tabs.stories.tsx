import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "./Tabs";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  args: {
    label: "Button example",
    items: [
      { id: "preview", label: "Preview", content: <p>The button.</p> },
      { id: "css", label: "CSS", content: <p>The styles.</p> },
      { id: "tsx", label: "TSX", content: <p>The component.</p> },
    ],
  },
} satisfies Meta<typeof Tabs>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OtherTabOpen: Story = { args: { defaultValue: "css" } };

export const ManyTabs: Story = {
  args: {
    items: Array.from({ length: 9 }, (_, index) => ({
      id: String(index),
      label: `Category ${index + 1}`,
      content: <p>Content {index + 1}</p>,
    })),
  },
};
