const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const HolidayModel = require("../models/tenant/Holiday");

exports.createHoliday = async (req, res) => {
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
    const Holiday = HolidayModel(tenantDB);

    await tenantDB.sync();

    // =========================
    // 4. VALIDATION
    // =========================
    const { holiday_name, date } = req.body;

    if (!holiday_name || !date) {
      return res.status(400).json({
        success: false,
        message: "holiday_name and date are required",
      });
    }

    // =========================
    // 5. DUPLICATE CHECK (optional)
    // =========================
    const existing = await Holiday.findOne({
      where: {
        holiday_name,
        date,
      },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Holiday already exists for this date",
      });
    }

    // =========================
    // 6. CREATE HOLIDAY
    // =========================
    const holiday = await Holiday.create({
      holiday_name: req.body.holiday_name,
      date: req.body.date,
      holiday_type: req.body.holiday_type,
      repeat_annually: req.body.repeat_annually ?? false,
      note: req.body.note,
      notify_teachers: req.body.notify_teachers ?? false,
      whatsapp_notify: req.body.whatsapp_notify ?? false,
      whatsapp_number: req.body.whatsapp_number,
      school_code: school_code,
    });

    // =========================
    // RESPONSE
    // =========================
    return res.status(201).json({
      success: true,
      message: "Holiday created successfully",
      data: holiday,
    });

  } catch (error) {
    console.error("❌ Create Holiday Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};