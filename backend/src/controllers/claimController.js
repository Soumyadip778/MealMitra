const Batch = require("../models/Batch");
const Claim = require("../models/Claim");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

// Atomic: only one NGO can win, and only while the batch is inside its safe window.
exports.claim = asyncHandler(async (req, res) => {
  const now = new Date();
  const batch = await Batch.findOneAndUpdate(
    { _id: req.params.id, status: "available", safeUntil: { $gt: now }, $or: [{ expiryAt: null }, { expiryAt: { $gt: now } }] },
    { status: "claimed", claimedBy: req.user._id },
    { new: true }
  );
  if (!batch) throw new ApiError(409, "No longer available: already claimed or past its safe window");
  const claim = await Claim.create({
    batch: batch._id, ngo: req.user._id, kitchen: batch.kitchen,
    record: { item: batch.dish, quantityDonated: batch.quantity, cookedAt: batch.cookedAt, expiryAt: batch.expiryAt, tempC: batch.tempC, isVeg: batch.isVeg, area: batch.pickupArea },
  });
  res.status(201).json({ success: true, claim });
});

exports.mine = asyncHandler(async (req, res) => {
  const claims = await Claim.find({ ngo: req.user._id }).populate("batch", "dish quantity pickupArea").sort({ createdAt: -1 });
  res.json({ success: true, claims });
});

exports.pickedUp = asyncHandler(async (req, res) => {
  const now = new Date();
  const c = await Claim.findOneAndUpdate({ _id: req.params.id, ngo: req.user._id, status: "claimed" }, { status: "picked_up", pickedUpAt: now, "record.dateOfDistribution": now }, { new: true });
  if (!c) throw new ApiError(404, "Open claim not found");
  res.json({ success: true, claim: c });
});
