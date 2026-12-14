import {
  calculateSummary,
  estimateEmissionsByMode,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "./lib.mjs";

const rows = document.querySelector("#journey-rows");
const emissionsBreakdown = document.querySelector("#emissions-breakdown");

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

function renderEmissions(journeys) {
  const breakdown = estimateEmissionsByMode(journeys);
  const totalKg = breakdown.reduce((sum, item) => sum + item.emissionsKg, 0);
  const maximum = Math.max(...breakdown.map((item) => item.emissionsKg), 0.01);
  document.querySelector("#emissions-total").textContent = `${formatDecimal(totalKg)} kg CO₂e`;

  emissionsBreakdown.replaceChildren(
    ...breakdown.map((item) => {
      const listItem = document.createElement("li");
      const heading = document.createElement("div");
      const mode = document.createElement("strong");
      const value = document.createElement("span");
      const track = document.createElement("div");
      const bar = document.createElement("span");

      mode.textContent = item.mode;
      value.textContent = `${formatDecimal(item.emissionsKg)} kg from ${formatDecimal(item.distanceKm)} km`;
      track.className = "emissions-track";
      track.setAttribute("role", "img");
      track.setAttribute("aria-label", `${item.mode}: ${formatDecimal(item.emissionsKg)} kilograms of estimated carbon dioxide equivalent`);
      bar.style.width = `${Math.round((item.emissionsKg / maximum) * 100)}%`;
      heading.append(mode, value);
      track.append(bar);
      listItem.append(heading, track);
      return listItem;
    })
  );
}

renderSummary(sampleJourneys);
renderRows(sampleJourneys);
renderEmissions(sampleJourneys);
