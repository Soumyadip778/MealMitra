const Claim = require("../models/Claim");
const asyncHandler = require("../utils/asyncHandler");
const rules = require("../config/rules.config");

// Meals saved = portions donated via claims. Cost and CO2e use the assumptions in rules.config.
exports.summary = asyncHandler(async (req, res) => {
  const match = req.user.role === "kitchen" ? { kitchen: req.user._id } : req.user.role === "ngo" ? { ngo: req.user._id } : {};
  const [r] = await Claim.aggregate([{ $match: match }, { $group: { _id: null, meals: { $sum: "$record.quantityDonated" }, claims: { $sum: 1 } } }]);
  const meals = r?.meals || 0;
  res.json({ success: true, mealsSaved: meals, claims: r?.claims || 0, costSaved: meals * rules.costPerMeal, co2eAvoided: +(meals * rules.co2ePerMeal).toFixed(1) });
});
