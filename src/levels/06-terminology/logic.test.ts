import { expect, it } from "vitest";
import {
  chats,
  conceptText,
  pairs,
  tagItems,
  tagTargets,
  terms,
} from "./content";
import { checkPair, checkTag, checkWord } from "./logic";

it.each(chats)("chat $id: one word caused it", (chat) => {
  const right = chat.options.filter(
    ({ value }) => checkWord(chat, value).correct,
  );
  expect(right.map(({ value }) => value)).toEqual([chat.answer]);
  for (const { value, label } of chat.options) {
    expect(checkWord(chat, value).text).toBeTruthy();
    // Every option is really said in the chat.
    const said = chat.lines.map((line) => line.text).join(" ");
    expect(said).toContain(label);
  }
});

it.each(tagItems)("$label has one right term", ({ id }) => {
  for (const { value } of tagTargets) {
    const result = checkTag(id, value);
    expect(result.correct).toBe(value === id);
    expect(result.text).toBeTruthy();
  }
});

it.each(pairs)("$example has one right term", (pair) => {
  expect(pair.options).toContain(pair.answer);
  for (const term of pair.options) {
    const result = checkPair(pair, term);
    expect(result.correct).toBe(term === pair.answer);
    expect(result.text).toBeTruthy();
  }
});

it("shows all ten terms in the concept", () => {
  expect(new Set(conceptText.order)).toEqual(new Set(Object.keys(terms)));
  expect(conceptText.order).toHaveLength(10);
});
