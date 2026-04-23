const express = require("express");
const router = express.Router();

const parentController = require("../controllers/parent.controller");

// =========================
// PARENT LOGIN
// =========================
router.post("/send-otp", parentController.parentLogin);
router.post("/verify-otp", parentController.verifyParentOtp);

// =========================
// CREATE PARENT
// =========================
router.post("/create", parentController.createParent);

module.exports = router;