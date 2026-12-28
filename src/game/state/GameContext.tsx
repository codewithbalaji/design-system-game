import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gameReducer, type GameAction } from "@/game/engine/gameReducer";
import { plankHealth } from "@/game/engine/health";
import { completedLevelIds } from "@/game/engine/unlocking";
import { parseSave } from "@/game/storage/parseSave";
import {
  getBrowserStorage,
  loadSave,
  SAVE_KEY,
  writeSave,
  type LoadStatus,
} from "@/game/storage/storage";
import type {
  LevelEntry,
  Meters,
  Phase,
  SaveData,
  Settings,
  Stars,
} from "@/game/types";
import { useThemeSettings } from "./useThemeSettings";

export type GameNotice = "storage-unavailable" | "save-corrupt";

export interface GameActions {
  dismissNotice: () => void;
  /** Starts a fresh attempt. "fix" works only for a level completed before. */
  startLevel: (levelId: number, from?: "brief" | "fix") => void;
  /** One phase forward or any phase back. Result needs `completeFix`. */
  goToPhase: (phase: Phase) => void;
  recordMistake: () => void;
  /** Marks a hint as used, which caps the attempt at 2 stars. */
  takeHint: () => void;
  completeFix: (override?: Stars) => void;
  finishLevel: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  replaceSave: (save: SaveData) => void;
  /** Clears progress and keeps settings. */
  resetProgress: () => void;
}

export interface GameContextValue extends GameActions {
  /** `save.current` can name a level that is not in `levels`. */
  save: SaveData;
  levels: LevelEntry[];
  /** Ids of completed levels that exist in `levels`, in ascending order. */
  completed: number[];
  health: Meters;
  notice: GameNotice | null;
}

export const GameContext = createContext<GameContextValue | null>(null);

interface ProviderState {
  save: SaveData;
  notice: GameNotice | null;
  /** The storage notice appears once per visit, also after it is dismissed. */
  storageNoticeShown: boolean;
  /** The last save taken from another tab. It is already stored. */
  synced: SaveData | null;
}

type ProviderAction =
  GameAction | { type: "dismissNotice" } | { type: "writeFailed" };

function providerReducer(
  state: ProviderState,
  action: ProviderAction,
): ProviderState {
  switch (action.type) {
    case "dismissNotice":
      return { ...state, notice: null };
    case "writeFailed":
      if (state.storageNoticeShown) return state;
      return {
        ...state,
        notice: "storage-unavailable",
        storageNoticeShown: true,
      };
    default: {
      const save = gameReducer(state.save, action);
      if (save === state.save) return state;
      const synced = action.type === "syncSave" ? save : state.synced;
      return { ...state, save, synced };
    }
  }
}

const NOTICES: Record<LoadStatus, GameNotice | null> = {
  ok: null,
  empty: null,
  corrupt: "save-corrupt",
  unavailable: "storage-unavailable",
};

export interface GameProviderProps {
  children: ReactNode;
  levels: LevelEntry[];
  /** Defaults to the browser's localStorage. Read once. */
  storage?: Storage;
}

export function GameProvider({ children, levels, storage }: GameProviderProps) {
  const [{ store, loaded }] = useState(() => {
    const store = storage ?? getBrowserStorage();
    return { store, loaded: loadSave(store) };
  });
  const [{ save, notice, synced }, dispatch] = useReducer(providerReducer, {
    save: loaded.save,
    notice: NOTICES[loaded.status],
    storageNoticeShown: loaded.status === "unavailable",
    synced: null,
  });

  const lastSeenSave = useRef(loaded.save);
  useEffect(() => {
    if (save === lastSeenSave.current) return;
    lastSeenSave.current = save;
    // Writing it back would make two open tabs answer each other forever.
    if (save === synced) return;
    // An unread or not backed up save may still be there: leave it alone.
    if (loaded.status === "unavailable") return;
    if (!writeSave(save, store)) dispatch({ type: "writeFailed" });
  }, [save, synced, store, loaded]);

  useEffect(() => {
    const onStorage = ({ key, newValue, storageArea }: StorageEvent) => {
      if (storageArea !== store || key !== SAVE_KEY || newValue === null)
        return;
      const result = parseSave(newValue);
      if (result.ok) dispatch({ type: "syncSave", save: result.save });
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, [store]);

  useThemeSettings(save.settings);

  const actions = useMemo<GameActions>(
    () => ({
      dismissNotice: () => {
        dispatch({ type: "dismissNotice" });
      },
      startLevel: (levelId, from) => {
        dispatch({ type: "startLevel", levelId, from });
      },
      goToPhase: (phase) => {
        dispatch({ type: "goToPhase", phase });
      },
      recordMistake: () => {
        dispatch({ type: "recordMistake" });
      },
      takeHint: () => {
        dispatch({ type: "useHint" });
      },
      completeFix: (override) => {
        const now = new Date().toISOString();
        dispatch({ type: "completeFix", override, now });
      },
      finishLevel: () => {
        dispatch({ type: "finishLevel" });
      },
      updateSettings: (patch) => {
        dispatch({ type: "updateSettings", patch });
      },
      replaceSave: (next) => {
        dispatch({ type: "replaceSave", save: next });
      },
      resetProgress: () => {
        dispatch({ type: "reset" });
      },
    }),
    [],
  );

  const value = useMemo<GameContextValue>(() => {
    const contents = levels.map((level) => level.content);
    const completed = completedLevelIds(save).filter((id) =>
      contents.some((content) => content.id === id),
    );
    const health = plankHealth(contents, completed);
    return { ...actions, save, levels, completed, health, notice };
  }, [actions, save, levels, notice]);

  return <GameContext value={value}>{children}</GameContext>;
}
