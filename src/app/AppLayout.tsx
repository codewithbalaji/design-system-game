import { Link, Outlet } from "react-router";
import { Settings } from "lucide-react";
import { Banner, Icon } from "@/design-system/components";
import { useGame } from "@/game/state/useGame";
import { GAME_TITLE } from "./config";
import { appText } from "./text";
import { useFocusHeadingOnNavigation } from "./usePageMeta";
import styles from "./AppLayout.module.css";

export function AppLayout() {
  useFocusHeadingOnNavigation();
  return (
    <div className={styles.app}>
      <a className={styles.skipLink} href="#main">
        {appText.skipLink}
      </a>
      <header className={styles.header}>
        <Link className={styles.brand} to="/">
          {GAME_TITLE}
        </Link>
        <nav aria-label={appText.nav.label} className={styles.nav}>
          <Link className={styles.navLink} to="/levels">
            {appText.nav.levels}
          </Link>
          <Link className={styles.navLink} to="/settings">
            <Icon icon={Settings} />
            <span className={styles.navText}>{appText.nav.settings}</span>
          </Link>
        </nav>
      </header>
      <SaveNotice />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

function SaveNotice() {
  const { notice, dismissNotice } = useGame();
  const { notices } = appText;
  // The dismiss button disappears, so focus moves on to the page.
  const dismiss = () => {
    dismissNotice();
    document.getElementById("main")?.focus();
  };
  return (
    <div role="status" className={styles.notice}>
      {notice === "storage-unavailable" && (
        <Banner tone="warning" title={notices.storageTitle} onDismiss={dismiss}>
          {notices.storage}
        </Banner>
      )}
      {notice === "save-corrupt" && (
        <Banner tone="warning" title={notices.corruptTitle} onDismiss={dismiss}>
          {notices.corrupt}
        </Banner>
      )}
    </div>
  );
}
