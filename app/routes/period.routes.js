const express = require("express");
const router = express.Router();

const controller = require("../controllers/period.controller");

// CREATE PERIOD
router.post("/createperiod", controller.createPeriod);

module.exports = router;