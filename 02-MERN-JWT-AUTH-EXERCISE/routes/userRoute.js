const express = require("express");
const {
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
} = require("../controller/userController");
const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();


router.use(protect);

router.get("/", authorizeRoles("ADMIN"), getAllUsers);
router.get("/:id", ownProfileOrAdmin, getUser);
router.patch("/:id", ownProfileOrAdmin, updateUser);
router.delete("/:id", authorizeRoles("ADMIN"), deleteUser);

module.exports = router;
