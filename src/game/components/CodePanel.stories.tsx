import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodePanel } from "./CodePanel";

const meta = {
  title: "Game/CodePanel",
  component: CodePanel,
  args: {
    samples: [
      {
        label: "Token",
        language: "css",
        source: ":root {\n  --color-primary: blue;\n}",
      },
      {
        label: "Button",
        language: "tsx",
        source:
          "export function Button(props: ButtonProps) {\n  return <button className={styles.primary} {...props} />;\n}",
      },
    ],
  },
} satisfies Meta<typeof CodePanel>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
