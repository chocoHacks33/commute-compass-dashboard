export function travelSpeed(entries) {
  if (!entries.length) return "No entries";
  let minutes = 0;
  let km = 0;
  for (const entry of entries) {
    if (entry.durationMin <= 0) continue;
    minutes += entry.durationMin;
    km += entry.distanceKm;
  }
  return minutes ? (km * 60 / minutes).toFixed(1) + " km/h overall" : "No timed trips";
}
