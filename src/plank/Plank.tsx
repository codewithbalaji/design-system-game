import type { ComponentProps } from "react";
import "./plank-tokens.css";

export type PlankTheme = "light" | "dark";

interface PlankProps extends ComponentProps<"div"> {
  theme?: PlankTheme;
}

/**
 * The Plank style world. `--plank-*` tokens exist only inside it.
 * When to use: around any Plank UI in a level scene. For a picture of Plank that
 * nobody operates, use PlankPreview.
 */
export function Plank({ theme = "light", className, ...rest }: PlankProps) {
  return (
    <div
      {...rest}
      className={className ? `plank ${className}` : "plank"}
      data-theme={theme}
    />
  );
}
