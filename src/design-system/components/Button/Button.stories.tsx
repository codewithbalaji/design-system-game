import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Icon } from "../Icon/Icon";
import { Button, type ButtonProps } from "./Button";
import { ButtonLink } from "./ButtonLink";

const meta = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Check answer" },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--ds-space-4)",
} as const;

function AllVariants(props: ButtonProps) {
  return (
    <div style={row}>
      <Button {...props} variant="primary">
        Primary
      </Button>
      <Button {...props} variant="secondary">
        Secondary
      </Button>
      <Button {...props} variant="danger">
        Danger
      </Button>
      <Button {...props} variant="ghost">
        Ghost
      </Button>
    </div>
  );
}

export const Primary: Story = { args: { variant: "primary" } };

export const Variants: Story = { render: () => <AllVariants /> };

export const Small: Story = { render: () => <AllVariants size="sm" /> };

export const Disabled: Story = { render: () => <AllVariants disabled /> };

export const Loading: Story = { render: () => <AllVariants loading /> };

export const LoadingOnPress: Story = {
  render: function LoadingOnPress() {
    const [loading, setLoading] = useState(false);
    return (
      <Button
        variant="primary"
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => setLoading(false), 2000);
        }}
      >
        Save progress
      </Button>
    );
  },
};

export const WithIcon: Story = {
  args: {
    variant: "primary",
    children: (
      <>
        Next level <Icon icon={ArrowRight} />
      </>
    ),
  },
};

export const LongText: Story = {
  args: {
    children:
      "Use the same color name everywhere, then change its value in one place",
  },
};

export const AsLink: Story = {
  render: () => (
    <div style={row}>
      <ButtonLink to="/level/1" variant="primary">
        Start level 1
      </ButtonLink>
      <ButtonLink to="/levels">All levels</ButtonLink>
      <ButtonLink to="/settings" variant="ghost" size="sm">
        Settings
      </ButtonLink>
    </div>
  ),
};
