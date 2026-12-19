export function busyDays(entries) {
  if (!entries.length) return "No entries";
  const days = new Map();
  for (const { date } of entries) {
    days.set(date, (days.get(date) ?? 0) + 1);
  }
  const max = Math.max(...days.values());
  if (max === 1) return "One trip per logged day";
  const dates = [...days.keys()].filter(date => days.get(date) === max).sort();
  return "Peak trips per day: " + max + " (" + dates.join(", ") + ")";
}
