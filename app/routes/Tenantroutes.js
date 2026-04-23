const express = require("express");
const router = express.Router();

const {
  sendOtp,
  verifyOtp
} = require("../controllers/auth.controller");
const staffController = require("../controllers/staff.controller");





// ================================
// SEND OTP (LOGIN)
// ================================
router.post("/send-otp", sendOtp);

// ================================
// VERIFY OTP (LOGIN + JWT)
// ================================
router.post("/verify-otp", verifyOtp);





// ======================
// CREATE STAFF (TENANT)
// ======================
router.post("/createstaff", staffController.createStaff);

module.exports = router;