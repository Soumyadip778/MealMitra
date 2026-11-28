const mongoose = require("mongoose");

// A batch of surplus cooked food listed by a kitchen.
// Fields mirror what FSSAI's surplus-food records ask for
// (item, dates, quantity, temperature, area).
const batchSchema = new mongoose.Schema(
  {
    kitchen: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    dish: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1 },          // number of portions
    unit: { type: String, default: "portions" },
    isVeg: { type: Boolean, required: true },                    // veg and non-veg are never mixed
    cookedAt: { type: Date, required: true },
    expiryAt: { type: Date },                                    // best-before; enforced by safetyService
    tempC: { type: Number, required: true },                     // food temperature when listed
    pickupArea: { type: String, trim: true },
    notes: { type: String, trim: true },

    // Computed by safetyService when the batch is created:
    // cookedAt + configured safety window.
    safeUntil: { type: Date, required: true, index: true },

    status: {
      type: String,
      enum: ["available", "claimed", "expired", "cancelled"],
      default: "available",
      index: true,
    },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

// True if the batch can no longer be safely claimed.
batchSchema.methods.isPastSafeWindow = function (now = new Date()) {
  return now > this.safeUntil || (this.expiryAt && now > this.expiryAt);
};

// Used by the claim and listing queries to hide stale batches.
batchSchema.statics.findActive = function (now = new Date()) {
  return this.find({ status: "available", safeUntil: { $gt: now } }).sort({ safeUntil: 1 });
};

module.exports = mongoose.model("Batch", batchSchema);
