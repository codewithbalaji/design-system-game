import { Suspense, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Settings } from "lucide-react";
import { Banner, Icon, Spinner } from "@/design-system/components";
import { useGame } from "@/game/state/useGame";
import { AppErrorBoundary } from "./AppErrorBoundary";
import { GAME_TITLE } from "./config";
import { appText } from "./text";
import { FocusHeading } from "./FocusHeading";
import styles from "./AppLayout.module.css";

export function AppLayout() {
  const { pathname } = useLocation();
  const [firstPath] = useState(pathname);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && pathname !== firstPath) setNavigated(true);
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
          <NavLink className={styles.navLink} to="/levels">
            {appText.nav.levels}
          </NavLink>
          <NavLink className={styles.navLink} to="/handbook">
            {appText.nav.handbook}
          </NavLink>
          <NavLink className={styles.navLink} to="/settings">
            <Icon icon={Settings} />
            <span className={styles.navText}>{appText.nav.settings}</span>
          </NavLink>
        </nav>
      </header>
      <SaveNotice />
      <main id="main" tabIndex={-1} className={styles.main}>
        {/* The key shows the loading state at once, not the old page. */}
        <AppErrorBoundary key={pathname} page>
          <Suspense fallback={<PageLoading />}>
            <Outlet />
            {navigated && <FocusHeading />}
          </Suspense>
        </AppErrorBoundary>
      </main>
    </div>
  );
}

function PageLoading() {
  return (
    <p role="status" className={styles.loading}>
      <Spinner /> {appText.loading}
    </p>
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
