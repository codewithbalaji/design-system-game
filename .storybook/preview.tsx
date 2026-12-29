import type { Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import { MemoryRouter } from "react-router";
import "../src/design-system/base.css";

const preview: Preview = {
  parameters: { a11y: { test: "error" } },
  globalTypes: {
    theme: {
      description: "Shell theme",
      toolbar: {
        title: "Theme",
        icon: "contrast",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    function WithTheme(Story, { globals }) {
      const theme = String(globals.theme);
      useEffect(() => {
        document.documentElement.dataset.theme = theme;
      }, [theme]);
      return (
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      );
    },
  ],
};

export default preview;
