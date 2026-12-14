import {
  calculateSummary,
  calculateBudgetStatus,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "./lib.mjs";

const rows = document.querySelector("#journey-rows");
const budgetForm = document.querySelector("#budget-form");
const budgetInput = document.querySelector("#budget-input");
const budgetProgress = document.querySelector("#budget-progress");
const budgetUsed = document.querySelector("#budget-used");
const budgetMessage = document.querySelector("#budget-message");
const budgetStorageKey = "commute-compass-weekly-budget";

function readSavedBudget() {
  try {
    const savedBudget = Number(localStorage.getItem(budgetStorageKey));
    return savedBudget > 0 ? savedBudget : 20;
  } catch {
    return 20;
  }
}

function saveBudget(value) {
  try {
    localStorage.setItem(budgetStorageKey, String(value));
  } catch {
    // The budget still works for this session when storage is unavailable.
  }
}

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

function renderBudget(budgetSgd) {
  const { costSgd } = calculateSummary(sampleJourneys);
  const status = calculateBudgetStatus(costSgd, budgetSgd);
  budgetInput.value = String(status.budgetSgd);
  budgetProgress.value = Math.min(status.percentUsed, 100);
  budgetProgress.setAttribute("aria-label", `${status.percentUsed}% of weekly travel budget used`);
  budgetUsed.textContent = `${formatCurrency(costSgd)} of ${formatCurrency(status.budgetSgd)} used`;
  budgetMessage.textContent = status.isOverBudget
    ? `${formatCurrency(Math.abs(status.remainingSgd))} over budget`
    : `${formatCurrency(status.remainingSgd)} remaining`;
  budgetMessage.classList.toggle("is-over-budget", status.isOverBudget);
}

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const budgetSgd = Number(budgetInput.value);
  if (!budgetInput.reportValidity() || budgetSgd <= 0) return;
  saveBudget(budgetSgd);
  renderBudget(budgetSgd);
});

renderSummary(sampleJourneys);
renderRows(sampleJourneys);
renderBudget(readSavedBudget());
