import { sampleJourneys, formatDate } from "./lib.mjs";

export function report(entries) {
  const days = new Map();
  for (const trip of entries) {
    if (!["Walk", "Bicycle"].includes(trip.mode)) continue;
    const day = days.get(trip.date) ?? { minutes: 0, km: 0 };
    day.minutes += trip.durationMin;
    day.km += trip.distanceKm;
    days.set(trip.date, day);
  }
  return [...days.keys()].sort().map(date => {
    const { minutes, km } = days.get(date);
    return `${formatDate(date)} · ${minutes} min · ${km.toFixed(1)} km`;
  });
}

if (typeof document !== "undefined") {
  const lines = report(sampleJourneys);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "active-days");
  const heading = document.createElement("h2");
  heading.id = "active-days";
  heading.textContent = "Walking and cycling by day";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
