export function longTrips(entries) {
  if (!entries.length) return "No entries";
  const count = entries.filter(entry => entry.durationMin >= 30).length;
  return count + " of " + entries.length + " trips took 30+ min";
}
