const express = require("express");
const router = express.Router();

const holidayController = require("../controllers/holiday.controller");

// =========================
// CREATE HOLIDAY
// =========================
router.post("/createholiday", holidayController.createHoliday);

module.exports = router;