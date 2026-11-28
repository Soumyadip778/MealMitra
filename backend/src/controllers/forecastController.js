const asyncHandler = require("../utils/asyncHandler");
const { forecastFor } = require("../services/forecastService");

// GET /api/forecast?mealType=lunch&date=2026-12-01&eventTag=exam   (date defaults to tomorrow)
exports.get = asyncHandler(async (req, res) => {
  const mealType = req.query.mealType || "lunch";
  const target = req.query.date ? new Date(req.query.date) : new Date(Date.now() + 864e5);
  target.setUTCHours(0, 0, 0, 0);
  const result = await forecastFor(req.user._id, mealType, target, req.query.eventTag);
  res.json({ success: true, mealType, date: target, ...result });
});
