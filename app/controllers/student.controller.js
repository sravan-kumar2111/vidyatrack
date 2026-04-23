const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const StudentModel = require("../models/tenant/Student");

exports.createStudent = async (req, res) => {
  try {
    // =========================
    // 1. GET school_code FROM HEADER
    // =========================
    const school_code = req.headers["school_code"]?.toUpperCase();

    console.log("👉 Header school_code:", school_code);

    if (!school_code) {
      return res.status(400).json({
        success: false,
        message: "school_code header is required",
      });
    }

    // =========================
    // 2. FIND SCHOOL (MASTER DB)
    // =========================
    const school = await School.findOne({
      where: { school_code },
    });

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    // =========================
    // 3. CONNECT TENANT DB
    // =========================
    const tenantDB = await connectTenant(school.db_name);
    const Student = StudentModel(tenantDB);

    await tenantDB.sync();

    // =========================
    // 4. VALIDATION
    // =========================
    const {
      first_name,
      roll_number,
      admission_number
    } = req.body;

    if (!first_name || !roll_number) {
      return res.status(400).json({
        success: false,
        message: "first_name and roll_number are required",
      });
    }

    // =========================
    // 5. DUPLICATE CHECK
    // =========================
    const existing = await Student.findOne({
      where: {
        roll_number
      },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Student with this roll_number already exists",
      });
    }

    if (admission_number) {
      const existingAdmission = await Student.findOne({
        where: { admission_number },
      });

      if (existingAdmission) {
        return res.status(409).json({
          success: false,
          message: "Admission number already exists",
        });
      }
    }

    // =========================
    // 6. CREATE STUDENT
    // =========================
    const student = await Student.create({
      first_name: req.body.first_name,
      last_name: req.body.last_name,

      gender: req.body.gender,
      date_of_birth: req.body.date_of_birth,
      blood_group: req.body.blood_group,

      address: req.body.address,
      photo: req.body.photo,

      section: req.body.section,
      roll_number: req.body.roll_number,
      admission_number: req.body.admission_number,
      admission_date: req.body.admission_date,

      school_code: school_code,
      status: req.body.status || "active"
    });

    // =========================
    // RESPONSE
    // =========================
    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });

  } catch (error) {
    console.error("❌ Create Student Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};