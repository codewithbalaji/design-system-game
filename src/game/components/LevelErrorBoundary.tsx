import { Component, createRef, type ReactNode } from "react";
import { Button, ButtonLink } from "@/design-system/components";
import { shellText } from "./shellText";
import styles from "./LevelErrorBoundary.module.css";

interface LevelErrorBoundaryProps {
  children: ReactNode;
  /** Puts the level back at Brief. The level then mounts again. */
  onRestart: () => void;
}

/** When to use: around one level, so a broken level never breaks the game. */
export class LevelErrorBoundary extends Component<
  LevelErrorBoundaryProps,
  { failed: boolean }
> {
  override state = { failed: false };
  private readonly heading = createRef<HTMLHeadingElement>();

  static getDerivedStateFromError() {
    return { failed: true };
  }

  // The control that had focus is gone, so focus moves to the explanation.
  override componentDidCatch() {
    this.heading.current?.focus();
  }

  // "Restart level" is gone too, so focus moves to the title of the level.
  override componentDidUpdate(
    _: LevelErrorBoundaryProps,
    previous: { failed: boolean },
  ) {
    if (previous.failed && !this.state.failed)
      document.querySelector<HTMLElement>("h1")?.focus();
  }

  private readonly restart = () => {
    this.props.onRestart();
    this.setState({ failed: false });
  };

  override render() {
    if (!this.state.failed) return this.props.children;
    const text = shellText.crash;
    return (
      <div className={styles.root}>
        <h1 ref={this.heading} tabIndex={-1} className={styles.title}>
          {text.title}
        </h1>
        <p>{text.body}</p>
        <div className={styles.actions}>
          <Button variant="primary" onClick={this.restart}>
            {text.restart}
          </Button>
          <ButtonLink to="/levels">{shellText.backToLevels}</ButtonLink>
        </div>
      </div>
    );
  }
}
