import { Component, type ReactNode } from "react";
import { Button } from "@/design-system/components";
import { appText } from "./text";
import styles from "@/pages/pages.module.css";

/** Last resort. Levels have their own boundary with restart and exit. */
export class AppErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className={styles.crash}>
        <h1>{appText.crash.title}</h1>
        <p>{appText.crash.body}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          {appText.crash.action}
        </Button>
      </main>
    );
  }
}
