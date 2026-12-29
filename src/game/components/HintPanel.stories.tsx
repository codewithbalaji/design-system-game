import type { Meta, StoryObj } from "@storybook/react-vite";
import { HintPanel } from "./HintPanel";

const meta = {
  title: "Game/HintPanel",
  component: HintPanel,
  args: {
    hints: ["Think about sharing.", "Pick the shared value."],
    shown: 0,
    hintUsed: false,
    onShowNext: () => {},
  },
} satisfies Meta<typeof HintPanel>;
export default meta;

type Story = StoryObj<typeof meta>;

export const BeforeFirstHint: Story = {};
export const OneOpen: Story = { args: { shown: 1, hintUsed: true } };
export const AllOpen: Story = { args: { shown: 2, hintUsed: true } };
export const AfterRefresh: Story = { args: { hintUsed: true } };
