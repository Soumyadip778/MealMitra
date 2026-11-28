const router = require("express").Router();
const { register, login, me } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", register);   // public
router.post("/login", login);         // public
router.get("/me", protect, me);       // needs a valid token

module.exports = router;
