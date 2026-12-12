const express = require("express");
const router = express.Router();
const authentication = require("../middleware/authMiddleware");
const {
  getAllMessages,
  createNewMessage,
  deleteMessage,
} = require("../controllers/messagesController");

router.get("/", getAllMessages);
router.post("/", authentication, createNewMessage);
router.delete("/:id", authentication, deleteMessage);

module.exports = router;
