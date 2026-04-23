const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const PeriodModel = require("../models/tenant/Period");

exports.createPeriod = async (req, res) => {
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

    school_code = school_code.trim().toUpperCase();
    console.log("👉 school_code:", school_code);

    // =========================
    // 2. FIND SCHOOL
    // =========================
    const school = await School.findOne({ where: { school_code } });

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
    const Period = PeriodModel(tenantDB);

    await tenantDB.sync({ alter: true });

    // =========================
    // 4. VALIDATION
    // =========================
    const {
      period_name,
      period_order,
      no_of_periods,
      period_duration,
      start_time,
      end_time,
      period_type
    } = req.body;

    if (
      !period_name ||
      !period_order ||
      !no_of_periods ||
      !period_duration ||
      !start_time ||
      !end_time
    ) {
      return res.status(400).json({
        success: false,
        message:
          "period_name, period_order, no_of_periods, period_duration, start_time, end_time are required",
      });
    }

    // ✅ ENUM validation
    const allowedTypes = ["class", "break", "lunch"];
    if (period_type && !allowedTypes.includes(period_type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid period_type. Allowed: ${allowedTypes.join(", ")}`,
      });
    }

    // =========================
    // 5. DUPLICATE CHECK
    // =========================
    const existing = await Period.findOne({
      where: { period_order },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Period order already exists",
      });
    }

    // =========================
    // 6. CREATE PERIOD
    // =========================
    const period = await Period.create({
      period_name: req.body.period_name,
      period_order: req.body.period_order,
      no_of_periods: req.body.no_of_periods,
      period_duration: req.body.period_duration,

      start_time: req.body.start_time,
      end_time: req.body.end_time,

      period_type: req.body.period_type || "class",
      class_name: req.body.class_name,

      status: req.body.status || "active",
      school_code: school_code,
    });

    return res.status(201).json({
      success: true,
      message: "Period created successfully",
      data: period,
    });

  } catch (error) {
    console.error("❌ Create Period Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};