const Batch = require("../models/Batch");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { checkBatch } = require("../services/safetyService");

// Lazy expiry (replaces a cron job): mark stale listings as expired.
const expireStale = () => Batch.updateMany({ status: "available", safeUntil: { $lte: new Date() } }, { status: "expired" });

exports.create = asyncHandler(async (req, res) => {
  const { dish, quantity, unit, isVeg, cookedAt, expiryAt, tempC, pickupArea, notes } = req.body;
  const data = { dish, quantity, isVeg, cookedAt: cookedAt || new Date(), expiryAt, tempC };
  const check = checkBatch(data);
  if (!check.ok) throw new ApiError(422, "Batch failed safety checks", check.errors);
  const batch = await Batch.create({ ...data, unit, notes, kitchen: req.user._id, safeUntil: check.safeUntil, pickupArea: pickupArea || req.user.area });
  res.status(201).json({ success: true, batch });
});

exports.listActive = asyncHandler(async (req, res) => {
  await expireStale();
  const batches = await Batch.findActive().populate("kitchen", "organization name area");
  res.json({ success: true, batches });
});

exports.mine = asyncHandler(async (req, res) => {
  await expireStale();
  res.json({ success: true, batches: await Batch.find({ kitchen: req.user._id }).sort({ createdAt: -1 }) });
});

exports.cancel = asyncHandler(async (req, res) => {
  const b = await Batch.findOneAndUpdate({ _id: req.params.id, kitchen: req.user._id, status: "available" }, { status: "cancelled" }, { new: true });
  if (!b) throw new ApiError(404, "Available batch not found");
  res.json({ success: true, batch: b });
});
