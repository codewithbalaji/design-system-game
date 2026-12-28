import { componentGuide } from "./componentGuide";
import { COMPONENT_IDS, TOPIC_IDS, type HandbookId } from "./ids";
import { topics } from "./topics";
import type { HandbookEntry } from "./types";

/** Every Handbook entry. Import only ids.ts outside the Handbook: this file is large. */
export const entries: HandbookEntry[] = [
  ...TOPIC_IDS.map((id) => ({ id, ...topics[id] })),
  ...COMPONENT_IDS.map((id) => ({ id, ...componentGuide[id] })),
];

const byId = new Map<string, HandbookEntry>(
  entries.map((entry) => [entry.id, entry]),
);

export function getEntry(id: HandbookId): HandbookEntry {
  const entry = byId.get(id);
  if (!entry) throw new Error(`No Handbook entry for ${id}`);
  return entry;
}
