import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecallQuestion } from "./RecallQuestion";

const meta = {
  title: "Game/RecallQuestion",
  component: RecallQuestion,
  args: {
    recall: {
      question: "Where should a repeated value live?",
      correct: "In one place",
      wrong: ["In every file", "Nowhere"],
      why: "One place means one change.",
    },
  },
} satisfies Meta<typeof RecallQuestion>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
