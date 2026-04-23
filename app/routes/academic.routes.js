const express = require("express");
const router = express.Router();

const academicController = require("../controllers/academic.controller");

// =========================
// CREATE ACADEMIC YEAR
// =========================
router.post("/createacademicyear", academicController.createAcademicYear);

module.exports = router;