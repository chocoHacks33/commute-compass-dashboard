import { sampleJourneys } from "./lib.mjs";

export function report(entries) {
  const routes = new Map();
  for (const { route, durationMin } of entries) {
    if (!routes.has(route)) routes.set(route, []);
    routes.get(route).push(durationMin);
  }
  const lines = [];
  for (const [route, times] of routes) {
    if (times.length < 2) continue;
    const low = Math.min(...times);
    const high = Math.max(...times);
    lines.push(`${route} · ${times.length} trips · ${low}–${high} min · ${high - low} min spread`);
  }
  return lines;
}

if (typeof document !== "undefined") {
  const lines = report(sampleJourneys);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "route-range");
  const heading = document.createElement("h2");
  heading.id = "route-range";
  heading.textContent = "Travel time on repeat routes";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
