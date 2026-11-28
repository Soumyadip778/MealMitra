const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { allowRoles } = require("../middleware/roles");
router.get("/", protect, allowRoles("kitchen"), require("../controllers/forecastController").get);
module.exports = router;
