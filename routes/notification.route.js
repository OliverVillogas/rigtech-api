const express = require("express");
const router = express.Router();
const {
  getNotifications,
  getNotification,
  createNotification,
  updateNotification,
  deleteNotification
} = require("../controllers/notification.controller.js");

router.get("/", getNotifications);
router.get("/:id", getNotification);
router.post("/", createNotification);
router.put("/:id", updateNotification);
router.delete("/:id", deleteNotification);

module.exports = router;