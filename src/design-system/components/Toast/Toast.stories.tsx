import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { useToast, type ToastMessage } from "./ToastContext";
import { ToastProvider } from "./ToastProvider";

function ShowToast(message: ToastMessage) {
  const toast = useToast();
  return <Button onClick={() => toast(message)}>Show toast</Button>;
}

const meta = {
  title: "Feedback/Toast",
  component: ShowToast,
  args: { title: "Progress exported" },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ShowToast>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Success: Story = {
  args: {
    tone: "success",
    description: "The file is in your downloads folder.",
  },
};

export const Danger: Story = {
  args: {
    tone: "danger",
    title: "Export failed",
    description: "Try again in a moment.",
  },
};
