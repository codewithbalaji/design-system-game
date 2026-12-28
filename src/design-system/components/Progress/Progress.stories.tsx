import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./Progress";

const meta = {
  title: "Navigation/Progress",
  component: Progress,
  args: {
    current: "concept",
    steps: [
      { id: "brief", label: "Brief" },
      { id: "struggle", label: "Struggle" },
      { id: "concept", label: "Concept" },
      { id: "fix", label: "Fix" },
      { id: "result", label: "Result" },
    ],
  },
} satisfies Meta<typeof Progress>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Middle: Story = {};

export const Start: Story = { args: { current: "brief" } };

export const End: Story = { args: { current: "result" } };

export const Narrow: Story = {
  args: { current: "struggle" },
  render: (args) => (
    <div style={{ inlineSize: "18rem" }}>
      <Progress {...args} />
    </div>
  ),
};
