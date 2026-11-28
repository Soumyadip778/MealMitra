// Admin-tunable rules. Values marked (assumption) are OUR defaults, not official figures.
module.exports = {
  // Safety
  maxSafeHours: 4,                 // (assumption) configurable safe-to-collect window
  requireExpiry: false,
  requiredFields: ["dish", "quantity", "isVeg", "cookedAt", "tempC"], // FSSAI-style record fields
  // Forecast
  forecastWeeks: 4,                // average of the last 4 same-weekday meals
  prepBuffer: 0.05,                // (assumption) 5% safety buffer on recommended prep
  eventMultipliers: { exam: 0.9, holiday: 0.5, fest: 1.15 }, // (assumption) event tweaks
  // Impact
  costPerMeal: 40,                 // (assumption) INR
  co2ePerMeal: 2.5,                // (assumption) kg CO2e
};
