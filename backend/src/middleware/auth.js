const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

// Protects a route: requires "Authorization: Bearer <token>".
// On success, attaches the full user document to req.user.
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) throw new ApiError(401, "Not logged in");

  const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET); // errors handled by errorHandler
  const user = await User.findById(decoded.id);
  if (!user || !user.active) throw new ApiError(401, "Account not found or deactivated");

  req.user = user;
  next();
});

module.exports = { protect };
