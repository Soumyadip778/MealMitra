const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ["kitchen", "ngo", "admin"], required: true },
    organization: { type: String, trim: true },       // canteen or NGO name
    phone: { type: String, trim: true },
    area: { type: String, trim: true },               // used for pickup/distribution area
    fssaiNo: { type: String, trim: true },            // FSSAI registration no. (required for NGOs)
    // NGOs must be approved by an admin before they can claim food.
    approved: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// NGOs start unapproved and must provide an FSSAI number.
userSchema.pre("validate", function (next) {
  if (this.isNew && this.role === "ngo") {
    this.approved = false;
    if (!this.fssaiNo) this.invalidate("fssaiNo", "FSSAI registration number is required for NGOs");
  }
  next();
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model("User", userSchema);
