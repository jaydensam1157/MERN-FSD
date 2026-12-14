const express = require("express");
const {
  getAllUsers,
  getUser,
  getUserRequests,
  deleteUser,
} = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllUsers);
router.get("/:id/requests", getUserRequests);
router.get("/:id", getUser);
router.delete("/:id", deleteUser);

module.exports = router;
