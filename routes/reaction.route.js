const express = require("express");
const router = express.Router();
const {
  getReactions,
  getReaction,
  createReaction,
  updateReaction,
  deleteReaction
} = require("../controllers/reaction.controller.js");

router.get("/", getReactions);
router.get("/:id", getReaction);
router.post("/", createReaction);
router.put("/:id", updateReaction);
router.delete("/:id", deleteReaction);

module.exports = router;