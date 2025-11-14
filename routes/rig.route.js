const express = require("express");
const router = express.Router();
const {
  getRigs,
  getRig,
  createRig,
  updateRig,
  deleteRig
} = require("../controllers/rig.controller.js");

router.get("/", getRigs);
router.get("/:id", getRig);
router.post("/", createRig);
router.put("/:id", updateRig);
router.delete("/:id", deleteRig);

module.exports = router;