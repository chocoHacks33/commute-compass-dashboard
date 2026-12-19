export function modeMix(entries) {
  if (!entries.length) return "No entries";
  const counts = new Map();
  for (const { mode } of entries) {
    counts.set(mode, (counts.get(mode) ?? 0) + 1);
  }
  const peak = Math.max(...counts.values());
  const leaders = [...counts.keys()].filter(mode => counts.get(mode) === peak).sort();
  return "Most used: " + leaders.join(", ");
}
