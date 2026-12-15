import { sampleJourneys } from "./lib.mjs";

export function report(entries) {
  const totals = new Map();
  for (const { mode, distanceKm, costSgd } of entries) {
    if (distanceKm <= 0) continue;
    const total = totals.get(mode) ?? { cost: 0, km: 0 };
    total.cost += costSgd;
    total.km += distanceKm;
    totals.set(mode, total);
  }
  return [...totals]
    .filter(([, total]) => total.cost > 0)
    .map(([mode, { cost, km }]) => `${mode} · SGD ${(cost / km).toFixed(2)}/km`);
}

if (typeof document !== "undefined") {
  const lines = report(sampleJourneys);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "fare-rate");
  const heading = document.createElement("h2");
  heading.id = "fare-rate";
  heading.textContent = "Fare per kilometre by mode";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
