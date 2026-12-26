export function earlyDepartures(entries) {
  // Log times use zero-padded local HH:mm values.
  const early = entries.filter(e => e.time < "09:00");
  return "Before 9 am: " + early.length;
}
