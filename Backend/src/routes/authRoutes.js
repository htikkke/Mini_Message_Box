const express = require("express");
const router = express.Router();
const { Register, LogIn, LogOut } = require("../controllers/authController");

router.post("/register", Register);
router.post("/login", LogIn);
router.post("/logout", LogOut);

module.exports = router;
