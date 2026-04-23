const express = require("express");
const router = express.Router();

const studentController = require("../controllers/student.controller");

// =========================
// CREATE STUDENT
// =========================
router.post("/createstudent", studentController.createStudent);

module.exports = router;