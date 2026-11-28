require("dotenv").config();
const fs = require("fs");
const path = require("path");
const connectDB = require("../config/db");
const User = require("../models/User");
const MealLog = require("../models/MealLog");

(async () => {
  await connectDB();
  const emails = ["admin@mealmitra.test", "kitchen@mealmitra.test", "ngo@mealmitra.test"];
  const old = await User.find({ email: { $in: emails } });
  await MealLog.deleteMany({ kitchen: { $in: old.map((u) => u._id) } });
  await User.deleteMany({ email: { $in: emails } });

  await User.create({ name: "Admin", email: emails[0], password: "admin123", role: "admin" });
  const kitchen = await User.create({ name: "Hostel Mess", email: emails[1], password: "kitchen123", role: "kitchen", organization: "Hostel A Mess", area: "Campus Gate 1" });
  const ngo = await User.create({ name: "Helping Hands", email: emails[2], password: "ngo12345", role: "ngo", organization: "Helping Hands NGO", fssaiNo: "12345678901234", area: "Bhubaneswar" });
  ngo.approved = true; await ngo.save();

  // Synthetic meal logs, dated relative to today so the forecast always has fresh history.
  const rows = JSON.parse(fs.readFileSync(path.join(__dirname, "meals.sample.json"), "utf8"));
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  await MealLog.insertMany(rows.map((r) => ({
    kitchen: kitchen._id, date: new Date(today.getTime() - r.daysAgo * 864e5),
    mealType: r.mealType, prepared: r.prepared, consumed: r.consumed, eventTag: r.eventTag, synthetic: true,
  })));

  console.log(`Seeded ${rows.length} synthetic meal logs.`);
  console.log("Logins: admin@ / kitchen@ / ngo@mealmitra.test  (admin123 / kitchen123 / ngo12345)");
  process.exit(0);
})();
