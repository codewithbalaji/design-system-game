import { useEffect } from "react";

/**
 * Moves focus to the page's main heading after navigation.
 * Render it next to the page, inside the page's Suspense boundary: then it runs
 * when the page is there, also when its code had to load first.
 */
export function FocusHeading() {
  useEffect(() => {
    // A link to one part of a page, such as a Handbook entry. The page handles it.
    if (window.location.hash) return;
    window.scrollTo(0, 0);
    document
      .querySelector<HTMLElement>("main h1")
      ?.focus({ preventScroll: true });
  }, []);
  return null;
}
