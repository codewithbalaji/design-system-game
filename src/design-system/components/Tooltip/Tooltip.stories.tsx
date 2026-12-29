import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Feedback/Tooltip",
  component: Tooltip,
  args: {
    content: "Your stars stay the same",
    children: <Button>Play again</Button>,
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "var(--ds-space-16)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;
export default meta;

type Story = StoryObj<typeof meta>;

export const OnButton: Story = {};

export const OnIconButton: Story = {
  args: {
    side: "bottom",
    content: "Theme, motion and saved progress",
    children: <IconButton label="Settings" icon={Settings} />,
  },
};
