import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { GAME_PITCH, GAME_TITLE } from "./config";

/** Sets the document title and description for a route. */
export function usePageMeta(
  title: string | null,
  description: string = GAME_PITCH,
) {
  useEffect(() => {
    document.title = title ? `${title} | ${GAME_TITLE}` : GAME_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}

/** Moves focus to the page's main heading after navigation, but not on the first load. */
export function useFocusHeadingOnNavigation() {
  const { pathname } = useLocation();
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.scrollTo(0, 0);
    document
      .querySelector<HTMLElement>("main h1")
      ?.focus({ preventScroll: true });
  }, [pathname]);
}
