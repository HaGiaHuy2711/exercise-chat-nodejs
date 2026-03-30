const express = require("express");
const router = express.Router();
const {
  getMessagesByUserId,
  sendMessage,
  getLastMessages,
} = require("../controllers/messages");

router.get("/:userID", getMessagesByUserId);
router.post("/:userID", sendMessage);
router.get("/", getLastMessages);

module.exports = router;