import { act, renderHook } from "@testing-library/react";
import { StrictMode, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createDefaultSave } from "@/game/storage/defaults";
import { BACKUP_KEY, loadSave, SAVE_KEY } from "@/game/storage/storage";
import type { LevelEntry, SaveData } from "@/game/types";
import { GameProvider } from "./GameContext";
import { useGame } from "./useGame";

function level(id: number): LevelEntry {
  return {
    content: {
      id,
      slug: `level-${String(id)}`,
      chapter: 1,
      title: `Level ${String(id)}`,
      minutes: 1,
      brief: { from: "mira", text: "" },
      struggleOutro: "",
      concept: { name: "", text: "" },
      withoutThis: "",
      takeaway: "",
      hints: ["", ""],
      recall: { question: "", correct: "", wrong: [], why: "" },
      code: [],
      meters: { consistency: 1, accessibility: 1, speed: 1 },
      handbook: [],
    },
    load: () => Promise.reject(new Error("not used")),
  };
}

const levels = [level(1), level(2)];

function renderGame(storage?: Storage) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <StrictMode>
      <GameProvider levels={levels} storage={storage}>
        {children}
      </GameProvider>
    </StrictMode>
  );
  return renderHook(() => useGame(), { wrapper });
}

function store(save: Partial<SaveData>) {
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({ ...createDefaultSave(), ...save }),
  );
}

function failWrites() {
  return vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("full", "QuotaExceededError");
  });
}

beforeEach(() => {
  localStorage.clear();
});

// Before the shared cleanup, which needs a working localStorage.
afterEach(() => {
  vi.restoreAllMocks();
});

describe("GameProvider", () => {
  it("plays a level and saves every step", () => {
    const { result } = renderGame();
    expect(result.current.health.speed).toBe(20);

    act(() => {
      result.current.startLevel(1);
    });
    act(() => {
      result.current.goToPhase("struggle");
      result.current.goToPhase("concept");
      result.current.goToPhase("fix");
      result.current.recordMistake();
      result.current.takeHint();
    });
    expect(loadSave().save.current).toEqual({
      levelId: 1,
      phase: "fix",
      mistakes: 1,
      hintUsed: true,
    });

    act(() => {
      result.current.completeFix();
    });
    expect(result.current.completed).toEqual([1]);
    expect(result.current.health.speed).toBe(60);
    expect(loadSave()).toEqual({ save: result.current.save, status: "ok" });
    expect(result.current.save.levels[1]?.stars).toBe(2);

    act(() => {
      result.current.finishLevel();
    });
    expect(loadSave().save.current).toBeNull();
  });

  it("resumes a refresh in Fix with the same mistakes and hint", () => {
    const current = {
      levelId: 1,
      phase: "fix",
      mistakes: 2,
      hintUsed: true,
    } as const;
    store({ current });
    const { result } = renderGame();
    expect(result.current.save.current).toEqual(current);
    expect(result.current.notice).toBeNull();
  });

  it("does not write until something changes", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    const { result } = renderGame();
    act(() => {
      result.current.recordMistake();
      result.current.dismissNotice();
    });
    expect(setItem).not.toHaveBeenCalled();
  });

  it("keeps settings on reset and replaces the save on import", () => {
    const { result } = renderGame();
    act(() => {
      result.current.replaceSave({
        ...createDefaultSave(),
        levels: { 1: { stars: 3, completedAt: "2026-01-01T00:00:00.000Z" } },
      });
      result.current.updateSettings({ theme: "dark" });
    });
    expect(result.current.completed).toEqual([1]);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    act(() => {
      result.current.resetProgress();
    });
    expect(result.current.completed).toEqual([]);
    expect(loadSave().save.settings.theme).toBe("dark");
  });

  it("copes with saved levels that do not exist in the game", () => {
    store({
      levels: { 77: { stars: 3, completedAt: "2026-01-01T00:00:00.000Z" } },
      current: { levelId: 99, phase: "fix", mistakes: 0, hintUsed: false },
    });
    const { result } = renderGame();
    expect(result.current.completed).toEqual([]);
    expect(result.current.health.consistency).toBe(20);
  });

  it("takes progress from another tab without losing it or writing back", () => {
    const { result } = renderGame();
    act(() => {
      result.current.startLevel(2);
    });
    const text = JSON.stringify({
      ...createDefaultSave(),
      levels: { 1: { stars: 3, completedAt: "2026-01-01T00:00:00.000Z" } },
    });
    localStorage.setItem(SAVE_KEY, text);
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: SAVE_KEY,
          newValue: text,
          storageArea: localStorage,
        }),
      );
    });
    expect(result.current.save.current?.levelId).toBe(2);
    expect(localStorage.getItem(SAVE_KEY)).toBe(text);

    act(() => {
      result.current.updateSettings({ theme: "dark" });
    });
    expect(loadSave(localStorage).save.levels[1]?.stars).toBe(3);
  });

  it("keeps action functions the same between renders", () => {
    const { result } = renderGame();
    const { startLevel, completeFix } = result.current;
    act(() => {
      startLevel(1);
    });
    expect(result.current.startLevel).toBe(startLevel);
    expect(result.current.completeFix).toBe(completeFix);
  });

  it("uses the storage it is given", () => {
    const { result } = renderGame(sessionStorage);
    act(() => {
      result.current.startLevel(1);
    });
    expect(sessionStorage.getItem(SAVE_KEY)).not.toBeNull();
    expect(localStorage.getItem(SAVE_KEY)).toBeNull();
    sessionStorage.clear();
  });
});

describe("storage problems", () => {
  it("reports a corrupt save and keeps its backup after new progress", () => {
    localStorage.setItem(SAVE_KEY, "{broken");
    const { result } = renderGame();
    expect(result.current.notice).toBe("save-corrupt");
    expect(localStorage.getItem(SAVE_KEY)).toBe("{broken");

    act(() => {
      result.current.dismissNotice();
      result.current.startLevel(1);
    });
    expect(result.current.notice).toBeNull();
    expect(localStorage.getItem(BACKUP_KEY)).toBe("{broken");
    expect(loadSave().status).toBe("ok");
  });

  it("never overwrites a corrupt save that could not be backed up", () => {
    localStorage.setItem(SAVE_KEY, "{broken");
    const setItem = failWrites();
    const { result } = renderGame();
    expect(result.current.notice).toBe("storage-unavailable");

    setItem.mockRestore();
    act(() => {
      result.current.startLevel(1);
    });
    expect(result.current.save.current?.levelId).toBe(1);
    expect(localStorage.getItem(SAVE_KEY)).toBe("{broken");
  });

  it("shows the notice once when writing fails, and keeps working", () => {
    failWrites();
    const { result } = renderGame();
    expect(result.current.notice).toBeNull();
    act(() => {
      result.current.startLevel(1);
    });
    expect(result.current.notice).toBe("storage-unavailable");

    act(() => {
      result.current.dismissNotice();
    });
    act(() => {
      result.current.goToPhase("struggle");
    });
    expect(result.current.notice).toBeNull();
    expect(result.current.save.current?.phase).toBe("struggle");
  });

  it("works when localStorage itself is blocked", () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("no", "SecurityError");
    });
    const { result } = renderGame();
    expect(result.current.notice).toBe("storage-unavailable");
    act(() => {
      result.current.startLevel(2);
    });
    expect(result.current.save.current?.levelId).toBe(2);
  });
});

describe("useGame", () => {
  it("explains a missing provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => renderHook(() => useGame())).toThrow("inside GameProvider");
  });
});
