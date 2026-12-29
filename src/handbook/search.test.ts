import { describe, expect, it } from "vitest";
import { entries } from "./entries";
import { searchEntries, toWords } from "./search";

const find = (query: string) => searchEntries(entries, query).map((e) => e.id);

describe("searchEntries", () => {
  it("finds the trash icon with “delete”", () => {
    expect(find("delete")[0]).toBe("trash-icon");
  });

  it("ignores case, accents, hyphens and extra space", () => {
    expect(find("  DARK-Mode ")[0]).toBe("dark-mode");
    expect(find("tóken")).toEqual(find("token"));
    expect(find("token")[0]).toBe("token");
  });

  it("needs every word to match", () => {
    expect(find("icon delete")).toEqual(["trash-icon"]);
    expect(find("icon zebra")).toEqual([]);
  });

  it("matches the start of words, and plurals", () => {
    expect(find("typog")).toContain("typography");
    expect(find("tooltips")[0]).toBe("tooltip");
    expect(find("oken")).toEqual([]);
  });

  it("puts a match in the name before one in the keywords", () => {
    expect(find("button")[0]).toBe("button");
    expect(find("contrast")[0]).toBe("contrast");
  });

  it("ignores filler words, unless there is nothing else", () => {
    expect(find("what is a token")).toEqual(find("token"));
    expect(find("on")).toContain("switch");
  });

  it("finds names with symbols", () => {
    expect(find("a/b test")).toContain("experiments");
    expect(find("don't")).toContain("guidelines");
  });

  it("returns everything in order for an empty query", () => {
    expect(searchEntries(entries, " ?! ")).toEqual(entries);
  });

  it.each(entries)("finds $id by its own name", ({ id, term }) => {
    expect(find(term)).toContain(id);
  });
});

describe("toWords", () => {
  it("splits and simplifies", () => {
    expect(toWords("Déjà-vu, Users’ 15px!")).toEqual([
      "deja",
      "vu",
      "users",
      "15px",
    ]);
  });
});
