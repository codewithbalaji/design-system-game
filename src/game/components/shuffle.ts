/** Returns a shuffled copy. Pass `random` to make the order predictable. */
export function shuffle<T>(
  items: readonly T[],
  random: () => number = Math.random,
): T[] {
  return items
    .map((item) => ({ item, order: random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}
