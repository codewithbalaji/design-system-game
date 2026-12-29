import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlankPreview } from "@/plank/PlankPreview";
import { BeforeAfter } from "./BeforeAfter";

const meta = {
  title: "Game/BeforeAfter",
  component: BeforeAfter,
  args: {
    before: <PlankPreview completedLevels={[]} />,
    after: <PlankPreview completedLevels={[1]} />,
  },
} satisfies Meta<typeof BeforeAfter>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
