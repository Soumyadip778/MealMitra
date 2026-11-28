const mongoose = require("mongoose");

// One claim per batch. Also serves as the FSSAI-style donation record,
// so key batch fields are copied here as a snapshot for traceability.
const claimSchema = new mongoose.Schema(
  {
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch", required: true, unique: true },
    ngo: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    kitchen: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },

    status: { type: String, enum: ["claimed", "picked_up", "cancelled"], default: "claimed" },
    claimedAt: { type: Date, default: Date.now },
    pickedUpAt: { type: Date },

    // Snapshot of the donation record
    record: {
      item: String,
      quantityDonated: Number,
      cookedAt: Date,
      expiryAt: Date,
      tempC: Number,
      isVeg: Boolean,
      area: String,               // area where food is distributed
      dateOfDistribution: Date,   // set when picked up
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Claim", claimSchema);
