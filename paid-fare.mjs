export function paidFare(entries) {
  if (!entries.length) return "No entries";
  const paid = entries.filter(entry => entry.costSgd > 0);
  if (!paid.length) return "All trips free";
  const total = paid.reduce((sum, entry) => sum + Math.round(entry.costSgd * 100), 0);
  return "S$" + (Math.round(total / paid.length) / 100).toFixed(2) + " per paid trip";
}
