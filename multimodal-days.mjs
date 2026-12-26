export function multimodalDays(entries) {
  const modes = new Map();
  for (const { date, mode } of entries) {
    if (!modes.has(date)) modes.set(date, new Set());
    modes.get(date).add(mode);
  }
  return "Days with multiple modes: " + [...modes.values()].filter(set => set.size > 1).length;
}
