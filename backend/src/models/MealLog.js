const mongoose = require("mongoose");

// Daily prepared vs consumed record. This is the training data for the forecast.
const mealLogSchema = new mongoose.Schema(
  {
    kitchen: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    date: { type: Date, required: true },                               // store as start of day
    mealType: { type: String, enum: ["breakfast", "lunch", "dinner"], required: true },
    prepared: { type: Number, required: true, min: 0 },
    consumed: { type: Number, required: true, min: 0 },
    eventTag: { type: String, trim: true },                             // e.g. "exam", "holiday", "fest"
    synthetic: { type: Boolean, default: false },                       // true for seeded demo data
  },
  { timestamps: true }
);

// One log per kitchen, day and meal.
mealLogSchema.index({ kitchen: 1, date: 1, mealType: 1 }, { unique: true });

// Surplus = prepared - consumed (never negative).
mealLogSchema.virtual("surplus").get(function () {
  return Math.max(0, this.prepared - this.consumed);
});
mealLogSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("MealLog", mealLogSchema);
