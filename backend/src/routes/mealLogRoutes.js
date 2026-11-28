const router = require("express").Router();
const c = require("../controllers/mealLogController");
const { protect } = require("../middleware/auth");
const { allowRoles } = require("../middleware/roles");
router.use(protect, allowRoles("kitchen"));
router.get("/", c.list);
router.post("/", c.add);
module.exports = router;
