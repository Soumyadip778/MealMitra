const router = require("express").Router();
const c = require("../controllers/claimController");
const { protect } = require("../middleware/auth");
const { allowRoles, requireApproved } = require("../middleware/roles");
router.use(protect, allowRoles("ngo"));
router.get("/mine", c.mine);
router.post("/:id", requireApproved, c.claim);
router.patch("/:id/picked-up", requireApproved, c.pickedUp);
module.exports = router;
