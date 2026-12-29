import type { Meta, StoryObj } from "@storybook/react-vite";
import { Banner } from "./Banner";

const meta = {
  title: "Feedback/Banner",
  component: Banner,
  args: { tone: "info", children: "Your progress is saved on this device." },
} satisfies Meta<typeof Banner>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Success: Story = {
  args: {
    tone: "success",
    title: "That's it",
    children: "One token now sets the color on every screen.",
  },
};

export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Not quite",
    children: "Two of the buttons still have their own color. Try again.",
  },
};

export const Danger: Story = {
  args: {
    tone: "danger",
    title: "Progress can't be saved",
    children: "Your browser blocks storage. You can still play.",
  },
};

export const Dismissible: Story = {
  args: { tone: "success", title: "Saved", onDismiss: () => {} },
};
