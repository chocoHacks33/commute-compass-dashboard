export function dailyTime(entries) {
  const days = new Set(entries.map(e => e.date));
  if (!days.size) return "No travel days";
  const minutes = entries.reduce((sum, e) => sum + e.durationMin, 0);
  return Math.round(minutes / days.size) + " min per travel day";
}
