const rules = require("../config/rules.config");

const avg = (a) => a.reduce((s, n) => s + n, 0) / a.length;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const mult = (tag, r) => (tag && r.eventMultipliers[tag]) || 1;

// Pure function (easy to test). logs: ascending by date, one kitchen + one meal type.
function compute(logs, target, eventTag, r = rules) {
  const wd = target.getUTCDay();
  const same = logs.filter((l) => new Date(l.date).getUTCDay() === wd).slice(-r.forecastWeeks);
  if (!same.length) return { enough: false };

  const expected = Math.round(avg(same.map((l) => l.consumed)) * mult(eventTag, r));
  const usualPrep = avg(same.map((l) => l.prepared));

  // Backtest: predict each past meal from the (up to 4) earlier same-weekday meals, report average error.
  const errs = [];
  const seen = {};
  for (const l of logs) {
    const d = new Date(l.date).getUTCDay();
    const prev = (seen[d] = seen[d] || []);
    if (prev.length >= 2 && l.consumed > 0) {
      const pred = avg(prev.slice(-r.forecastWeeks).map((p) => p.consumed)) * mult(l.eventTag, r);
      errs.push(Math.abs(pred - l.consumed) / l.consumed);
    }
    prev.push(l);
  }

  return {
    enough: true,
    weekday: DAYS[wd],
    basedOn: same.length,
    expected,
    likelySurplus: Math.max(0, Math.round(usualPrep - expected)), // if the kitchen cooks as usual
    recommendedPrep: Math.ceil(expected * (1 + r.prepBuffer)),
    eventTag: eventTag || null,
    accuracy: errs.length ? Math.round((1 - avg(errs)) * 100) : null, // 100 - MAPE
    backtestSamples: errs.length,
    history: logs.slice(-7).map((l) => ({ date: l.date, prepared: l.prepared, consumed: l.consumed })),
    method: `Average of the last ${same.length} ${DAYS[wd]} meals${eventTag ? ` × ${eventTag} adjustment` : ""}`,
  };
}

async function forecastFor(kitchenId, mealType, target, eventTag) {
  const MealLog = require("../models/MealLog"); // loaded here so compute() can be tested without a DB
  const logs = await MealLog.find({ kitchen: kitchenId, mealType, date: { $lt: target } }).sort({ date: 1 }).lean();
  return compute(logs, target, eventTag);
}

module.exports = { compute, forecastFor };
