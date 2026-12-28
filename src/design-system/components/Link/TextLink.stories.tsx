import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Actions/TextLink",
  component: TextLink,
} satisfies Meta<typeof TextLink>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Internal: Story = {
  args: { to: "/levels", children: "the level map" },
  render: (args) => (
    <p>
      Pick another level on <TextLink {...args} />, or carry on here.
    </p>
  ),
};

export const External: Story = {
  args: {
    href: "https://www.w3.org/TR/WCAG22/",
    children: "WCAG 2.2",
  },
  render: (args) => (
    <p>
      The contrast rule comes from <TextLink {...args} />.
    </p>
  ),
};
