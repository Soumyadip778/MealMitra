const router = require("express").Router();
const c = require("../controllers/adminController");
const { protect } = require("../middleware/auth");
const { allowRoles } = require("../middleware/roles");
router.use(protect, allowRoles("admin"));
router.get("/ngos/pending", c.pendingNgos);
router.patch("/ngos/:id/approve", c.approve);
router.patch("/ngos/:id/reject", c.reject);
module.exports = router;
