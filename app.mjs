import {
  buildDailyDuration,
  calculateSummary,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "./lib.mjs";

const rows = document.querySelector("#journey-rows");
const durationTrend = document.querySelector("#duration-trend");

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

function renderDurationTrend(journeys) {
  const dailyTotals = buildDailyDuration(journeys);
  const maximum = Math.max(...dailyTotals.map((day) => day.durationMin), 1);

  durationTrend.replaceChildren(
    ...dailyTotals.map((day) => {
      const item = document.createElement("li");
      const label = document.createElement("span");
      const track = document.createElement("span");
      const bar = document.createElement("span");
      const value = document.createElement("strong");

      label.className = "trend-label";
      label.textContent = formatDate(day.date).split(",")[0];
      track.className = "trend-track";
      track.setAttribute("role", "img");
      track.setAttribute("aria-label", `${formatDate(day.date)}: ${day.durationMin} minutes`);
      bar.className = "trend-bar";
      bar.style.width = `${Math.round((day.durationMin / maximum) * 100)}%`;
      value.textContent = `${day.durationMin} min`;
      track.append(bar);
      item.append(label, track, value);
      return item;
    })
  );
}

renderSummary(sampleJourneys);
renderRows(sampleJourneys);
renderDurationTrend(sampleJourneys);
