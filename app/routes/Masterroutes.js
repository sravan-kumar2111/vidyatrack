const express = require("express");
const router = express.Router();

const { createSchool } = require("../controllers/school.controller");

// 👉 Create school + tenant DB + admin staff
router.post("/create", createSchool);

module.exports = router;