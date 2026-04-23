const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const AcademicModel = require("../models/tenant/AcademicConfig");

exports.createAcademicYear = async (req, res) => {
  try {
    // =========================
    // 1. GET school_code FROM HEADER
    // =========================
    let school_code = req.headers["school_code"];

    if (!school_code) {
      return res.status(400).json({
        success: false,
        message: "school_code header is required",
      });
    }

    // normalize
    school_code = school_code.trim().toUpperCase();

    console.log("👉 Incoming school_code:", school_code);

    // =========================
    // 2. FIND SCHOOL (MASTER DB)
    // =========================
    const school = await School.findOne({
      where: { school_code },
    });

    console.log("👉 School lookup result:", school);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: `School not found for code: ${school_code}`,
      });
    }

    // =========================
    // 3. CONNECT TENANT DB
    // =========================
    const tenantDB = await connectTenant(school.db_name);

    console.log("👉 Connected DB:", tenantDB.config.database);

    const Academic = AcademicModel(tenantDB);

    await tenantDB.sync({ alter: true });

    // =========================
    // 4. VALIDATION
    // =========================
    const { year_label, start_date, end_date, is_active } = req.body;

    if (!year_label || !start_date || !end_date) {
      return res.status(400).json({
        success: false,
        message: "year_label, start_date, end_date are required",
      });
    }

    if (new Date(start_date) >= new Date(end_date)) {
      return res.status(400).json({
        success: false,
        message: "start_date must be before end_date",
      });
    }

    // =========================
    // 5. UNIQUE CHECK
    // =========================
    const existing = await Academic.findOne({
      where: { year_label },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Academic year already exists",
      });
    }

    // =========================
    // 6. ACTIVE YEAR LOGIC
    // =========================
    if (is_active === true) {
      await Academic.update(
        { is_active: false },
        { where: {} }
      );
    }

    // =========================
    // 7. CREATE
    // =========================
    console.log("👉 Creating academic with school_code:", school_code);

    const academic = await Academic.create({
      year_label,
      start_date,
      end_date,
      is_active: is_active ?? false,
      school_code: school_code,
    });

    return res.status(201).json({
      success: true,
      message: "Academic year created successfully",
      data: academic,
    });

  } catch (error) {
    console.error("❌ Academic Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};