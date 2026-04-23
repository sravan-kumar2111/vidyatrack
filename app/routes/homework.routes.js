const express = require("express");
const router = express.Router();

const homeworkController = require("../controllers/homework.controller");

// =========================
// CREATE HOMEWORK
// =========================
router.post("/createhomework", homeworkController.createHomework);

module.exports = router;