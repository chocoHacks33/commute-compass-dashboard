import { sampleJourneys, formatDate } from "./lib.mjs";

export function report(entries) {
  const lines = [];
  for (const trip of entries) {
    const [hour, minute] = trip.time.split(":").map(Number);
    const end = hour * 60 + minute + trip.durationMin;
    if (end <= 18 * 60) continue;
    const pad = value => String(value).padStart(2, "0");
    const clock = pad(Math.floor(end / 60) % 24) + ":" + pad(end % 60);
    const offset = end >= 1440 ? ` (+${Math.floor(end / 1440)}d)` : "";
    lines.push(`${formatDate(trip.date)} · ${trip.route} · ${trip.time} → ${clock}${offset}`);
  }
  return lines;
}

if (typeof document !== "undefined") {
  const lines = report(sampleJourneys);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "arrival-clock");
  const heading = document.createElement("h2");
  heading.id = "arrival-clock";
  heading.textContent = "Estimated arrivals after 6 pm";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
