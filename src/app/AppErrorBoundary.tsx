import { Component, createRef, type ReactNode } from "react";
import { Button } from "@/design-system/components";
import { appText } from "./text";
import styles from "@/pages/pages.module.css";

/**
 * Last resort. Levels have their own boundary with restart and exit. With
 * `page`, it sits inside the page frame, so the navigation keeps working.
 */
export class AppErrorBoundary extends Component<
  { children: ReactNode; page?: boolean },
  { failed: boolean }
> {
  override state = { failed: false };
  private readonly heading = createRef<HTMLHeadingElement>();

  static getDerivedStateFromError() {
    return { failed: true };
  }

  // What had focus is gone, so focus moves to the explanation.
  override componentDidCatch() {
    this.heading.current?.focus();
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    const { page } = this.props;
    const text = page ? appText.pageCrash : appText.crash;
    const Frame = page ? "div" : "main";
    return (
      <Frame className={page ? styles.message : styles.crash}>
        <h1 ref={this.heading} tabIndex={-1}>
          {text.title}
        </h1>
        <p>{text.body}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          {appText.crash.action}
        </Button>
      </Frame>
    );
  }
}
