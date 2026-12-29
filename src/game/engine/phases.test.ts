import { describe, expect, it } from "vitest";
import { canGoToPhase, nextPhase } from "./phases";

describe("nextPhase", () => {
  it("follows the level loop and ends after Result", () => {
    expect(nextPhase("brief")).toBe("struggle");
    expect(nextPhase("struggle")).toBe("concept");
    expect(nextPhase("concept")).toBe("fix");
    expect(nextPhase("fix")).toBe("result");
    expect(nextPhase("result")).toBeNull();
  });
});

describe("canGoToPhase", () => {
  it("allows one step forward and any step back", () => {
    expect(canGoToPhase("brief", "struggle")).toBe(true);
    expect(canGoToPhase("fix", "concept")).toBe(true);
    expect(canGoToPhase("fix", "brief")).toBe(true);
  });

  it("does not allow skipping ahead", () => {
    expect(canGoToPhase("brief", "concept")).toBe(false);
    expect(canGoToPhase("struggle", "fix")).toBe(false);
  });

  it("does not allow entering or leaving Result", () => {
    expect(canGoToPhase("fix", "result")).toBe(false);
    expect(canGoToPhase("result", "fix")).toBe(false);
  });
});
