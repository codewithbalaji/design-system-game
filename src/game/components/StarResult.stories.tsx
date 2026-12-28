import type { Meta, StoryObj } from "@storybook/react-vite";
import { StarResult } from "./StarResult";

const meta = {
  title: "Game/StarResult",
  component: StarResult,
  args: { stars: 3, best: 3, mistakes: 0, hintUsed: false },
} satisfies Meta<typeof StarResult>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Three: Story = {};
export const BelowBest: Story = {
  args: { stars: 2, mistakes: 1, hintUsed: true },
};
export const One: Story = { args: { stars: 1, best: 1, mistakes: 4 } };
