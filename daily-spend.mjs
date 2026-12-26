export function dailySpend(entries) {
  if (!entries.length) return "No fares logged";
  const cents = new Map();
  for (const { date, costSgd } of entries) {
    cents.set(date, (cents.get(date) ?? 0) + Math.round(costSgd * 100));
  }
  return "Peak day: SGD " + (Math.max(...cents.values()) / 100).toFixed(2);
}
