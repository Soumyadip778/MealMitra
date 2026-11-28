const defaults = require("../config/rules.config");

// Returns { ok, errors:[{code,message}], safeUntil }
function checkBatch(b, now = new Date(), rules = defaults) {
  const errors = [];
  const missing = rules.requiredFields.filter((f) => b[f] === undefined || b[f] === null || b[f] === "");
  if (missing.length) return { ok: false, safeUntil: null, errors: [{ code: "MISSING_FIELDS", message: `Missing: ${missing.join(", ")}` }] };

  const cooked = new Date(b.cookedAt);
  if (isNaN(cooked) || cooked > now) errors.push({ code: "BAD_COOKED_TIME", message: "Cooked time is invalid or in the future" });
  const safeUntil = new Date(cooked.getTime() + rules.maxSafeHours * 36e5);
  if (now >= safeUntil) errors.push({ code: "SAFETY_WINDOW_EXCEEDED", message: `Food cooked more than ${rules.maxSafeHours} hours ago cannot be listed` });
  if (rules.requireExpiry && !b.expiryAt) errors.push({ code: "MISSING_EXPIRY", message: "Expiry time is required" });
  if (b.expiryAt && now > new Date(b.expiryAt)) errors.push({ code: "PAST_SHELF_LIFE", message: "Food is past its shelf life" });
  return { ok: errors.length === 0, errors, safeUntil };
}
module.exports = { checkBatch };
