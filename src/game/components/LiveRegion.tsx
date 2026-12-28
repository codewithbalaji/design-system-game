import {
  createContext,
  use,
  useCallback,
  useState,
  type ReactNode,
} from "react";
import { VisuallyHidden } from "@/design-system/components";

const AnnounceContext = createContext<(message: string) => void>(() => {});

/** Reads a message out through the nearest LiveRegion, without moving focus. */
export const useAnnounce = () => use(AnnounceContext);

/**
 * When to use: once around a level. It holds the one polite live region that
 * phase results and answer feedback share, so messages never compete.
 */
export function LiveRegion({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");

  const announce = useCallback((next: string) => {
    // A repeated message needs a change in the text to be read again.
    setMessage((last) => (last === next ? `${next}\u00A0` : next));
  }, []);

  return (
    <AnnounceContext value={announce}>
      {children}
      <VisuallyHidden role="status" data-testid="live-region">
        {message}
      </VisuallyHidden>
    </AnnounceContext>
  );
}
