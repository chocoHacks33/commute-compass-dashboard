export const sampleJourneys = [
  { id: 1, date: "2026-12-07", time: "08:05", route: "Home → Campus", mode: "Bus", durationMin: 38, distanceKm: 12.4, costSgd: 1.89 },
  { id: 2, date: "2026-12-07", time: "18:10", route: "Campus → Home", mode: "Train", durationMin: 34, distanceKm: 13.1, costSgd: 2.01 },
  { id: 3, date: "2026-12-08", time: "08:20", route: "Home → Campus", mode: "Train", durationMin: 31, distanceKm: 13.1, costSgd: 2.01 },
  { id: 4, date: "2026-12-08", time: "17:45", route: "Campus → Library", mode: "Walk", durationMin: 16, distanceKm: 1.3, costSgd: 0 },
  { id: 5, date: "2026-12-08", time: "20:30", route: "Library → Home", mode: "Bus", durationMin: 42, distanceKm: 11.7, costSgd: 1.78 },
  { id: 6, date: "2026-12-09", time: "09:00", route: "Home → Co-working space", mode: "Bicycle", durationMin: 27, distanceKm: 6.8, costSgd: 0 },
  { id: 7, date: "2026-12-09", time: "18:25", route: "Co-working space → Home", mode: "Bicycle", durationMin: 30, distanceKm: 6.8, costSgd: 0 },
  { id: 8, date: "2026-12-10", time: "08:15", route: "Home → Campus", mode: "Bus", durationMin: 44, distanceKm: 12.4, costSgd: 1.89 },
  { id: 9, date: "2026-12-10", time: "19:05", route: "Campus → Home", mode: "Train", durationMin: 36, distanceKm: 13.1, costSgd: 2.01 },
  { id: 10, date: "2026-12-11", time: "11:40", route: "Home → Town", mode: "Train", durationMin: 24, distanceKm: 9.5, costSgd: 1.64 },
  { id: 11, date: "2026-12-11", time: "16:20", route: "Town → Grocer", mode: "Walk", durationMin: 14, distanceKm: 1.1, costSgd: 0 },
  { id: 12, date: "2026-12-11", time: "17:10", route: "Grocer → Home", mode: "Bus", durationMin: 29, distanceKm: 8.7, costSgd: 1.55 },
  { id: 13, date: "2026-12-12", time: "10:00", route: "Home → Park", mode: "Bicycle", durationMin: 22, distanceKm: 5.2, costSgd: 0 },
  { id: 14, date: "2026-12-12", time: "12:15", route: "Park → Home", mode: "Bicycle", durationMin: 23, distanceKm: 5.2, costSgd: 0 },
  { id: 15, date: "2026-12-13", time: "14:30", route: "Home → Community centre", mode: "Walk", durationMin: 19, distanceKm: 1.6, costSgd: 0 }
];

export function calculateSummary(journeys) {
  return journeys.reduce(
    (summary, journey) => ({
      durationMin: summary.durationMin + journey.durationMin,
      distanceKm: summary.distanceKm + journey.distanceKm,
      costSgd: summary.costSgd + journey.costSgd,
      journeyCount: summary.journeyCount + 1
    }),
    { durationMin: 0, distanceKm: 0, costSgd: 0, journeyCount: 0 }
  );
}

export const emissionsKgPerPassengerKm = {
  Bicycle: 0,
  Bus: 0.089,
  Train: 0.035,
  Walk: 0
};

export function estimateEmissionsByMode(journeys, factors = emissionsKgPerPassengerKm) {
  const breakdown = journeys.reduce((modes, journey) => {
    const current = modes[journey.mode] ?? { mode: journey.mode, distanceKm: 0, emissionsKg: 0 };
    current.distanceKm += journey.distanceKm;
    current.emissionsKg += journey.distanceKm * (factors[journey.mode] ?? 0);
    modes[journey.mode] = current;
    return modes;
  }, {});

  return Object.values(breakdown)
    .map((item) => ({
      ...item,
      distanceKm: Number(item.distanceKm.toFixed(1)),
      emissionsKg: Number(item.emissionsKg.toFixed(2))
    }))
    .sort((left, right) => right.emissionsKg - left.emissionsKg || left.mode.localeCompare(right.mode));
}

export function formatDate(isoDate, locale = "en-SG") {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short"
  }).format(new Date(year, month - 1, day));
}

export function formatCurrency(value, locale = "en-SG") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "SGD"
  }).format(value);
}

export function formatDecimal(value) {
  return new Intl.NumberFormat("en-SG", { maximumFractionDigits: 1 }).format(value);
}
