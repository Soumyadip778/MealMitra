const ApiError = require("../utils/ApiError");

// Allows only the listed roles. Use after protect.
// Example: router.get("/pending", protect, allowRoles("admin"), handler)
const allowRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403, "You do not have permission to do this"));
  }
  next();
};

// NGOs can only claim food after an admin has verified them.
const requireApproved = (req, res, next) => {
  if (req.user.role === "ngo" && !req.user.approved) {
    return next(new ApiError(403, "Your NGO is awaiting admin verification"));
  }
  next();
};

module.exports = { allowRoles, requireApproved };
