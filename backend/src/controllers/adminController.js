const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

exports.pendingNgos = asyncHandler(async (req, res) => {
  res.json({ success: true, ngos: await User.find({ role: "ngo", approved: false, active: true }).sort({ createdAt: 1 }) });
});
const setNgo = (update) => asyncHandler(async (req, res) => {
  const ngo = await User.findOneAndUpdate({ _id: req.params.id, role: "ngo" }, update, { new: true });
  if (!ngo) throw new ApiError(404, "NGO not found");
  res.json({ success: true, ngo });
});
exports.approve = setNgo({ approved: true });
exports.reject = setNgo({ active: false });
