const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");

// Shape of the user object sent to the frontend (never includes the password).
const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  organization: u.organization,
  area: u.area,
  phone: u.phone,
  fssaiNo: u.fssaiNo,
  approved: u.approved,
});

// POST /api/auth/register
// Public signup for kitchens and NGOs. Admins are created by the seed script only.
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role, organization, phone, area, fssaiNo } = req.body;

  if (!name || !email || !password || !role) {
    throw new ApiError(400, "name, email, password and role are required");
  }
  if (!["kitchen", "ngo"].includes(role)) {
    throw new ApiError(400, "role must be 'kitchen' or 'ngo'");
  }

  const user = await User.create({ name, email, password, role, organization, phone, area, fssaiNo });

  res.status(201).json({
    success: true,
    token: generateToken(user),
    user: publicUser(user),
    message: role === "ngo" ? "Registered. An admin must verify your NGO before you can claim food." : "Registered.",
  });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, "email and password are required");

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) throw new ApiError(401, "Invalid email or password");
  if (!user.active) throw new ApiError(403, "Account deactivated");

  res.json({ success: true, token: generateToken(user), user: publicUser(user) });
});

// GET /api/auth/me
// Lets the frontend restore the session and see the latest approval status.
exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});
