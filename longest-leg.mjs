export function longestLeg(entries) {
  if (!entries.length) return "No journeys";
  const longest = entries.reduce((a, b) => a.distanceKm >= b.distanceKm ? a : b);
  return "Longest: " + longest.route + " (" + longest.distanceKm + " km)";
}
