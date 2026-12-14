import {
  buildJourneyCsv,
  calculateSummary,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "./lib.mjs";

const rows = document.querySelector("#journey-rows");
const exportButton = document.querySelector("#export-csv");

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

function downloadCsv() {
  const csv = buildJourneyCsv(sampleJourneys);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "commute-compass-2026-12-07-to-2026-12-13.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(downloadUrl);
}

exportButton.addEventListener("click", downloadCsv);

renderSummary(sampleJourneys);
renderRows(sampleJourneys);
