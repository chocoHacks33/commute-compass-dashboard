import {
  calculateSummary,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "./lib.mjs";

const rows = document.querySelector("#journey-rows");

function renderSummary(journeys) {
  const summary = calculateSummary(journeys);
  document.querySelector("#total-duration").textContent = `${summary.durationMin} min`;
  document.querySelector("#total-distance").textContent = `${formatDecimal(summary.distanceKm)} km`;
  document.querySelector("#total-cost").textContent = formatCurrency(summary.costSgd);
  document.querySelector("#journey-count").textContent = String(summary.journeyCount);
  document.querySelector("#log-summary").textContent = `${summary.journeyCount} journeys across ${new Set(journeys.map((journey) => journey.date)).size} days`;
}

function renderRows(journeys) {
  rows.replaceChildren(
    ...journeys.map((journey) => {
      const row = document.createElement("tr");
      const values = [
        formatDate(journey.date),
        journey.time,
        journey.route,
        journey.mode,
        `${journey.durationMin} min`,
        `${formatDecimal(journey.distanceKm)} km`,
        formatCurrency(journey.costSgd)
      ];

      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      return row;
    })
  );
}

renderSummary(sampleJourneys);
renderRows(sampleJourneys);

import { searchRoutes } from "./lib.mjs";

const search = document.querySelector("#route");
search.addEventListener("input", () => {
  const matches = searchRoutes(sampleJourneys, search.value);
  renderRows(matches);
  document.querySelector("#matches").textContent =
    `Showing ${matches.length} of ${sampleJourneys.length} journeys. Totals cover the full week.`;
});
