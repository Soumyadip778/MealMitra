const MealLog = require("../models/MealLog");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const dayStart = (d) => { const x = new Date(d); x.setUTCHours(0, 0, 0, 0); return x; };

// POST /api/meal-logs  (upserts one log per kitchen + day + meal)
exports.add = asyncHandler(async (req, res) => {
  const { date, mealType, prepared, consumed, eventTag } = req.body;
  if (!date || !mealType || prepared == null || consumed == null) throw new ApiError(400, "date, mealType, prepared and consumed are required");
  if (consumed > prepared) throw new ApiError(400, "Consumed cannot be more than prepared");
  const log = await MealLog.findOneAndUpdate(
    { kitchen: req.user._id, date: dayStart(date), mealType },
    { prepared, consumed, eventTag: eventTag || undefined, synthetic: false },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ success: true, log });
});

// GET /api/meal-logs  (latest 30)
exports.list = asyncHandler(async (req, res) => {
  res.json({ success: true, logs: await MealLog.find({ kitchen: req.user._id }).sort({ date: -1 }).limit(30) });
});
