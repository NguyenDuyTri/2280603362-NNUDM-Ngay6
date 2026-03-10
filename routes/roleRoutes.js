const express = require("express");
const router = express.Router();
const {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
  getUsersByRoleId,
} = require("../controllers/roleController");

router.post("/", createRole);
router.get("/", getAllRoles);
router.get("/:id", getRoleById);
router.put("/:id", updateRole);
router.delete("/:id", deleteRole);

// Requirement 4: GET /roles/:id/users
router.get("/:id/users", getUsersByRoleId);

module.exports = router;
