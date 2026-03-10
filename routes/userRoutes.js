const express = require("express");
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  enableUser,
  disableUser,
} = require("../controllers/userController");

router.post("/", createUser);
router.get("/", getAllUsers);           // ?username=... để filter
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

// Requirement 2 & 3
router.post("/enable", enableUser);
router.post("/disable", disableUser);

module.exports = router;
