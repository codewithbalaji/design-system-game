import { useEffect } from "react";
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
