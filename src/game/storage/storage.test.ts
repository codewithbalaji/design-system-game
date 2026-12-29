import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SaveData } from "@/game/types";
import { createDefaultSave } from "./defaults";
import {
  BACKUP_KEY,
  getBrowserStorage,
  loadSave,
  SAVE_KEY,
  writeSave,
} from "./storage";

const save: SaveData = {
  ...createDefaultSave(),
  levels: { 1: { stars: 2, completedAt: "2026-01-01T00:00:00.000Z" } },
};

function failOn(method: "getItem" | "setItem") {
  vi.spyOn(Storage.prototype, method).mockImplementation(() => {
    throw new DOMException("no", "QuotaExceededError");
  });
}

function blockLocalStorage() {
  vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("no", "SecurityError");
  });
}

beforeEach(() => {
  localStorage.clear();
});

// Before the shared cleanup, which needs a working localStorage.
afterEach(() => {
  vi.restoreAllMocks();
});

describe("loadSave", () => {
  it("returns a new save when nothing is stored", () => {
    expect(loadSave()).toEqual({ save: createDefaultSave(), status: "empty" });
    expect(localStorage).toHaveLength(0);
  });

  it("returns what was written", () => {
    expect(writeSave(save)).toBe(true);
    expect(loadSave()).toEqual({ save, status: "ok" });
  });

  it.each(["{broken", "null", '{"version":99}', '{"version":1,"levels":3}'])(
    "backs up the unreadable save %j and starts fresh",
    (text) => {
      localStorage.setItem(SAVE_KEY, text);
      expect(loadSave()).toEqual({
        save: createDefaultSave(),
        status: "corrupt",
      });
      expect(localStorage.getItem(BACKUP_KEY)).toBe(text);
    },
  );

  it("is unavailable when a corrupt save cannot be backed up", () => {
    localStorage.setItem(SAVE_KEY, "{broken");
    failOn("setItem");
    expect(loadSave().status).toBe("unavailable");
    expect(localStorage.getItem(SAVE_KEY)).toBe("{broken");
  });

  it("is unavailable when reading fails", () => {
    failOn("getItem");
    expect(loadSave()).toEqual({
      save: createDefaultSave(),
      status: "unavailable",
    });
  });
});

describe("blocked and full storage", () => {
  it("handles localStorage that throws on access", () => {
    blockLocalStorage();
    expect(getBrowserStorage()).toBeNull();
    expect(loadSave().status).toBe("unavailable");
    expect(writeSave(save)).toBe(false);
  });

  it("returns false when the quota is full", () => {
    failOn("setItem");
    expect(writeSave(save)).toBe(false);
  });
});
